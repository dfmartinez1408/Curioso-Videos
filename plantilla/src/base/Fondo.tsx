import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./estilo";

/** Fondo azul noche con curvas de nivel que se mueven despacio y viñeta. */
export const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const curvas = Array.from({ length: 14 }, (_, i) => {
    const r = 120 + i * 95;
    const d = `M ${-200} ${960 + Math.sin(i) * 40} ` +
      Array.from({ length: 9 }, (_, k) => {
        const x = -200 + (k + 1) * 185;
        const y = 960 + Math.sin(k * 0.9 + i * 0.7 + f / 90) * (30 + i * 6) - r + i * 140 - 700;
        return `S ${x - 90} ${y + 40} ${x} ${y}`;
      }).join(" ");
    return <path key={i} d={d} fill="none" stroke={C.cielo} strokeOpacity={0.05} strokeWidth={2} />;
  });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 35%, ${C.fondo2} 0%, ${C.fondo1} 70%)` }}>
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
