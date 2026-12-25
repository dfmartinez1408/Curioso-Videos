import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./estilo";

/** Fondo azul noche con curvas de nivel que se mueven despacio y viñeta. */
export type Tema = { fondo1: string; fondo2: string; lineas: string };
export const TEMAS: Record<string, Tema> = {
  noticia: { fondo1: C.fondo1, fondo2: C.fondo2, lineas: C.cielo },
  historia: { fondo1: "#120b05", fondo2: "#3a2410", lineas: "#f5b82e" },
  sabias: { fondo1: "#04110c", fondo2: "#0f3324", lineas: "#2ee59d" },
  tradicion: { fondo1: "#140a06", fondo2: "#3d1f12", lineas: "#ff8a3d" },
  navidad: { fondo1: "#14040a", fondo2: "#4a0f1c", lineas: "#ffd36b" },
  pino: { fondo1: "#03100a", fondo2: "#0e2c1c", lineas: "#ffd36b" },
  uva: { fondo1: "#0b0416", fondo2: "#2a1046", lineas: "#c77dff" },
  ciruela: { fondo1: "#10040e", fondo2: "#3a0f2e", lineas: "#ff7ab6" },
  petroleo: { fondo1: "#03100f", fondo2: "#0c2e30", lineas: "#4fd1c5" },
};

export const Fondo: React.FC<{ tema?: Tema; particulas?: boolean }> = ({ tema = TEMAS.noticia, particulas = false }) => {
  const f = useCurrentFrame();
  const curvas = Array.from({ length: 14 }, (_, i) => {
    const r = 120 + i * 95;
    const d = `M ${-200} ${960 + Math.sin(i) * 40} ` +
      Array.from({ length: 9 }, (_, k) => {
        const x = -200 + (k + 1) * 185;
        const y = 960 + Math.sin(k * 0.9 + i * 0.7 + f / 90) * (30 + i * 6) - r + i * 140 - 700;
        return `S ${x - 90} ${y + 40} ${x} ${y}`;
      }).join(" ");
    return <path key={i} d={d} fill="none" stroke={tema.lineas} strokeOpacity={0.06} strokeWidth={2} />;
  });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 35%, ${tema.fondo2} 0%, ${tema.fondo1} 70%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g style={{ translate: `0px ${interpolate(f, [0, 3000], [0, -200])}px` }}>{curvas}</g>
      </svg>
      {particulas && <Particulas color={tema.lineas} />}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(60% 40% at 50% 85%, rgba(245,184,46,0.10), transparent 70%), radial-gradient(90% 70% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Motas de luz desenfocadas que suben despacio (profundidad de campo). */
const Particulas: React.FC<{ color: string }> = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <defs><filter id="bokeh"><feGaussianBlur stdDeviation="6" /></filter></defs>
      {Array.from({ length: 26 }, (_, i) => {
        const x = (i * 397) % 1080 + Math.sin(f / 60 + i) * 30;
        const vel = 0.35 + (i % 5) * 0.15;
        const y = 1980 - ((f * vel + i * 211) % 2100);
        const r = 6 + (i % 4) * 5;
        const a = 0.08 + 0.1 * (0.5 + 0.5 * Math.sin(f / 25 + i * 2));
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={a} filter="url(#bokeh)" />;
      })}
    </svg>
  );
};
