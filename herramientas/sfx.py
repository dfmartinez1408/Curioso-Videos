"""Genera efectos de sonido sutiles (sintetizados, sin derechos de terceros) para la plantilla.

Uso: python sfx.py <carpeta_salida>
Crea whoosh.wav, pop.wav, ding.wav, golpe.wav, tic.wav y subida.wav (48 kHz, estéreo).
"""
import sys, wave, numpy as np

SR = 48000
rng = np.random.default_rng(7)

def guardar(nombre, x, pan=0.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    l, r = x * (1 - max(0, pan)), x * (1 + min(0, pan))
    st = (np.stack([l, r], 1) * 32767).astype(np.int16)
    with wave.open(f"{sys.argv[1]}/{nombre}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())

def t(d): return np.arange(int(SR * d)) / SR

def filtro_paso_banda(x, centros, q=6.0):
    """Barrido de un resonador de 2.º orden con frecuencia variable."""
    y = np.zeros_like(x); y1 = y2 = 0.0; x1 = x2 = 0.0
    for n in range(len(x)):
        w0 = 2 * np.pi * centros[n] / SR; al = np.sin(w0) / (2 * q); c = np.cos(w0)
        b0, b2, a0, a1, a2 = al, -al, 1 + al, -2 * c, 1 - al
        yn = (b0 * x[n] + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[n], y1, yn; y[n] = yn
    return y

# whoosh: ruido con barrido de frecuencia y envolvente en campana
d = t(0.55); u = d / d[-1]
ruido = rng.standard_normal(len(d))
wh = filtro_paso_banda(ruido, 300 + 2600 * np.sin(np.pi * u) ** 2, q=2.5) * np.sin(np.pi * u) ** 1.6
guardar("whoosh", wh)

# pop: burbuja corta con caída de tono
d = t(0.12)
guardar("pop", np.sin(2 * np.pi * (900 - 2500 * d) * d) * np.exp(-d * 45))

# ding: campana suave (parciales inarmónicos)
d = t(1.4)
guardar("ding", sum(a * np.sin(2 * np.pi * f * d) * np.exp(-d * k) for f, a, k in
                    [(1318, 1, 3.5), (2637, .45, 5), (3950, .2, 7), (1975, .25, 4.5)]))

# golpe: sello que cae (grave + chasquido)
d = t(0.35)
golpe = np.sin(2 * np.pi * (140 - 120 * d) * d) * np.exp(-d * 16) + 0.5 * rng.standard_normal(len(d)) * np.exp(-d * 60)
guardar("golpe", golpe)

# tic: clic corto para conteos
d = t(0.03)
guardar("tic", np.sin(2 * np.pi * 2400 * d) * np.exp(-d * 220))

# subida: tono que asciende (antes de una cifra importante)
d = t(0.7); u = d / d[-1]
f = 220 * 2 ** (2 * u)
sub = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * u ** 1.5 * (1 - u ** 8)
guardar("subida", sub)
print("listo")
