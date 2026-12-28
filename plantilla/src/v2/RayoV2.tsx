import { Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, inOut, salta } from "../base/estilo";

export type Expresion = "normal" | "serio" | "sonriente";

/** Cuadros en que Rayo parpadea: cada 3 a 5 s, al azar pero fijo (mismo video = mismos parpadeos). */
const parpadeos = (total: number, fps: number) => {
  const out: number[] = [];
  let t = Math.round(fps * 1.2);
  let k = 0;
  while (t < total) { out.push(t); t += Math.round(fps * (3 + random(`parpadeo${k++}`) * 2)); }
  return out;
};

/**
 * Rayo v2: 4 formas de boca según la amplitud de la voz (boca.json de narrar_v2: 0..3), parpadeo cada 3–5 s,
 * balanceo leve de cabeza al hablar y expresión según el tono (serio en noticias duras, sonriente en curiosidades).
 * Sale grande al inicio, se encoge a la izquierda y vuelve al centro para el cierre (como v1).
 */
export const RayoV2: React.FC<{ boca: number[]; cierre?: number; expresion?: Expresion; grandeHasta?: number }> = ({
  boca, cierre, expresion = "normal", grandeHasta = 54,
}) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = Math.min(3, boca[Math.min(f, boca.length - 1)] ?? 0);
  const b = parpadeos(durationInFrames, fps).some((p) => f >= p && f < p + 4) ? 1 : 0;
  // en el cierre se despide sonriendo aunque el video sea serio
  const expr: Expresion = cierre && f >= cierre && expresion === "serio" ? "normal" : expresion;

  const grande = { x: 540, y: 900, s: 700 };
  const chico = { x: 170, y: 1225, s: 240 };
  const final = { x: 540, y: 860, s: 560 };
  const entrada = salta(f, 0, fps, 12);
  const a = interpolate(f, [grandeHasta, grandeHasta + 16], [0, 1], { ...clamp, easing: inOut });
  const c = cierre ? interpolate(f, [cierre, cierre + 18], [0, 1], { ...clamp, easing: inOut }) : 0;
  const mix = (k: "x" | "y" | "s") => grande[k] + (chico[k] - grande[k]) * a + (final[k] - chico[k]) * c;
  const s = mix("s") * (0.5 + 0.5 * entrada);
  // balanceo: más amplio cuando habla (boca abierta), siempre suave
  const habla = interpolate(m, [0, 3], [0.4, 1]);
  const giro = Math.sin(f / 23) * 2.2 * habla + Math.sin(f / 61) * 1.2;
  const flota = Math.sin(f / 18) * 4 + Math.sin(f / 7) * 1.2 * habla;
  return (
    <Img
      src={staticFile(`rayo2/${expr}_m${m}_b${b}.svg`)}
      style={{ position: "absolute", width: s, height: s, left: mix("x") - s / 2, top: mix("y") - s / 2 + flota,
        rotate: `${giro}deg`, transformOrigin: "50% 85%", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.6))" }}
    />
  );
};
