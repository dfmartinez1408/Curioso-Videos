import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Balanza, Caja, Calendario, Carrito, Casa, Contrato, CruzMedica, Documento, RelojArena, Rotulo } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";
import { Cambio } from "./LeyRescate";

export const meta = { tag: "Ley 2646 de 2026", titulo: "LEY DE RESCATE", subtitulo: "Ya es ley: lo que cambia", tema: "noticia" as const, musica: true };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

export const LeyYaEsLey: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Firmada w={w(0)} /></Linea>
      <Linea t={t} i={1}><Enero w={w(1)} /></Linea>
      <Linea t={t} i={2}><Compras w={w(2)} /></Linea>
      <Linea t={t} i={3}><Salud w={w(3)} /></Linea>
      <Linea t={t} i={4}><Patrimonio w={w(4)} /></Linea>
      <Linea t={t} i={5}><Contratos w={w(5)} /></Linea>
      <Linea t={t} i={6}><Facultades w={w(6)} /></Linea>
      <Linea t={t} i={7}><Corte w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Fila de vidrio con texto a la izquierda y dato a la derecha. */
const Dato: React.FC<{ at: number; color: string; titulo: string; valor: string; desde?: number }> = ({ at, color, titulo, valor, desde = -1 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 14);
  return (
    <div style={{ width: 900, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "22px 36px", borderRadius: 28,
      background: vidrio, border: `4px solid ${color}`, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * desde * 700}px 0px` }}>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: "#fff", lineHeight: 1.2 }}>{titulo}</div>
      <div style={{ fontFamily: bebas, fontSize: 84, color, whiteSpace: "nowrap" }}>{valor}</div>
    </div>
  );
};

const Firmada: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ya = w("ley", 1);
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[40, "pop"], [ya, "golpe"], [w("24"), "pop"], [w("2646"), "ding", 0.6]]} />
      <Documento at={40} encabezado="Congreso de la República" titulo="LEY DE RESCATE" ancho={800}
        texto="Firmada por el presidente." sello="YA ES LEY" selloAt={ya} selloColor="#1fae6b" />
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ scale: `${salta(f, w("24"), FPS, 11)}` }}><Calendario mes="DIC" dia="24" s={170} /></div>
        <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: "#fff", opacity: entra(f, w("2646")) }}>
          LEY <span style={{ color: C.oro }}>2646</span><br /><span style={{ fontSize: 60, color: C.gris }}>DE 2026</span>
        </div>
      </div>
    </Centro>
  );
};

const Enero: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿QUÉ TE CAMBIA<br /><span style={{ color: C.oro }}>DESDE ENERO?</span>
      </div>
      <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Calendario mes="ENE 2027" dia="1" s={240} /></div>
    </Centro>
  );
};

const Compras: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("200"), "pop"], [w("Temu"), "tic"], [w("Shein"), "tic"], [w("19"), "golpe"]]} />
      <Cambio n={1} titulo="COMPRAS INTERNACIONALES" />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 30, scale: `${salta(f, 6, FPS, 12)}` }}>
        <Caja s={200} texto="US$200" />
        <Carrito s={180} />
      </div>
      <div style={{ display: "flex", gap: 18, fontFamily: bebas, fontSize: 60, color: "#fff" }}>
        {[["TEMU", w("Temu")], ["SHEIN", w("Shein")]].map(([n, at]) => (
          <div key={n as string} style={{ opacity: entra(f, at as number), padding: "2px 28px", borderRadius: 18, border: "3px solid #ffffff55", background: vidrio }}>{n}</div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontFamily: bebas, fontSize: 96 }}>
        <span style={{ color: "#fff", opacity: entra(f, w("200")) }}>HASTA US$200</span>
        <span style={{ color: C.oro, opacity: entra(f, w("19") - 4) }}>→</span>
        <span style={{ color: C.rojo, opacity: entra(f, w("19")), scale: `${salta(f, w("19"), FPS, 10)}` }}>IVA 19 %</span>
      </div>
    </Centro>
  );
};

const Salud: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const esc = w("escalonada");
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [w("tres"), "pop"], [w("4"), "ding", 0.6], [w("mas"), "pop"], [esc, "subida"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Cambio n={2} titulo="APORTES A SALUD" />
        <div style={{ scale: `${salta(f, w("salud"), FPS, 11)}` }}><CruzMedica s={120} /></div>
      </div>
      <Dato at={w("tres")} color={C.verde} titulo="HASTA 3 SALARIOS MÍNIMOS" valor="SIGUE 4 %" />
      <Dato at={w("mas")} color={C.oro} titulo="MÁS DE 3 SALARIOS MÍNIMOS" valor="SUBE" desde={1} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 170, opacity: entra(f, esc - 4) }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const k = interpolate(f, [esc + i * 4, esc + i * 4 + 12], [0, 1], { ...clamp, easing: suave });
          return <div key={i} style={{ width: 110, height: (40 + i * 30) * k, borderRadius: "12px 12px 0 0", background: `linear-gradient(180deg, ${C.oro}, ${C.oroOsc})` }} />;
        })}
        <div style={{ fontFamily: bebas, fontSize: 64, color: C.oro, marginLeft: 20, opacity: entra(f, esc + 10) }}>ESCALONADO</div>
      </div>
    </Centro>
  );
};

const Patrimonio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const el = w("elimina");
  const x = interpolate(f, [el, el + 10], [0, 1], clamp);
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [el, "golpe"], [w("2027"), "pop"]]} />
      <Cambio n={3} titulo="IMPUESTO AL PATRIMONIO" />
      <div style={{ position: "relative", scale: `${salta(f, 4, FPS, 12)}` }}>
        <div style={{ opacity: 1 - 0.5 * x }}><Casa s={280} /></div>
        <svg width={280} height={280} style={{ position: "absolute", inset: 0 }}>
          <path d="M30 30 L250 250 M250 30 L30 250" stroke={C.rojo} strokeWidth="22" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} />
        </svg>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", opacity: entra(f, el) }}>SE ELIMINA <span style={{ color: C.oro, opacity: entra(f, w("2027")) }}>DESDE 2027</span></div>
    </Centro>
  );
};

const Contratos: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = w("mitad");
  const k = interpolate(f, [m, m + 16], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={22} top={350}>
      <Sfxs cues={[[2, "pop"], [w("Presupuesto"), "tic"], [m, "golpe"], [w("excepciones"), "pop"], [w("Fuerza"), "pop"], [w("Sena"), "pop"]]} />
      <Cambio n={4} titulo="CONTRATOS DE PRESTACIÓN" />
      <div style={{ position: "relative", width: 300, height: 230, scale: `${salta(f, 6, FPS, 12)}` }}>
        <div style={{ position: "absolute", left: 40, top: 0, width: 110, height: 230, overflow: "hidden", translate: `${-k * 40}px 0px`, rotate: `${-k * 8}deg` }}>
          <Contrato s={230} />
        </div>
        <div style={{ position: "absolute", left: 150, top: 0, width: 120, height: 230, overflow: "hidden", translate: `${k * 40}px 0px`, rotate: `${k * 8}deg`, opacity: 1 - 0.55 * k }}>
          <div style={{ marginLeft: -110 }}><Contrato s={230} /></div>
        </div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 104, color: C.rojo, scale: `${salta(f, m, FPS, 11)}`, opacity: entra(f, m) }}>−50 % EN 2027</div>
      <Rotulo at={w("Presupuesto")} tam={34} color={C.gris}>GASTO EN CONTRATOS DE LAS ENTIDADES<br />DEL PRESUPUESTO NACIONAL</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 32, color: C.gris, opacity: entra(f, w("excepciones")) }}>EXCEPCIONES:</div>
        <Chip at={w("Fuerza")} color="#3d6fd8">FUERZA PÚBLICA</Chip>
        <Chip at={w("Sena")} color="#3d6fd8">SENA…</Chip>
      </div>
    </Centro>
  );
};

const Facultades: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const re = w("reorganizar");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("seis"), "ding", 0.6], [re, "whoosh", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>FACULTADES <span style={{ color: C.oro }}>EXTRAORDINARIAS</span></div>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><RelojArena s={220} k={interpolate(f, [6, 100], [0.05, 0.95], clamp)} /></div>
        <svg width={360} height={220} style={{ opacity: entra(f, re) }}>
          {[[180, 30], [80, 170], [180, 170], [280, 170]].map(([x, y], i) => {
            const d = i === 0 ? 0 : Math.sin((f - re) / 6 + i) * 6 * entra(f, re + 6);
            return <rect key={i} x={x - 45} y={y - 25 + d} width={90} height={50} rx={10} fill={i === 0 ? C.oro : "#3d6fd8"} stroke="#fff" strokeWidth="4" />;
          })}
          <path d="M180 55 V110 M80 110 H280 M80 110 V145 M180 110 V145 M280 110 V145" stroke="#fff" strokeWidth="4" fill="none" />
        </svg>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 84, lineHeight: 1, textAlign: "center", color: "#fff", opacity: entra(f, w("seis")) }}><span style={{ color: C.oro }}>6 MESES</span> PARA REORGANIZAR<br />ENTIDADES DEL ESTADO</div>
    </Centro>
  );
};

const Corte: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("Corte"), "pop"], [w("revisar"), "tic"]]} />
      <Chip at={2} color={C.rojo} giro={-3}>OJO</Chip>
      <div style={{ scale: `${salta(f, w("Corte") - 4, FPS, 11)}` }}><Balanza s={260} g={Math.sin(f / 10) * 8} /></div>
      <div style={{ fontFamily: bebas, fontSize: 90, lineHeight: 1, textAlign: "center", color: "#fff", opacity: entra(f, w("Corte")) }}>
        LA CORTE CONSTITUCIONAL<br /><span style={{ color: C.oro }}>TODAVÍA LA PUEDE REVISAR</span>
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={40}>
      <Sfxs cues={[[2, "pop"], ...[0, 1, 2, 3].map((i) => [6 + i * 3, "tic"] as [number, "tic"])]} />
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿CUÁL TE TOCA<br /><span style={{ color: C.oro }}>A TI?</span>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {[1, 2, 3, 4].map((n, i) => {
          const s = salta(f, 6 + i * 3, FPS, 11);
          return <div key={n} style={{ width: 130, height: 130, borderRadius: 65, background: C.oro, color: C.tinta, fontFamily: bebas, fontSize: 96, lineHeight: "134px",
            textAlign: "center", border: "5px solid #fff", scale: `${s}`, boxShadow: `0 0 36px ${C.oro}88` }}>{n}</div>;
        })}
      </div>
    </Centro>
  );
};
