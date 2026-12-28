"""Genera las variantes de Rayo v2 a partir de las SVG de v1 (public/rayo -> public/rayo2).

Expresiones: normal (v1), serio (párpados más bajos, boca recta) y sonriente (sonrisa amplia, mejillas).
Bocas: m0 cerrada, m1 media, m2 abierta, m3 muy abierta. Parpadeo: b0 abiertos, b1 cerrados.
Uso: python herramientas/rayo_v2.py
"""
import re
from pathlib import Path

base = Path(__file__).resolve().parent.parent / "plantilla" / "public"
src, dst = base / "rayo", base / "rayo2"
dst.mkdir(exist_ok=True)

BOCA_CERRADA = {
    "normal": '<path d="M200 266 L200 276 M182 282 Q202 290 226 274" fill="none" stroke-width="5"/>',
    "serio": '<path d="M200 266 L200 278 M184 284 Q204 286 222 283" fill="none" stroke-width="5"/>',
    "sonriente": '<path d="M200 266 L200 276 M176 276 Q202 300 230 270" fill="none" stroke-width="5"/>'
                 '<circle cx="148" cy="262" r="12" fill="#ff8f9a" opacity="0.45" stroke="none"/>'
                 '<circle cx="252" cy="262" r="12" fill="#ff8f9a" opacity="0.45" stroke="none"/>',
}
M3 = ('<path d="M200 264 L200 270" fill="none" stroke-width="5"/>'
      '<path d="M182 272 Q202 266 222 272 Q228 304 202 322 Q176 304 182 272 Z" fill="#7a2335" stroke-width="5"/>'
      '<path d="M191 274 L191 284 L201 284 L201 275 M201 275 L201 284 L212 283 L212 274" fill="#fff" stroke-width="3"/>'
      '<ellipse cx="202" cy="310" rx="12" ry="8" fill="#ff7a8a" stroke="none"/>')
# párpados del serio: cubren la parte alta del ojo
PARPADOS_SERIO = ('<path d="M136 200 L184 200 L184 218 Q160 222 136 218 Z" fill="#c98d5a" stroke="none"/>'
                  '<path d="M138 218 Q160 222 182 218" fill="none" stroke-width="6"/>'
                  '<path d="M216 200 L264 200 L264 218 Q240 222 216 218 Z" fill="#c98d5a" stroke="none"/>'
                  '<path d="M218 218 Q240 222 262 218" fill="none" stroke-width="6"/>')
ojo_ini = '<ellipse cx="160" cy="226"'
bigote = '<path d="M150 268 L118 262'

for b in (0, 1):
    for m in range(4):
        texto = (src / f"m{min(m, 2)}_b{b}.svg").read_text()
        cab, resto = texto.split(bigote, 1)
        bloque_boca = re.search(r'/>\s*(.*)</g>', bigote + resto, re.S)
        for expr in ("normal", "serio", "sonriente"):
            t = texto
            boca_actual = bloque_boca.group(1)
            if m == 0:
                nueva = BOCA_CERRADA[expr]
            elif m == 3:
                nueva = M3
            else:
                nueva = boca_actual
            if m >= 1 and expr == "sonriente":
                nueva += BOCA_CERRADA["sonriente"].split("/>", 1)[1]
            t = t.replace(boca_actual, nueva + "\n")
            if expr == "serio" and b == 0:
                i = t.index(bigote)
                t = t[:i] + PARPADOS_SERIO + "\n  " + t[i:]
            (dst / f"{expr}_m{m}_b{b}.svg").write_text(t)
print(sorted(p.name for p in dst.iterdir()))
