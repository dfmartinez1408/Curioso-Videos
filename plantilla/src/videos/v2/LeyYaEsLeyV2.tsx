import { CameraMotionBlur } from "@remotion/motion-blur";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { Centro } from "../../base/VideoCN";
import { Balanza, Calendario, CruzMedica, RelojArena } from "../../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import { Cierre, type WF } from "../Catatumbo";
import { CifraRebote, Kinetica } from "../../v2/Texto";
import { Casa3D, ContratoPartido3D, Documento3D, Escena3D, Moneda3D, Paquete3D, Sello3D } from "../../v2/Tres";
import { LineasV2 } from "../../v2/VideoV2";

export const meta = { tag: "Ley 2646 de 2026", titulo: "LEY DE RESCATE", subtitulo: "Ya es ley: lo que cambia", tema: "noticia" as const, grado: "economia" as const, expresion: "normal" as const };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.13), rgba(255,255,255,.03))";
const sombra = "0 30px 60px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.35)";

export const LeyYaEsLeyV2: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <LineasV2 t={t} escenas={[
      { nodo: <Firmada w={w(0)} /> },
      { nodo: <Enero w={w(1)} />, fuga: true },
      { nodo: <Compras w={w(2)} /> },
      { nodo: <Salud w={w(3)} /> },
      { nodo: <Patrimonio w={w(4)} /> },
      { nodo: <Contratos w={w(5)} />, fuga: true },
      { nodo: <Facultades w={w(6)} /> },
      { nodo: <Corte w={w(7)} /> },
      { nodo: <Pregunta w={w(8)} />, fuga: true },
      { nodo: <Cierre w={w(9)} />, trans: "fade" },
    ]} />
  );
};

/** Número de cambio con el título (2D con profundidad). */
const Cambio: React.FC<{ n: number; titulo: string; at?: number; top?: number }> = ({ n, titulo, at = 2, top = 350 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
      <div style={{ width: 100, height: 100, borderRadius: 50, background: `radial-gradient(circle at 35% 30%, #ffe28a, ${C.oro} 55%, ${C.oroOsc})`, color: C.tinta,
        fontFamily: bebas, fontSize: 80, lineHeight: "104px", textAlign: "center", boxShadow: `${sombra}, 0 0 40px ${C.oro}88`, border: "5px solid #fff" }}>{n}</div>
      <Kinetica at={at} tam={88}>{titulo}</Kinetica>
    </div>
  );
};

/** Tarjeta de vidrio con profundidad (sombra larga + reflejo superior). */
const Vidrio: React.FC<{ at: number; borde: string; children: React.ReactNode; desde?: number; ancho?: number }> = ({ at, borde, children, desde = -1, ancho = 900 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 14);
  return (
    <div style={{ width: ancho, padding: "22px 34px", borderRadius: 28, background: vidrio, border: `3px solid ${borde}`, boxShadow: `${sombra}, inset 0 2px 0 rgba(255,255,255,.25)`,
      opacity: Math.min(1, s * 1.6), translate: `${(1 - s) * desde * 600}px 0px`, rotate: `${(1 - s) * desde * -6}deg`, filter: `blur(${(1 - Math.min(1, s)) * 8}px)` }}>
      {children}
    </div>
  );
};

const Firmada: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ya = w("ley", 1);
  // sello: baja, golpea en `ya`, se queda 4 cuadros y sube
  const y = interpolate(f, [ya - 12, ya, ya + 4, ya + 20], [2.6, -1.16, -1.16, 2.8], { ...clamp, easing: suave });
  const x = interpolate(f, [ya + 4, ya + 24], [0, 1.6], { ...clamp, easing: suave });
  const golpe = interpolate(f, [ya, ya + 2, ya + 10], [0, 1, 0], clamp);
  return (
    <>
      <Sfxs cues={[[30, "pop"], [ya - 22, "subida"], [ya, "golpe"], [w("24"), "pop"], [w("2646"), "ding", 0.6]]} />
      <div style={{ position: "absolute", inset: 0, translate: `0px ${golpe * 6}px` }}>
        <Escena3D top={300} alto={640} claves={[{ f: 0, pos: [0.9, 4.6, 4.4], mira: [0, -1.2, 0.1] }, { f: ya, pos: [0, 3.3, 3.1], mira: [0, -1.2, 0.15] }, { f: ya + 120, pos: [-0.35, 2.9, 2.8], mira: [0, -1.2, 0.1] }]}>
          <Documento3D encabezado="Congreso de la República" titulo="LEY DE RESCATE" sello={{ texto: "YA ES LEY", color: "#1a9e60" }} sellado={f >= ya}
            position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0.06]} />
          <Sello3D color="#1a9e60" position={[x, y, 0.62]} rotation={[0, 0.2, 0]} />
        </Escena3D>
      </div>
      <div style={{ position: "absolute", top: 930, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
        <div style={{ scale: `${salta(f, w("24"), FPS, 11)}`, filter: `drop-shadow(${sombra.split(",")[0]})` }}><Calendario mes="DIC" dia="24" s={150} /></div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Kinetica at={w("2646")} tam={100}>LEY <span style={{ color: C.oro }}>2646</span></Kinetica>
          <Kinetica at={w("2646") + 6} tam={58} color={C.gris}>DE 2026</Kinetica>
        </div>
      </div>
    </>
  );
};

const Enero: React.FC<WF> = () => {
  const f = useCurrentFrame();
  const giro = interpolate(f, [6, 18], [0, -180], { ...clamp, easing: suave });
  return (
    <Centro gap={40}>
      <Sfxs cues={[[2, "pop"], [10, "whoosh", 0.5]]} />
      <div style={{ textAlign: "center" }}>
        <Kinetica at={2} tam={112}>¿QUÉ TE CAMBIA</Kinetica><br />
        <Kinetica at={6} tam={112} color={C.oro} brillo={`${C.oro}88`}>DESDE ENERO?</Kinetica>
      </div>
      <div style={{ position: "relative", width: 260, height: 280 }}><CameraMotionBlur shutterAngle={180} samples={6}>
        <div style={{ position: "absolute", inset: 0, perspective: 900, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "absolute", filter: `drop-shadow(0 30px 40px rgba(0,0,0,.6))` }}><Calendario mes="ENE 2027" dia="1" s={250} /></div>
          <div style={{ position: "absolute", transformOrigin: "50% 0%", transform: `rotateX(${giro}deg)`, backfaceVisibility: "hidden", opacity: giro > -90 ? 1 : 0 }}>
            <Calendario mes="DIC 2026" dia="31" s={250} />
          </div>
        </div>
      </CameraMotionBlur></div>
    </Centro>
  );
};

const Compras: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const iva = w("IVA");
  const monedas = [0, 1, 2, 3, 4];
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w("200"), "pop"], [w("Temu"), "tic"], [w("Shein"), "tic"], ...monedas.map((i) => [iva + i * 3 + 8, "tic"] as [number, "tic"]), [w("19"), "ding", 0.7]]} />
      <Cambio n={1} titulo="COMPRAS INTERNACIONALES" />
      <Escena3D top={450} alto={520} piso={-0.95} claves={[{ f: 0, pos: [2.2, 1.6, 5.2], mira: [0.3, -0.2, 0] }, { f: 200, pos: [-1.2, 1.3, 4.6], mira: [0.4, -0.3, 0] }]}>
        <Paquete3D position={[-0.9, -0.4, 0]} rotation={[0, -0.5 + f / 160, 0]} escala={salta(f, 4, FPS, 12)} />
        {monedas.map((i) => {
          const at = iva + i * 3;
          const y = interpolate(f, [at, at + 10], [3.2, -0.9 + 0.045 + i * 0.09], { ...clamp, easing: suave });
          return f >= at - 1 ? <Moneda3D key={i} position={[1.25, y, 0.1]} rotation={[0.08 * Math.sin(i), i * 0.9, 0]} /> : null;
        })}
      </Escena3D>
      <div style={{ position: "absolute", top: 520, left: 640, display: "flex", flexDirection: "column", gap: 12 }}>
        {[["TEMU", w("Temu")], ["SHEIN", w("Shein")]].map(([n, at]) => (
          <div key={n as string} style={{ opacity: entra(f, at as number), translate: `${(1 - entra(f, at as number)) * 60}px 0px`, padding: "4px 26px", borderRadius: 16,
            border: "2px solid #ffffff55", background: vidrio, fontFamily: bebas, fontSize: 52, color: "#fff", boxShadow: sombra }}>{n}</div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <Kinetica at={w("200")} tam={92}>HASTA US$200</Kinetica>
        <Kinetica at={iva - 2} tam={92} color={C.oro}>→</Kinetica>
        <CifraRebote hasta={19} at={iva} dur={Math.max(10, w("19") - iva)} prefijo="IVA " sufijo=" %" tam={100} color={C.rojo} />
      </div>
    </>
  );
};

/** Barra con profundidad (cara frontal, tapa y lateral). */
const Barra3D: React.FC<{ alto: number; k: number; color: string; oscuro: string }> = ({ alto, k, color, oscuro }) => {
  const h = alto * k;
  return (
    <div style={{ position: "relative", width: 110, height: alto + 30, display: "flex", alignItems: "flex-end" }}>
      <div style={{ position: "relative", width: 110, height: h, opacity: k > 0.01 ? 1 : 0, background: `linear-gradient(180deg, ${color}, ${oscuro})`, boxShadow: "0 24px 40px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", left: 0, top: -24, width: 110, height: 24, background: color, filter: "brightness(1.25)", transform: "skewX(-45deg)", transformOrigin: "0 100%" }} />
        <div style={{ position: "absolute", right: -24, top: -24, width: 24, height: h, background: oscuro, filter: "brightness(.7)", transform: "skewY(-45deg)", transformOrigin: "0 100%" }} />
      </div>
    </div>
  );
};

const Salud: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const esc = w("escalonada");
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("tres"), "pop"], [w("4"), "ding", 0.6], [w("mas"), "pop"], [esc - 10, "subida"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ scale: `${salta(f, 2, FPS, 11)}`, rotate: `${Math.sin(f / 15) * 5}deg`, filter: "drop-shadow(0 20px 30px rgba(0,0,0,.5))" }}><CruzMedica s={120} /></div>
        <Kinetica at={2} tam={88}><span style={{ color: C.oro }}>2 ·</span> APORTES A SALUD</Kinetica>
      </div>
      <Vidrio at={w("tres")} borde={C.verde}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: "#fff" }}>HASTA 3 SALARIOS MÍNIMOS</div>
          <Kinetica at={w("4")} tam={84} color={C.verde}>SIGUE 4 %</Kinetica>
        </div>
      </Vidrio>
      <Vidrio at={w("mas")} borde={C.oro} desde={1}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: "#fff" }}>MÁS DE 3 SALARIOS MÍNIMOS</div>
          <Kinetica at={w("sube")} tam={84} color={C.oro}>SUBE</Kinetica>
        </div>
      </Vidrio>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 34, height: 230 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Barra3D key={i} alto={50 + i * 36} k={interpolate(f, [esc + i * 4, esc + i * 4 + 14], [0, 1], { ...clamp, easing: suave })} color="#ffcf5a" oscuro={C.oroOsc} />
        ))}
      </div>
      <Kinetica at={esc + 10} tam={60} color={C.oro}>ESCALONADO</Kinetica>
    </Centro>
  );
};

const Patrimonio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const el = w("elimina");
  const x = interpolate(f, [el, el + 10], [0, 1], { ...clamp, easing: suave });
  return (
    <>
      <Sfxs cues={[[2, "pop"], [el, "golpe"], [w("2027"), "pop"]]} />
      <Cambio n={3} titulo="IMPUESTO AL PATRIMONIO" />
      <Escena3D top={440} alto={520} piso={-1.0} claves={[{ f: 0, pos: [2.6, 1.8, 5.4], mira: [0, 0, 0] }, { f: 120, pos: [-1.6, 1.4, 5.0], mira: [0, -0.1, 0] }]}>
        <Casa3D position={[0, -1.0, 0]} rotation={[0, -0.4 + f / 200, 0]} gris={x} />
      </Escena3D>
      <svg width={1080} height={520} style={{ position: "absolute", top: 440, left: 0 }}>
        <path d="M400 110 L680 410 M680 110 L400 410" stroke={C.rojo} strokeWidth="26" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x}
          style={{ filter: `drop-shadow(0 0 20px ${C.rojo})` }} />
      </svg>
      <div style={{ position: "absolute", top: 975, left: 0, right: 0, textAlign: "center" }}>
        <Kinetica at={el} tam={96}>SE ELIMINA </Kinetica><Kinetica at={w("2027")} tam={96} color={C.oro}>DESDE 2027</Kinetica>
      </div>
    </>
  );
};

const Contratos: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = w("mitad");
  const k = interpolate(f, [m, m + 16], [0, 1], { ...clamp, easing: suave });
  return (
    <>
      <Sfxs cues={[[2, "pop"], [m - 22, "subida"], [m, "golpe"], [w("excepciones"), "pop"], [w("Fuerza"), "pop"], [w("Sena"), "pop"]]} />
      <Cambio n={4} titulo="CONTRATOS DE PRESTACIÓN" />
      <Escena3D top={430} alto={430} piso={-1.6} claves={[{ f: 0, pos: [0, 0.4, 7.2], mira: [0, 0, 0] }, { f: m, pos: [0.6, 0.9, 6.0], mira: [0, 0, 0] }, { f: m + 200, pos: [-0.5, 0.6, 5.7], mira: [0, 0, 0] }]}>
        <group rotation={[0, Math.sin(f / 60) * 0.15, 0]}><ContratoPartido3D k={k} /></group>
      </Escena3D>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
          <CifraRebote hasta={50} at={m - 4} dur={14} prefijo="−" sufijo=" %" tam={130} color={C.rojo} />
          <Kinetica at={w("2027")} tam={70} color={C.gris}>EN 2027</Kinetica>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Kinetica at={w("excepciones")} tam={44} color={C.gris}>EXCEPCIONES:</Kinetica>
          {[["FUERZA PÚBLICA", w("Fuerza")], ["SENA…", w("Sena")]].map(([n, at]) => {
            const s = salta(f, at as number, FPS, 11);
            return <div key={n as string} style={{ scale: `${s}`, padding: "4px 22px", borderRadius: 14, background: "#3d6fd8", fontFamily: bebas, fontSize: 46, color: "#fff", boxShadow: sombra }}>{n}</div>;
          })}
        </div>
      </div>
    </>
  );
};

const Facultades: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const re = w("reorganizar");
  const nodos: [number, number][] = [[180, 40], [70, 190], [180, 190], [290, 190]];
  return (
    <Centro gap={34}>
      <Sfxs cues={[[2, "pop"], [w("seis"), "ding", 0.6], [re, "whoosh", 0.6]]} />
      <div style={{ textAlign: "center" }}>
        <Kinetica at={2} tam={92}>FACULTADES </Kinetica><Kinetica at={6} tam={92} color={C.oro}>EXTRAORDINARIAS</Kinetica>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
        <div style={{ scale: `${salta(f, 4, FPS, 11)}`, rotate: `${Math.sin(f / 20) * 4}deg`, filter: "drop-shadow(0 26px 34px rgba(0,0,0,.55))" }}>
          <RelojArena s={230} k={interpolate(f, [4, 110], [0.05, 0.95], clamp)} />
        </div>
        <div style={{ position: "relative", width: 360, height: 240, perspective: 700 }}>
          <svg width={360} height={240} style={{ position: "absolute", opacity: entra(f, re) }}>
            <path d="M180 65 V115 M70 115 H290 M70 115 V165 M180 115 V165 M290 115 V165" stroke="#fff" strokeWidth="4" fill="none" />
          </svg>
          {nodos.map(([x, y], i) => {
            const s = salta(f, re + i * 3, FPS, 11);
            const d = i ? Math.sin((f - re) / 7 + i) * 7 * entra(f, re + 12) : 0;
            return <div key={i} style={{ position: "absolute", left: x - 48, top: y - 26 + d, width: 96, height: 52, borderRadius: 12, scale: `${s}`,
              background: i ? "linear-gradient(180deg,#5a8bff,#2f5fd0)" : `linear-gradient(180deg,#ffe08a,${C.oro})`, border: "3px solid #fff", boxShadow: sombra,
              transform: `rotateY(${(1 - s) * 60}deg)` }} />;
          })}
        </div>
      </div>
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={w("seis")} tam={88} color={C.oro} brillo={`${C.oro}66`}>6 MESES </Kinetica><Kinetica at={w("seis") + 4} tam={88}>PARA REORGANIZAR</Kinetica><br />
        <Kinetica at={re} tam={70} color={C.gris}>ENTIDADES DEL ESTADO</Kinetica>
      </div>
    </Centro>
  );
};

const Corte: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("Corte"), "pop"], [w("revisar"), "tic"]]} />
      <div style={{ scale: `${salta(f, 2, FPS, 11)}`, padding: "6px 30px", borderRadius: 16, background: C.rojo, fontFamily: bebas, fontSize: 70, color: "#fff", rotate: "-3deg", boxShadow: sombra }}>OJO</div>
      <div style={{ scale: `${salta(f, w("Corte") - 4, FPS, 11)}`, filter: "drop-shadow(0 30px 40px rgba(0,0,0,.6))" }}><Balanza s={280} g={Math.sin(f / 10) * 8} /></div>
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={w("Corte")} tam={90}>LA CORTE CONSTITUCIONAL</Kinetica><br />
        <Kinetica at={w("puede")} tam={90} color={C.oro}>TODAVÍA LA PUEDE REVISAR</Kinetica>
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={44}>
      <Sfxs cues={[[2, "pop"], ...[0, 1, 2, 3].map((i) => [6 + i * 3, "tic"] as [number, "tic"])]} />
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={2} tam={124}>¿CUÁL TE TOCA</Kinetica><br /><Kinetica at={5} tam={124} color={C.oro} brillo={`${C.oro}88`}>A TI?</Kinetica>
      </div>
      <div style={{ position: "relative", width: 680, height: 160 }}><CameraMotionBlur shutterAngle={180} samples={6}>
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, perspective: 800 }}>
          {[1, 2, 3, 4].map((n, i) => {
            const s = salta(f, 6 + i * 3, FPS, 11);
            return <div key={n} style={{ width: 140, height: 140, borderRadius: 70, background: `radial-gradient(circle at 35% 30%, #ffe28a, ${C.oro} 55%, ${C.oroOsc})`,
              color: C.tinta, fontFamily: bebas, fontSize: 100, lineHeight: "146px", textAlign: "center", border: "5px solid #fff", scale: `${s}`,
              transform: `rotateY(${(1 - Math.min(1, s)) * 90}deg) translateY(${Math.sin(f / 9 + i) * 6}px)`, boxShadow: `${sombra}, 0 0 36px ${C.oro}77` }}>{n}</div>;
          })}
        </div>
      </CameraMotionBlur></div>
    </Centro>
  );
};
