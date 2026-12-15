"""Narración completa de un guion con Jorge, con el tiempo de cada palabra.

Uso: python narrar.py <guion.txt> <carpeta_salida>

Cada línea del guion se genera por separado (es-MX-JorgeNeural, +15 %), se le quita el silencio
del principio y del final, y se pegan con una pausa de GAP segundos.
Escribe en la carpeta de salida:
  narracion.wav  audio final (48 kHz estéreo, -14 LUFS)
  tiempos.json   {"lineas": [{texto, inicio, fin, palabras: [{texto, inicio, fin}]}], "duracion"}
  boca.json      estado de la boca por cuadro (30 fps): 0 cerrada, 1 media, 2 abierta
"""
import asyncio, json, os, subprocess, sys
from pathlib import Path
import numpy as np
import edge_tts

VOZ, RATE, GAP, FPS = "es-MX-JorgeNeural", "+15%", 0.12, 30
guion, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
lineas = [l.strip() for l in guion.read_text(encoding="utf-8").splitlines() if l.strip()]
proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


async def tts(k, texto):
    c = edge_tts.Communicate(texto, VOZ, rate=RATE, boundary="WordBoundary", proxy=proxy)
    audio, palabras = bytearray(), []
    async for f in c.stream():
        if f["type"] == "audio":
            audio += f["data"]
        elif f["type"] == "WordBoundary":
            s, d = f["offset"] / 1e7, f["duration"] / 1e7
            partes = f["text"].split()          # a veces llegan varias palabras juntas ("33 de las")
            for j, p in enumerate(partes):
                palabras.append({"texto": p, "inicio": s + d * j / len(partes), "fin": s + d * (j + 1) / len(partes)})
    (out / f"l{k:02d}.mp3").write_bytes(audio)
    return palabras


async def todas():
    return await asyncio.gather(*(tts(k, t) for k, t in enumerate(lineas)))

pal = asyncio.run(todas())
SR = 48000


def pcm(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


pistas, res, t = [], [], 0.0
for k, texto in enumerate(lineas):
    a = pcm(out / f"l{k:02d}.mp3")
    on = np.flatnonzero(np.abs(a) > 10 ** (-45 / 20))
    i0, i1 = (on[0], on[-1] + 1) if len(on) else (0, len(a))
    a = a[i0:i1]; off = i0 / SR
    words = [{"texto": w["texto"], "inicio": round(t + max(w["inicio"] - off, 0), 3),
              "fin": round(t + min(w["fin"] - off, len(a) / SR), 3)} for w in pal[k]]
    res.append({"texto": texto, "inicio": round(t, 3), "fin": round(t + len(a) / SR, 3), "palabras": words})
    pistas.append(a); t += len(a) / SR
    if k < len(lineas) - 1:
        pistas.append(np.zeros(int(GAP * SR), np.float32)); t += GAP
cola = 1.2                                     # cierre después de la última frase
pistas.append(np.zeros(int(cola * SR), np.float32)); t += cola
mono = np.concatenate(pistas)
tmp = out / "_crudo.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                str(tmp)], input=mono.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
                "-ar", str(SR), "-ac", "2", str(out / "narracion.wav")], check=True)
tmp.unlink()
for k in range(len(lineas)): (out / f"l{k:02d}.mp3").unlink()

# boca por cuadro
hop = SR // FPS; N = int(np.ceil(len(mono) / hop))
db = np.array([20 * np.log10(np.sqrt(np.mean(mono[i*hop:(i+1)*hop] ** 2) + 1e-9)) for i in range(N)])
peak = np.percentile(db[db > -60], 90)
boca = np.where(db < peak - 22, 0, np.where(db < peak - 9, 1, 2))
for i in range(1, N - 1):
    if boca[i] != boca[i-1] and boca[i] != boca[i+1]: boca[i] = boca[i-1]
json.dump({"lineas": res, "duracion": round(t, 3)}, open(out / "tiempos.json", "w"), ensure_ascii=False, indent=1)
json.dump(boca.tolist(), open(out / "boca.json", "w"))
print(f"{len(lineas)} líneas, {t:.1f} s -> {out}")
