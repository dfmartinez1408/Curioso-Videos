import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bebas, clamp, suave } from "../base/estilo";

/**
 * Tipografía cinética: la palabra clave entra con escala (1,35 → 1) + desenfoque (14 px → 0) + subida,
 * sincronizada con el cuadro en que la voz la dice (`at`).
 */
export const Kinetica: React.FC<{ at: number; children: React.ReactNode; tam?: number; color?: string; brillo?: string; style?: React.CSSProperties }> = ({
  at, children, tam = 110, color = "#fff", brillo, style,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: suave });
  return (
    <span style={{ display: "inline-block", margin: "0 0.12em", fontFamily: bebas, fontSize: tam, lineHeight: 1, color, opacity: k,
      scale: `${1.35 - 0.35 * k}`, filter: `blur(${(1 - k) * 14}px)`, translate: `0px ${(1 - k) * 24}px`,
      textShadow: brillo ? `0 0 ${30 * k}px ${brillo}, 0 6px 22px rgba(0,0,0,.6)` : "0 6px 22px rgba(0,0,0,.6)", ...style }}>
      {children}
    </span>
  );
};

/** Formato exacto de una cifra con coma decimal y punto de miles (sin redondear más allá de `dec`). */
export const formato = (v: number, dec: number, miles = true) => {
  const [e, d] = v.toFixed(dec).split(".");
  const ent = miles ? e.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : e;
  return d ? `${ent},${d}` : ent;
};

/**
 * Contador v2: cuenta con curva suave y, al llegar, "rebota" (resorte en escala) con un destello.
 * El valor final se muestra exacto (los decimales no se redondean).
 */
export const CifraRebote: React.FC<{ hasta: number; at: number; dur?: number; dec?: number; prefijo?: string; sufijo?: string; tam?: number; color?: string; miles?: boolean }> = ({
  hasta, at, dur = 24, dec = 0, prefijo = "", sufijo = "", tam = 220, color = "#fff", miles = true,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: suave });
  const v = f >= at + dur ? hasta : hasta * k;
  const r = spring({ frame: f - at - dur, fps, config: { damping: 7, stiffness: 180, mass: 0.6 } });
  const escala = f < at + dur ? 0.92 + 0.08 * k : 1 + 0.18 * Math.sin(Math.PI * Math.min(1, r)) * (1 - Math.min(1, r) * 0.5);
  const destello = interpolate(f, [at + dur, at + dur + 4, at + dur + 18], [0, 1, 0], clamp);
  return (
    <div style={{ fontFamily: bebas, fontSize: tam, lineHeight: 1, color, opacity: interpolate(f, [at - 4, at + 4], [0, 1], clamp),
      scale: `${escala}`, textShadow: `0 0 ${20 + 50 * destello}px ${color}${destello > 0.3 ? "cc" : "66"}, 0 14px 40px rgba(0,0,0,.6)`, whiteSpace: "nowrap" }}>
      {prefijo}{formato(v, dec, miles)}{sufijo}
    </div>
  );
};
