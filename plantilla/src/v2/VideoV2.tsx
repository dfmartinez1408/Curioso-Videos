import { Audio } from "@remotion/media";
import { LightLeak } from "@remotion/light-leaks";
import { TransitionSeries, linearTiming, type TransitionPresentation, type TransitionPresentationComponentProps } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useMemo } from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Cabecera } from "../base/Cabecera";
import { TEMAS } from "../base/Fondo";
import { Sfx } from "../base/Sfx";
import { FPS, clamp, inOut } from "../base/estilo";
import type { Tiempos } from "../base/tipos";
import { Acabado, type Grado } from "./Acabado";
import { Plano } from "./Camara";
import { FondoV2 } from "./FondoV2";
import { RayoV2, type Expresion } from "./RayoV2";
import { SubtitulosV2 } from "./SubtitulosV2";

export type PropsVideoV2 = { carpeta: string; tiempos: Tiempos | null; boca: number[] };
export const TRANS = 10; // cuadros de cada transición (8–12)

// ---------- transición propia: zoom con desenfoque (CSS, sin shaders) ----------
type ZProps = Record<string, unknown>;
const ZoomDesenfoque: React.FC<TransitionPresentationComponentProps<ZProps>> = ({ presentationProgress: p, presentationDirection, children }) => {
  const entra = presentationDirection === "entering";
  const s = entra ? interpolate(p, [0, 1], [1.16, 1]) : interpolate(p, [0, 1], [1, 0.9]);
  const b = entra ? interpolate(p, [0, 1], [18, 0]) : interpolate(p, [0, 1], [0, 14]);
  const o = entra ? interpolate(p, [0, 0.6], [0, 1], clamp) : interpolate(p, [0.4, 1], [1, 0], clamp);
  return <AbsoluteFill style={{ scale: `${s}`, filter: `blur(${b}px)`, opacity: o }}>{children}</AbsoluteFill>;
};
export const zoomDesenfoque = (): TransitionPresentation<ZProps> => ({ component: ZoomDesenfoque, props: {} });

type Pres = TransitionPresentation<Record<string, unknown>>;
const CICLO: (() => Pres)[] = [
  () => zoomDesenfoque() as Pres,
  () => slide({ direction: "from-right" }) as Pres,
  () => zoomDesenfoque() as Pres,
  () => wipe({ direction: "from-left" }) as Pres,
  () => fade() as Pres,
];

/** Una escena por línea del guion. `trans` elige la transición de entrada; `fuga` agrega un light leak sutil. */
/** `lineas`: cuántas líneas del guion cubre la escena (por defecto 1), para escenas que siguen a través de varias líneas. */
export type EscenaV2 = { nodo: React.ReactNode; trans?: "zoom" | "slide" | "wipe" | "fade"; fuga?: boolean; lineas?: number };
const PRES: Record<NonNullable<EscenaV2["trans"]>, () => Pres> = {
  zoom: () => zoomDesenfoque() as Pres, slide: () => slide({ direction: "from-right" }) as Pres,
  wipe: () => wipe({ direction: "from-left" }) as Pres, fade: () => fade() as Pres,
};

/**
 * Encadena las escenas con @remotion/transitions sin mover los tiempos: cada escena empieza exactamente
 * al inicio de su línea (para que w() siga valiendo) y la transición ocupa sus primeros TRANS cuadros.
 * Cada escena va dentro de un Plano (Ken Burns + paneo + parallax), con whoosh y, si se pide, light leak.
 */
export const LineasV2: React.FC<{ t: Tiempos; escenas: EscenaV2[] }> = ({ t, escenas }) => {
  const total = Math.ceil(t.duracion * FPS);
  const desde = t.lineas.map((l) => Math.round(l.inicio * FPS));
  const items: React.ReactNode[] = [];
  const ini: number[] = [];
  escenas.reduce((li, e) => { ini.push(desde[li]); return li + (e.lineas ?? 1); }, 0);
  escenas.forEach((e, i) => {
    const ultimo = i === escenas.length - 1;
    const dur = (ultimo ? total : ini[i + 1]) - ini[i] + (ultimo ? 0 : TRANS);
    if (i > 0) {
      const pres = e.trans ? PRES[e.trans]() : CICLO[(i - 1) % CICLO.length]();
      items.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres} timing={linearTiming({ durationInFrames: TRANS, easing: inOut })} />);
    }
    items.push(
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={dur}>
        <Plano dur={dur} desde={ini[i]} dir={i % 2 ? -1 : 1}>{e.nodo}</Plano>
      </TransitionSeries.Sequence>,
    );
  });
  return (
    <>
      <TransitionSeries>{items}</TransitionSeries>
      {escenas.map((e, i) => i > 0 && (
        <Sequence key={`w${i}`} from={ini[i]} durationInFrames={30} layout="none"><Sfx at={0} s="whoosh" v={0.8} /></Sequence>
      ))}
      {escenas.map((e, i) => e.fuga && (
        <Sequence key={`l${i}`} from={Math.max(0, ini[i] - 8)} durationInFrames={30}>
          <AbsoluteFill style={{ opacity: 0.16, mixBlendMode: "screen" }}><LightLeak durationInFrames={30} seed={i * 7} hueShift={30} /></AbsoluteFill>
        </Sequence>
      ))}
    </>
  );
};

/** Intervalos en que habla la voz (en cuadros), para el ducking de la música. */
const mascaraVoz = (t: Tiempos, total: number) => {
  const m = new Float32Array(total);
  t.lineas.forEach((l) => l.palabras.forEach((w) => {
    for (let k = Math.max(0, Math.floor(w.inicio * FPS) - 3); k < Math.min(total, Math.ceil(w.fin * FPS) + 5); k++) m[k] = 1;
  }));
  const s = new Float32Array(total); let v = 0;            // suavizado (ataque rápido, salida lenta)
  for (let k = 0; k < total; k++) { v += (m[k] - v) * (m[k] > v ? 0.35 : 0.08); s[k] = v; }
  return s;
};

/** Arma un video v2: fondo 2.5D, escenas con transiciones, cabecera, Rayo v2, subtítulos karaoke, acabado y audio con ducking. */
export const VideoV2: React.FC<PropsVideoV2 & {
  tag: string; titulo: string; subtitulo: string; tema?: keyof typeof TEMAS; grado: Grado; expresion?: Expresion;
  Escenas: React.FC<{ t: Tiempos }>;
  /** Volumen de la música en los silencios; bajo la voz baja -19 dB. 0 = sin música. */
  musica?: number;
}> = ({ carpeta, tiempos, boca, tag, titulo, subtitulo, tema, grado, expresion = "normal", Escenas, musica = 0.22 }) => {
  const total = tiempos ? Math.ceil(tiempos.duracion * FPS) : 1;
  const voz = useMemo(() => (tiempos ? mascaraVoz(tiempos, total) : new Float32Array(1)), [tiempos, total]);
  if (!tiempos) return null;
  const ultima = tiempos.lineas[tiempos.lineas.length - 1];
  const cierre = Math.round(ultima.inicio * FPS);
  const duck = 10 ** (-19 / 20);
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b18" }}>
      <FondoV2 tema={TEMAS[tema ?? "noticia"]} />
      <Escenas t={tiempos} />
      <Cabecera tag={tag} titulo={titulo} subtitulo={subtitulo} ocultarDesde={cierre} />
      <RayoV2 boca={boca} cierre={cierre} expresion={expresion} />
      <SubtitulosV2 tiempos={tiempos} />
      <Acabado grado={grado} />
      <Audio src={staticFile(`${carpeta}/narracion.wav`)} />
      {musica > 0 && (
        <Audio src={staticFile("sfx/cama.wav")} loop
          volume={(f) => musica * (1 - (1 - duck) * (voz[Math.min(f, total - 1)] ?? 0)) * interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], clamp)} />
      )}
    </AbsoluteFill>
  );
};
