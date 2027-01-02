import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming, type TransitionPresentation } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../base/Sfx";
import { FPS, clamp, inOut } from "../base/estilo";
import type { Palabra, Tiempos } from "../base/tipos";
import { Plano } from "../v2/Camara";
import { zoomDesenfoque } from "../v2/VideoV2";
import { T, redonda, usePop } from "./Caricatura";

/**
 * Plantilla v3 "caricatura explicativa": planos ilustrados cada 2–3 s (no una escena por línea),
 * subtítulos arriba con tipografía redondeada, Rayo solo en la intro (esquina) y en el cierre.
 */
export const TRANS3 = 8;
type Pres = TransitionPresentation<Record<string, unknown>>;
const CICLO: (() => Pres)[] = [
  () => slide({ direction: "from-right" }) as Pres,
  () => zoomDesenfoque() as Pres,
  () => wipe({ direction: "from-left" }) as Pres,
  () => slide({ direction: "from-bottom" }) as Pres,
  () => zoomDesenfoque() as Pres,
];

/** Un plano: empieza en el cuadro absoluto `desde`. La escena recibe el cuadro local (0 = inicio del plano). */
export type PlanoV3 = { desde: number; nodo: React.ReactNode; trans?: "fade" | "slide" | "zoom" };

export const Planos: React.FC<{ total: number; planos: PlanoV3[] }> = ({ total, planos }) => {
  const items: React.ReactNode[] = [];
  planos.forEach((p, i) => {
    const ultimo = i === planos.length - 1;
    const dur = (ultimo ? total : planos[i + 1].desde) - p.desde + (ultimo ? 0 : TRANS3);
    if (i > 0) {
      const pres = p.trans === "fade" ? (fade() as Pres) : p.trans === "zoom" ? (zoomDesenfoque() as Pres) : p.trans === "slide" ? (slide({ direction: "from-right" }) as Pres) : CICLO[(i - 1) % CICLO.length]();
      items.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres} timing={linearTiming({ durationInFrames: TRANS3, easing: inOut })} />);
    }
    items.push(
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={dur}>
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Plano dur={dur} desde={p.desde} dir={i % 2 ? -1 : 1} zoom={0.07}>{p.nodo}</Plano>
        </AbsoluteFill>
      </TransitionSeries.Sequence>,
    );
  });
  return (
    <>
      <TransitionSeries>{items}</TransitionSeries>
      {planos.map((p, i) => i > 0 && (
        <Sequence key={`w${i}`} from={p.desde} durationInFrames={30} layout="none"><Sfx at={0} s="whoosh" v={0.6} /></Sequence>
      ))}
    </>
  );
};

// ---------- subtítulos arriba (2–5 palabras, palabra activa en recuadro) ----------
type Bloque = { palabras: Palabra[]; inicio: number; fin: number };
const bloques = (t: Tiempos): Bloque[] => {
  const out: Bloque[] = [];
  t.lineas.forEach((l, li) => {
    let cur: Palabra[] = [];
    const cierra = () => { if (cur.length) out.push({ palabras: cur, inicio: cur[0].inicio, fin: 0 }); cur = []; };
    l.palabras.forEach((w, k) => {
      const largo = cur.map((p) => p.texto).join(" ").length + w.texto.length;
      if (cur.length >= 4 || largo > 20) cierra();
      cur.push(w);
      // corta después de una pausa larga (fin de frase) si ya hay 2+ palabras
      const sig = l.palabras[k + 1];
      if (sig && sig.inicio - w.fin > 0.25 && cur.length >= 2) cierra();
    });
    cierra();
    const sigL = t.lineas[li + 1]?.inicio ?? t.duracion;
    out.forEach((b, i) => { if (!b.fin) b.fin = out[i + 1]?.inicio ?? sigL; });
    out[out.length - 1].fin = Math.min(sigL, l.fin + 0.4);
  });
  return out;
};

export const SubtitulosV3: React.FC<{ tiempos: Tiempos; y?: number; hasta?: number }> = ({ tiempos, y = 250, hasta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const bs = bloques(tiempos);
  const b = bs.find((x) => t >= x.inicio && t < x.fin);
  const s = usePop(b ? Math.round(b.inicio * fps) : 0, 260);
  if (!b || (hasta !== undefined && f >= hasta)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: y, left: 40, right: 40, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 14px", scale: `${0.8 + 0.2 * s}` }}>
        {b.palabras.map((w, i) => {
          const fin = b.palabras[i + 1]?.inicio ?? b.fin;
          const activa = t >= w.inicio && t < fin;
          return (
            <span key={i} style={{ fontFamily: redonda, fontWeight: 700, fontSize: 84, lineHeight: 1.15, padding: "0 16px", borderRadius: 18,
              color: activa ? T : "#fff", background: activa ? "#ffd23c" : "transparent", border: activa ? `5px solid ${T}` : "5px solid transparent",
              WebkitTextStroke: activa ? "0px" : `10px ${T}`, paintOrder: "stroke", textShadow: activa ? "none" : `0 6px 0 ${T}`,
              scale: activa ? "1.06" : "1", boxShadow: activa ? `0 7px 0 ${T}` : "none" }}>
              {w.texto}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Rayo (mismo estilo plano): intro en esquina y cierre grande ----------
export const RayoV3: React.FC<{ boca: number[]; introHasta: number; cierre: number }> = ({ boca, introHasta, cierre }) => {
  const f = useCurrentFrame();
  const m = Math.min(3, boca[Math.min(f, boca.length - 1)] ?? 0);
  const parpa = f % 110 < 4 ? 1 : 0;
  const pI = usePop(0);
  const pC = usePop(cierre);
  const intro = f < introHasta + 10;
  const enCierre = f >= cierre;
  if (!intro && !enCierre) return null;
  const salida = interpolate(f, [introHasta - 4, introHasta + 8], [1, 0], clamp);
  const s = intro ? 300 * pI * salida : 620 * pC;
  const x = intro ? 880 : 540, y = intro ? 1560 : 1000;
  const flota = Math.sin(f / 16) * 6;
  return (
    <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2 + flota, width: s, height: s, borderRadius: "50%", border: `${Math.max(4, s / 50)}px solid ${T}`, overflow: "hidden",
      boxShadow: `0 ${s / 30}px 0 ${T}`, background: "#ffd23c" }}>
      <Img src={staticFile(`rayo2/normal_m${m}_b${parpa}.svg`)} style={{ width: "100%", height: "100%", rotate: `${Math.sin(f / 21) * 2.5}deg` }} />
    </div>
  );
};

export type PropsVideoV3 = { carpeta: string; tiempos: Tiempos | null; boca: number[] };

export const VideoV3: React.FC<PropsVideoV3 & { Escenas: React.FC<{ t: Tiempos }>; musica?: number }> = ({ carpeta, tiempos, boca, Escenas, musica = 0 }) => {
  if (!tiempos) return null;
  const total = Math.ceil(tiempos.duracion * FPS);
  const cierre = Math.round(tiempos.lineas[tiempos.lineas.length - 1].inicio * FPS);
  const intro = Math.round(tiempos.lineas[1].inicio * FPS);
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b2050" }}>
      <Escenas t={tiempos} />
      <RayoV3 boca={boca} introHasta={intro} cierre={cierre} />
      <SubtitulosV3 tiempos={tiempos} />
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: redonda, fontWeight: 700, fontSize: 30, color: "#fff",
        WebkitTextStroke: `6px ${T}`, paintOrder: "stroke", opacity: 0.85 }}>CURIOSO NATURAL</div>
      <Audio src={staticFile(`${carpeta}/narracion.wav`)} />
      {musica > 0 && <Audio src={staticFile("sfx/cama.wav")} loop volume={(f) => musica * 0.12 * interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], clamp)} />}
    </AbsoluteFill>
  );
};
