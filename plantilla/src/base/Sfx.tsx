import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";

/** Efectos disponibles en public/sfx (generados con herramientas/sfx.py). */
export type Efecto = "whoosh" | "pop" | "ding" | "golpe" | "tic" | "subida";
const VOL: Record<Efecto, number> = { whoosh: 0.16, pop: 0.22, ding: 0.16, golpe: 0.3, tic: 0.12, subida: 0.14 };
const DUR: Record<Efecto, number> = { whoosh: 18, pop: 6, ding: 42, golpe: 12, tic: 3, subida: 22 };

/** Un efecto de sonido en el cuadro `at` (relativo a la escena). */
export const Sfx: React.FC<{ at: number; s: Efecto; v?: number }> = ({ at, s, v = 1 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={DUR[s]} layout="none">
    <Audio src={staticFile(`sfx/${s}.wav`)} volume={VOL[s] * v} />
  </Sequence>
);

/** Varios efectos de una vez: [[cuadro, efecto], ...]. */
export const Sfxs: React.FC<{ cues: [number, Efecto, number?][] }> = ({ cues }) => (
  <>{cues.map(([at, s, v], i) => <Sfx key={i} at={at} s={s} v={v} />)}</>
);
