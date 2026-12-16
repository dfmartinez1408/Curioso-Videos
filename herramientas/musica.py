"""Genera una cama musical suave (pad de acordes + pulso grave), sintetizada, para ir bajo la narración.

Uso: python musica.py <salida.wav> [segundos=64] [bpm=96]
"""
import sys, wave, numpy as np

SR = 48000
out = sys.argv[1]; dur = float(sys.argv[2]) if len(sys.argv) > 2 else 64; bpm = float(sys.argv[3]) if len(sys.argv) > 3 else 96
n = int(SR * dur); t = np.arange(n) / SR
nota = lambda m: 440 * 2 ** ((m - 69) / 12)
# progresión Do – La m – Fa – Sol (voces cerradas), 2 compases cada acorde
acordes = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]
bajo = [36, 33, 29, 31]
compas = 4 * 60 / bpm; largo = 2 * compas
pad = np.zeros(n); sub = np.zeros(n)

def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc; y[i] = acc
    return y

k = 0
while k * largo < dur:
    i0, i1 = int(k * largo * SR), min(n, int((k + 1) * largo * SR + 0.6 * SR))
    tt = np.arange(i1 - i0) / SR
    env = np.minimum(1, tt / 0.8) * np.minimum(1, np.maximum(0, (largo + 0.6 - tt) / 0.8))
    c = acordes[k % 4]
    voz = sum(np.sin(2 * np.pi * nota(m) * (1 + d) * tt + d * 50) for m in c for d in (-0.003, 0.0, 0.003))
    pad[i0:i1] += voz * env / 12
    # pulso grave en negras
    neg = 60 / bpm
    fase = tt % neg
    sub[i0:i1] += np.sin(2 * np.pi * nota(bajo[k % 4]) * tt) * np.exp(-fase * 5) * np.minimum(1, tt / 0.05) * 0.5
    k += 1

pad = lowpass(pad, 1400)
# brillo: arpegio suave en corcheas
arp = np.zeros(n); cor = 30 / bpm
for j in range(int(dur / cor)):
    acorde = acordes[int(j * cor / largo) % 4]
    m = acorde[[0, 2, 1, 3, 2, 1, 3, 2][j % 8]] + 12
    i0 = int(j * cor * SR); i1 = min(n, i0 + int(0.5 * SR)); tt = np.arange(i1 - i0) / SR
    arp[i0:i1] += np.sin(2 * np.pi * nota(m) * tt) * np.exp(-tt * 7) * 0.18
mix = pad + sub + arp
fade = np.minimum(1, t / 1.5) * np.minimum(1, (dur - t) / 2.5)
mix = mix * fade
mix = mix / np.max(np.abs(mix)) * 0.8
# eco estéreo leve
d = int(0.18 * SR)
l = mix.copy(); r = mix.copy(); r[d:] += 0.25 * mix[:-d]; l[2 * d:] += 0.18 * mix[:-2 * d]
st = np.stack([l, r], 1); st = st / np.max(np.abs(st)) * 0.85
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("listo", out)
