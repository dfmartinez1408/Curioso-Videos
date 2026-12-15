import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./estilo";

/** Fondo azul noche con curvas de nivel que se mueven despacio y viñeta. */
export type Tema = { fondo1: string; fondo2: string; lineas: string };
export const TEMAS: Record<string, Tema> = {
  noticia: { fondo1: C.fondo1, fondo2: C.fondo2, lineas: C.cielo },
  historia: { fondo1: "#120b05", fondo2: "#3a2410", lineas: "#f5b82e" },
  sabias: { fondo1: "#04110c", fondo2: "#0f3324", lineas: "#2ee59d" },
  tradicion: { fondo1: "#140a06", fondo2: "#3d1f12", lineas: "#ff8a3d" },
};

export const Fondo: React.FC<{ tema?: Tema }> = ({ tema = TEMAS.noticia }) => {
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
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(60% 40% at 50% 85%, rgba(245,184,46,0.10), transparent 70%), radial-gradient(90% 70% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
