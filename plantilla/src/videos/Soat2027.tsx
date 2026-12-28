import { useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Bus, Calendario, Carro, Cifra, Documento, Moto, Rotulo, Tarjeta } from "../base/graficos";
import { C, FPS, bebas, entra, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Desde enero", titulo: "SOAT 2027", subtitulo: "No a todos les sube igual", tema: "sabias" as const, musica: true };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

export const Soat2027: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Propuesta w={w(1)} /></Linea>
      <Linea t={t} i={2}><Catorce w={w(2)} /></Linea>
      <Linea t={t} i={3}><Quienes w={w(3)} /></Linea>
      <Linea t={t} i={4}><Otras w={w(4)} /></Linea>
      <Linea t={t} i={5}><Doble w={w(5)} /></Linea>
      <Linea t={t} i={6}><Proyecto w={w(6)} /></Linea>
      <Linea t={t} i={7}><Vigencia w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[44, "pop"], [w("carro"), "pop"], [w("subiria"), "subida"], [w("enero"), "pop"], [w("igual"), "golpe", 0.7]]} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
        <div style={{ scale: `${salta(f, 44, FPS, 12)}`, translate: `0px ${Math.sin(f / 5) * 4}px` }}><Moto s={300} f={f} /></div>
        <div style={{ scale: `${salta(f, w("carro"), FPS, 12)}` }}><Carro s={260} /></div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24, opacity: entra(f, w("SOAT")) }}>
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff" }}>EL SOAT <span style={{ color: C.rojo }}>SUBIRÍA</span></div>
        <div style={{ scale: `${salta(f, w("enero"), FPS, 11)}` }}><Calendario mes="ENERO" dia="1" s={140} /></div>
      </div>
      <Chip at={w("igual")} color={C.rojo} giro={-3}>¡NO A TODOS IGUAL!</Chip>
    </Centro>
  );
};

const Propuesta: React.FC<WF> = ({ w }) => (
  <Centro gap={30} top={380}>
    <Sfxs cues={[[4, "pop"], [w("propuesta"), "golpe"]]} />
    <Documento at={4} encabezado="Superintendencia Financiera" titulo="PROPUESTA DE TARIFAS 2027" ancho={860}
      texto="Proyecto de circular para actualizar las tarifas del SOAT." sello="PROYECTO" selloAt={w("propuesta")} selloColor={C.oroOsc} />
  </Centro>
);

const Catorce: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("6,30");
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "pop"], [10, "subida"], [Math.max(24, at + 6), "ding", 0.8]]} />
      <div style={{ fontFamily: bebas, fontSize: 100, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}><span style={{ color: C.oro }}>14</span> CATEGORÍAS</div>
      <Rotulo at={6} tam={42} color={C.gris}>ALZA PROPUESTA</Rotulo>
      <Cifra hasta={6.3} prefijo="+" dec={2} sufijo=" %" at={10} dur={Math.max(14, at + 6 - 10)} color={C.rojo} tam={260} miles={false} />
    </Centro>
  );
};

const Quienes: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const filas: [string, string, React.ReactNode, number][] = [
    ["MOTOS", "hasta 200 c. c.", <Moto s={130} />, w("motos")],
    ["CICLOMOTORES", "", <Moto s={110} c="#ff8a3d" />, w("ciclomotores")],
    ["MOTOCARROS", "", <Moto s={110} c="#c77dff" />, w("motocarros")],
    ["TAXIS", "", <Carro s={130} c="#ffd23f" taxi />, w("taxis")],
    ["TRANSPORTE PÚBLICO", "parte", <Bus s={120} />, w("transporte")],
  ];
  return (
    <Centro gap={14} top={350}>
      <Sfxs cues={filas.map(([, , , at]) => [at, "pop"] as [number, "pop"])} />
      {filas.map(([t, sub, ico, at]) => {
        const s = salta(f, at, FPS, 13);
        return (
          <div key={t} style={{ width: 880, height: 118, display: "flex", alignItems: "center", gap: 24, padding: "0 30px", borderRadius: 26, background: vidrio,
            border: `4px solid ${C.rojo}`, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -700}px 0px` }}>
            <div style={{ width: 150, display: "flex", justifyContent: "center" }}>{ico}</div>
            <div style={{ flex: 1, fontFamily: bebas, fontSize: 70, color: "#fff", lineHeight: 1 }}>{t}
              {sub && <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, color: C.gris, marginLeft: 16 }}>{sub}</span>}</div>
            <div style={{ fontFamily: bebas, fontSize: 56, color: C.rojo }}>+6,30 %</div>
          </div>
        );
      })}
    </Centro>
  );
};

const Otras: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("3,45");
  const pr = w("promedio");
  return (
    <Centro gap={22}>
      <Sfxs cues={[[2, "pop"], [w("carros"), "pop"], [pr - 4, "subida"], [Math.max(pr + 16, at + 6), "ding", 0.8]]} />
      <div style={{ fontFamily: bebas, fontSize: 100, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>OTRAS <span style={{ color: C.cielo }}>23</span> CATEGORÍAS</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, w("carros")) }}>
        <div style={{ scale: `${salta(f, w("carros"), FPS, 11)}` }}><Carro s={230} /></div>
        <div style={{ fontFamily: bebas, fontSize: 70, color: "#fff" }}>COMO LOS CARROS<br />PARTICULARES</div>
      </div>
      <Rotulo at={pr - 4} tam={42} color={C.gris}>ALZA PROMEDIO</Rotulo>
      <Cifra hasta={3.45} prefijo="+" dec={2} sufijo=" %" at={pr - 4} dur={Math.max(16, at + 6 - (pr - 4))} color={C.cielo} tam={240} miles={false} />
    </Centro>
  );
};

const Doble: React.FC<WF> = ({ w }) => (
  <Centro gap={26}>
    <Sfxs cues={[[w("motos"), "pop"], [w("promedio"), "pop"], [w("doble"), "golpe"]]} />
    <Tarjeta at={Math.min(w("motos"), 8)} color={C.rojo} titulo="+6,30 %" texto="Motos pequeñas (14 categorías)" icono={<Moto s={160} />} />
    <Tarjeta at={w("promedio")} color={C.cielo} desde="der" titulo="+3,45 %" texto="Promedio del resto" icono={<Carro s={160} />} />
    <Chip at={w("doble")} color={C.rojo} giro={-3}>¡CASI EL DOBLE!</Chip>
  </Centro>
);

const Proyecto: React.FC<WF> = ({ w }) => (
  <Centro gap={70} top={380}>
    <Sfxs cues={[[2, "pop"], [w("proyecto"), "golpe", 0.6], [w("definitiva"), "pop"]]} />
    <Chip at={2} color={C.rojo} giro={-3}>OJO</Chip>
    <Documento at={6} encabezado="Todavía es un proyecto" titulo="FALTA LA CIRCULAR DEFINITIVA" ancho={860}
      texto="Las tarifas finales salen cuando la Superfinanciera la expida." sello="PROYECTO" selloAt={w("proyecto")} selloColor={C.oroOsc} />
  </Centro>
);

const Vigencia: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("primero"), "pop"], [w("2027"), "ding", 0.6]]} />
      <Rotulo at={2} tam={44} color={C.gris}>REGIRÍAN DESDE</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ scale: `${salta(f, w("primero") - 4, FPS, 11)}` }}><Calendario mes="ENERO" dia="1" s={260} /></div>
        <div style={{ fontFamily: bebas, fontSize: 170, color: C.oro, opacity: entra(f, w("2027") - 4), textShadow: `0 0 40px ${C.oro}66` }}>2027</div>
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿TU SOAT<br /><span style={{ color: C.oro }}>VENCE EN ENERO?</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 30, scale: `${salta(f, 8, FPS, 10)}` }}>
        <Moto s={200} f={f} />
        <Calendario mes="ENERO" dia="?" s={170} />
      </div>
    </Centro>
  );
};
