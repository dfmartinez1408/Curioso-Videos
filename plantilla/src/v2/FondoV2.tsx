import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import type { Tema } from "../base/Fondo";
import { Capa } from "./Camara";

/**
 * Fondo v2 en 4 capas de profundidad (parallax con la cámara global):
 *  0,15  cielo: degradado del tema + halos grandes muy desenfocados que respiran
 *  0,35  plano de perspectiva: retícula 3D (CSS) que avanza hacia la cámara
 *  0,60  bokeh: discos de luz desenfocados que flotan
 *  1,40  polvo cercano: motas pequeñas y rápidas, delante de todo el fondo
 */
export const FondoV2: React.FC<{ tema: Tema }> = ({ tema }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: tema.fondo1, overflow: "hidden" }}>
      <Capa prof={0.15}>
        <AbsoluteFill style={{ inset: -60, background: `radial-gradient(110% 70% at 50% 30%, ${tema.fondo2} 0%, ${tema.fondo1} 72%)` }} />
        {[0, 1, 2].map((i) => {
          const r = 520 + i * 160;
          const x = 540 + Math.sin(f / (180 + i * 40) + i * 2) * 220;
          const y = 520 + i * 420 + Math.cos(f / (220 + i * 30) + i) * 120;
          return <div key={i} style={{ position: "absolute", left: x - r / 2, top: y - r / 2, width: r, height: r, borderRadius: "50%",
            background: `radial-gradient(circle, ${tema.lineas}${["26", "1a", "14"][i]} 0%, transparent 70%)`, filter: "blur(30px)",
            scale: `${1 + 0.06 * Math.sin(f / 50 + i)}` }} />;
        })}
      </Capa>
      <Capa prof={0.35}>
        <div style={{ position: "absolute", left: -540, right: -540, top: 1150, height: 1400, perspective: 900, perspectiveOrigin: "50% 0%" }}>
          <div style={{ position: "absolute", inset: 0, transform: "rotateX(72deg)", transformOrigin: "50% 0%",
            backgroundImage: `linear-gradient(${tema.lineas}33 2px, transparent 2px), linear-gradient(90deg, ${tema.lineas}33 2px, transparent 2px)`,
            backgroundSize: "120px 120px", backgroundPosition: `0px ${(f * 1.6) % 120}px`,
            maskImage: "linear-gradient(180deg, transparent 0%, #000 25%, #000 60%, transparent 100%)", opacity: 0.55 }} />
        </div>
        <div style={{ position: "absolute", left: -100, right: -100, top: 1120, height: 80, background: `radial-gradient(50% 50% at 50% 50%, ${tema.lineas}40, transparent 70%)`, filter: "blur(18px)" }} />
      </Capa>
      <Capa prof={0.6}>
        {Array.from({ length: 14 }, (_, i) => {
          const r = 30 + random(`b${i}`) * 90;
          const x = random(`bx${i}`) * 1180 - 50 + Math.sin(f / 70 + i) * 30;
          const y = ((random(`by${i}`) * 2100 - f * (0.25 + random(`bv${i}`) * 0.4)) % 2100 + 2100) % 2100 - 90;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%",
            background: i % 3 ? tema.lineas : "#f5b82e", opacity: 0.07 + random(`bo${i}`) * 0.08, filter: `blur(${6 + r / 8}px)` }} />;
        })}
      </Capa>
      <Capa prof={1.4}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = random(`p${i}`) * 1080 + Math.sin(f / 30 + i) * 12;
          const y = ((random(`py${i}`) * 2000 - f * (1.2 + random(`pv${i}`) * 1.4)) % 2000 + 2000) % 2000 - 40;
          const a = interpolate(Math.sin(f / 20 + i * 1.7), [-1, 1], [0.15, 0.55]);
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4, height: 4, borderRadius: 2, background: "#fff", opacity: a * 0.6, boxShadow: `0 0 8px ${tema.lineas}` }} />;
        })}
      </Capa>
    </AbsoluteFill>
  );
};
