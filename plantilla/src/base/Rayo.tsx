import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, inOut, salta } from "./estilo";

/**
 * Rayo, el conejo narrador. Sale grande al inicio, luego se encoge a la izquierda sobre los subtítulos.
 * Desde `cierre` (cuadro) vuelve a crecer al centro para la despedida.
 * La boca sigue la voz (boca.json) y parpadea cada pocos segundos.
 */
export const Rayo: React.FC<{ boca: number[]; cierre?: number; grandeHasta?: number }> = ({
  boca, cierre, grandeHasta = 54,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = Math.min(2, boca[Math.min(f, boca.length - 1)] ?? 0); // la voz v2 trae 4 niveles (0..3); v1 dibuja 3
  const ciclo = f % 113;
  const parpadeo = ciclo < 4 || (f % 347 > 200 && f % 347 < 204) ? 1 : 0;

  const grande = { x: 540, y: 900, s: 700 };
  const chico = { x: 170, y: 1225, s: 240 };
  const final = { x: 540, y: 860, s: 560 };
  const entrada = salta(f, 0, fps, 12);
  const a = interpolate(f, [grandeHasta, grandeHasta + 16], [0, 1], { ...clamp, easing: inOut });
  const b = cierre ? interpolate(f, [cierre, cierre + 18], [0, 1], { ...clamp, easing: inOut }) : 0;
  const mix = (k: "x" | "y" | "s") => grande[k] + (chico[k] - grande[k]) * a + (final[k] - chico[k]) * b;
  const s = mix("s") * (0.5 + 0.5 * entrada);
  const flota = Math.sin(f / 18) * 4;
  return (
    <Img
      src={staticFile(`rayo/m${m}_b${parpadeo}.svg`)}
      style={{ position: "absolute", width: s, height: s, left: mix("x") - s / 2, top: mix("y") - s / 2 + flota,
        filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.55))" }}
    />
  );
};
