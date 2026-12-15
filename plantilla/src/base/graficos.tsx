import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, bebas, clamp, entra, inter, miles, salta, suave } from "./estilo";

const T = C.tinta;
type Ico = { s?: number; c?: string };

// ---------- Íconos planos (trazo oscuro, dos tonos) ----------
export const Casco: React.FC<Ico> = ({ s = 120, c = "#5c7a3a" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 62 Q14 22 50 20 Q86 22 86 62 Z" fill={c} stroke={T} strokeWidth="5" strokeLinejoin="round" />
    <path d="M8 62 L92 62 Q92 72 80 72 L20 72 Q8 72 8 62 Z" fill="#46602b" stroke={T} strokeWidth="5" strokeLinejoin="round" />
    <path d="M28 40 Q36 30 48 30" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" />
    <path d="M26 72 Q30 88 50 88 Q70 88 74 72" fill="none" stroke={T} strokeWidth="4" />
  </svg>
);

export const Dron: React.FC<Ico & { helices?: number }> = ({ s = 260, c = "#3a4560", helices = 0 }) => (
  <svg width={s} height={s * 0.6} viewBox="0 0 200 120">
    {[30, 170].map((x) => (
      <g key={x}>
        <path d={`M${x} 40 L100 62`} stroke={T} strokeWidth="9" strokeLinecap="round" />
        <rect x={x - 6} y="26" width="12" height="18" rx="4" fill={c} stroke={T} strokeWidth="4" />
        <ellipse cx={x} cy="24" rx={34 * Math.abs(Math.cos(helices))} ry="5" fill="#cfd8ee" fillOpacity=".8" stroke={T} strokeWidth="3" />
      </g>
    ))}
    <rect x="70" y="50" width="60" height="30" rx="14" fill={c} stroke={T} strokeWidth="5" />
    <circle cx="100" cy="88" r="11" fill="#111" stroke={T} strokeWidth="4" />
    <circle cx="100" cy="88" r="4" fill={C.rojo} />
    <path d="M86 80 L80 104 M114 80 L120 104" stroke={T} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const HojaCoca: React.FC<Ico> = ({ s = 200, c = "#38c172" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 8 Q84 30 78 62 Q72 88 50 94 Q28 88 22 62 Q16 30 50 8 Z" fill={c} stroke={T} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M50 14 L50 92" stroke="#1d7a45" strokeWidth="4" strokeLinecap="round" />
    {[30, 44, 58, 72].map((y) => (
      <g key={y} stroke="#1d7a45" strokeWidth="3" strokeLinecap="round">
        <path d={`M50 ${y + 6} Q40 ${y} 32 ${y - 2}`} fill="none" /><path d={`M50 ${y + 6} Q60 ${y} 68 ${y - 2}`} fill="none" />
      </g>
    ))}
    <path d="M38 26 Q34 40 36 56" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Persona: React.FC<Ico> = ({ s = 60, c = C.blanco }) => (
  <svg width={s} height={s * 1.4} viewBox="0 0 50 70">
    <circle cx="25" cy="14" r="11" fill={c} />
    <path d="M6 66 L6 44 Q6 30 25 30 Q44 30 44 44 L44 66 Z" fill={c} />
  </svg>
);

export const Casa: React.FC<Ico> = ({ s = 260, c = "#e9dcc0" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 50 L50 18 L86 50" fill="none" stroke={T} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M22 46 L50 22 L78 46 L78 88 L22 88 Z" fill={c} stroke={T} strokeWidth="5" strokeLinejoin="round" />
    <path d="M10 52 L50 16 L90 52 L84 58 L50 28 L16 58 Z" fill={C.rojo} stroke={T} strokeWidth="4.5" strokeLinejoin="round" />
    <rect x="42" y="62" width="16" height="26" rx="3" fill="#8a5a3a" stroke={T} strokeWidth="4" />
    <rect x="28" y="56" width="12" height="12" rx="2" fill={C.oro} stroke={T} strokeWidth="3.5" />
    <rect x="62" y="56" width="12" height="12" rx="2" fill={C.oro} stroke={T} strokeWidth="3.5" />
  </svg>
);

export const Avion: React.FC<Ico> = ({ s = 220, c = "#8a98b8" }) => (
  <svg width={s} height={s * 0.5} viewBox="0 0 200 100">
    <path d="M10 50 Q20 40 60 40 L150 40 Q190 44 194 50 Q190 56 150 60 L60 60 Q20 60 10 50 Z" fill={c} stroke={T} strokeWidth="5" strokeLinejoin="round" />
    <path d="M90 40 L60 6 L80 6 L124 40 Z M90 60 L60 94 L80 94 L124 60 Z" fill="#6b7896" stroke={T} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M24 40 L14 18 L28 18 L44 40 Z" fill="#6b7896" stroke={T} strokeWidth="4" strokeLinejoin="round" />
    <path d="M150 44 Q170 46 178 50" fill="none" stroke={C.cielo} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const Escudo: React.FC<Ico & { letra: string }> = ({ s = 150, c = C.rojo, letra }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 6 L88 20 L84 58 Q78 82 50 94 Q22 82 16 58 L12 20 Z" fill={c} stroke={T} strokeWidth="5" strokeLinejoin="round" />
    <path d="M50 16 L78 26 L75 56 Q70 74 50 84 Q30 74 25 56 L22 26 Z" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
    <text x="50" y="64" textAnchor="middle" fontFamily={bebas} fontSize="40" fill="#fff">{letra}</text>
  </svg>
);

export const Burbuja: React.FC<Ico> = ({ s = 160, c = C.oro }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 20 Q14 10 24 10 L76 10 Q86 10 86 20 L86 60 Q86 70 76 70 L40 70 L22 88 L26 70 L24 70 Q14 70 14 60 Z" fill={c} stroke={T} strokeWidth="5" strokeLinejoin="round" />
    {[34, 50, 66].map((x) => <circle key={x} cx={x} cy="40" r="6" fill={T} />)}
  </svg>
);

// ---------- Bloques ----------

/** Número que cuenta desde 0 hasta `hasta`, con rebote al aparecer. */
export const Contador: React.FC<{ hasta: number; at: number; dur?: number; prefijo?: string; color?: string; tam?: number }> = ({
  hasta, at, dur = 40, prefijo = "", color = C.oro, tam = 230,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(f, [at, at + dur], [0, hasta], { ...clamp, easing: suave });
  const s = salta(f, at, fps, 12);
  return (
    <div style={{ fontFamily: bebas, fontSize: tam, lineHeight: 1, color, scale: `${s}`, opacity: Math.min(1, s * 2),
      textShadow: `0 10px 40px ${color}55`, fontVariantNumeric: "tabular-nums" }}>
      {prefijo}{miles(v)}
    </div>
  );
};

/** Texto de apoyo (Inter, mayúsculas). */
export const Rotulo: React.FC<{ at: number; children: React.ReactNode; tam?: number; color?: string }> = ({
  at, children, tam = 44, color = C.blanco,
}) => {
  const f = useCurrentFrame();
  const a = entra(f, at, 14);
  return (
    <div style={{ fontFamily: inter, fontWeight: 800, fontSize: tam, letterSpacing: 2, color, textAlign: "center",
      opacity: a, translate: `0px ${(1 - a) * 24}px` }}>
      {children}
    </div>
  );
};

/** Tarjeta con borde de color, ícono a la izquierda, título y texto; entra deslizándose. */
export const Tarjeta: React.FC<{
  at: number; color: string; icono: React.ReactNode; titulo: string; texto: string; desde?: "izq" | "der"; ancho?: number;
}> = ({ at, color, icono, titulo, texto, desde = "izq", ancho = 900 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = salta(f, at, fps, 14);
  return (
    <div style={{ width: ancho, display: "flex", alignItems: "center", gap: 34, padding: "30px 40px", borderRadius: 34,
      background: `linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))`,
      border: `4px solid ${color}`, boxShadow: `0 20px 60px rgba(0,0,0,0.45), inset 0 0 40px ${color}22`,
      opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * (desde === "izq" ? -700 : 700)}px 0px` }}>
      <div style={{ flexShrink: 0 }}>{icono}</div>
      <div>
        <div style={{ fontFamily: bebas, fontSize: 104, lineHeight: 0.95, color: "#fff" }}>{titulo}</div>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 36, color: C.gris, marginTop: 6 }}>{texto}</div>
      </div>
    </div>
  );
};

/** Rejilla de íconos que se van llenando, uno tras otro. */
export const Rejilla: React.FC<{ n: number; cols: number; at: number; cada?: number; render: (i: number) => React.ReactNode; gap?: number }> = ({
  n, cols, at, cada = 1.2, render, gap = 14,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, auto)`, gap, justifyContent: "center" }}>
      {Array.from({ length: n }, (_, i) => {
        const s = salta(f, at + i * cada, fps, 13);
        return <div key={i} style={{ scale: `${s}`, opacity: Math.min(1, s * 2) }}>{render(i)}</div>;
      })}
    </div>
  );
};

/** Sello de goma inclinado que cae de golpe. */
export const Sello: React.FC<{ at: number; texto: string; color?: string; giro?: number }> = ({ at, texto, color = C.rojo, giro = -8 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 7], [0, 1], clamp);
  return (
    <div style={{ display: "inline-block", fontFamily: bebas, fontSize: 110, color, border: `9px solid ${color}`,
      borderRadius: 18, padding: "0 30px", rotate: `${giro}deg`, opacity: a, scale: `${2.2 - 1.2 * a}`,
      background: "rgba(10,10,20,0.35)", textShadow: `0 0 20px ${color}66` }}>
      {texto}
    </div>
  );
};
