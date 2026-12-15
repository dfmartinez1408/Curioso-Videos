import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, bebas, clamp, entra, inter } from "./estilo";

/** Etiqueta, título del video, barra de progreso arriba y marca abajo. */
export const Cabecera: React.FC<{ tag: string; titulo: string; subtitulo: string; ocultarDesde?: number }> = ({
  tag, titulo, subtitulo, ocultarDesde,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const a = entra(f, 2, 16);
  const fuera = ocultarDesde ? interpolate(f, [ocultarDesde, ocultarDesde + 10], [1, 0], clamp) : 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, height: 360, background: "linear-gradient(rgba(5,8,18,0.92), rgba(5,8,18,0))" }} />
      <div style={{ position: "absolute", top: 0, left: 0, height: 10, width: `${(f / durationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${C.oroOsc}, ${C.oro})`, boxShadow: `0 0 18px ${C.oro}` }} />
      <div style={{ opacity: a * fuera, translate: `0px ${(1 - a) * -30}px` }}>
        <div style={{ position: "absolute", top: 92, left: 80, display: "flex", alignItems: "center", gap: 14,
          fontFamily: inter, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: C.oro }}>
          <div style={{ width: 6, height: 34, background: C.oro, borderRadius: 3 }} />
          {tag.toUpperCase()}
        </div>
        <div style={{ position: "absolute", top: 136, width: "100%", textAlign: "center", fontFamily: bebas,
          fontSize: 96, color: C.blanco, letterSpacing: 1, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>
          {titulo}
        </div>
        <div style={{ position: "absolute", top: 240, left: "50%", translate: "-50% 0", height: 5,
          width: interpolate(f, [6, 26], [0, 520], clamp), background: C.oro, borderRadius: 3 }} />
        <div style={{ position: "absolute", top: 258, width: "100%", textAlign: "center", fontFamily: inter,
          fontWeight: 700, fontSize: 32, color: C.gris, letterSpacing: 2 }}>
          {subtitulo.toUpperCase()}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 70, left: 80, display: "flex", alignItems: "center", gap: 12,
        fontFamily: inter, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: "rgba(255,255,255,0.75)" }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: C.oro }} /> CURIOSO NATURAL
      </div>
    </AbsoluteFill>
  );
};
