import { useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Banco, Barras, Billete, Burbuja, Calendario, Cifra, Columnas, Contrato, Documento, Persona, Rotulo, Tarjeta, Tijeras } from "../base/graficos";
import { C, FPS, bebas, entra, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Prestación de servicios", titulo: "¿ERES CONTRATISTA?", subtitulo: "Lo que cambia con la Ley de Rescate", tema: "petroleo" as const, musica: true };

const AQUA = "#4fd1c5";

export const ContratistasOps: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Mitad w={w(1)} /></Linea>
      <Linea t={t} i={2}><Base w={w(2)} /></Linea>
      <Linea t={t} i={3}><Plata w={w(3)} /></Linea>
      <Linea t={t} i={4}><Nomina w={w(4)} /></Linea>
      <Linea t={t} i={5}><Facultades w={w(5)} /></Linea>
      <Linea t={t} i={6}><Firma w={w(6)} /></Linea>
      <Linea t={t} i={7}><Entidad w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[44, "pop"], [w("Estado"), "pop"], [w("prestacion"), "pop"], [w("Ley"), "golpe", 0.7]]} />
      <div style={{ position: "relative", scale: `${salta(f, 44, FPS, 12)}`, rotate: `${Math.sin(f / 10) * 3}deg` }}>
        <Contrato s={300} />
        <div style={{ position: "absolute", top: -20, right: -170, scale: `${salta(f, w("Estado"), FPS, 11)}` }}><Columnas s={170} /></div>
      </div>
      <Chip at={w("prestacion")} color="#1f8f86" giro={-3}>PRESTACIÓN DE SERVICIOS</Chip>
      <Chip at={w("Ley")} color={C.rojo} giro={3}>LEY DE RESCATE</Chip>
    </Centro>
  );
};

const Mitad: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = w("mitad");
  return (
    <Centro gap={10} top={350}>
      <Sfxs cues={[[6, "subida"], [w("Presupuesto"), "pop"], [m, "golpe"], [m + 10, "ding", 0.6]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Cifra hasta={50} prefijo="−" sufijo=" %" at={6} dur={Math.max(24, m + 6 - 6)} color={C.rojo} tam={200} />
        <div style={{ scale: `${salta(f, m, FPS, 10)}`, rotate: `${Math.sin(f / 3) * 8}deg` }}><Tijeras s={150} /></div>
      </div>
      <Rotulo at={w("entidades")} tam={34} color={C.gris}>ENTIDADES DEL PRESUPUESTO<br />GENERAL DE LA NACIÓN</Rotulo>
      <Barras max={100} alto={260} ancho={250} guias barras={[
        { etiqueta: "2026", sub: "base", valor: 100, texto: "100 %", color: AQUA, at: w("Presupuesto") },
        { etiqueta: "2027", sub: "contratos OPS", valor: 50, texto: "50 %", color: C.rojo, at: m },
      ]} />
    </Centro>
  );
};

const Base: React.FC<WF> = ({ w }) => (
  <Centro gap={30} top={380}>
    <Sfxs cues={[[2, "pop"], [w("profesionales"), "tic"], [w("apoyo"), "tic"], [w("2026"), "golpe"]]} />
    <Documento at={2} encabezado="Así se calcula el recorte" titulo="BASE: PRESUPUESTO 2026" ancho={840}
      texto="Lo que cada entidad tenía para contratos profesionales y de apoyo a la gestión." sello="LA MITAD" selloAt={w("2026")} selloColor={C.rojo} />
  </Centro>
);

const Plata: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("plata"), "pop"], [w("personas"), "tic"], [w("entidad"), "pop"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Chip at={2} color={C.rojo} giro={-4}>OJO</Chip>
        <div style={{ fontFamily: bebas, fontSize: 84, color: "#fff", opacity: entra(f, 4) }}>EL RECORTE ES…</div>
      </div>
      <Tarjeta at={w("plata")} color={C.oro} titulo="EN PLATA" texto="No en número de personas" icono={<Billete s={150} giro={-8} />} />
      <Tarjeta at={w("entidad")} color={AQUA} desde="der" titulo="CADA ENTIDAD" texto="Decide cómo lo aplica" icono={<Banco s={140} />} />
    </Centro>
  );
};

const Nomina: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const v = w("veinte");
  return (
    <Centro gap={22}>
      <Sfxs cues={[[2, "pop"], [w("gasto") - 4, "subida"], [v + 6, "golpe"], [w("2028"), "pop"]]} />
      <Rotulo at={2} tam={40} color={C.gris}>Y NO ES LO ÚNICO</Rotulo>
      <Cifra hasta={20} prefijo="−" sufijo=" %" at={w("gasto") - 4} dur={Math.max(20, v + 6 - (w("gasto") - 4))} color={C.rojo} tam={230} />
      <Rotulo at={w("nomina")} tam={44}>GASTO EN NÓMINA DEL ESTADO</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 10 }}>
        <div style={{ display: "flex", gap: 8, opacity: entra(f, w("nomina")) }}>
          {Array.from({ length: 5 }, (_, i) => <div key={i} style={{ opacity: i === 4 ? 1 - 0.75 * entra(f, v + 6) : 1 }}><Persona s={70} c={i === 4 ? C.rojo : "#fff"} /></div>)}
        </div>
        <div style={{ scale: `${salta(f, w("2028"), FPS, 11)}` }}><Calendario mes="EN" dia="2028" s={170} /></div>
      </div>
    </Centro>
  );
};

const Facultades: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fu = w("fusionar");
  const su = w("suprimir");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("seis"), "ding", 0.6], [fu, "whoosh", 0.6], [su, "golpe", 0.7]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 30, scale: `${salta(f, 2, FPS, 12)}` }}>
        <Calendario mes="PLAZO" dia="6" s={190} />
        <div style={{ fontFamily: bebas, fontSize: 92, lineHeight: 1, color: "#fff" }}>MESES PARA<br /><span style={{ color: C.oro }}>EL PRESIDENTE</span></div>
      </div>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
        {[0, 1, 2].map((i) => {
          const x = i === 2 ? entra(f, su, 10) : 0;
          const junta = entra(f, fu, 14);
          return (
            <div key={i} style={{ position: "relative", opacity: entra(f, 6 + i * 3) * (1 - 0.6 * x), translate: `${i === 0 ? junta * 50 : i === 1 ? junta * -50 : 0}px 0px` }}>
              <Columnas s={170} />
              {i === 2 && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: bebas, fontSize: 150, color: C.rojo, opacity: x }}>✕</div>}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 30, fontFamily: bebas, fontSize: 66 }}>
        <span style={{ color: AQUA, opacity: entra(f, fu) }}>FUSIONAR</span>
        <span style={{ color: C.rojo, opacity: entra(f, su) }}>SUPRIMIR</span>
      </div>
    </Centro>
  );
};

const Firma: React.FC<WF> = ({ w }) => (
  <Centro gap={30} top={380}>
    <Sfxs cues={[[2, "pop"], [w("firme"), "golpe"]]} />
    <Documento at={2} encabezado="Ojo" titulo="FALTA LA FIRMA" ancho={780}
      texto="Todo esto aplica cuando el presidente sancione la ley." sello="PENDIENTE" selloAt={w("firme")} selloColor={C.oroOsc} />
  </Centro>
);

const Entidad: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("pregunta"), "pop"], [w("pasar"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 104, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        SI ERES CONTRATISTA,<br /><span style={{ color: AQUA }}>PREGUNTA EN TU ENTIDAD</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ scale: `${salta(f, w("pregunta"), FPS, 11)}` }}><Banco s={240} /></div>
        <div style={{ scale: `${salta(f, w("pregunta") + 6, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 90}px` }}><Burbuja s={160} /></div>
      </div>
      <Rotulo at={w("pasar")} tam={40} color={C.oro}>¿QUÉ PASA CON MI CONTRATO EN 2027?</Rotulo>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿ERES CONTRATISTA<br /><span style={{ color: AQUA }}>DEL ESTADO?</span>
      </div>
      <div style={{ scale: `${salta(f, 8, FPS, 10)}`, rotate: `${Math.sin(f / 6) * 5}deg` }}><Contrato s={230} /></div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris, opacity: entra(f, 10) }}>CUÉNTAME EN LOS COMENTARIOS</div>
    </Centro>
  );
};
