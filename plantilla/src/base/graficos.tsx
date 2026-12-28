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

// ---------- Diplomacia y política ----------

const estrella = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
    return `${i ? "L" : "M"}${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
  }).join("") + "Z";

/** Bandera ondeando suavemente (COL, CUB, NIC, PER, VEN). */
export const Bandera: React.FC<{ pais: "COL" | "CUB" | "NIC" | "PER" | "VEN" | "USA"; s?: number; f?: number }> = ({ pais, s = 220, f = 0 }) => {
  const id = `b${pais}${s}`;
  const contenido = {
    COL: <><rect width="150" height="50" fill="#fcd116" /><rect y="50" width="150" height="25" fill="#003893" /><rect y="75" width="150" height="25" fill="#ce1126" /></>,
    CUB: <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} y={i * 20} width="150" height="20" fill={i % 2 ? "#fff" : "#002a8f"} />)}
      <path d="M0 0 L78 50 L0 100 Z" fill="#cf142b" /><path d={estrella(24, 50, 15)} fill="#fff" /></>,
    NIC: <><rect width="150" height="100" fill="#0067c6" /><rect y="33.3" width="150" height="33.4" fill="#fff" />
      <path d="M75 39 L86 58 L64 58 Z" fill="#7fc15a" stroke="#c8a000" strokeWidth="1.5" /><circle cx="75" cy="50" r="13" fill="none" stroke="#c8a000" strokeWidth="1.5" /></>,
    PER: <><rect width="150" height="100" fill="#d91023" /><rect x="50" width="50" height="100" fill="#fff" /></>,
    USA: <>{Array.from({ length: 13 }, (_, i) => <rect key={i} y={i * 100 / 13} width="150" height={100 / 13 + 0.3} fill={i % 2 ? "#fff" : "#b22234"} />)}
      <rect width="62" height={700 / 13} fill="#3c3b6e" />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={6 + (i % 5) * 12.5 + (Math.floor(i / 5) % 2) * 6} cy={7 + Math.floor(i / 5) * 12.5} r="2.3" fill="#fff" />)}</>,
    VEN: <><rect width="150" height="33.3" fill="#ffcc00" /><rect y="33.3" width="150" height="33.4" fill="#00247d" /><rect y="66.6" width="150" height="33.4" fill="#cf142b" /></>,
  }[pais];
  // onda: desplaza verticalmente franjas finas
  const ondas = 6;
  return (
    <svg width={s} height={s * 0.7} viewBox="-6 -8 162 116" style={{ overflow: "visible", filter: "drop-shadow(0 14px 24px rgba(0,0,0,.5))" }}>
      <defs>
        <clipPath id={id}><path d={`M0 0 ${Array.from({ length: ondas + 1 }, (_, i) => `L${i * 25} ${Math.sin(f / 8 + i) * 3}`).join(" ")} L150 100 ${Array.from({ length: ondas + 1 }, (_, i) => `L${150 - i * 25} ${100 + Math.sin(f / 8 + ondas - i) * 3}`).join(" ")} Z`} /></clipPath>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          {Array.from({ length: 7 }, (_, i) => <stop key={i} offset={i / 6} stopColor="#000" stopOpacity={0.12 + 0.12 * Math.sin(f / 8 + i * 1.3)} />)}
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id})`}>{contenido}<rect width="150" height="100" fill={`url(#${id}s)`} /></g>
      <rect width="150" height="100" rx="4" fill="none" stroke={T} strokeWidth="5" />
    </svg>
  );
};

/** Edificio de embajada con columnas y bandera. */
export const Embajada: React.FC<Ico & { pais?: "COL" | "CUB" | "NIC" }> = ({ s = 220, c = "#e9dcc0", pais = "COL" }) => {
  const band = { COL: ["#fcd116", "#003893", "#ce1126"], CUB: ["#002a8f", "#fff", "#cf142b"], NIC: ["#0067c6", "#fff", "#0067c6"] }[pais];
  return (
    <svg width={s} height={s} viewBox="0 0 100 100">
      <path d="M50 4 V20" {...sw} />
      {band.map((b, i) => <rect key={i} x="51" y={4 + i * 4} width="18" height="4" fill={b} />)}
      <rect x="51" y="4" width="18" height="12" fill="none" stroke={T} strokeWidth="2.5" />
      <path d="M10 40 L50 20 L90 40 Z" fill={c} {...sw} />
      <rect x="14" y="40" width="72" height="6" fill={c} {...sw} />
      {[22, 38, 54, 70].map((x) => <rect key={x} x={x} y="46" width="8" height="34" fill="#fff" {...sw} strokeWidth={4} />)}
      <rect x="8" y="80" width="84" height="10" rx="2" fill={c} {...sw} />
    </svg>
  );
};

/** Reloj con manecilla que gira; `v` = 0..1 vuelta completada. */
export const Reloj: React.FC<Ico & { v?: number }> = ({ s = 220, c = "#fff", v = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="50" cy="52" r="40" fill={c} {...sw} />
    <path d={`M50 52 L50 12 A40 40 0 ${v > 0.5 ? 1 : 0} 1 ${50 + 40 * Math.sin(v * 2 * Math.PI)} ${52 - 40 * Math.cos(v * 2 * Math.PI)} Z`} fill={C.rojo} fillOpacity={0.35} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return <path key={i} d={`M${50 + 33 * Math.sin(a)} ${52 - 33 * Math.cos(a)} L${50 + 37 * Math.sin(a)} ${52 - 37 * Math.cos(a)}`} stroke={T} strokeWidth="3" />;
    })}
    <path d={`M50 52 L${50 + 30 * Math.sin(v * 2 * Math.PI)} ${52 - 30 * Math.cos(v * 2 * Math.PI)}`} stroke={C.rojo} strokeWidth="5" strokeLinecap="round" />
    <path d={`M50 52 L${50 + 20 * Math.sin(v * 24 * Math.PI)} ${52 - 20 * Math.cos(v * 24 * Math.PI)}`} stroke={T} strokeWidth="5" strokeLinecap="round" />
    <circle cx="50" cy="52" r="5" fill={T} />
    <rect x="44" y="4" width="12" height="8" rx="2" fill={c} {...sw} strokeWidth={4} />
  </svg>
);

/** Mazo de juez. `g` = ángulo del golpe en grados. */
export const Mazo: React.FC<Ico & { g?: number }> = ({ s = 200, c = "#8a5a3a", g = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="18" y="80" width="54" height="10" rx="3" fill="#6b4428" {...sw} />
    <g style={{ transform: `rotate(${g}deg)`, transformOrigin: "70px 70px" }}>
      <path d="M44 44 L74 74" stroke={T} strokeWidth="11" strokeLinecap="round" />
      <path d="M44 44 L74 74" stroke={c} strokeWidth="5" strokeLinecap="round" />
      <rect x="18" y="20" width="44" height="22" rx="5" fill={c} {...sw} transform="rotate(45 40 31)" />
    </g>
  </svg>
);

/** Maleta de viaje (diplomáticos que salen). */
export const Maleta: React.FC<Ico> = ({ s = 160, c = "#3d4f7a" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M38 24 V16 H62 V24" fill="none" {...sw} />
    <rect x="16" y="24" width="68" height="56" rx="8" fill={c} {...sw} />
    <path d="M34 24 V80 M66 24 V80" stroke={T} strokeWidth="4" />
    <circle cx="28" cy="86" r="5" fill={T} /><circle cx="72" cy="86" r="5" fill={T} />
  </svg>
);

/** Marca circular de sí (✓ verde) o no (✕ rojo) que aparece con rebote. */
export const Marca: React.FC<{ si: boolean; at: number; s?: number }> = ({ si, at, s = 90 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = salta(f, at, fps, 10);
  const col = si ? C.verde : C.rojo;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ scale: `${k}`, opacity: Math.min(1, k * 2), filter: `drop-shadow(0 0 16px ${col}88)` }}>
      <circle cx="50" cy="50" r="44" fill={col} stroke="#fff" strokeWidth="7" />
      <path d={si ? "M30 52 L45 66 L72 36" : "M33 33 L67 67 M67 33 L33 67"} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** Pasaporte con sello de visa. */
export const Pasaporte: React.FC<Ico> = ({ s = 160, c = "#7a1f3d" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="22" y="10" width="56" height="80" rx="6" fill={c} {...sw} />
    <circle cx="50" cy="42" r="13" fill="none" stroke={C.oro} strokeWidth="3.5" />
    <path d="M37 42 H63 M50 29 Q42 42 50 55 Q58 42 50 29" fill="none" stroke={C.oro} strokeWidth="2.5" />
    <rect x="34" y="64" width="32" height="5" rx="2" fill={C.oro} />
    <g transform="rotate(-14 70 74)"><rect x="54" y="62" width="34" height="20" rx="4" fill="#fff" stroke={C.verde} strokeWidth="4" />
      <text x="71" y="77" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.verde} fontFamily="Inter">VISA</text></g>
  </svg>
);

// ---------- Economía ----------

/** Formato colombiano: miles con punto y decimales con coma. */
export const cifra = (v: number, dec = 0) => {
  const [e, d] = v.toFixed(dec).split(".");
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d ? "," + d : "");
};

/** Cifra grande que cuenta de `desde` a `hasta` (con decimales, prefijo y sufijo). */
export const Cifra: React.FC<{
  hasta: number; desde?: number; at: number; dur?: number; dec?: number; prefijo?: string; sufijo?: string; color?: string; tam?: number;
  /** false para años (1863 y no 1.863). */
  miles?: boolean;
}> = ({ hasta, desde = 0, at, dur = 36, dec = 0, prefijo = "", sufijo = "", color = C.oro, tam = 200, miles = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(f, [at, at + dur], [desde, hasta], { ...clamp, easing: suave });
  const s = salta(f, at, fps, 12);
  const brillo = interpolate(f, [at + dur - 4, at + dur + 6, at + dur + 20], [0, 1, 0.35], clamp);
  // destello que recorre la cifra cuando termina de contar
  const barrido = interpolate(f, [at + dur - 6, at + dur + 18], [130, -30], clamp);
  return (
    <div style={{ scale: `${s}`, opacity: Math.min(1, s * 2), filter: `drop-shadow(0 10px 36px ${color}${Math.round(0x40 + brillo * 0x70).toString(16)})` }}>
      <div style={{ fontFamily: bebas, fontSize: tam, lineHeight: 1, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", color: "transparent",
        backgroundImage: `linear-gradient(100deg, ${color} 0%, ${color} ${barrido - 12}%, #ffffff ${barrido}%, ${color} ${barrido + 12}%, ${color} 100%)`,
        WebkitBackgroundClip: "text", backgroundClip: "text" }}>
        {prefijo}{miles ? cifra(v, dec) : v.toFixed(dec).replace(".", ",")}{sufijo}
      </div>
    </div>
  );
};

/** Gráfica de barras verticales que crecen una a una, con valor encima y etiqueta debajo. */
export const Barras: React.FC<{
  barras: { etiqueta: string; sub?: string; valor: number; texto: string; color: string; at: number }[];
  max: number; alto?: number; ancho?: number; nota?: string; notaAt?: number; guias?: boolean;
}> = ({ barras, max, alto = 560, ancho = 210, nota, notaAt = 0, guias = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 46, height: alto + 110, borderBottom: "6px solid #ffffff55", padding: "0 30px" }}>
        {barras.map((b, i) => {
          const k = interpolate(f, [b.at, b.at + 22], [0, 1], { ...clamp, easing: suave });
          const s = salta(f, b.at + 10, fps, 12);
          const h = (b.valor / max) * alto * k;
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", width: ancho, height: "100%", position: "relative" }}>
              <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: b.color, scale: `${s}`, opacity: Math.min(1, s * 2),
                marginBottom: 10, textShadow: `0 0 30px ${b.color}66`, whiteSpace: "nowrap" }}>{b.texto}</div>
              {guias && <div style={{ position: "absolute", bottom: 0, width: ancho, height: (b.valor / max) * alto, borderRadius: "18px 18px 0 0",
                border: "4px dashed #ffffff66", borderBottom: "none", background: "rgba(255,255,255,0.05)", opacity: entra(f, 4) * (1 - k) }} />}
              <div style={{ width: ancho, height: h, borderRadius: "18px 18px 0 0", position: "relative", overflow: "hidden",
                background: `linear-gradient(180deg, ${b.color}, ${b.color}aa)`, boxShadow: `0 0 40px ${b.color}55` }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(255,255,255,.25), transparent 40%)" }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 46, padding: "0 30px", marginTop: 16 }}>
        {barras.map((b, i) => (
          <div key={i} style={{ width: ancho, textAlign: "center", opacity: entra(f, b.at) }}>
            <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 34, color: "#fff", letterSpacing: 1 }}>{b.etiqueta}</div>
            {b.sub && <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 26, color: C.gris }}>{b.sub}</div>}
          </div>
        ))}
      </div>
      {nota && <div style={{ marginTop: 20, fontFamily: inter, fontWeight: 700, fontSize: 30, color: C.gris, opacity: entra(f, notaAt) }}>{nota}</div>}
    </div>
  );
};

/** Billete de pesos. */
export const Billete: React.FC<Ico & { giro?: number }> = ({ s = 240, c = "#3ecf8e", giro = 0 }) => (
  <svg width={s} height={s * 0.6} viewBox="0 0 100 60" style={{ rotate: `${giro}deg`, overflow: "visible" }}>
    <rect x="3" y="3" width="94" height="54" rx="6" fill={c} {...sw} />
    <rect x="11" y="11" width="78" height="38" rx="4" fill="none" stroke={T} strokeWidth="2.5" strokeOpacity={0.5} />
    <circle cx="50" cy="30" r="13" fill="#bff5da" {...sw} strokeWidth={3.5} />
    <text x="50" y="37" textAnchor="middle" fontSize="20" fontWeight="900" fill={T} fontFamily="Inter">$</text>
    <circle cx="20" cy="30" r="3.5" fill={T} opacity={0.5} /><circle cx="80" cy="30" r="3.5" fill={T} opacity={0.5} />
  </svg>
);

/** Bus urbano (auxilio de transporte). */
export const Bus: React.FC<Ico & { f?: number }> = ({ s = 240, c = C.oro, f = 0 }) => (
  <svg width={s} height={s * 0.75} viewBox="0 0 120 90">
    <rect x="8" y="10" width="104" height="58" rx="12" fill={c} {...sw} />
    {[16, 40, 64].map((x) => <rect key={x} x={x} y="20" width="20" height="20" rx="3" fill="#bfe7ff" {...sw} strokeWidth={4} />)}
    <rect x="88" y="20" width="16" height="38" rx="3" fill="#bfe7ff" {...sw} strokeWidth={4} />
    <path d="M8 48 H86" stroke={T} strokeWidth="4" />
    {[30, 90].map((x) => (
      <g key={x} transform={`translate(${x} 70) rotate(${f * 12})`}>
        <circle r="11" fill="#3a3550" {...sw} /><path d="M-6 0 H6 M0 -6 V6" stroke="#9aa6c8" strokeWidth="3" />
      </g>
    ))}
  </svg>
);

/** Hoja de calendario con mes y día. */
export const Calendario: React.FC<{ mes: string; dia: string; s?: number }> = ({ mes, dia, s = 300 }) => (
  <div style={{ width: s, borderRadius: s * 0.1, overflow: "hidden", border: `6px solid ${T}`, boxShadow: "0 24px 60px rgba(0,0,0,.55)", background: "#fff" }}>
    <div style={{ background: C.rojo, color: "#fff", fontFamily: bebas, fontSize: s * 0.2, textAlign: "center", padding: "6px 0", letterSpacing: 4,
      borderBottom: `6px solid ${T}` }}>{mes}</div>
    <div style={{ fontFamily: bebas, fontSize: s * 0.56, lineHeight: 1.1, color: T, textAlign: "center" }}>{dia}</div>
  </div>
);

// ---------- Productos de exportación ----------

export const Flor: React.FC<Ico> = ({ s = 150, c = "#ff5fa2" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 52 V92" stroke="#2e9c5a" strokeWidth="7" strokeLinecap="round" />
    <path d="M50 78 Q30 70 26 56 Q42 58 50 72" fill="#3fbf6f" {...sw} strokeWidth={4} />
    <path d="M50 74 Q68 64 74 52 Q58 54 50 68" fill="#3fbf6f" {...sw} strokeWidth={4} />
    <path d="M30 22 Q32 50 50 54 Q68 50 70 22 L60 32 L50 14 L40 32 Z" fill={c} {...sw} />
  </svg>
);

export const Camiseta: React.FC<Ico> = ({ s = 150, c = "#3ecf8e" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M36 14 Q50 24 64 14 L90 28 L80 46 L70 40 V88 H30 V40 L20 46 L10 28 Z" fill={c} {...sw} />
    <path d="M36 14 Q50 30 64 14" fill="none" {...sw} strokeWidth={4} />
  </svg>
);

/** Palma con gota de aceite. */
export const Palma: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M44 92 Q42 60 48 36" fill="none" stroke="#8a5a3a" strokeWidth="8" strokeLinecap="round" />
    {[[-1, 20], [-1, 40], [1, 20], [1, 40], [0, 0]].map(([d, k], i) => (
      <path key={i} d={`M48 36 Q${48 + d * (20 + k / 2)} ${16 - (k ? 0 : 6)} ${48 + d * (38 + k / 4) + (d === 0 ? 0 : 0)} ${30 + k / 2}`} fill="none" stroke="#3fbf6f" strokeWidth="9" strokeLinecap="round" />
    ))}
    <path d="M76 58 Q86 72 80 80 Q70 84 68 74 Q68 66 76 58 Z" fill="#f5a524" {...sw} strokeWidth={4} />
  </svg>
);

export const Esmeralda: React.FC<Ico> = ({ s = 150, c = "#19c77b" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M28 14 H72 L90 36 L50 90 L10 36 Z" fill={c} {...sw} />
    <path d="M10 36 H90 M28 14 L38 36 L50 90 L62 36 L72 14 M38 36 L50 14 L62 36" fill="none" stroke={T} strokeWidth="3" strokeLinejoin="round" />
    <path d="M30 20 L36 32" stroke="#d9ffe9" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/** Mochila tejida (artesanías). */
export const Mochila: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M30 34 Q30 8 50 8 Q70 8 70 34" fill="none" stroke="#c0392b" strokeWidth="6" />
    <path d="M22 34 H78 L74 88 H26 Z" fill="#ffb03a" {...sw} />
    {[44, 58, 72].map((y, i) => <path key={y} d={`M24 ${y} l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6`} fill="none" stroke={["#c0392b", "#2b6cb0", "#2e9c5a"][i]} strokeWidth="4" />)}
  </svg>
);

export const Azucar: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[[18, 50], [50, 50], [34, 20]].map(([x, y], i) => (
      <g key={i}><path d={`M${x} ${y + 10} L${x + 16} ${y} L${x + 32} ${y + 10} L${x + 32} ${y + 34} L${x + 16} ${y + 44} L${x} ${y + 34} Z`} fill="#fff" {...sw} strokeWidth={4} />
        <path d={`M${x} ${y + 10} L${x + 16} ${y + 20} L${x + 32} ${y + 10} M${x + 16} ${y + 20} V${y + 44}`} fill="none" stroke={T} strokeWidth="3" /></g>
    ))}
  </svg>
);

export const Chocolate: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <g transform="rotate(-12 50 50)">
      <rect x="22" y="10" width="56" height="80" rx="6" fill="#6b3a1e" {...sw} />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={28 + c * 24} y={16 + r * 18} width="20" height="14" rx="3" fill="#8a4f2a" stroke={T} strokeWidth="2.5" />))}
      <path d="M22 66 H78 V84 Q78 90 72 90 H28 Q22 90 22 84 Z" fill={C.rojo} {...sw} strokeWidth={4} />
    </g>
  </svg>
);

export const Cemento: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M20 22 Q50 14 80 22 L84 84 Q50 92 16 84 Z" fill="#b9bfcc" {...sw} />
    <rect x="30" y="42" width="40" height="22" rx="3" fill="#7f8db3" stroke={T} strokeWidth="3" />
    <path d="M36 53 H64" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Vaso de pulpa/jugo con fruta. */
export const Pulpa: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M24 26 H70 L64 90 H30 Z" fill="#ff9f43" {...sw} />
    <path d="M27 40 H67" stroke="#fff" strokeOpacity={0.6} strokeWidth="4" />
    <path d="M56 26 L66 6" stroke={C.rojo} strokeWidth="5" strokeLinecap="round" />
    <circle cx="76" cy="30" r="14" fill="#ffd23f" {...sw} strokeWidth={4} />
    <path d="M76 16 Q82 8 88 12" fill="none" stroke="#2e9c5a" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Cafe: React.FC<Ico & { f?: number }> = ({ s = 150, f = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[38, 52, 66].map((x, i) => <path key={x} d={`M${x} ${30 - (f + i * 7) % 14} q-5 -8 0 -14`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth="4" strokeLinecap="round" />)}
    <path d="M22 36 H78 V64 Q78 86 50 86 Q22 86 22 64 Z" fill="#fff" {...sw} />
    <path d="M78 44 Q94 44 92 58 Q90 70 76 68" fill="none" {...sw} strokeWidth={6} />
    <ellipse cx="50" cy="38" rx="26" ry="5" fill="#6b3a1e" />
    <path d="M14 90 H86" {...sw} />
  </svg>
);

export const Barril: React.FC<Ico> = ({ s = 150, c = "#2d3a5c" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M24 14 H76 Q82 50 76 86 H24 Q18 50 24 14 Z" fill={c} {...sw} />
    <path d="M21 36 H79 M21 64 H79" stroke={T} strokeWidth="5" />
    <path d="M50 42 Q58 52 54 58 Q50 62 46 58 Q42 52 50 42 Z" fill="#f5b82e" />
  </svg>
);

export const Lingote: React.FC<Ico> = ({ s = 150 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M14 70 L26 44 H74 L86 70 Z" fill="#f5b82e" {...sw} />
    <path d="M26 44 L32 30 H68 L74 44" fill="#ffd66b" {...sw} />
    <path d="M34 54 H50" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Contenedor: React.FC<Ico> = ({ s = 200, c = "#e8603c" }) => (
  <svg width={s} height={s * 0.6} viewBox="0 0 100 60">
    <rect x="4" y="6" width="92" height="48" rx="3" fill={c} {...sw} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${14 + i * 9} 12 V48`} stroke={T} strokeWidth="2.5" strokeOpacity={0.5} />)}
  </svg>
);

// ---------- Personas y Navidad ----------

/** Pareja de abuelos. */
export const Abuelos: React.FC<Ico> = ({ s = 220 }) => (
  <svg width={s} height={s * 0.8} viewBox="0 0 125 100">
    {/* abuela */}
    <circle cx="36" cy="40" r="22" fill="#f2c6a0" {...sw} />
    <path d="M14 38 Q16 14 36 14 Q56 14 58 38 Q50 26 36 26 Q22 26 14 38 Z" fill="#e9e9f2" {...sw} strokeWidth={4} />
    <circle cx="36" cy="12" r="8" fill="#e9e9f2" {...sw} strokeWidth={4} />
    <circle cx="28" cy="42" r="6" fill="none" stroke={T} strokeWidth="3" /><circle cx="44" cy="42" r="6" fill="none" stroke={T} strokeWidth="3" />
    <path d="M30 52 Q36 57 42 52" fill="none" stroke={T} strokeWidth="3" strokeLinecap="round" />
    <path d="M12 98 Q14 66 36 66 Q58 66 60 98 Z" fill="#c45a8a" {...sw} />
    {/* abuelo */}
    <circle cx="88" cy="42" r="22" fill="#e8b48a" {...sw} />
    <path d="M68 36 Q70 26 76 24 M108 36 Q106 26 100 24" fill="none" stroke="#e9e9f2" strokeWidth="7" strokeLinecap="round" />
    <path d="M78 54 Q88 64 98 54 Q96 66 88 66 Q80 66 78 54 Z" fill="#e9e9f2" {...sw} strokeWidth={3} />
    <circle cx="81" cy="42" r="3" fill={T} /><circle cx="95" cy="42" r="3" fill={T} />
    <path d="M64 98 Q66 68 88 68 Q110 68 112 98 Z" fill="#3d6fb0" {...sw} />
  </svg>
);

export const Lupa: React.FC<Ico> = ({ s = 160 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M62 62 L90 90" stroke="#8a5a3a" strokeWidth="12" strokeLinecap="round" />
    <path d="M62 62 L90 90" stroke={T} strokeWidth="16" strokeLinecap="round" opacity={0.25} />
    <circle cx="40" cy="40" r="28" fill="#bfe7ff" fillOpacity={0.35} {...sw} strokeWidth={7} />
    <path d="M26 30 Q30 20 40 18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/** Cara de Papá Noel genérica (personaje tradicional). */
export const PapaNoel: React.FC<Ico & { guino?: boolean }> = ({ s = 220, guino = false }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M22 42 Q30 8 64 12 Q84 16 88 40 Z" fill="#d62839" {...sw} />
    <circle cx="90" cy="44" r="8" fill="#fff" {...sw} strokeWidth={4} />
    <circle cx="50" cy="58" r="24" fill="#f6c9a4" {...sw} />
    <path d="M20 58 Q22 96 50 96 Q78 96 80 58 Q70 74 50 74 Q30 74 20 58 Z" fill="#fff" {...sw} />
    <path d="M36 72 Q50 64 64 72 Q56 78 50 74 Q44 78 36 72 Z" fill="#fff" {...sw} strokeWidth={3} />
    <rect x="18" y="38" width="66" height="12" rx="6" fill="#fff" {...sw} strokeWidth={4} />
    {guino ? <path d="M38 58 Q42 55 46 58" fill="none" stroke={T} strokeWidth="3.5" strokeLinecap="round" /> : <circle cx="42" cy="58" r="3.5" fill={T} />}
    <circle cx="58" cy="58" r="3.5" fill={T} />
    <circle cx="50" cy="66" r="4.5" fill="#f08c8c" {...sw} strokeWidth={2.5} />
  </svg>
);

export const Iglesia: React.FC<Ico> = ({ s = 180, c = "#e9dcc0" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 4 V16 M45 9 H55" stroke={T} strokeWidth="4" strokeLinecap="round" />
    <path d="M36 34 L50 16 L64 34 Z" fill="#c0392b" {...sw} />
    <rect x="38" y="34" width="24" height="56" fill={c} {...sw} />
    <path d="M10 56 L38 40 V90 H10 Z M90 56 L62 40 V90 H90 Z" fill={c} {...sw} />
    <path d="M44 90 V70 Q50 62 56 70 V90" fill="#8a5a3a" {...sw} strokeWidth={4} />
    <circle cx="50" cy="48" r="5" fill="#bfe7ff" {...sw} strokeWidth={3} />
  </svg>
);

export const Regalo: React.FC<Ico> = ({ s = 170, c = "#d62839" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="14" y="40" width="72" height="50" rx="4" fill={c} {...sw} />
    <rect x="10" y="28" width="80" height="16" rx="4" fill={c} {...sw} />
    <path d="M50 28 V90" stroke="#ffd36b" strokeWidth="10" /><path d="M50 28 V90" stroke={T} strokeWidth="0" />
    <path d="M50 28 Q34 6 26 18 Q22 28 50 28 Q78 28 74 18 Q66 6 50 28 Z" fill="#ffd36b" {...sw} strokeWidth={4} />
  </svg>
);

export const Abrigo: React.FC<Ico> = ({ s = 160, c = "#d62839" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M34 12 L50 22 L66 12 L88 26 L84 62 L74 58 V92 H26 V58 L16 62 L12 26 Z" fill={c} {...sw} />
    <path d="M50 22 V92" stroke="#fff" strokeWidth="9" /><path d="M26 86 H74" stroke="#fff" strokeWidth="9" />
    <rect x="26" y="54" width="48" height="9" fill="#222" />
  </svg>
);

export const Gorro: React.FC<Ico> = ({ s = 160 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M18 70 Q26 18 60 16 Q80 18 84 50 L72 46 Q64 30 54 34 Q40 40 38 70 Z" fill="#d62839" {...sw} />
    <circle cx="84" cy="54" r="9" fill="#fff" {...sw} strokeWidth={4} />
    <rect x="12" y="66" width="72" height="18" rx="9" fill="#fff" {...sw} />
  </svg>
);

export const Cinturon: React.FC<Ico> = ({ s = 160 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="6" y="38" width="88" height="24" rx="5" fill="#1d1d24" {...sw} />
    <rect x="36" y="32" width="28" height="36" rx="4" fill="none" stroke="#ffd36b" strokeWidth="7" />
    <path d="M50 42 V58" stroke="#ffd36b" strokeWidth="5" />
  </svg>
);

/** Postal antigua. */
export const Postal: React.FC<Ico> = ({ s = 170 }) => (
  <svg width={s} height={s * 0.75} viewBox="0 0 100 75">
    <rect x="4" y="4" width="92" height="67" rx="4" fill="#f4ead2" {...sw} />
    <rect x="10" y="10" width="40" height="55" rx="3" fill="#d62839" stroke={T} strokeWidth="3" />
    <circle cx="30" cy="30" r="8" fill="#f6c9a4" /><path d="M20 50 Q30 38 40 50 V60 H20 Z" fill="#fff" />
    <path d="M58 30 H88 M58 42 H88 M58 54 H80" stroke="#9b8d6e" strokeWidth="3" />
    <rect x="76" y="10" width="14" height="14" fill="#2e9c5a" stroke={T} strokeWidth="2" />
  </svg>
);

export const Periodico: React.FC<Ico> = ({ s = 170 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="10" y="14" width="80" height="72" rx="4" fill="#f4ead2" {...sw} />
    <rect x="18" y="22" width="64" height="10" fill={T} />
    <rect x="18" y="38" width="28" height="30" fill="#d62839" stroke={T} strokeWidth="3" />
    <path d="M52 40 H82 M52 48 H82 M52 56 H82 M52 64 H82 M18 76 H82" stroke="#9b8d6e" strokeWidth="3.5" />
  </svg>
);

export const Paleta: React.FC<Ico> = ({ s = 170 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 10 Q90 12 90 46 Q90 64 72 62 Q60 60 62 72 Q64 90 46 90 Q10 88 10 50 Q12 12 50 10 Z" fill="#e7c9a0" {...sw} />
    {[["#d62839", 32, 34], ["#ffd36b", 52, 26], ["#2e9c5a", 70, 38], ["#3d6fb0", 28, 58], ["#fff", 44, 72]].map(([c, x, y], i) => (
      <circle key={i} cx={x as number} cy={y as number} r="7" fill={c as string} stroke={T} strokeWidth="3" />
    ))}
  </svg>
);

/** Niño Dios en el pesebre. */
export const NinoDios: React.FC<Ico> = ({ s = 200 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="50" cy="36" r="24" fill="none" stroke="#ffd36b" strokeWidth="4" strokeDasharray="4 6" />
    <path d="M14 66 L22 90 M86 66 L78 90 M22 90 L86 66 M78 90 L14 66" stroke="#8a5a3a" strokeWidth="6" strokeLinecap="round" />
    <path d="M14 62 Q50 82 86 62 L82 72 Q50 88 18 72 Z" fill="#e8b64c" {...sw} strokeWidth={4} />
    <path d="M30 62 Q30 48 50 48 Q70 48 70 62 Q50 70 30 62 Z" fill="#fff" {...sw} strokeWidth={4} />
    <circle cx="50" cy="40" r="12" fill="#f6c9a4" {...sw} strokeWidth={4} />
    <path d="M45 41 Q47 43 49 41 M51 41 Q53 43 55 41" fill="none" stroke={T} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// ---------- Noche de Paz / Festivos ----------
/** Paloma de la paz con ramita de olivo. */
export const Paloma: React.FC<Ico & { f?: number }> = ({ s = 220, c = "#f4f6fb", f = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d={`M44 50 Q30 ${26 - 8 * Math.sin(f / 6)} 12 ${22 - 10 * Math.sin(f / 6)} Q22 44 40 58 Z`} fill="#dfe5f2" {...sw} />
    <path d="M20 60 Q34 44 56 46 Q70 36 80 40 L90 42 L82 47 Q80 66 60 72 Q40 76 20 60 Z" fill={c} {...sw} />
    <circle cx="78" cy="43" r="2.4" fill={T} />
    <path d="M20 60 L8 70 L22 68 Z" fill={c} {...sw} strokeWidth={4} />
    <path d="M88 46 Q94 54 92 62" fill="none" stroke="#3e8e41" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="95" cy="54" rx="3.4" ry="2" fill="#5fbf55" stroke={T} strokeWidth="1.5" />
    <ellipse cx="91" cy="60" rx="3.4" ry="2" fill="#5fbf55" stroke={T} strokeWidth="1.5" />
  </svg>
);

/** Guitarra acústica. */
export const Guitarra: React.FC<Ico> = ({ s = 220, c = "#d08a4a" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ rotate: "-30deg" }}>
    <rect x="46" y="4" width="8" height="10" rx="2" fill="#6b3f22" {...sw} strokeWidth={3.5} />
    <rect x="47" y="12" width="6" height="40" fill="#8a5a3a" {...sw} strokeWidth={3.5} />
    <path d="M50 44 C30 44 30 60 36 66 C24 72 28 96 50 96 C72 96 76 72 64 66 C70 60 70 44 50 44 Z" fill={c} {...sw} />
    <circle cx="50" cy="66" r="7" fill={T} />
    <rect x="42" y="82" width="16" height="4" rx="2" fill={T} />
    {[47, 49, 51, 53].map((x) => <line key={x} x1={x} y1="14" x2={x} y2="84" stroke="#f4efe4" strokeWidth="0.8" />)}
  </svg>
);

/** Nota musical (corchea doble). */
export const Nota: React.FC<Ico> = ({ s = 90, c = C.oro }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M36 74 V22 L84 12 V64" fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round" />
    <path d="M36 22 L84 12 V26 L36 36 Z" fill={c} />
    <ellipse cx="26" cy="76" rx="13" ry="10" fill={c} />
    <ellipse cx="74" cy="66" rx="13" ry="10" fill={c} />
  </svg>
);

/** Apretón de manos. */
export const Manos: React.FC<Ico> = ({ s = 180 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M4 40 L22 34 L34 62 L16 70 Z" fill="#5c7a3a" {...sw} />
    <path d="M96 40 L78 34 L66 62 L84 70 Z" fill="#a0522d" {...sw} />
    <path d="M24 40 L44 32 Q52 30 58 36 L74 38 L66 62 Q58 72 48 70 L32 62 Z" fill="#f1c27d" {...sw} />
    <path d="M46 40 L60 50 M42 48 L56 58 M38 54 L50 63" stroke={T} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

/** Chincheta (para "guárdalo"). */
export const Alfiler: React.FC<Ico> = ({ s = 180, c = C.rojo }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 64 L36 94" stroke="#c9cfdc" strokeWidth="5" strokeLinecap="round" />
    <path d="M38 10 L70 26 L64 36 L72 52 L30 62 L36 44 L28 26 Z" fill={c} {...sw} />
    <path d="M40 16 L44 26" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={0.6} />
  </svg>
);

/** Marcador de "guardar". */
export const Guardar: React.FC<Ico> = ({ s = 120, c = C.oro }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M24 8 H76 V92 L50 72 L24 92 Z" fill={c} {...sw} />
  </svg>
);

// ---------- Cesantías / Doce uvas ----------
/** Racimo de uvas. */
export const Uvas: React.FC<Ico> = ({ s = 200, c = "#8e44ad" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 18 Q52 8 60 4" fill="none" stroke="#6b4423" strokeWidth="5" strokeLinecap="round" />
    <path d="M52 16 Q70 4 82 14 Q70 26 52 16 Z" fill="#5fbf55" {...sw} strokeWidth={4} />
    {[[38, 30], [52, 28], [66, 30], [31, 44], [45, 43], [59, 43], [73, 44], [38, 57], [52, 57], [66, 57], [45, 70], [59, 70], [52, 83]].map(([x, y], i) => (
      <g key={i}><circle cx={x} cy={y} r="8.5" fill={c} {...sw} strokeWidth={3.5} /><circle cx={x - 3} cy={y - 3} r="2.4" fill="#fff" opacity={0.5} /></g>
    ))}
  </svg>
);

/** Campana que se balancea (g = ángulo). */
export const Campana: React.FC<Ico & { g?: number }> = ({ s = 180, c = C.oro, g = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ rotate: `${g}deg`, transformOrigin: "50% 10%" }}>
    <circle cx="50" cy="10" r="5" fill={c} {...sw} strokeWidth={3.5} />
    <path d="M50 14 C30 14 26 34 26 52 C26 66 18 72 14 78 H86 C82 72 74 66 74 52 C74 34 70 14 50 14 Z" fill={c} {...sw} />
    <circle cx="50" cy="86" r="8" fill={C.oroOsc} {...sw} strokeWidth={4} />
    <path d="M36 30 Q34 44 36 58" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={0.5} />
  </svg>
);

/** Dos copas de champán brindando. */
export const Copas: React.FC<Ico> = ({ s = 180 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[[-1, 34], [1, 66]].map(([d, x], i) => (
      <g key={i} transform={`rotate(${d * -14} ${x} 60)`}>
        <path d={`M${x - 12} 12 H${x + 12} L${x + 9} 42 Q${x} 52 ${x - 9} 42 Z`} fill="#ffe08a" {...sw} strokeWidth={4} />
        <path d={`M${x} 48 V80 M${x - 10} 82 H${x + 10}`} stroke={T} strokeWidth="5" strokeLinecap="round" />
        <circle cx={x - 3} cy="28" r="2" fill="#fff" /><circle cx={x + 3} cy="20" r="1.6" fill="#fff" />
      </g>
    ))}
    <path d="M50 4 L50 10 M42 6 L45 11 M58 6 L55 11" stroke={C.oro} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

/** Calzones amarillos. */
export const Calzones: React.FC<Ico> = ({ s = 170, c = "#ffd23f" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M10 26 H90 L86 50 Q70 56 62 78 H38 Q30 56 14 50 Z" fill={c} {...sw} />
    <path d="M10 34 H90" stroke={T} strokeWidth="4" />
    <circle cx="50" cy="44" r="4" fill="#ff8a3d" />
  </svg>
);

/** Triángulo de alerta. */
export const Alerta: React.FC<Ico> = ({ s = 200, c = C.oro }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 8 L94 88 H6 Z" fill={c} {...sw} strokeWidth={6} />
    <rect x="45" y="34" width="10" height="30" rx="4" fill={T} />
    <circle cx="50" cy="75" r="6" fill={T} />
  </svg>
);

/** Banco / fondo (edificio con columnas y $). */
export const Banco: React.FC<Ico> = ({ s = 200, c = "#e9dcc0" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M8 34 L50 10 L92 34 Z" fill={c} {...sw} />
    <text x="50" y="31" textAnchor="middle" fontSize="16" fontWeight="900" fill={T} fontFamily="Inter">$</text>
    {[18, 34, 50, 66, 82].map((x) => <rect key={x} x={x - 4.5} y="38" width="9" height="40" fill={c} {...sw} strokeWidth={3.5} />)}
    <rect x="6" y="80" width="88" height="10" rx="2" fill={c} {...sw} />
  </svg>
);

// ---------- Ley de Rescate ----------
/** Botella de licor. */
export const Botella: React.FC<Ico> = ({ s = 180, c = "#7a1f3d" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="43" y="4" width="14" height="8" rx="2" fill={C.oro} {...sw} strokeWidth={3.5} />
    <path d="M44 12 H56 V30 Q70 38 70 52 V90 Q70 96 64 96 H36 Q30 96 30 90 V52 Q30 38 44 30 Z" fill={c} {...sw} />
    <rect x="34" y="56" width="32" height="24" rx="3" fill="#f4efe4" {...sw} strokeWidth={3.5} />
    <path d="M38 40 Q36 60 38 86" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={0.35} fill="none" />
  </svg>
);

/** Tijeras (recorte). a = apertura 0..1 */
export const Tijeras: React.FC<Ico & { a?: number }> = ({ s = 200, c = "#ff5a6e", a = 0.5 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * (8 + a * 14)} 50 50)`}>
        <path d={`M50 50 L${50 + d * 6} 6 L${50 - d * 2} 8 Z`} fill="#d9dfeb" {...sw} strokeWidth={3.5} />
        <circle cx={50 - d * 16} cy="76" r="12" fill="none" stroke={c} strokeWidth="9" />
        <path d={`M50 50 L${50 - d * 12} 66`} stroke={c} strokeWidth="9" strokeLinecap="round" />
      </g>
    ))}
    <circle cx="50" cy="50" r="4" fill={T} />
  </svg>
);

// ---------- Compras en el exterior ----------
/** Carrito de compras. */
export const Carrito: React.FC<Ico> = ({ s = 170, c = "#c9d3ea" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M6 18 H20 L30 66 H80 L90 30 H24" fill="none" stroke={T} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M24 30 H90 L80 66 H30 Z" fill={c} {...sw} />
    {[44, 58, 72].map((x) => <path key={x} d={`M${x} 34 L${x - 2} 62`} stroke={T} strokeWidth="3" />)}
    <circle cx="36" cy="82" r="7" fill="#3a3550" {...sw} strokeWidth={4} /><circle cx="74" cy="82" r="7" fill="#3a3550" {...sw} strokeWidth={4} />
  </svg>
);

/** Bolsa de compras. */
export const BolsaCompra: React.FC<Ico> = ({ s = 170, c = "#ff7ab6" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M36 32 Q36 10 50 10 Q64 10 64 32" fill="none" stroke="#ffd1e6" strokeWidth="8" strokeLinecap="round" />
    <path d="M18 30 H82 L88 92 H12 Z" fill={c} {...sw} />
    <path d="M18 30 L24 92" stroke="#fff" strokeWidth="4" opacity={0.3} />
  </svg>
);

/** Celular con una tienda en pantalla. */
export const Celular: React.FC<Ico> = ({ s = 200, c = "#3a3f5c" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="26" y="4" width="48" height="92" rx="10" fill={c} {...sw} />
    <rect x="31" y="14" width="38" height="68" rx="4" fill="#f4f6fb" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={34 + (i % 2) * 17} y={18 + Math.floor(i / 2) * 22} width="14" height="18" rx="3" fill={["#ff7ab6", C.oro, C.cielo, C.verde][i]} />)}
    <rect x="34" y="66" width="31" height="11" rx="5" fill={C.rojo} />
    <circle cx="50" cy="89" r="3" fill="#9aa6c8" />
  </svg>
);

/** Contrato firmado (hoja con renglones y firma). */
export const Contrato: React.FC<Ico> = ({ s = 180, c = "#f4efe4" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M20 6 H66 L82 22 V94 H20 Z" fill={c} {...sw} />
    <path d="M66 6 V22 H82" fill="#d9cfb8" {...sw} strokeWidth={4} />
    {[34, 44, 54, 64].map((y) => <path key={y} d={`M30 ${y} H${y === 64 ? 56 : 72}`} stroke="#9a8f78" strokeWidth="4" strokeLinecap="round" />)}
    <path d="M30 82 Q38 72 44 82 T58 80 Q64 76 70 82" fill="none" stroke={C.cielo} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

// ---------- SOAT / Ley ya es ley ----------
/** Moto. */
export const Moto: React.FC<Ico & { f?: number }> = ({ s = 200, c = "#ff4757", f = 0 }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 100 70">
    {[20, 80].map((x) => (
      <g key={x} transform={`translate(${x} 52) rotate(${f * 12})`}>
        <circle r="14" fill="#2b2238" {...sw} /><circle r="6" fill="#9aa6c8" /><path d="M-10 0 H10 M0 -10 V10" stroke="#9aa6c8" strokeWidth="2.5" />
      </g>
    ))}
    <path d="M20 52 L38 30 H60 L70 40 L80 52" fill="none" stroke={T} strokeWidth="6" strokeLinejoin="round" />
    <path d="M34 34 Q40 22 58 24 L66 34 Q56 42 40 40 Z" fill={c} {...sw} />
    <path d="M60 24 L68 12 L78 14" fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" />
    <path d="M30 26 H44" stroke={T} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Carro (c = color; amarillo para taxi). */
export const Carro: React.FC<Ico & { taxi?: boolean }> = ({ s = 220, c = "#4cc3ff", taxi = false }) => (
  <svg width={s} height={s * 0.6} viewBox="0 0 120 72">
    {taxi && <rect x="50" y="2" width="20" height="9" rx="2" fill="#ffd23f" {...sw} strokeWidth={3} />}
    <path d="M10 48 Q10 36 22 34 L34 14 Q38 10 46 10 H76 Q84 10 88 16 L100 34 Q112 36 112 48 V56 H10 Z" fill={c} {...sw} />
    <path d="M40 16 H58 V34 H30 Z M64 16 H80 L92 34 H64 Z" fill="#bfe7ff" {...sw} strokeWidth={3.5} />
    {taxi && <path d="M12 44 H110" stroke={T} strokeWidth="4" strokeDasharray="6 6" />}
    {[32, 90].map((x) => <g key={x}><circle cx={x} cy="58" r="11" fill="#2b2238" {...sw} /><circle cx={x} cy="58" r="4" fill="#9aa6c8" /></g>)}
  </svg>
);

/** Cruz médica (salud). */
export const CruzMedica: React.FC<Ico> = ({ s = 180, c = "#2ee59d" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 92 C20 72 6 54 6 34 C6 18 18 8 32 8 C40 8 46 12 50 18 C54 12 60 8 68 8 C82 8 94 18 94 34 C94 54 80 72 50 92 Z" fill="#ff5a6e" {...sw} />
    <path d="M42 30 H58 V42 H70 V58 H58 V70 H42 V58 H30 V42 H42 Z" fill="#fff" {...sw} strokeWidth={3.5} />
  </svg>
);

/** Reloj de arena (k = avance 0..1). */
export const RelojArena: React.FC<Ico & { k?: number }> = ({ s = 180, c = C.oro, k = 0.3 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="22" y="6" width="56" height="8" rx="3" fill="#8a5a3a" {...sw} strokeWidth={3.5} />
    <rect x="22" y="86" width="56" height="8" rx="3" fill="#8a5a3a" {...sw} strokeWidth={3.5} />
    <path d="M28 14 H72 Q72 38 52 50 Q72 62 72 86 H28 Q28 62 48 50 Q28 38 28 14 Z" fill="#dff3ff" fillOpacity={0.35} {...sw} />
    <path d={`M${34 + k * 12} ${24 + k * 22} H${66 - k * 12} Q60 40 50 48 Q40 40 ${34 + k * 12} ${24 + k * 22} Z`} fill={c} />
    <path d={`M32 84 Q${50} ${84 - 26 * k} 68 84 Z`} fill={c} />
    <path d="M50 48 V84" stroke={c} strokeWidth="2" opacity={k < 1 ? 1 : 0} />
  </svg>
);

/** Balanza de la justicia (g = inclinación). */
export const Balanza: React.FC<Ico & { g?: number }> = ({ s = 200, c = C.oro, g = 0 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 14 V86 M34 90 H66" stroke={T} strokeWidth="6" strokeLinecap="round" />
    <path d="M30 90 H70 L64 82 H36 Z" fill={c} {...sw} strokeWidth={4} />
    <g transform={`rotate(${g} 50 20)`}>
      <path d="M14 20 H86" stroke={T} strokeWidth="6" strokeLinecap="round" />
      {[18, 82].map((x) => (
        <g key={x} transform={`rotate(${-g} ${x} 20)`}>
          <path d={`M${x} 20 L${x - 12} 50 M${x} 20 L${x + 12} 50`} stroke={T} strokeWidth="2.5" />
          <path d={`M${x - 15} 50 H${x + 15} Q${x} 66 ${x - 15} 50 Z`} fill={c} {...sw} strokeWidth={4} />
        </g>
      ))}
    </g>
    <circle cx="50" cy="12" r="5" fill={c} {...sw} strokeWidth={3} />
  </svg>
);

// ---------- Reforma calendario / OPS recortes ----------
/** Surtidor de gasolina. */
export const Surtidor: React.FC<Ico> = ({ s = 180, c = "#ff5a5f" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="18" y="12" width="46" height="76" rx="8" fill={c} {...sw} />
    <rect x="26" y="20" width="30" height="20" rx="4" fill="#dff3ff" {...sw} strokeWidth={3.5} />
    <rect x="12" y="86" width="58" height="8" rx="3" fill="#5a5f7a" {...sw} strokeWidth={3.5} />
    <path d="M64 34 H74 Q80 34 80 40 V70 Q80 76 86 76 Q90 76 90 70 V30 L82 22" fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34 56 Q41 46 48 56 Q48 64 41 64 Q34 64 34 56 Z" fill="#ffd23f" {...sw} strokeWidth={3} />
  </svg>
);

/** Computador portátil. */
export const Portatil: React.FC<Ico> = ({ s = 200, c = "#3a3f5c" }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 100 70">
    <rect x="16" y="6" width="68" height="46" rx="5" fill={c} {...sw} />
    <rect x="22" y="12" width="56" height="34" rx="2" fill="#4cc3ff" />
    <path d="M30 38 L42 26 L52 34 L64 20 L72 28" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <path d="M4 56 H96 L90 64 H10 Z" fill="#9aa6c8" {...sw} />
  </svg>
);

/** Nube (servicios en la nube). */
export const Nube: React.FC<Ico> = ({ s = 200, c = "#bfe7ff" }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 100 70">
    <path d="M24 60 Q6 60 6 44 Q6 30 22 28 Q24 10 44 10 Q60 10 66 24 Q72 20 80 22 Q94 26 94 42 Q94 60 76 60 Z" fill={c} {...sw} />
    <path d="M38 46 L50 34 L62 46 M50 34 V56" fill="none" stroke="#3d6fd8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Panel solar con sol. */
export const PanelSolar: React.FC<Ico> = ({ s = 200, c = "#2f5fd0" }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx="78" cy="18" r="10" fill="#ffd23f" {...sw} strokeWidth={3.5} />
    <path d="M14 46 H80 L90 78 H4 Z" fill={c} {...sw} />
    <path d="M36 46 L32 78 M58 46 L62 78 M10 62 H85" stroke="#9fc3ff" strokeWidth="3" />
    <path d="M47 78 V92 M34 94 H60" stroke={T} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
