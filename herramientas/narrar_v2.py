"""Narración v2 (más natural). VOZ POR DEFECTO DEL CANAL desde el 28-12-2026 ("Jorge v2", aprobada tras la prueba A/B): frase por frase, pausas de puntuación, leve variación de tono y posproducción.

Uso: python narrar_v2.py <guion.txt> <carpeta_salida> [--voz es-MX-JorgeNeural] [--rate +6%] [--max 60]

Diferencias con narrar.py (v1, que no se toca):
  - Velocidad +6 % por defecto (v1: +15 %).
  - Cada línea se parte en frases (. : ? !) y las frases largas en cláusulas (comas); cada trozo se genera
    por separado y se une con pausas: 0,30 s en comas, 0,50 s en puntos y dos puntos, 0,45 s antes de una
    cláusula que trae una cifra, 0,55 s entre líneas. Las preguntas no se parten, para no perder la entonación.
  - Cada frase lleva un tono distinto entre -2 Hz y +2 Hz (determinista) para romper la monotonía.
  - Si el total pasa de --max segundos, se acortan las pausas (nunca la velocidad).
  - Posproducción: pasa-altos 80 Hz, +2 dB a 3 kHz, de-esser, compresión suave, sala muy leve, normalización.
Escribe narracion.wav, tiempos.json (mismo formato que v1) y boca.json (0 cerrada, 1 media, 2 abierta, 3 muy abierta).
"""
import argparse, asyncio, json, os, re, subprocess
from pathlib import Path
import numpy as np
import edge_tts

ap = argparse.ArgumentParser()
ap.add_argument("guion"); ap.add_argument("out")
ap.add_argument("--voz", default="es-MX-JorgeNeural"); ap.add_argument("--rate", default="+6%")
ap.add_argument("--max", type=float, default=60.0); ap.add_argument("--cola", type=float, default=1.2)
a = ap.parse_args()
VOZ, RATE, FPS, SR = a.voz, a.rate, 30, 48000
P_COMA, P_PUNTO, P_CIFRA, P_LINEA = 0.30, 0.50, 0.45, 0.55
TONOS = ["+0Hz", "+2Hz", "-1Hz", "+1Hz", "-2Hz", "+1Hz", "-1Hz", "+2Hz"]
out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
lineas = [l.strip() for l in Path(a.guion).read_text(encoding="utf-8").splitlines() if l.strip()]
proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")


def trozos(linea):
    """[(texto, pausa_antes)] de una línea del guion."""
    frases = [f for f in re.split(r"(?<=[.:!?])\s+", linea) if f]
    res = []
    for fi, fr in enumerate(frases):
        partes = [fr]
        if "?" not in fr and "¿" not in fr:
            cand = fr.split(", ")
            partes = [cand[0]]
            for c in cand[1:]:                  # solo se parte si ambos lados tienen 3+ palabras
                if len(c.split()) >= 3 and len(partes[-1].split()) >= 3:
                    partes.append(c)
                else:
                    partes[-1] += ", " + c
            partes = [p if p.endswith((".", ":", "?", "!")) or k == len(partes) - 1 else p + ","
                      for k, p in enumerate(partes)]
        for k, p in enumerate(partes):
            if fi == 0 and k == 0:
                pausa = 0.0
            elif k == 0:
                pausa = P_PUNTO
            else:
                pausa = P_CIFRA if re.search(r"\d", p) else P_COMA
            res.append((p, pausa, fi))
    return res


plan = [(li, t, p, fi) for li, l in enumerate(lineas) for (t, p, fi) in trozos(l)]


async def tts(k, texto, tono):
    c = edge_tts.Communicate(texto, VOZ, rate=RATE, pitch=tono, boundary="WordBoundary", proxy=proxy)
    audio, pal = bytearray(), []
    async for f in c.stream():
        if f["type"] == "audio":
            audio += f["data"]
        elif f["type"] == "WordBoundary":
            s, d = f["offset"] / 1e7, f["duration"] / 1e7
            ps = f["text"].split()
            for j, p in enumerate(ps):
                pal.append({"texto": p, "inicio": s + d * j / len(ps), "fin": s + d * (j + 1) / len(ps)})
    (out / f"t{k:03d}.mp3").write_bytes(audio)
    return pal


async def todas():
    sem = asyncio.Semaphore(6)
    async def una(k, x):
        async with sem:
            li, t, _, fi = x
            return await tts(k, t, TONOS[(li * 3 + fi) % len(TONOS)])
    return await asyncio.gather(*(una(k, x) for k, x in enumerate(plan)))

pal = asyncio.run(todas())


def pcm(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


clips = []
for k, (li, t, p, fi) in enumerate(plan):
    x = pcm(out / f"t{k:03d}.mp3"); (out / f"t{k:03d}.mp3").unlink()
    on = np.flatnonzero(np.abs(x) > 10 ** (-45 / 20))
    i0, i1 = (on[0], on[-1] + 1) if len(on) else (0, len(x))
    clips.append((x[i0:i1], i0 / SR))

# pausas: antes de cada trozo (entre líneas, P_LINEA); se acortan si el total se pasa de --max
pausas = [0.0 if k == 0 else (P_LINEA if plan[k][0] != plan[k - 1][0] else plan[k][2]) for k in range(len(plan))]
habla = sum(len(c[0]) for c in clips) / SR
total = habla + sum(pausas) + a.cola
if total > a.max:
    f = max(0.2, (a.max - habla - a.cola) / sum(pausas))  # pausas hasta un 20 % de lo normal; la velocidad no se toca
    pausas = [p * f for p in pausas]

pistas, t, res = [], 0.0, [{"texto": l, "inicio": None, "fin": None, "palabras": []} for l in lineas]
for k, ((x, off), (li, _, _, _)) in enumerate(zip(clips, plan)):
    if pausas[k]:
        pistas.append(np.zeros(int(pausas[k] * SR), np.float32)); t += int(pausas[k] * SR) / SR
    r = res[li]
    if r["inicio"] is None: r["inicio"] = round(t, 3)
    r["palabras"] += [{"texto": w["texto"], "inicio": round(t + max(w["inicio"] - off, 0), 3),
                       "fin": round(t + min(w["fin"] - off, len(x) / SR), 3)} for w in pal[k]]
    pistas.append(x); t += len(x) / SR
    r["fin"] = round(t, 3)
pistas.append(np.zeros(int(a.cola * SR), np.float32)); t += a.cola
mono = np.concatenate(pistas)

tmp = out / "_crudo.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(tmp)],
               input=mono.tobytes(), check=True)
cadena = ",".join([
    "highpass=f=80",
    "equalizer=f=3000:t=q:w=1.4:g=2",
    "deesser=i=0.35:m=0.5:f=0.5",
    "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=1.5",
    "aecho=0.9:0.9:23|41:0.07|0.04",
    "loudnorm=I=-14:TP=-1.5:LRA=9",
])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", cadena, "-ar", str(SR), "-ac", "2",
                str(out / "narracion.wav")], check=True)
tmp.unlink()

hop = SR // FPS; N = int(np.ceil(len(mono) / hop))
db = np.array([20 * np.log10(np.sqrt(np.mean(mono[i*hop:(i+1)*hop] ** 2) + 1e-9)) for i in range(N)])
peak = np.percentile(db[db > -60], 90)
boca = np.select([db < peak - 24, db < peak - 14, db < peak - 6], [0, 1, 2], 3)
for i in range(1, N - 1):
    if boca[i] != boca[i-1] and boca[i] != boca[i+1]: boca[i] = boca[i-1]
json.dump({"lineas": res, "duracion": round(t, 3)}, open(out / "tiempos.json", "w"), ensure_ascii=False, indent=1)
json.dump(boca.tolist(), open(out / "boca.json", "w"))
print(f"{VOZ} {RATE}: {len(lineas)} líneas, {len(plan)} trozos, {t:.1f} s -> {out}")
