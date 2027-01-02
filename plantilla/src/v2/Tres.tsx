import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clamp, inOut } from "../base/estilo";

/**
 * Escenas 3D reales con @remotion/three (React Three Fiber):
 * luz direccional con sombras suaves (PCF soft), luz de relleno hemisférica, entorno de estudio (RoomEnvironment)
 * para que los materiales PBR (metal, papel, cartón) reflejen, y cámara con movimiento suave (nunca lineal).
 */
export type Cam = { f: number; pos: [number, number, number]; mira?: [number, number, number] };

const CamaraAnimada: React.FC<{ claves: Cam[] }> = ({ claves }) => {
  const f = useCurrentFrame();
  const { camera } = useThree();
  let i = claves.findIndex((c) => c.f > f);
  if (i === -1) i = claves.length;
  const A = claves[Math.max(0, i - 1)], B = claves[Math.min(i, claves.length - 1)];
  const k = A === B ? 1 : interpolate(f, [A.f, B.f], [0, 1], { ...clamp, easing: inOut });
  const lerp = (a: number[], b: number[]) => a.map((v, j) => v + (b[j] - v) * k) as [number, number, number];
  const p = lerp(A.pos, B.pos);
  const m = lerp(A.mira ?? [0, 0, 0], B.mira ?? [0, 0, 0]);
  // respiración de cámara: deriva mínima continua
  camera.position.set(p[0] + Math.sin(f / 50) * 0.05, p[1] + Math.sin(f / 70) * 0.04, p[2]);
  camera.lookAt(m[0], m[1], m[2]);
  return null;
};

const Entorno: React.FC = () => {
  const { gl, scene } = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 0.82;
    scene.environmentIntensity = 0.55;
  }, [gl, scene]);
  return null;
};

/** Lienzo 3D transparente sobre la zona central, con luces, sombra en el "piso" y cámara animada. */
export const Escena3D: React.FC<{ claves: Cam[]; alto?: number; top?: number; piso?: number; children: React.ReactNode }> = ({
  claves, alto = 780, top = 330, piso = -1.2, children,
}) => {
  const { width } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 0, top, width, height: alto }}>
      <ThreeCanvas width={width} height={alto} shadows={{ type: THREE.PCFSoftShadowMap }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        camera={{ fov: 34, position: claves[0].pos, near: 0.1, far: 100 }}>
        <Entorno />
        <CamaraAnimada claves={claves} />
        <hemisphereLight args={["#cfe3ff", "#2a1d10", 0.55]} />
        <directionalLight position={[3.5, 6, 4.5]} intensity={1.9} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-radius={6} shadow-bias={-0.0004} />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#9fc3ff" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, piso, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <shadowMaterial transparent opacity={0.38} />
        </mesh>
        {children}
      </ThreeCanvas>
    </div>
  );
};

// ---------- texturas dibujadas en canvas (papel con texto) ----------
const usarTextura = (dibuja: (c: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number, deps: unknown[]) =>
  useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    const c = cv.getContext("2d")!;
    dibuja(c, w, h);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

const papel = (c: CanvasRenderingContext2D, w: number, h: number, encabezado: string, titulo: string, sello?: { texto: string; color: string }) => {
  c.fillStyle = "#f6efdc"; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(120,90,40,.12)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#8a7a5a"; c.font = "600 34px Inter, sans-serif"; c.textAlign = "center";
  c.fillText(encabezado.toUpperCase(), w / 2, 110);
  c.fillStyle = "#2b2238"; c.font = "120px 'Bebas Neue', Impact, sans-serif";
  c.fillText(titulo, w / 2, 250);
  c.fillStyle = "#c9b98f"; c.fillRect(w * 0.18, 290, w * 0.64, 6);
  for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(60,50,40,.28)"; c.fillRect(110, 360 + i * 70, (w - 220) * (i % 3 === 2 ? 0.6 : 1), 16); }
  c.strokeStyle = "#2a5bd7"; c.lineWidth = 6; c.beginPath(); c.moveTo(w * 0.58, h - 150);
  c.bezierCurveTo(w * 0.64, h - 210, w * 0.7, h - 90, w * 0.76, h - 160); c.bezierCurveTo(w * 0.8, h - 200, w * 0.84, h - 130, w * 0.88, h - 150); c.stroke();
  if (sello) {
    c.save(); c.translate(w * 0.5, h * 0.7); c.rotate(-0.22);
    c.strokeStyle = sello.color; c.lineWidth = 14; c.globalAlpha = 0.9;
    c.strokeRect(-330, -90, 660, 180); c.lineWidth = 5; c.strokeRect(-310, -72, 620, 144);
    c.fillStyle = sello.color; c.font = "150px 'Bebas Neue', Impact, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(sello.texto, 0, 8); c.restore();
  }
};

/** Documento 3D (hoja con grosor). `sellado` = el sello ya está impreso en la hoja. */
export const Documento3D: React.FC<{ encabezado: string; titulo: string; sello?: { texto: string; color: string }; sellado?: boolean; position?: [number, number, number]; rotation?: [number, number, number]; escala?: number }> = ({
  encabezado, titulo, sello, sellado = false, position = [0, 0, 0], rotation = [0, 0, 0], escala = 1,
}) => {
  const tex = usarTextura((c, w, h) => papel(c, w, h, encabezado, titulo, sellado ? sello : undefined), 1024, 1400, [encabezado, titulo, sellado]);
  return (
    <mesh position={position} rotation={rotation} scale={escala} castShadow receiveShadow>
      <boxGeometry args={[2.2, 3.0, 0.03]} />
      <meshStandardMaterial attach="material-0" color="#efe6cf" roughness={0.9} />
      <meshStandardMaterial attach="material-1" color="#efe6cf" roughness={0.9} />
      <meshStandardMaterial attach="material-2" color="#efe6cf" roughness={0.9} />
      <meshStandardMaterial attach="material-3" color="#efe6cf" roughness={0.9} />
      <meshStandardMaterial attach="material-4" map={tex} roughness={0.82} />
      <meshStandardMaterial attach="material-5" color="#e6dcc2" roughness={0.9} />
    </mesh>
  );
};

/** Sello de goma 3D: mango de madera + base metálica + goma del color del sello. */
export const Sello3D: React.FC<{ color: string; position: [number, number, number]; rotation?: [number, number, number] }> = ({ color, position, rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh position={[0, 0.95, 0]} castShadow><sphereGeometry args={[0.32, 32, 24]} /><meshStandardMaterial color="#8a5a3a" roughness={0.55} /></mesh>
    <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.13, 0.17, 0.7, 32]} /><meshStandardMaterial color="#9a6a44" roughness={0.5} /></mesh>
    <mesh position={[0, 0.15, 0]} castShadow><boxGeometry args={[1.25, 0.16, 0.5]} /><meshStandardMaterial color="#b8bcc8" metalness={0.9} roughness={0.28} /></mesh>
    <mesh position={[0, 0.03, 0]} castShadow><boxGeometry args={[1.18, 0.08, 0.44]} /><meshStandardMaterial color={color} roughness={0.7} /></mesh>
  </group>
);

/** Moneda dorada PBR (metal pulido con canto). */
export const Moneda3D: React.FC<{ position: [number, number, number]; rotation?: [number, number, number]; r?: number }> = ({ position, rotation = [0, 0, 0], r = 0.42 }) => (
  <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow><cylinderGeometry args={[r, r, 0.09, 48]} /><meshStandardMaterial color="#f2c14e" metalness={1} roughness={0.22} /></mesh>
    <mesh position={[0, 0.047, 0]}><torusGeometry args={[r * 0.78, 0.018, 8, 48]} /><meshStandardMaterial color="#d79a1e" metalness={1} roughness={0.3} /></mesh>
  </group>
);

/** Paquete de cartón con cinta. */
export const Paquete3D: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number]; escala?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], escala = 1 }) => (
  <group position={position} rotation={rotation} scale={escala}>
    <mesh castShadow receiveShadow><boxGeometry args={[1.6, 1.1, 1.2]} /><meshStandardMaterial color="#c8935a" roughness={0.85} /></mesh>
    <mesh position={[0, 0.555, 0]}><boxGeometry args={[0.3, 0.012, 1.22]} /><meshStandardMaterial color="#e9d9b0" roughness={0.4} /></mesh>
    <mesh position={[0, 0, 0.605]}><boxGeometry args={[0.3, 1.1, 0.012]} /><meshStandardMaterial color="#e9d9b0" roughness={0.4} /></mesh>
    <mesh position={[-0.45, 0.2, 0.607]}><planeGeometry args={[0.5, 0.32]} /><meshStandardMaterial color="#ffffff" roughness={0.6} /></mesh>
  </group>
);

/** Casa con techo a dos aguas, puerta y ventanas. `gris` (0..1) la apaga hacia gris. */
export const Casa3D: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number]; gris?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], gris = 0 }) => {
  const mezcla = (a: string, b: string) => `#${new THREE.Color(a).lerp(new THREE.Color(b), gris).getHexString()}`;
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, 0.6, 0]}><boxGeometry args={[2, 1.2, 1.5]} /><meshStandardMaterial color={mezcla("#f1e3c6", "#6b7080")} roughness={0.8} /></mesh>
      <mesh castShadow position={[0, 1.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.62, 0.9, 4]} /><meshStandardMaterial color={mezcla("#d9534f", "#4b4f5c")} roughness={0.6} /></mesh>
      <mesh position={[0, 0.38, 0.752]}><boxGeometry args={[0.42, 0.76, 0.02]} /><meshStandardMaterial color={mezcla("#7a4a2a", "#3a3d48")} roughness={0.7} /></mesh>
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.75, 0.752]}><boxGeometry args={[0.36, 0.32, 0.02]} /><meshStandardMaterial color={mezcla("#9fd6ff", "#56607a")} emissive={mezcla("#ffd27a", "#000000")} emissiveIntensity={0.35 * (1 - gris)} roughness={0.2} metalness={0.1} /></mesh>
      ))}
    </group>
  );
};

/** Contrato 3D que se parte por la mitad: `k` 0 = entero, 1 = mitades separadas (la derecha se apaga). */
export const ContratoPartido3D: React.FC<{ k: number; position?: [number, number, number] }> = ({ k, position = [0, 0, 0] }) => {
  const tex = usarTextura((c, w, h) => papel(c, w, h, "Prestación de servicios", "CONTRATO"), 1024, 1400, []);
  const mitad = (lado: -1 | 1) => {
    const t = tex.clone(); t.needsUpdate = true;
    t.repeat.set(0.5, 1); t.offset.set(lado === -1 ? 0 : 0.5, 0);
    return t;
  };
  const izq = useMemo(() => mitad(-1), [tex]); // eslint-disable-line react-hooks/exhaustive-deps
  const der = useMemo(() => mitad(1), [tex]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group position={position}>
      {([-1, 1] as const).map((lado) => (
        <mesh key={lado} castShadow receiveShadow position={[lado * (0.55 + k * 0.45), -k * 0.15 * (lado === 1 ? 1 : 0), 0]}
          rotation={[0, lado * k * 0.35, lado * -k * 0.12]}>
          <boxGeometry args={[1.1, 3.0, 0.03]} />
          <meshStandardMaterial attach="material-0" color="#efe6cf" />
          <meshStandardMaterial attach="material-1" color="#efe6cf" />
          <meshStandardMaterial attach="material-2" color="#efe6cf" />
          <meshStandardMaterial attach="material-3" color="#efe6cf" />
          <meshStandardMaterial attach="material-4" map={lado === -1 ? izq : der} roughness={0.82} transparent opacity={lado === 1 ? 1 - 0.55 * k : 1} />
          <meshStandardMaterial attach="material-5" color="#e6dcc2" />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Mesa circular genérica de un consejo (15 puestos): mesa, sillas y una luz por puesto.
 * `color(i)` da el color de la luz del puesto i (null = apagado, gris).
 */
export const Mesa3D: React.FC<{ puestos?: number; color: (i: number) => string | null; position?: [number, number, number]; giro?: number }> = ({
  puestos = 15, color, position = [0, 0, 0], giro = 0,
}) => (
  <group position={position} rotation={[0, giro, 0]}>
    <mesh castShadow receiveShadow position={[0, 0, 0]}>
      <cylinderGeometry args={[2.1, 2.1, 0.12, 96, 1, false]} />
      <meshStandardMaterial color="#3a4a66" roughness={0.35} metalness={0.25} />
    </mesh>
    <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[1.05, 1.9, 96]} />
      <meshStandardMaterial color="#e9edf5" roughness={0.6} />
    </mesh>
    <mesh position={[0, -0.6, 0]} castShadow><cylinderGeometry args={[0.6, 0.8, 1.1, 48]} /><meshStandardMaterial color="#2a3448" roughness={0.6} /></mesh>
    {Array.from({ length: puestos }, (_, i) => {
      const a = (i / puestos) * Math.PI * 2;
      const c = color(i);
      const x = Math.sin(a), z = Math.cos(a);
      return (
        <group key={i}>
          <mesh position={[x * 1.6, 0.09, z * 1.6]} rotation={[0, a, 0]}>
            <boxGeometry args={[0.32, 0.05, 0.16]} />
            <meshStandardMaterial color={c ?? "#7c8597"} emissive={c ?? "#000000"} emissiveIntensity={c ? 1.6 : 0} roughness={0.4} />
          </mesh>
          <group position={[x * 2.5, -0.35, z * 2.5]} rotation={[0, a, 0]}>
            <mesh castShadow position={[0, 0, 0]}><boxGeometry args={[0.42, 0.08, 0.42]} /><meshStandardMaterial color={c ? "#5a6478" : "#4a5263"} roughness={0.7} /></mesh>
            <mesh castShadow position={[0, 0.32, 0.19]}><boxGeometry args={[0.42, 0.6, 0.06]} /><meshStandardMaterial color={c ? "#5a6478" : "#4a5263"} roughness={0.7} /></mesh>
          </group>
        </group>
      );
    })}
  </group>
);

const Rueda: React.FC<{ position: [number, number, number]; r?: number; ancho?: number; giro?: number }> = ({ position, r = 0.32, ancho = 0.14, giro = 0 }) => (
  <group position={position} rotation={[Math.PI / 2, 0, 0]}>
    <mesh castShadow rotation={[0, giro, 0]}><torusGeometry args={[r * 0.78, r * 0.24, 16, 40]} /><meshStandardMaterial color="#1c1f26" roughness={0.9} /></mesh>
    <mesh rotation={[0, giro, 0]}><cylinderGeometry args={[r * 0.55, r * 0.55, ancho, 24]} /><meshStandardMaterial color="#c9ced8" metalness={0.9} roughness={0.25} /></mesh>
  </group>
);

/** Moto genérica (sin marca) construida con primitivas. `giro`: rotación de las ruedas. */
export const Moto3D: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number]; escala?: number; color?: string; giro?: number }> = ({
  position = [0, 0, 0], rotation = [0, 0, 0], escala = 1, color = "#e0453a", giro = 0,
}) => (
  <group position={position} rotation={rotation} scale={escala}>
    <Rueda position={[-0.75, 0, 0]} giro={giro} />
    <Rueda position={[0.75, 0, 0]} giro={giro} />
    {/* chasis y tanque */}
    <mesh castShadow position={[0, 0.38, 0]} rotation={[0, 0, 0.08]}><boxGeometry args={[1.0, 0.14, 0.16]} /><meshStandardMaterial color="#2b2f38" metalness={0.6} roughness={0.35} /></mesh>
    <mesh castShadow position={[0.15, 0.58, 0]} scale={[1, 0.62, 0.7]}><sphereGeometry args={[0.34, 32, 20]} /><meshStandardMaterial color={color} metalness={0.3} roughness={0.25} /></mesh>
    <mesh castShadow position={[-0.35, 0.56, 0]}><boxGeometry args={[0.55, 0.09, 0.28]} /><meshStandardMaterial color="#15171c" roughness={0.8} /></mesh>
    <mesh castShadow position={[-0.55, 0.46, 0]} rotation={[0, 0, -0.35]}><boxGeometry args={[0.42, 0.1, 0.24]} /><meshStandardMaterial color={color} metalness={0.3} roughness={0.3} /></mesh>
    {/* motor */}
    <mesh castShadow position={[0.05, 0.22, 0]}><boxGeometry args={[0.36, 0.26, 0.26]} /><meshStandardMaterial color="#8d939e" metalness={0.8} roughness={0.35} /></mesh>
    {/* horquilla, manubrio y farol */}
    <mesh castShadow position={[0.62, 0.42, 0]} rotation={[0, 0, -0.42]}><cylinderGeometry args={[0.035, 0.035, 0.85, 12]} /><meshStandardMaterial color="#c9ced8" metalness={0.9} roughness={0.2} /></mesh>
    <mesh castShadow position={[0.48, 0.86, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 0.62, 12]} /><meshStandardMaterial color="#2b2f38" metalness={0.6} roughness={0.3} /></mesh>
    <mesh position={[0.62, 0.72, 0]} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.1, 0.12, 0.08, 20]} /><meshStandardMaterial color="#fff6d6" emissive="#ffe8a0" emissiveIntensity={1.2} /></mesh>
    {/* escape */}
    <mesh castShadow position={[-0.35, 0.16, 0.16]} rotation={[0, 0, Math.PI / 2 + 0.12]}><cylinderGeometry args={[0.05, 0.06, 0.7, 14]} /><meshStandardMaterial color="#b8bec9" metalness={1} roughness={0.2} /></mesh>
  </group>
);

/** Carro familiar genérico (sin marca). */
export const Carro3D: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number]; escala?: number; color?: string; giro?: number }> = ({
  position = [0, 0, 0], rotation = [0, 0, 0], escala = 1, color = "#2f7de1", giro = 0,
}) => (
  <group position={position} rotation={rotation} scale={escala}>
    {[[-0.78, 0.42], [0.78, 0.42], [-0.78, -0.42], [0.78, -0.42]].map(([x, z], i) => <Rueda key={i} position={[x, 0, z]} r={0.3} giro={giro} />)}
    <mesh castShadow receiveShadow position={[0, 0.32, 0]}><boxGeometry args={[2.3, 0.42, 0.95]} /><meshStandardMaterial color={color} metalness={0.45} roughness={0.28} /></mesh>
    <mesh castShadow position={[-0.1, 0.72, 0]}><boxGeometry args={[1.25, 0.42, 0.85]} /><meshStandardMaterial color={color} metalness={0.45} roughness={0.28} /></mesh>
    <mesh position={[-0.1, 0.74, 0]}><boxGeometry args={[1.27, 0.3, 0.87]} /><meshStandardMaterial color="#1b2a3f" metalness={0.9} roughness={0.08} /></mesh>
    {[0.43, -0.43].map((z) => <mesh key={z} position={[1.16, 0.36, z * 0.75]}><boxGeometry args={[0.02, 0.1, 0.2]} /><meshStandardMaterial color="#fff6d6" emissive="#ffe8a0" emissiveIntensity={1.2} /></mesh>)}
    {[0.43, -0.43].map((z) => <mesh key={`t${z}`} position={[-1.16, 0.38, z * 0.75]}><boxGeometry args={[0.02, 0.1, 0.2]} /><meshStandardMaterial color="#c0262d" emissive="#c0262d" emissiveIntensity={0.8} /></mesh>)}
  </group>
);
