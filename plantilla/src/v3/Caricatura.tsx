/**
 * Estilo "caricatura explicativa" (v3): ilustración vectorial plana 2D, contorno oscuro grueso,
 * sombras planas de un tono. Todo dibujado en SVG aquí (sin recursos de terceros).
 */
import { loadFont } from "@remotion/fonts";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { useMemo } from "react";
import { interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import geoMO from "../geo/medio_oriente.json";

export const redonda = "Fredoka";
loadFont({ family: redonda, url: staticFile("fonts/fredoka-latin.woff2"), weight: "700" });
loadFont({ family: redonda, url: staticFile("fonts/fredoka-latin-ext.woff2"), weight: "700",
  unicodeRange: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1E00-1E9F, U+20A0-20C0, U+2C60-2C7F, U+A720-A7FF" });

/** Tinta del contorno y su grosor. */
export const T = "#1d1b2e";
export const G = 5;
export const K = {
  piel1: "#f3c9a3", piel2: "#c98b5e", piel3: "#8d5a3b",
  rojo: "#e94b4b", azul: "#3b7fd9", verde: "#35b36b", amarillo: "#ffc93c", naranja: "#ff8a3d", morado: "#7b5cd6",
  madera: "#c98a4b", maderaOsc: "#8f5a2b", gris: "#8e98ad", crema: "#fff6e3",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Entrada con "pop" (escala con rebote). */
export const usePop = (at: number, rigidez = 180) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping: 9, stiffness: rigidez, mass: 0.6 } });
};

export const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; origen?: string; style?: React.CSSProperties }> = ({ at, x, y, children, origen = "50% 100%", style }) => {
  const s = usePop(at);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: `${s}`, opacity: s > 0.02 ? 1 : 0, transformOrigin: origen, ...style }}>{children}</div>
  );
};

// ---------------- Fondos ----------------

const CIELOS = {
  atardecer: ["#4b2a7b", "#b64a8f", "#ff8a5c", "#ffc46b"],
  noche: ["#141a3d", "#2f2763", "#7a3f7f", "#d0687a"],
  dia: ["#5fb8ff", "#8fd0ff", "#c6e9ff", "#eaf7ff"],
  gris: ["#4d5a78", "#6f7c98", "#9aa5bd", "#c4ccdb"],
};
export type TipoCielo = keyof typeof CIELOS;

export const Cielo: React.FC<{ tipo?: TipoCielo; sol?: boolean; estrellas?: boolean }> = ({ tipo = "atardecer", sol = false, estrellas = false }) => {
  const f = useCurrentFrame();
  const c = CIELOS[tipo];
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 38%, ${c[2]} 72%, ${c[3]} 100%)` }}>
      {estrellas && Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`ex${i}`) * 1080, top: random(`ey${i}`) * 900, width: 6, height: 6, borderRadius: 3, background: "#fff",
          opacity: 0.4 + 0.5 * Math.abs(Math.sin(f / 20 + i)) }} />
      ))}
      {sol && <div style={{ position: "absolute", left: 640, top: 980, width: 300, height: 300, borderRadius: 150, background: "#ffe08a", boxShadow: "0 0 120px #ffd06a" }} />}
    </div>
  );
};

export const Nube: React.FC<{ x: number; y: number; s?: number; vel?: number; color?: string }> = ({ x, y, s = 1, vel = 0.4, color = "#ffffff" }) => {
  const f = useCurrentFrame();
  const xx = ((x + f * vel + 300) % 1500) - 300;
  return (
    <svg width={260 * s} height={120 * s} viewBox="0 0 260 120" style={{ position: "absolute", left: xx, top: y, overflow: "visible" }}>
      <path d="M40 100 Q10 100 14 76 Q18 52 48 56 Q54 22 92 24 Q116 0 150 18 Q182 8 196 40 Q236 38 240 70 Q246 100 212 100 Z" fill={color} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M40 100 Q30 92 40 86 L212 86 Q228 92 212 100 Z" fill="#000" opacity=".08" />
    </svg>
  );
};

/** Skyline genérico (rascacielos, minaretes, cúpulas, palmeras) con ventanas iluminadas. */
export const Skyline: React.FC<{ y?: number; color?: string; tipo?: "moderno" | "oriente" }> = ({ y = 1380, color = "#3a2f63", tipo = "oriente" }) => {
  const edificios = tipo === "oriente"
    ? [[0, 240, 160], [130, 180, 260], [280, 140, 200], [400, 200, 330], [560, 160, 220], [700, 220, 300], [880, 200, 240]]
    : [[0, 200, 300], [170, 150, 420], [300, 180, 260], [460, 140, 520], [590, 190, 340], [760, 160, 460], [900, 180, 300]];
  return (
    <svg width={1080} height={700} viewBox="0 0 1080 700" style={{ position: "absolute", left: 0, top: y - 500 }}>
      {edificios.map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={560 - h} width={w} height={h + 200} fill={color} stroke={T} strokeWidth={G} />
          {Array.from({ length: Math.floor(h / 50) * Math.floor(w / 40) }, (_, k) => {
            const cols = Math.floor(w / 40);
            const cx = x + 14 + (k % cols) * 40, cy = 580 - h + Math.floor(k / cols) * 50;
            return random(`v${i}-${k}`) > 0.45 ? <rect key={k} x={cx} y={cy} width={16} height={22} rx={3} fill="#ffd77a" /> : null;
          })}
        </g>
      ))}
      {tipo === "oriente" && (
        <>
          <path d="M330 560 L330 300 Q345 270 360 300 L360 560 Z" fill={color} stroke={T} strokeWidth={G} />
          <path d="M345 240 L345 270" stroke={T} strokeWidth={G} />
          <path d="M600 420 Q660 320 720 420 Z" fill={color} stroke={T} strokeWidth={G} />
          <path d="M960 560 L960 330 Q972 305 984 330 L984 560 Z" fill={color} stroke={T} strokeWidth={G} />
          {[[70, 470], [1020, 480]].map(([px, py], i) => (
            <g key={i} transform={`translate(${px} ${py})`}>
              <path d="M0 90 Q4 40 0 0" stroke={T} strokeWidth={10} fill="none" />
              <path d="M0 0 Q-40 -10 -60 20 M0 0 Q40 -10 60 20 M0 0 Q-20 -30 -50 -30 M0 0 Q20 -30 50 -30" stroke="#2f7a4a" strokeWidth={12} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
};

export const Montanas: React.FC<{ y?: number; color?: string }> = ({ y = 1300, color = "#8a5aa8" }) => (
  <svg width={1080} height={500} viewBox="0 0 1080 500" style={{ position: "absolute", left: 0, top: y }}>
    <path d="M-20 500 L-20 220 Q120 60 260 200 Q380 80 520 190 Q680 40 820 180 Q940 90 1100 200 L1100 500 Z" fill={color} stroke={T} strokeWidth={G} />
    <path d="M-20 500 L-20 330 Q200 250 420 320 Q640 240 860 310 Q980 280 1100 320 L1100 500 Z" fill="#000" opacity=".12" />
  </svg>
);

export const Suelo: React.FC<{ y?: number; color?: string }> = ({ y = 1500, color = "#e3b56b" }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, bottom: 0, background: color, borderTop: `${G}px solid ${T}` }} />
);

// ---------------- Personajes genéricos ----------------

export type Expresion = "preocupado" | "susto" | "serio" | "duda" | "neutro";

/**
 * Personaje genérico inventado (cabeza grande, ojos grandes). No representa a ninguna persona real.
 * `brazo` 0..1 levanta el brazo derecho; `cabeza` gira (grados); `salto` en px.
 */
export const Personaje: React.FC<{
  x: number; y: number; s?: number; piel?: string; ropa?: string; gorro?: "gorra" | "pelo" | "traje" | "ninguno"; gorroColor?: string;
  expresion?: Expresion; brazo?: number; cabeza?: number; salto?: number; corbata?: string; semilla?: string; espejo?: boolean;
}> = ({ x, y, s = 1, piel = K.piel1, ropa = K.azul, gorro = "gorra", gorroColor = K.rojo, expresion = "neutro", brazo = 0, cabeza = 0, salto = 0, corbata, semilla = "p", espejo = false }) => {
  const f = useCurrentFrame();
  const parpa = [0, 1, 2].some((k) => { const p = Math.floor(random(`${semilla}${k}`) * 60) + k * 95; return (f % 280) >= p && (f % 280) < p + 4; });
  const ojoY = parpa ? 0.12 : 1;
  const br = {
    preocupado: ["M62 66 L88 58", "M112 58 L138 66"],
    susto: ["M62 52 Q75 44 88 50", "M112 50 Q125 44 138 52"],
    serio: ["M62 60 L88 64", "M112 64 L138 60"],
    duda: ["M62 62 L88 62", "M112 52 Q125 46 138 54"],
    neutro: ["M64 58 Q75 54 86 58", "M114 58 Q125 54 136 58"],
  }[expresion];
  const boca = {
    preocupado: <path d="M84 128 Q92 120 100 126 Q108 132 116 124" stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />,
    susto: <ellipse cx="100" cy="128" rx="11" ry="14" fill="#5a1f2b" stroke={T} strokeWidth={5} />,
    serio: <path d="M86 128 L114 128" stroke={T} strokeWidth={5} strokeLinecap="round" />,
    duda: <path d="M88 130 Q102 124 116 122" stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />,
    neutro: <path d="M86 124 Q100 134 114 124" stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />,
  }[expresion];
  const ang = -20 - brazo * 130;
  return (
    <svg width={200 * s} height={320 * s} viewBox="0 0 200 320" style={{ position: "absolute", left: x - 100 * s, top: y - 320 * s - salto, overflow: "visible", scale: espejo ? "-1 1" : undefined }}>
      <ellipse cx="100" cy="316" rx={60 - salto * 0.1} ry="8" fill="#000" opacity=".18" transform={`translate(0 ${salto / s})`} />
      {/* piernas */}
      <rect x="72" y="250" width="22" height="58" rx="8" fill="#3a3f55" stroke={T} strokeWidth={G} />
      <rect x="106" y="250" width="22" height="58" rx="8" fill="#3a3f55" stroke={T} strokeWidth={G} />
      {/* brazo izquierdo (quieto) */}
      <path d="M58 186 Q40 220 46 250" stroke={T} strokeWidth={24} strokeLinecap="round" fill="none" />
      <path d="M58 186 Q40 220 46 250" stroke={ropa} strokeWidth={14} strokeLinecap="round" fill="none" />
      <circle cx="46" cy="254" r="11" fill={piel} stroke={T} strokeWidth={G} />
      {/* torso */}
      <path d="M52 180 Q52 160 100 160 Q148 160 148 180 L150 262 L50 262 Z" fill={ropa} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M52 230 L150 230 L150 262 L50 262 Z" fill="#000" opacity=".12" />
      {gorro === "traje" && (
        <>
          <path d="M86 162 L100 196 L114 162" fill="#fff" stroke={T} strokeWidth={4} />
          <path d="M96 172 L104 172 L108 222 L100 232 L92 222 Z" fill={corbata ?? K.rojo} stroke={T} strokeWidth={4} />
        </>
      )}
      {/* brazo derecho (se levanta) */}
      <g transform={`rotate(${ang} 142 186)`}>
        <path d="M142 186 L142 246" stroke={T} strokeWidth={24} strokeLinecap="round" />
        <path d="M142 186 L142 246" stroke={ropa} strokeWidth={14} strokeLinecap="round" />
        <circle cx="142" cy="252" r="11" fill={piel} stroke={T} strokeWidth={G} />
      </g>
      {/* cabeza */}
      <g transform={`rotate(${cabeza} 100 150)`}>
        <rect x="88" y="140" width="24" height="26" fill={piel} stroke={T} strokeWidth={G} />
        <circle cx="100" cy="92" r="62" fill={piel} stroke={T} strokeWidth={G} />
        <path d="M50 120 Q100 160 150 120 Q140 150 100 154 Q60 150 50 120 Z" fill="#000" opacity=".08" />
        <circle cx="38" cy="96" r="12" fill={piel} stroke={T} strokeWidth={G} />
        <circle cx="162" cy="96" r="12" fill={piel} stroke={T} strokeWidth={G} />
        {[75, 125].map((cx) => (
          <g key={cx} transform={`translate(${cx} 88) scale(1 ${ojoY}) translate(${-cx} -88)`}>
            <ellipse cx={cx} cy="88" rx="15" ry="18" fill="#fff" stroke={T} strokeWidth={4} />
            <circle cx={cx + (expresion === "duda" ? 4 : 0)} cy={expresion === "susto" ? 86 : 90} r="8" fill={T} />
            <circle cx={cx + 3} cy="86" r="2.6" fill="#fff" />
          </g>
        ))}
        <path d={br[0]} stroke={T} strokeWidth={6} strokeLinecap="round" fill="none" />
        <path d={br[1]} stroke={T} strokeWidth={6} strokeLinecap="round" fill="none" />
        <circle cx="62" cy="114" r="8" fill="#ff8f8f" opacity=".45" />
        <circle cx="138" cy="114" r="8" fill="#ff8f8f" opacity=".45" />
        {boca}
        {gorro === "gorra" && (
          <>
            <path d="M40 74 Q42 22 100 24 Q158 22 160 74 Z" fill={gorroColor} stroke={T} strokeWidth={G} strokeLinejoin="round" />
            <path d="M140 66 Q186 62 196 76 Q176 82 140 78 Z" fill={gorroColor} stroke={T} strokeWidth={G} strokeLinejoin="round" />
            <circle cx="100" cy="26" r="6" fill={gorroColor} stroke={T} strokeWidth={4} />
          </>
        )}
        {(gorro === "pelo" || gorro === "traje") && (
          <path d="M40 80 Q36 26 100 28 Q166 26 160 80 Q150 50 120 52 Q100 40 80 52 Q50 50 40 80 Z" fill={gorroColor} stroke={T} strokeWidth={G} strokeLinejoin="round" />
        )}
      </g>
    </svg>
  );
};

// ---------------- Objetos ----------------

type Pais = "USA" | "IRN" | "ISR";

/** Contenido de la bandera en un rectángulo de 150×100 (diseños simplificados). */
const PanoBandera: React.FC<{ pais: Pais }> = ({ pais }) => {
  if (pais === "USA") return (
    <g>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x="0" y={i * 14.3 * 1} width="150" height="7.15" fill="#d8333b" />)}
      <rect x="0" y="0" width="150" height="100" fill="none" />
      {Array.from({ length: 6 }, (_, i) => <rect key={`b${i}`} x="0" y={7.15 + i * 14.3} width="150" height="7.15" fill="#fff" />)}
      <rect x="0" y="0" width="64" height="54" fill="#2c4a9a" />
      {Array.from({ length: 12 }, (_, i) => <circle key={`s${i}`} cx={9 + (i % 4) * 15} cy={10 + Math.floor(i / 4) * 16} r="3.2" fill="#fff" />)}
    </g>
  );
  if (pais === "IRN") return (
    <g>
      <rect x="0" y="0" width="150" height="33.3" fill="#239f40" />
      <rect x="0" y="33.3" width="150" height="33.4" fill="#fff" />
      <rect x="0" y="66.7" width="150" height="33.3" fill="#da0000" />
      <path d="M75 38 Q66 48 70 60 M75 38 Q84 48 80 60 M75 36 L75 62" stroke="#da0000" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <rect x="0" y="0" width="150" height="100" fill="#fff" />
      <rect x="0" y="10" width="150" height="12" fill="#1f4fbf" />
      <rect x="0" y="78" width="150" height="12" fill="#1f4fbf" />
      <path d="M75 32 L88 55 L62 55 Z M75 68 L62 45 L88 45 Z" fill="none" stroke="#1f4fbf" strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
};

/** Bandera en mástil que ondea (franjas verticales desplazadas con una onda). */
export const BanderaMastil: React.FC<{ pais: Pais; x: number; y: number; s?: number; mastil?: number; fase?: number }> = ({ pais, x, y, s = 1, mastil = 260, fase = 0 }) => {
  const f = useCurrentFrame();
  const N = 15;
  const id = `bm-${pais}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <svg width={200 * s} height={(mastil + 30) * s} viewBox={`0 0 200 ${mastil + 30}`} style={{ position: "absolute", left: x - 10 * s, top: y - (mastil + 20) * s, overflow: "visible" }}>
      <rect x="4" y="4" width="12" height={mastil} rx="5" fill="#c9ced8" stroke={T} strokeWidth={G} />
      <circle cx="10" cy="6" r="9" fill={K.amarillo} stroke={T} strokeWidth={4} />
      <defs>{Array.from({ length: N }, (_, i) => <clipPath key={i} id={`${id}-${i}`}><rect x={i * (150 / N) - 0.6} y="-10" width={150 / N + 1.2} height="130" /></clipPath>)}</defs>
      <g transform="translate(16 14)">
        {Array.from({ length: N }, (_, i) => {
          const dy = Math.sin(f / 6 - i * 0.55 + fase) * (i / N) * 9;
          const sombra = 0.12 * (1 + Math.sin(f / 6 - i * 0.55 + fase - 1.2));
          return (
            <g key={i} clipPath={`url(#${id}-${i})`} transform={`translate(0 ${dy})`}>
              <PanoBandera pais={pais} />
              <rect x="0" y="0" width="150" height="100" fill="#000" opacity={sombra} />
            </g>
          );
        })}
        <path d={`M0 0 ${Array.from({ length: N + 1 }, (_, i) => `L${i * (150 / N)} ${Math.sin(f / 6 - i * 0.55 + fase) * (i / N) * 9}`).join(" ")}
          ${Array.from({ length: N + 1 }, (_, j) => { const i = N - j; return `L${i * (150 / N)} ${100 + Math.sin(f / 6 - i * 0.55 + fase) * (i / N) * 9}`; }).join(" ")} Z`}
          fill="none" stroke={T} strokeWidth={G} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** Banderita plana pequeña (para aviones, atriles, íconos). */
export const Banderita: React.FC<{ pais: Pais; w?: number }> = ({ pais, w = 60 }) => (
  <svg width={w} height={w * 0.667} viewBox="-3 -3 156 106">
    <PanoBandera pais={pais} />
    <rect x="0" y="0" width="150" height="100" fill="none" stroke={T} strokeWidth={6} />
  </svg>
);

export const Avion: React.FC<{ x: number; y: number; s?: number; pais?: Pais; ang?: number; color?: string; estela?: boolean }> = ({ x, y, s = 1, pais, ang = 0, color = "#cfd6e4", estela = true }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${ang}deg`, width: 260 * s, height: 120 * s }}>
    {estela && <div style={{ position: "absolute", right: 200 * s, top: 52 * s, width: 420 * s, height: 14 * s, borderRadius: 10, background: "linear-gradient(90deg, transparent, #ffffffcc)" }} />}
    <svg width={260 * s} height={120 * s} viewBox="0 0 260 120" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M30 60 Q30 44 60 44 L210 48 Q250 52 252 60 Q250 68 210 72 L60 76 Q30 76 30 60 Z" fill={color} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M110 50 L70 6 L96 6 L150 50 Z" fill={color} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M110 70 L70 114 L96 114 L150 70 Z" fill={color} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M40 48 L22 22 L42 22 L64 46 Z" fill={color} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M212 52 Q236 54 240 60 L212 60 Z" fill="#6ec3ff" stroke={T} strokeWidth={4} />
      <path d="M60 68 L210 66" stroke="#000" strokeWidth="6" opacity=".12" />
    </svg>
    {pais && <div style={{ position: "absolute", left: 92 * s, top: 38 * s }}><Banderita pais={pais} w={50 * s} /></div>}
  </div>
);

export const Misil: React.FC<{ x: number; y: number; s?: number; ang?: number }> = ({ x, y, s = 1, ang = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${ang}deg`, width: 200 * s, height: 60 * s }}>
      <div style={{ position: "absolute", right: 150 * s, top: 18 * s, width: 380 * s, height: 24 * s, borderRadius: 12, background: "linear-gradient(90deg, transparent, #e8e8ef)" }} />
      <svg width={200 * s} height={60 * s} viewBox="0 0 200 60" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M40 30 L${14 - (f % 4) * 3} ${22} L${8 - (f % 3) * 3} 30 L${14 - (f % 4) * 3} 38 Z`} fill={K.amarillo} stroke={T} strokeWidth={4} />
        <path d="M40 18 L150 18 Q190 22 194 30 Q190 38 150 42 L40 42 Z" fill="#e6e9f0" stroke={T} strokeWidth={G} strokeLinejoin="round" />
        <path d="M150 18 Q190 22 194 30 Q190 38 150 42 Z" fill={K.rojo} stroke={T} strokeWidth={G} strokeLinejoin="round" />
        <path d="M44 18 L30 4 L62 18 Z M44 42 L30 56 L62 42 Z" fill={K.rojo} stroke={T} strokeWidth={4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const Dron: React.FC<{ x: number; y: number; s?: number; ang?: number }> = ({ x, y, s = 1, ang = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${ang}deg` }}>
    <svg width={180 * s} height={90 * s} viewBox="0 0 180 90" style={{ overflow: "visible" }}>
      <path d="M90 20 L168 60 L150 66 L90 46 L30 66 L12 60 Z" fill="#9aa3b5" stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <ellipse cx="90" cy="40" rx="20" ry="30" fill="#c4cad6" stroke={T} strokeWidth={G} />
      <circle cx="90" cy="30" r="7" fill="#3a3f55" />
    </svg>
  </div>
);

/** Explosión caricaturesca: nube gris que rebota (sin fuego realista). */
export const Puf: React.FC<{ x: number; y: number; at: number; s?: number }> = ({ x, y, at, s = 1 }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 220);
  const sale = interpolate(f, [at + 40, at + 60], [1, 0], clamp);
  if (f < at) return null;
  return (
    <svg width={220 * s} height={200 * s} viewBox="0 0 220 200" style={{ position: "absolute", left: x - 110 * s, top: y - 100 * s, scale: `${p}`, opacity: sale, overflow: "visible" }}>
      <path d="M50 150 Q14 150 20 118 Q10 86 44 80 Q44 40 86 46 Q104 14 138 34 Q176 26 178 64 Q212 76 200 110 Q212 146 172 150 Q150 176 116 160 Q84 178 50 150 Z" fill="#b9bfcc" stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M70 120 Q60 96 84 92 Q92 70 118 80 Q144 76 146 100 Q160 116 140 126 Q120 140 96 132 Q76 136 70 120 Z" fill="#dfe3ea" />
      {[[30, 40], [190, 30], [200, 170], [20, 180]].map(([cx, cy], i) => (
        <path key={i} d={`M${cx} ${cy} l8 -14 l8 14 l14 4 l-12 8 l2 14 l-12 -8 l-12 8 l2 -14 l-12 -8 z`} fill={K.amarillo} stroke={T} strokeWidth={3} transform={`scale(${0.6}) translate(${cx * 0.6} ${cy * 0.6})`} />
      ))}
    </svg>
  );
};

/** Globo de diálogo con ícono dentro. Tamaño fijo (para que todos los lados tengan el mismo). */
export const Globo: React.FC<{ x: number; y: number; at: number; cola?: "izq" | "der"; children: React.ReactNode; ancho?: number; alto?: number }> = ({ x, y, at, cola = "izq", children, ancho = 420, alto = 300 }) => {
  const p = usePop(at);
  const cx = cola === "izq" ? ancho * 0.25 : ancho * 0.75;
  return (
    <div style={{ position: "absolute", left: x - ancho / 2, top: y - alto / 2, width: ancho, height: alto + 60, scale: `${p}`, opacity: p > 0.02 ? 1 : 0, transformOrigin: `${cx / ancho * 100}% 100%` }}>
      <svg width={ancho} height={alto + 60} viewBox={`0 0 ${ancho} ${alto + 60}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x="6" y="6" width={ancho - 12} height={alto - 12} rx="60" fill="#000" opacity=".15" transform="translate(10 10)" />
        <path d={`M${cx - 30} ${alto - 8} L${cx + (cola === "izq" ? -40 : 40)} ${alto + 50} L${cx + 30} ${alto - 8} Z`} fill="#fff" stroke={T} strokeWidth={G} strokeLinejoin="round" />
        <rect x="6" y="6" width={ancho - 12} height={alto - 12} rx="60" fill="#fff" stroke={T} strokeWidth={G} />
        <path d={`M${cx - 26} ${alto - 10} L${cx + 26} ${alto - 10}`} stroke="#fff" strokeWidth={10} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: ancho, height: alto, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>{children}</div>
    </div>
  );
};

export const Diana: React.FC<{ s?: number }> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[46, 34, 22, 10].map((r, i) => <circle key={r} cx="50" cy="50" r={r} fill={i % 2 ? "#fff" : K.rojo} stroke={T} strokeWidth={4} />)}
  </svg>
);

export const Atomo: React.FC<{ s?: number; color?: string }> = ({ s = 150, color = K.azul }) => {
  const f = useCurrentFrame();
  return (
    <svg width={s} height={s} viewBox="0 0 100 100">
      {[0, 60, 120].map((a) => <ellipse key={a} cx="50" cy="50" rx="44" ry="16" fill="none" stroke={T} strokeWidth={8} transform={`rotate(${a + f} 50 50)`} />)}
      {[0, 60, 120].map((a) => <ellipse key={`c${a}`} cx="50" cy="50" rx="44" ry="16" fill="none" stroke={color} strokeWidth={3.5} transform={`rotate(${a + f} 50 50)`} />)}
      <circle cx="50" cy="50" r="10" fill={K.amarillo} stroke={T} strokeWidth={4} />
    </svg>
  );
};

export const Bomba: React.FC<{ s?: number }> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="46" cy="58" r="34" fill="#3a3f55" stroke={T} strokeWidth={5} />
    <circle cx="34" cy="46" r="8" fill="#fff" opacity=".35" />
    <rect x="58" y="18" width="18" height="16" rx="3" transform="rotate(40 67 26)" fill="#6b7186" stroke={T} strokeWidth={4} />
    <path d="M74 20 Q82 8 92 12" stroke={T} strokeWidth={4} fill="none" />
    <path d="M40 60 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" fill="none" stroke={K.amarillo} strokeWidth={4} />
    <circle cx="40" cy="60" r="3" fill={K.amarillo} />
  </svg>
);

/** Tachado rojo que se dibuja (dos trazos en X, o una diagonal). */
export const Tache: React.FC<{ at: number; s?: number; tipo?: "x" | "diagonal" }> = ({ at, s = 200, tipo = "diagonal" }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 8], [0, 1], clamp);
  const b = interpolate(f, [at + 6, at + 14], [0, 1], clamp);
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, margin: "auto", overflow: "visible" }}>
      {tipo === "diagonal" ? (
        <>
          <circle cx="50" cy="50" r="44" fill="none" stroke={K.rojo} strokeWidth="10" strokeDasharray="277" strokeDashoffset={277 * (1 - a)} />
          <path d="M19 81 L81 19" stroke={K.rojo} strokeWidth="10" strokeLinecap="round" strokeDasharray="88" strokeDashoffset={88 * (1 - b)} />
        </>
      ) : (
        <>
          <path d="M14 14 L86 86" stroke={K.rojo} strokeWidth="12" strokeLinecap="round" strokeDasharray="102" strokeDashoffset={102 * (1 - a)} />
          <path d="M86 14 L14 86" stroke={K.rojo} strokeWidth="12" strokeLinecap="round" strokeDasharray="102" strokeDashoffset={102 * (1 - b)} />
        </>
      )}
    </svg>
  );
};

/** Cartel de madera con texto; `grieta` 0..1 lo agrieta y lo inclina. */
export const CartelMadera: React.FC<{ texto: string; ancho?: number; grieta?: number; tam?: number }> = ({ texto, ancho = 460, grieta = 0, tam = 80 }) => (
  <div style={{ position: "relative", width: ancho, rotate: `${grieta * -8}deg` }}>
    <svg width={ancho} height={300} viewBox={`0 0 ${ancho} 300`} style={{ display: "block", overflow: "visible" }}>
      <rect x={ancho / 2 - 16} y="120" width="32" height="180" fill={K.maderaOsc} stroke={T} strokeWidth={G} />
      <rect x="10" y="10" width={ancho - 20} height="140" rx="14" fill={K.madera} stroke={T} strokeWidth={G} />
      <path d={`M30 60 L${ancho - 30} 56 M30 104 L${ancho - 60} 108`} stroke={K.maderaOsc} strokeWidth="4" opacity=".6" />
      {[30, ancho - 30].map((cx) => <circle key={cx} cx={cx} cy="34" r="6" fill={T} />)}
      {grieta > 0 && (
        <path d={`M${ancho * 0.52} 12 L${ancho * 0.47} 50 L${ancho * 0.56} 80 L${ancho * 0.49} 112 L${ancho * 0.54} 148`} fill="none" stroke={T} strokeWidth={7} strokeLinejoin="round"
          strokeDasharray="170" strokeDashoffset={170 * (1 - Math.min(1, grieta * 1.4))} />
      )}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 10, height: 140, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: redonda, fontWeight: 700, fontSize: tam, color: "#fff", WebkitTextStroke: `3px ${T}`, paintOrder: "stroke", textShadow: `0 5px 0 ${T}` }}>{texto}</div>
  </div>
);

/** Pizarra de caricatura con líneas de texto. */
export const Pizarra: React.FC<{ children: React.ReactNode; ancho?: number; alto?: number }> = ({ children, ancho = 820, alto = 520 }) => (
  <div style={{ position: "relative", width: ancho, height: alto + 120 }}>
    <svg width={ancho} height={alto + 120} viewBox={`0 0 ${ancho} ${alto + 120}`} style={{ position: "absolute", inset: 0 }}>
      <path d={`M${ancho * 0.2} ${alto} L${ancho * 0.12} ${alto + 110} M${ancho * 0.8} ${alto} L${ancho * 0.88} ${alto + 110}`} stroke={K.maderaOsc} strokeWidth="22" strokeLinecap="round" />
      <path d={`M${ancho * 0.2} ${alto} L${ancho * 0.12} ${alto + 110} M${ancho * 0.8} ${alto} L${ancho * 0.88} ${alto + 110}`} stroke={T} strokeWidth="6" strokeLinecap="round" opacity=".5" />
      <rect x="6" y="6" width={ancho - 12} height={alto - 12} rx="18" fill={K.madera} stroke={T} strokeWidth={G} />
      <rect x="34" y="34" width={ancho - 68} height={alto - 68} rx="8" fill="#2f5d4a" stroke={T} strokeWidth={G} />
      <rect x={ancho * 0.3} y={alto - 30} width="90" height="14" rx="4" fill="#f4f1e6" stroke={T} strokeWidth="3" />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 50, height: alto - 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>{children}</div>
  </div>
);

/** Texto tipo tiza. */
export const Tiza: React.FC<{ children: React.ReactNode; tam?: number; color?: string; at: number }> = ({ children, tam = 80, color = "#f4f1e6", at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 100], clamp);
  return (
    <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: tam, color, lineHeight: 1.05, textAlign: "center",
      clipPath: `inset(0 ${100 - k}% 0 0)`, textShadow: "0 0 2px rgba(255,255,255,.4)" }}>{children}</div>
  );
};

export const Calendario: React.FC<{ mes: string; dia?: string; s?: number; color?: string }> = ({ mes, dia, s = 240, color = K.rojo }) => (
  <div style={{ position: "relative", width: s, height: s * 1.05 }}>
    <svg width={s} height={s * 1.05} viewBox="0 0 100 105" style={{ position: "absolute", inset: 0 }}>
      <rect x="6" y="14" width="88" height="86" rx="12" fill="#000" opacity=".18" transform="translate(5 5)" />
      <rect x="6" y="14" width="88" height="86" rx="12" fill="#fff" stroke={T} strokeWidth="3.5" />
      <path d="M6 26 Q6 14 18 14 L82 14 Q94 14 94 26 L94 40 L6 40 Z" fill={color} stroke={T} strokeWidth="3.5" />
      {[28, 72].map((x) => <rect key={x} x={x - 4} y="4" width="8" height="18" rx="4" fill="#c9ced8" stroke={T} strokeWidth="3" />)}
    </svg>
    <div style={{ position: "absolute", top: s * 0.15, height: s * 0.24, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: redonda, fontWeight: 700, fontSize: s * 0.15, color: "#fff" }}>{mes}</div>
    <div style={{ position: "absolute", top: s * 0.42, height: s * 0.55, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: redonda, fontWeight: 700, fontSize: s * (dia && dia.length > 2 ? 0.2 : 0.34), color: T }}>{dia}</div>
  </div>
);

export const RelojArena: React.FC<{ s?: number; k?: number }> = ({ s = 260, k = 0 }) => (
  <svg width={s} height={s * 1.3} viewBox="0 0 100 130">
    <rect x="10" y="4" width="80" height="12" rx="5" fill={K.madera} stroke={T} strokeWidth="4" />
    <rect x="10" y="114" width="80" height="12" rx="5" fill={K.madera} stroke={T} strokeWidth="4" />
    <path d="M20 16 Q20 52 46 64 Q20 76 20 114 L80 114 Q80 76 54 64 Q80 52 80 16 Z" fill="#dff3ff" stroke={T} strokeWidth="4" strokeLinejoin="round" />
    <path d={`M${26 + k * 14} ${22 + k * 30} L${74 - k * 14} ${22 + k * 30} Q70 50 50 62 Q30 50 ${26 + k * 14} ${22 + k * 30} Z`} fill={K.amarillo} />
    <path d={`M26 110 L74 110 Q${66 - k * 8} ${108 - k * 34} 50 ${104 - k * 36} Q${34 + k * 8} ${108 - k * 34} 26 110 Z`} fill={K.amarillo} />
    <path d="M50 62 L50 108" stroke={K.amarillo} strokeWidth="3" strokeDasharray="4 4" />
  </svg>
);

/** Atril genérico con cartel de nombre y banderita (para representar a un gobierno o líder sin su rostro). */
export const Atril: React.FC<{ x: number; y: number; nombre: string; pais: Pais; s?: number }> = ({ x, y, nombre, pais, s = 1 }) => (
  <div style={{ position: "absolute", left: x - 170 * s, top: y - 40 * s, width: 340 * s }}>
    <svg width={340 * s} height={330 * s} viewBox="0 0 340 330" style={{ display: "block" }}>
      <path d="M60 20 L280 20 L250 320 L90 320 Z" fill={K.madera} stroke={T} strokeWidth={G} strokeLinejoin="round" />
      <path d="M175 20 L280 20 L250 320 L175 320 Z" fill="#000" opacity=".12" />
      <rect x="40" y="0" width="260" height="30" rx="8" fill={K.maderaOsc} stroke={T} strokeWidth={G} />
      <path d="M150 0 L150 -36 Q150 -46 160 -46 L176 -46" stroke={T} strokeWidth="6" fill="none" />
      <ellipse cx="184" cy="-46" rx="12" ry="9" fill="#3a3f55" stroke={T} strokeWidth="4" />
    </svg>
    <div style={{ position: "absolute", left: 80 * s, right: 80 * s, top: 80 * s, padding: `${10 * s}px 0`, background: K.crema, border: `${G}px solid ${T}`, borderRadius: 12 * s,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 6 * s }}>
      <Banderita pais={pais} w={70 * s} />
      <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 40 * s, color: T, lineHeight: 1 }}>{nombre}</div>
    </div>
  </div>
);

// ---------------- Mapa plano ----------------

type FCm = FeatureCollection<Geometry, { ADM0_A3: string; NAME_ES: string | null }>;
const PAISES = (geoMO as unknown as { paises: FCm }).paises;

export type Vista = { centro: [number, number]; escala: number };

/** Proyección del mapa para una vista (centro lon/lat y escala), en un lienzo de 1080×1920. */
export const proyeccion = (v: Vista) => geoMercator().center(v.centro).scale(v.escala).translate([540, 960]);

/**
 * Mapa plano estilizado: agua azul, tierra en tonos planos, país protagonista resaltado.
 * `vista` puede interpolarse desde fuera para mover la cámara.
 */
export const MapaPlano: React.FC<{ vista: Vista; resaltar?: { pais: string; color: string }[]; children?: (p: (lon: number, lat: number) => [number, number]) => React.ReactNode }> = ({ vista, resaltar = [], children }) => {
  const proj = useMemo(() => proyeccion(vista), [vista]);
  const path = geoPath(proj);
  const tonos = ["#f2d8a7", "#e9c98f", "#f5e1b8", "#e3c089"];
  const p = (lon: number, lat: number) => proj([lon, lat]) as [number, number];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#6cc3ec" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="olas" width="90" height="60" patternUnits="userSpaceOnUse">
            <path d="M10 30 q12 -10 24 0 t24 0" stroke="#ffffff" strokeWidth="4" fill="none" opacity=".35" strokeLinecap="round" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#olas)" />
        {PAISES.features.map((ft, i) => {
          const r = resaltar.find((x) => x.pais === ft.properties.ADM0_A3);
          const d = path(ft) ?? "";
          return (
            <g key={ft.properties.ADM0_A3 + i}>
              <path d={d} fill="#000" opacity=".12" transform="translate(6 8)" />
              <path d={d} fill={r ? r.color : tonos[i % tonos.length]} stroke={T} strokeWidth={r ? 6 : 3.5} strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      {children?.(p)}
    </div>
  );
};

/** Nombre enorme de país, blanco con contorno negro. */
export const NombreMapa: React.FC<{ x: number; y: number; texto: string; tam?: number; at?: number }> = ({ x, y, texto, tam = 150, at = 0 }) => {
  const s = usePop(at);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: `${s}`, fontFamily: redonda, fontWeight: 700, fontSize: tam, color: "#fff",
      WebkitTextStroke: `${Math.max(6, tam / 18)}px ${T}`, paintOrder: "stroke", textShadow: `0 ${tam / 16}px 0 ${T}`, whiteSpace: "nowrap", lineHeight: 1 }}>{texto}</div>
  );
};

/** Flecha curva animada entre dos puntos (ruta de ataque / respuesta). */
export const Flecha: React.FC<{ de: [number, number]; a: [number, number]; at: number; dur?: number; color?: string; curva?: number }> = ({ de, a, at, dur = 18, color = K.rojo, curva = 0.25 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], clamp);
  if (k <= 0) return null;
  const mx = (de[0] + a[0]) / 2 - (a[1] - de[1]) * curva, my = (de[1] + a[1]) / 2 + (a[0] - de[0]) * curva;
  const d = `M${de[0]} ${de[1]} Q${mx} ${my} ${a[0]} ${a[1]}`;
  const L = Math.hypot(a[0] - de[0], a[1] - de[1]) * 1.25;
  // punta: tangente al final
  const tx = a[0] - mx, ty = a[1] - my;
  const ang = (Math.atan2(ty, tx) * 180) / Math.PI;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={T} strokeWidth={22} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      {k >= 1 && <path d="M0 0 L-38 -22 L-38 22 Z" fill={color} stroke={T} strokeWidth={5} strokeLinejoin="round" transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`} />}
    </svg>
  );
};

/** Casa de caricatura. */
export const Casa: React.FC<{ x: number; y: number; s?: number; pared?: string; techo?: string; espejo?: boolean }> = ({ x, y, s = 1, pared = "#ffe3b3", techo = K.rojo, espejo }) => (
  <svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{ position: "absolute", left: x - 150 * s, top: y - 300 * s, overflow: "visible", scale: espejo ? "-1 1" : undefined }}>
    <rect x="40" y="130" width="220" height="170" fill={pared} stroke={T} strokeWidth={G} />
    <path d="M150 130 L260 130 L260 300 L150 300 Z" fill="#000" opacity=".08" />
    <path d="M20 140 L150 30 L280 140 Z" fill={techo} stroke={T} strokeWidth={G} strokeLinejoin="round" />
    <rect x="200" y="50" width="30" height="60" fill="#a0522d" stroke={T} strokeWidth={G} />
    <rect x="120" y="210" width="60" height="90" rx="6" fill="#8f5a2b" stroke={T} strokeWidth={G} />
    <circle cx="168" cy="258" r="5" fill={K.amarillo} />
    {[70, 196].map((wx) => <g key={wx}><rect x={wx} y="170" width="44" height="44" fill="#ffd77a" stroke={T} strokeWidth={G} /><path d={`M${wx + 22} 170 L${wx + 22} 214 M${wx} 192 L${wx + 44} 192`} stroke={T} strokeWidth="4" /></g>)}
  </svg>
);

export const Cerca: React.FC<{ x: number; y: number; ancho?: number; alto?: number }> = ({ x, y, ancho = 160, alto = 200 }) => (
  <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{ position: "absolute", left: x - ancho / 2, top: y - alto }}>
    <rect x="0" y={alto * 0.35} width={ancho} height="20" fill={K.madera} stroke={T} strokeWidth={4} />
    <rect x="0" y={alto * 0.7} width={ancho} height="20" fill={K.madera} stroke={T} strokeWidth={4} />
    {Array.from({ length: Math.floor(ancho / 40) }, (_, i) => (
      <path key={i} d={`M${10 + i * 40} ${alto} L${10 + i * 40} 20 L${25 + i * 40} 4 L${40 + i * 40} 20 L${40 + i * 40} ${alto} Z`} fill="#e0a868" stroke={T} strokeWidth={4} strokeLinejoin="round" />
    ))}
  </svg>
);

export const Piedra: React.FC<{ x: number; y: number; s?: number; giro?: number }> = ({ x, y, s = 1, giro = 0 }) => (
  <svg width={80 * s} height={64 * s} viewBox="0 0 80 64" style={{ position: "absolute", left: x - 40 * s, top: y - 32 * s, rotate: `${giro}deg`, overflow: "visible" }}>
    <path d="M10 40 Q4 18 26 10 Q48 0 64 14 Q80 28 70 46 Q58 62 34 58 Q14 56 10 40 Z" fill="#9aa0ad" stroke={T} strokeWidth={G} strokeLinejoin="round" />
    <path d="M22 24 Q30 16 40 18" stroke="#fff" strokeWidth="5" fill="none" opacity=".5" strokeLinecap="round" />
  </svg>
);

/** Signos "?" o "!" que flotan. */
export const Signo: React.FC<{ x: number; y: number; at: number; texto?: string; tam?: number; color?: string }> = ({ x, y, at, texto = "?", tam = 160, color = K.amarillo }) => {
  const f = useCurrentFrame();
  const s = usePop(at);
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin(f / 8) * 10, translate: "-50% -50%", scale: `${s}`, rotate: `${Math.sin(f / 11) * 8}deg`, fontFamily: redonda, fontWeight: 700,
      fontSize: tam, color, WebkitTextStroke: `8px ${T}`, paintOrder: "stroke", textShadow: `0 8px 0 ${T}`, lineHeight: 1 }}>{texto}</div>
  );
};

/** Globo terráqueo de caricatura que gira (manchas de tierra que se desplazan). */
export const Tierra: React.FC<{ s?: number }> = ({ s = 360 }) => {
  const f = useCurrentFrame();
  const off = (f * 1.2) % 200;
  return (
    <svg width={s} height={s * 1.25} viewBox="0 0 200 250">
      <path d="M100 200 L100 232 M60 240 L140 240" stroke={T} strokeWidth="10" strokeLinecap="round" />
      <path d="M100 200 L100 232 M60 240 L140 240" stroke={K.madera} strokeWidth="5" strokeLinecap="round" />
      <path d="M22 100 A80 80 0 0 0 178 100" fill="none" stroke={K.madera} strokeWidth="8" transform="rotate(-20 100 100)" />
      <defs><clipPath id="tierra"><circle cx="100" cy="100" r="80" /></clipPath></defs>
      <circle cx="100" cy="100" r="80" fill="#5ab8e8" />
      <g clipPath="url(#tierra)">
        {[-200, 0].map((d) => (
          <g key={d} transform={`translate(${off + d} 0)`}>
            <path d="M20 60 Q40 40 70 50 Q90 70 70 90 Q50 110 40 90 Q20 80 20 60 Z M110 40 Q140 30 160 50 Q170 80 150 90 Q130 96 120 80 Q100 60 110 40 Z M90 120 Q120 110 140 130 Q150 160 120 170 Q96 168 90 150 Z" fill="#6cc66c" stroke={T} strokeWidth="3" />
          </g>
        ))}
        <path d="M100 20 A80 80 0 0 1 100 180 A60 80 0 0 0 100 20 Z" fill="#000" opacity=".12" />
      </g>
      <circle cx="100" cy="100" r="80" fill="none" stroke={T} strokeWidth={G} />
    </svg>
  );
};
