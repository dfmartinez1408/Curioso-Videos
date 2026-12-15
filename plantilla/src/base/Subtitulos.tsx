import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, bebas, salta } from "./estilo";
import type { Palabra, Tiempos } from "./tipos";

type Bloque = { palabras: Palabra[]; inicio: number; fin: number };

/** Agrupa las palabras de cada línea en bloques de hasta 3 palabras / 18 letras. */
const bloques = (t: Tiempos): Bloque[] => {
  const out: Bloque[] = [];
  t.lineas.forEach((l, li) => {
    let cur: Palabra[] = [];
    const cierra = () => { if (cur.length) out.push({ palabras: cur, inicio: cur[0].inicio, fin: 0 }); cur = []; };
    l.palabras.forEach((w) => {
      const largo = cur.map((p) => p.texto).join(" ").length + w.texto.length;
      if (cur.length >= 3 || largo > 18) cierra();
      cur.push(w);
    });
    cierra();
    const sig = t.lineas[li + 1]?.inicio ?? t.duracion;
    out.forEach((b, i) => { if (!b.fin) b.fin = out[i + 1]?.inicio ?? sig; });
    out[out.length - 1].fin = Math.min(sig, l.fin + 0.5);
  });
  return out;
};

/** Subtítulos palabra por palabra: la palabra que suena va en un recuadro dorado. */
export const Subtitulos: React.FC<{ tiempos: Tiempos; y?: number }> = ({ tiempos, y = 1420 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const b = bloques(tiempos).find((x) => t >= x.inicio && t < x.fin);
  if (!b) return null;
  const s = salta(f, Math.round(b.inicio * fps), fps, 14);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: y, left: 60, right: 60, display: "flex", justifyContent: "center",
        flexWrap: "wrap", gap: 18, scale: `${0.85 + 0.15 * s}`, opacity: Math.min(1, s * 2) }}>
        {b.palabras.map((w, i) => {
          const activa = t >= w.inicio && (t < (b.palabras[i + 1]?.inicio ?? b.fin));
          return (
            <span key={i} style={{
              fontFamily: bebas, fontSize: 100, lineHeight: 1.1, padding: "0 14px", borderRadius: 14,
              color: activa ? C.tinta : C.blanco, background: activa ? C.oro : "transparent",
              boxShadow: activa ? `0 8px 26px rgba(245,184,46,0.45)` : "none",
              textShadow: activa ? "none" : "0 5px 18px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.9)",
            }}>
              {w.texto.toUpperCase()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
