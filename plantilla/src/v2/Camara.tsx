import { interpolate, useCurrentFrame } from "remotion";
import { clamp, inOut } from "../base/estilo";

/**
 * Cámara viva v2: deriva lenta y continua (suma de senos, nunca lineal) que todas las capas leen.
 * Cada capa se desplaza según su profundidad `prof` (0 = infinito, 1 = plano de los objetos, >1 = más cerca),
 * lo que da el parallax 2.5D. Con `useCamara(f)` se obtiene el desplazamiento global en px.
 */
export const useCamara = (f: number) => ({
  x: 16 * Math.sin(f / 97) + 6 * Math.sin(f / 41 + 0.7),
  y: 11 * Math.sin(f / 83 + 1.3) + 4 * Math.sin(f / 37),
  giro: 0.35 * Math.sin(f / 131),
});

/** Capa de parallax a pantalla completa con su profundidad. Usa el cuadro absoluto del video si se pasa `abs`. */
export const Capa: React.FC<{ prof: number; abs?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ prof, abs, children, style }) => {
  const f0 = useCurrentFrame();
  const c = useCamara(abs ?? f0);
  return (
    <div style={{ position: "absolute", inset: 0, translate: `${c.x * prof}px ${c.y * prof}px`, rotate: `${c.giro * prof * 0.5}deg`, ...style }}>
      {children}
    </div>
  );
};

/**
 * Plano de una escena: Ken Burns (acercamiento lento 1 → 1,06 con curva) + paneo suave en la dirección `dir`
 * + parallax de la cámara global. Nada queda quieto: el movimiento empieza en el cuadro 0 y no se detiene.
 */
export const Plano: React.FC<{ dur: number; desde: number; dir?: 1 | -1; zoom?: number; children: React.ReactNode }> = ({ dur, desde, dir = 1, zoom = 0.06, children }) => {
  const f = useCurrentFrame();
  const c = useCamara(f + desde);
  const k = interpolate(f, [0, Math.max(dur, 2)], [0, 1], { ...clamp, easing: inOut });
  const s = 1 + zoom * k;
  const px = dir * interpolate(k, [0, 1], [-14, 14]);
  return (
    <div style={{ position: "absolute", inset: 0, scale: `${s}`, translate: `${px + c.x}px ${c.y}px`, rotate: `${c.giro}deg`, transformOrigin: "50% 42%" }}>
      {children}
    </div>
  );
};
