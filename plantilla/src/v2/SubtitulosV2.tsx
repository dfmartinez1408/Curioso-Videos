import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, bebas, clamp, salta } from "../base/estilo";
import type { Palabra, Tiempos } from "../base/tipos";

type Bloque = { palabras: Palabra[]; inicio: number; fin: number };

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

/**
 * Subtítulos karaoke v2: el bloque entra con escala + desenfoque; la palabra que suena se rellena de dorado
 * de izquierda a derecha mientras se pronuncia y crece un poco.
 */
export const SubtitulosV2: React.FC<{ tiempos: Tiempos; y?: number }> = ({ tiempos, y = 1420 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const b = bloques(tiempos).find((x) => t >= x.inicio && t < x.fin);
  if (!b) return null;
  const s = salta(f, Math.round(b.inicio * fps), fps, 14);
  const blur = interpolate(f, [b.inicio * fps, b.inicio * fps + 6], [10, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: y, left: 50, right: 50, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 16,
        scale: `${0.86 + 0.14 * s}`, opacity: Math.min(1, s * 2), filter: `blur(${blur}px)` }}>
        {b.palabras.map((w, i) => {
          const fin = b.palabras[i + 1]?.inicio ?? b.fin;
          const activa = t >= w.inicio && t < fin;
          const pasada = t >= fin;
          const k = interpolate(t, [w.inicio, Math.max(w.fin, w.inicio + 0.08)], [0, 100], clamp);
          return (
            <span key={i} style={{
              fontFamily: bebas, fontSize: 100, lineHeight: 1.1, padding: "0 14px", borderRadius: 14,
              color: activa ? C.tinta : pasada ? "#fff" : "#ffffffcc",
              background: activa ? `linear-gradient(90deg, ${C.oro} ${k}%, #ffd979 ${k}%, ${C.oro} 100%)` : "transparent",
              boxShadow: activa ? "0 10px 30px rgba(245,184,46,0.5)" : "none",
              scale: activa ? "1.08" : "1",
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
