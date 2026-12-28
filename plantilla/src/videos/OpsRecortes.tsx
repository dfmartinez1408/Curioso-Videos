import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Balanza, Banco, Barras, Burbuja, Calendario, Contrato, CruzMedica, Documento, Escudo, Casco } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";
import { Cambio } from "./LeyRescate";

export const meta = { tag: "Prestación de servicios", titulo: "CONTRATISTAS 2027", subtitulo: "Recorte y seguridad social", tema: "petroleo" as const, musica: true };

const AQUA = "#4fd1c5";
const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

export const OpsRecortes: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Recorte w={w(1)} /></Linea>
      <Linea t={t} i={2}><Excepciones w={w(2)} /></Linea>
      <Linea t={t} i={3}><Seguridad w={w(3)} /></Linea>
      <Linea t={t} i={4}><Ojo w={w(4)} /></Linea>
      <Linea t={t} i={5}><Pregunta w={w(5)} /></Linea>
      <Linea t={t} i={6}><Cierre w={w(6)} /></Linea>
    </>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const dos = w("dos");
  return (
    <Centro gap={30} top={350}>
      <Sfxs cues={[[44, "pop"], [w("ley", 1), "golpe", 0.7], [dos, "pop"], [dos + 6, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 104, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 44, FPS, 12)}` }}>
        ¿ERES CONTRATISTA<br /><span style={{ color: AQUA }}>DEL ESTADO?</span>
      </div>
      <Documento at={w("Ley")} encabezado="Ley de Rescate" titulo="LEY 2646 DE 2026" ancho={720}
        texto="Contratos de prestación de servicios." sello="YA ES LEY" selloAt={w("ley", 1)} selloColor="#1fae6b" />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ fontFamily: bebas, fontSize: 70, color: "#fff", opacity: entra(f, dos) }}>2 CAMBIOS:</div>
        {[1, 2].map((n, i) => {
          const s = salta(f, dos + i * 6, FPS, 11);
          return <div key={n} style={{ width: 96, height: 96, borderRadius: 48, background: C.oro, color: C.tinta, fontFamily: bebas, fontSize: 76, lineHeight: "100px",
            textAlign: "center", border: "5px solid #fff", scale: `${s}`, boxShadow: `0 0 30px ${C.oro}88` }}>{n}</div>;
        })}
      </div>
    </Centro>
  );
};

const Recorte: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = w("mitad");
  const k = interpolate(f, [m, m + 16], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={12} top={380}>
      <Sfxs cues={[[2, "pop"], [w("2027"), "tic"], [w("entidades"), "pop"], [m, "golpe"], [w("frente"), "pop"], [w("2026"), "ding", 0.5]]} />
      <Cambio n={1} titulo="EL RECORTE" />
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ position: "relative", width: 260, height: 200, scale: `${0.85 * salta(f, 6, FPS, 12)}` }}>
          <div style={{ position: "absolute", left: 30, top: 0, width: 100, height: 200, overflow: "hidden", translate: `${-k * 30}px 0px`, rotate: `${-k * 8}deg` }}>
            <Contrato s={200} />
          </div>
          <div style={{ position: "absolute", left: 130, top: 0, width: 100, height: 200, overflow: "hidden", translate: `${k * 30}px 0px`, rotate: `${k * 8}deg`, opacity: 1 - 0.55 * k }}>
            <div style={{ marginLeft: -100 }}><Contrato s={200} /></div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontFamily: bebas, fontSize: 60, color: C.gris, opacity: entra(f, w("2027") - 4) }}>EN 2027</div>
          <div style={{ fontFamily: bebas, fontSize: 130, lineHeight: 0.95, color: C.rojo, scale: `${salta(f, m, FPS, 11)}`, opacity: entra(f, m) }}>−50 %</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: entra(f, w("entidades")) }}>
        <div style={{ scale: `${salta(f, w("entidades"), FPS, 11)}` }}><Banco s={110} /></div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, lineHeight: 1.2, color: "#fff" }}>Entidades del Presupuesto<br />General de la Nación</div>
      </div>
      <Barras max={100} alto={140} ancho={230} guias barras={[
        { etiqueta: "2026", sub: "lo que tenían", valor: 100, texto: "100 %", color: AQUA, at: w("frente") },
        { etiqueta: "2027", sub: "prestación de servicios", valor: 50, texto: "50 %", color: C.rojo, at: Math.max(w("frente") + 8, m) },
      ]} />
    </Centro>
  );
};

const Excepciones: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const chips: [string, number][] = [["FUERZA PÚBLICA", w("Fuerza")], ["SENA", w("Sena")], ["DEFENSORÍA DEL PUEBLO", w("Defensoria")], ["RAMA LEGISLATIVA", w("Rama")]];
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], ...chips.map(([, at]) => [at, "pop"] as [number, "pop"])]} />
      <div style={{ display: "flex", alignItems: "center", gap: 24, scale: `${salta(f, 2, FPS, 12)}` }}>
        <Escudo s={170} c="#3d6fd8" letra="✓" />
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff" }}>EXCEPCIONES</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, width: 940 }}>
        {chips.map(([c, at], i) => <Chip key={c} at={at} color="#3d6fd8" giro={i % 2 ? 2 : -2}>{c}</Chip>)}
      </div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 34, color: C.gris, opacity: entra(f, w("Rama") + 10) }}>…entre otras</div>
    </Centro>
  );
};

const Seguridad: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const antes = w("planilla");
  const ahora = w("Quien");
  const items: [string, React.ReactNode, number][] = [
    ["SALUD", <CruzMedica s={80} />, w("salud")],
    ["PENSIÓN", <Calendario mes="PENSIÓN" dia="$" s={70} />, w("pension")],
    ["RIESGOS LABORALES", <Casco s={80} c="#ffd23f" />, w("riesgos")],
  ];
  return (
    <Centro gap={20} top={350}>
      <Sfxs cues={[[2, "pop"], [w("abril"), "ding", 0.6], [antes, "pop"], [ahora, "whoosh", 0.6], [w("descontara"), "pop"], ...items.map(([, , at]) => [at, "tic"] as [number, "tic"]), [w("directamente"), "ding", 0.5]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Cambio n={2} titulo="SEGURIDAD SOCIAL" />
        <div style={{ scale: `${salta(f, w("abril") - 4, FPS, 11)}` }}><Calendario mes="ABR 2027" dia="1" s={130} /></div>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {[
          { t: "ANTES", txt: "Pagas la planilla y luego cobras", at: antes, c: C.gris },
          { t: "DESDE ABRIL", txt: "Quien te contrata descuenta de tus honorarios y paga", at: w("descontara"), c: AQUA },
        ].map((col, i) => {
          const s = salta(f, col.at, FPS, 13);
          return (
            <div key={col.t} style={{ width: 440, height: 250, padding: "20px 24px", borderRadius: 28, background: vidrio, border: `4px solid ${col.c}`,
              opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * (i ? 500 : -500)}px 0px`, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontFamily: bebas, fontSize: 58, color: col.c }}>{col.t}</div>
              <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 34, lineHeight: 1.25, color: "#fff", textDecoration: i === 0 && f > w("descontara") ? "line-through" : "none" }}>{col.txt}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {items.map(([n, ic, at]) => {
          const s = salta(f, at, FPS, 12);
          return <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 20, background: "rgba(8,20,20,.8)",
            border: `3px solid ${C.oro}`, scale: `${s}`, opacity: Math.min(1, s * 2) }}>{ic}<span style={{ fontFamily: bebas, fontSize: 44, color: "#fff" }}>{n}</span></div>;
        })}
      </div>
      <div style={{ display: "flex", gap: 14, fontFamily: inter, fontWeight: 800, fontSize: 30, color: C.gris }}>
        <span style={{ opacity: entra(f, w("entidad")) }}>Entidad pública</span>
        <span style={{ opacity: entra(f, w("empresa")) }}>· o empresa privada</span>
      </div>
    </Centro>
  );
};

const Ojo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ca = w("Cambia");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("aportar"), "tic"], [ca, "pop"]]} />
      <Chip at={2} color={C.rojo} giro={-3}>OJO</Chip>
      <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Balanza s={320} g={Math.sin(f / 10) * 6} /></div>
      <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, textAlign: "center", color: "#fff" }}>
        <span style={{ opacity: entra(f, w("dejes")) }}>SIGUES APORTANDO</span><br />
        <span style={{ color: C.oro, opacity: entra(f, ca) }}>CAMBIA QUIÉN PAGA</span>
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 116, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿TU ENTIDAD YA TE<br /><span style={{ color: AQUA }}>HABLÓ DE ESTO?</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Banco s={230} /></div>
        <div style={{ scale: `${salta(f, 10, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 90}px` }}><Burbuja s={150} /></div>
      </div>
    </Centro>
  );
};
