import { AbsoluteFill, random, useCurrentFrame } from "remotion";

/** Gradación de color por tipo de contenido. */
export type Grado = "economia" | "dura" | "curiosa";
export const GRADOS: Record<Grado, { sombra: string; luz: string; fuerza: number }> = {
  economia: { sombra: "#0b2a6b", luz: "#f5b82e", fuerza: 0.22 }, // azul / dorado
  dura: { sombra: "#121a2a", luz: "#9fb2cf", fuerza: 0.18 },     // azul oscuro / gris
  curiosa: { sombra: "#5a2a10", luz: "#ffb36b", fuerza: 0.22 },  // cálidos
};

/**
 * Acabado cinematográfico sobre todo el cuadro: gradación (sombras teñidas + luz cálida/fría en soft-light),
 * viñeta suave y grano de película leve (≈2,5 %) que cambia en cada cuadro.
 */
export const Acabado: React.FC<{ grado: Grado; grano?: number }> = ({ grado, grano = 0.025 }) => {
  const f = useCurrentFrame();
  const g = GRADOS[grado];
  const seed = Math.floor(random(`g${f}`) * 1000);
  const dx = Math.floor(random(`x${f}`) * 200), dy = Math.floor(random(`y${f}`) * 200);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${g.sombra} 0%, transparent 45%, ${g.sombra} 100%)`, mixBlendMode: "multiply", opacity: g.fuerza }} />
      <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 78% 12%, ${g.luz}, transparent 70%)`, mixBlendMode: "soft-light", opacity: g.fuerza * 1.6 }} />
      <AbsoluteFill style={{ background: "radial-gradient(95% 75% at 50% 48%, transparent 58%, rgba(0,0,0,0.42) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: grano * 2.2, mixBlendMode: "overlay" }}>
        <filter id={`grano${seed}`} x="0" y="0">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect x={-dx} y={-dy} width={1300} height={2140} filter={`url(#grano${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
