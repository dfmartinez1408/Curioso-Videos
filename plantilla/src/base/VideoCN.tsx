import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Cabecera } from "./Cabecera";
import { Fondo, TEMAS } from "./Fondo";
import { Rayo } from "./Rayo";
import { Sfx } from "./Sfx";
import { Subtitulos } from "./Subtitulos";
import { clamp, FPS, suave } from "./estilo";
import type { Tiempos } from "./tipos";

export type PropsVideo = { carpeta: string; tiempos: Tiempos | null; boca: number[] };

/** Sale con un fundido en los últimos cuadros de su escena. */
export const Escena: React.FC<{ dur: number; children: React.ReactNode; z?: number }> = ({ dur, children, z }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], clamp);
  // entra con un leve acercamiento, avanza con un empuje lento de cámara y sale alejándose
  const s = interpolate(f, [0, 12, dur - 8, dur], [1.05, 1, 1, 0.97], { ...clamp, easing: suave })
    * interpolate(f, [12, dur], [1, 1.025], clamp);
  return <AbsoluteFill style={{ opacity: a, zIndex: z, scale: `${s}` }}>{children}</AbsoluteFill>;
};

/** Zona central para gráficos (entre la cabecera y Rayo/subtítulos). */
export const Centro: React.FC<{ children: React.ReactNode; top?: number; bottom?: number; gap?: number }> = ({
  children, top = 340, bottom = 850, gap = 30,
}) => (
  <div style={{ position: "absolute", top, bottom, left: 0, right: 0, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

/** Arma un video: fondo, escenas por línea, cabecera, Rayo, subtítulos y la narración. */
export const VideoCN: React.FC<PropsVideo & {
  tag: string; titulo: string; subtitulo: string; tema?: keyof typeof TEMAS;
  Escenas: React.FC<{ t: Tiempos }>;
  ocultarCabeceraEnCierre?: boolean;
  /** Cama musical suave (public/sfx/cama.wav, de herramientas/musica.py) bajo la narración. */
  musica?: boolean;
}> = ({ carpeta, tiempos, boca, tag, titulo, subtitulo, tema, Escenas, ocultarCabeceraEnCierre = true, musica = false }) => {
  if (!tiempos) return null;
  const ultima = tiempos.lineas[tiempos.lineas.length - 1];
  const cierre = Math.round(ultima.inicio * FPS);
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b18" }}>
      <Fondo tema={TEMAS[tema ?? "noticia"]} particulas />
      <Escenas t={tiempos} />
      <Cabecera tag={tag} titulo={titulo} subtitulo={subtitulo} ocultarDesde={ocultarCabeceraEnCierre ? cierre : undefined} />
      <Rayo boca={boca} cierre={cierre} />
      <Subtitulos tiempos={tiempos} />
      <Audio src={staticFile(`${carpeta}/narracion.wav`)} />
      {musica && (
        <Audio src={staticFile("sfx/cama.wav")}
          volume={(f) => 0.14 * interpolate(f, [0, 20, tiempos.duracion * FPS - 45, tiempos.duracion * FPS], [0, 1, 1, 0], clamp)} />
      )}
    </AbsoluteFill>
  );
};

/** Una escena por línea: `<Linea t={t} i={3}>` va desde el inicio de la línea 3 hasta el de la línea `hasta` (o la siguiente). */
export const Linea: React.FC<{ t: Tiempos; i: number; hasta?: number; children: React.ReactNode; z?: number; sonido?: boolean }> = ({
  t, i, hasta, children, z, sonido = true,
}) => {
  const from = Math.round(t.lineas[i].inicio * FPS);
  const fin = hasta !== undefined && hasta < t.lineas.length ? t.lineas[hasta].inicio
    : hasta !== undefined ? t.duracion : (t.lineas[i + 1]?.inicio ?? t.duracion);
  const dur = Math.round(fin * FPS) - from;
  return (
    <Sequence from={from} durationInFrames={dur} layout="absolute-fill">
      <Escena dur={dur} z={z}>{children}</Escena>
      {sonido && i > 0 && <Sfx at={0} s="whoosh" />}
    </Sequence>
  );
};
