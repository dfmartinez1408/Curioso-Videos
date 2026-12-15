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

// ---------- Más íconos ----------
const sw = { stroke: T, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Columnas: React.FC<Ico> = ({ s = 200, c = "#e9dcc0" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M10 34 L50 10 L90 34 Z" fill={c} {...sw} />
    <rect x="14" y="34" width="72" height="8" fill="#cbb994" {...sw} />
    {[22, 40, 58, 76].map((x) => <rect key={x} x={x - 4} y="42" width="10" height="36" fill={c} {...sw} strokeWidth={4} />)}
    <rect x="10" y="78" width="80" height="12" fill="#cbb994" {...sw} />
  </svg>
);

export const SillaDeManos: React.FC<Ico> = ({ s = 220, c = "#8a5a3a" }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 140 100">
    <path d="M4 62 L136 62" stroke={T} strokeWidth="12" strokeLinecap="round" />
    <path d="M4 62 L136 62" stroke="#c8a165" strokeWidth="6" strokeLinecap="round" />
    <path d="M44 20 L44 62 M96 20 L96 62" stroke={T} strokeWidth="6" />
    <rect x="40" y="14" width="60" height="16" rx="4" fill={c} {...sw} />
    <rect x="42" y="50" width="56" height="14" rx="4" fill={c} {...sw} />
    <path d="M46 64 L42 94 M94 64 L98 94" {...sw} fill="none" />
    <rect x="48" y="30" width="44" height="20" fill="#b23a48" {...sw} strokeWidth={4} />
  </svg>
);

export const Estetoscopio: React.FC<Ico> = ({ s = 180, c = C.cielo }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M24 10 L24 40 Q24 62 44 62 Q64 62 64 40 L64 10" fill="none" stroke={T} strokeWidth="11" strokeLinecap="round" />
    <path d="M24 10 L24 40 Q24 62 44 62 Q64 62 64 40 L64 10" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
    <path d="M44 62 L44 74 Q44 90 62 90 Q78 90 78 76 L78 68" fill="none" stroke={T} strokeWidth="11" strokeLinecap="round" />
    <path d="M44 62 L44 74 Q44 90 62 90 Q78 90 78 76 L78 68" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
    <circle cx="78" cy="60" r="12" fill="#cfd8ee" {...sw} />
    <circle cx="78" cy="60" r="5" fill={T} />
  </svg>
);

export const Pulmones: React.FC<Ico> = ({ s = 180, c = "#ff8fa3" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 8 L50 40 M50 40 Q44 46 38 48 M50 40 Q56 46 62 48" fill="none" {...sw} strokeWidth={6} />
    <path d="M40 30 Q14 30 12 70 Q12 92 30 90 Q44 88 44 70 L44 44 Q44 32 40 30 Z" fill={c} {...sw} />
    <path d="M60 30 Q86 30 88 70 Q88 92 70 90 Q56 88 56 70 L56 44 Q56 32 60 30 Z" fill={c} {...sw} />
    <path d="M22 60 Q26 50 34 48 M78 60 Q74 50 66 48" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Vela: React.FC<Ico & { f?: number }> = ({ s = 160, c = "#f4efe4", f = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d={`M50 ${8 + Math.sin(f / 4) * 2} Q${62 + Math.sin(f / 3) * 3} 26 50 34 Q${38 + Math.sin(f / 3) * 3} 26 50 ${8 + Math.sin(f / 4) * 2} Z`} fill={C.oro} {...sw} strokeWidth={4} />
    <path d="M50 34 L50 40" {...sw} />
    <rect x="36" y="40" width="28" height="50" rx="4" fill={c} {...sw} />
    <path d="M36 50 Q42 56 46 50" fill="none" stroke="#d8cfbd" strokeWidth="4" />
  </svg>
);

export const Barco: React.FC<Ico> = ({ s = 200, c = "#8a5a3a" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M48 10 L48 70" {...sw} />
    <path d="M52 14 Q80 34 52 62 Z" fill="#f4efe4" {...sw} />
    <path d="M44 22 Q24 40 44 60 Z" fill="#e9dcc0" {...sw} />
    <path d="M10 70 L90 70 L78 88 L22 88 Z" fill={c} {...sw} />
    <path d="M48 10 L62 14 L48 18" fill={C.rojo} {...sw} strokeWidth={3} />
  </svg>
);

export const Anillo: React.FC<Ico> = ({ s = 170, c = C.oro }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="50" cy="62" r="28" fill="none" stroke={T} strokeWidth="14" />
    <circle cx="50" cy="62" r="28" fill="none" stroke={c} strokeWidth="8" />
    <path d="M38 34 L50 18 L62 34 L50 42 Z" fill={C.cielo} {...sw} strokeWidth={4} />
  </svg>
);

export const Bolsa: React.FC<Ico> = ({ s = 160, c = "#c8a165" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M38 22 L32 8 L68 8 L62 22 Z" fill={c} {...sw} />
    <path d="M36 24 Q10 46 14 72 Q18 92 50 92 Q82 92 86 72 Q90 46 64 24 Z" fill={c} {...sw} />
    <text x="50" y="74" textAnchor="middle" fontFamily={bebas} fontSize="40" fill={T}>$</text>
  </svg>
);

export const Espadas: React.FC<Ico> = ({ s = 180 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[0, 1].map((k) => (
      <g key={k} transform={k ? "scale(-1,1) translate(-100,0)" : ""}>
        <path d="M18 12 L72 66" stroke={T} strokeWidth="12" strokeLinecap="round" />
        <path d="M18 12 L72 66" stroke="#dfe6ff" strokeWidth="6" strokeLinecap="round" />
        <path d="M62 72 L78 56" stroke={T} strokeWidth="9" strokeLinecap="round" />
        <path d="M62 72 L78 56" stroke={C.oro} strokeWidth="4" strokeLinecap="round" />
        <path d="M74 70 L88 84" stroke={T} strokeWidth="10" strokeLinecap="round" />
        <path d="M74 70 L88 84" stroke="#8a5a3a" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

export const Natilla: React.FC<Ico> = ({ s = 220, c = "#c98b4a" }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 140 100">
    <ellipse cx="70" cy="78" rx="64" ry="16" fill="#f4efe4" {...sw} />
    <path d="M30 40 L104 40 L112 70 L22 70 Z" fill={c} {...sw} />
    <path d="M30 40 L104 40 L100 30 L36 30 Z" fill="#e3a865" {...sw} />
    <path d="M40 34 L60 34" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
    {[46, 70, 92].map((x) => <circle key={x} cx={x} cy="56" r="2.5" fill="#7a4a22" />)}
  </svg>
);

export const Bunuelo: React.FC<Ico> = ({ s = 120, c = "#e6a33a" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="50" cy="52" r="38" fill={c} {...sw} />
    <path d="M28 40 Q34 28 48 26" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" />
    {[[40, 62], [60, 48], [58, 70], [34, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#b06e14" />)}
  </svg>
);

export const Queso: React.FC<Ico> = ({ s = 140, c = "#ffd23f" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M10 70 L90 70 L90 40 L10 56 Z" fill={c} {...sw} />
    <path d="M10 56 L62 18 L90 40" fill="#ffe680" {...sw} />
    {[[30, 62, 5], [60, 56, 7], [78, 62, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#e0a800" />)}
  </svg>
);

export const Trigo: React.FC<Ico> = ({ s = 150, c = "#e8b64c" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 96 L50 20" {...sw} fill="none" />
    {[24, 38, 52, 66].map((y) => (
      <g key={y}>
        <ellipse cx="40" cy={y} rx="9" ry="6" transform={`rotate(-35 40 ${y})`} fill={c} {...sw} strokeWidth={3.5} />
        <ellipse cx="60" cy={y} rx="9" ry="6" transform={`rotate(35 60 ${y})`} fill={c} {...sw} strokeWidth={3.5} />
      </g>
    ))}
    <ellipse cx="50" cy="14" rx="6" ry="9" fill={c} {...sw} strokeWidth={3.5} />
  </svg>
);

export const Mazorca: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 10 Q70 30 66 62 Q62 84 50 90 Q38 84 34 62 Q30 30 50 10 Z" fill="#ffd23f" {...sw} />
    {[28, 40, 52, 64, 76].map((y) => <path key={y} d={`M38 ${y} L62 ${y}`} stroke="#d9a400" strokeWidth="3" />)}
    <path d="M50 14 L50 86" stroke="#d9a400" strokeWidth="3" />
    <path d="M34 62 Q18 60 16 90 Q30 80 50 90 Z M66 62 Q82 60 84 90 Q70 80 50 90 Z" fill="#5fb84a" {...sw} strokeWidth={4} />
  </svg>
);

export const Caja: React.FC<Ico & { texto?: string }> = ({ s = 170, c = "#d9a066", texto = "MEZCLA" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 30 L50 16 L86 30 L50 44 Z" fill="#e8bb86" {...sw} />
    <path d="M14 30 L50 44 L50 90 L14 76 Z" fill={c} {...sw} />
    <path d="M86 30 L50 44 L50 90 L86 76 Z" fill="#c4874c" {...sw} />
    <rect x="18" y="50" width="28" height="14" fill="#fff" transform="skewY(21)" />
    <text x="32" y="60" textAnchor="middle" fontFamily={bebas} fontSize="10" fill={C.rojo} transform="skewY(21)">{texto}</text>
  </svg>
);

export const Arbol: React.FC<Ico & { f?: number }> = ({ s = 180, f = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 10 L76 46 L64 46 L84 72 L16 72 L36 46 L24 46 Z" fill="#2fa35a" {...sw} />
    <rect x="44" y="72" width="12" height="16" fill="#8a5a3a" {...sw} strokeWidth={4} />
    {[[44, 40, C.rojo], [58, 56, C.oro], [36, 60, C.cielo], [64, 66, C.rojo]].map(([x, y, col], i) => (
      <circle key={i} cx={x as number} cy={y as number} r="4.5" fill={col as string} opacity={0.6 + 0.4 * Math.sin(f / 5 + i * 2)} />
    ))}
    <path d="M50 2 L53 9 L60 9 L54 13 L57 20 L50 16 L43 20 L46 13 L40 9 L47 9 Z" fill={C.oro} {...sw} strokeWidth={2.5} />
  </svg>
);

/** Documento en papel: encabezado pequeño, título, texto y un sello opcional. */
export const Documento: React.FC<{
  at: number; encabezado: string; titulo: string; texto?: string; sello?: string; selloAt?: number; selloColor?: string; ancho?: number;
}> = ({ at, encabezado, titulo, texto, sello, selloAt, selloColor = C.rojo, ancho = 760 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = salta(f, at, fps, 14);
  return (
    <div style={{ position: "relative", scale: `${s}`, rotate: `${(1 - s) * -8}deg`, opacity: Math.min(1, s * 2) }}>
      <div style={{ width: ancho, background: "linear-gradient(160deg, #fbf5e6, #efe3c6)", borderRadius: 18, padding: "34px 46px 40px",
        boxShadow: "0 30px 70px rgba(0,0,0,.55)", border: `4px solid ${T}`, textAlign: "center" }}>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: "#8a7a5a" }}>{encabezado.toUpperCase()}</div>
        <div style={{ fontFamily: bebas, fontSize: 92, lineHeight: 1, color: T, marginTop: 8 }}>{titulo}</div>
        <div style={{ height: 4, width: 160, background: C.oroOsc, margin: "14px auto" }} />
        {texto && <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 34, lineHeight: 1.35, color: "#4a4256" }}>{texto}</div>}
      </div>
      {sello && <div style={{ position: "absolute", bottom: -50, right: -30 }}><Sello at={selloAt ?? at + 20} texto={sello} color={selloColor} /></div>}
    </div>
  );
};

/** Cierre "Sígueme": Rayo ya está grande al centro; esto pone el texto arriba y la marca abajo. */
export const Siguenos: React.FC<{ at: number; arriba: string; abajo: string }> = ({ at, arriba, abajo }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = salta(f, at, fps, 12);
  return (
    <>
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: bebas, fontSize: 150, color: "#fff",
        scale: `${s}`, opacity: Math.min(1, s * 2), textShadow: "0 10px 40px rgba(0,0,0,.6)" }}>SÍGUEME</div>
      <div style={{ position: "absolute", top: 1150, width: "100%", textAlign: "center", opacity: entra(f, at + 8) }}>
        <div style={{ display: "inline-block", background: C.oro, color: T, fontFamily: inter, fontWeight: 800, fontSize: 38,
          letterSpacing: 2, borderRadius: 40, padding: "14px 40px" }}>{arriba}</div>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 32, color: C.gris, marginTop: 18 }}>{abajo}</div>
      </div>
    </>
  );
};
