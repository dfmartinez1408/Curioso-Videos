import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Botella, Calendario, Casa, Celular, Contrato, Copas, Nube, PanelSolar, Portatil, Rotulo, Surtidor } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Ley 2646 de 2026", titulo: "LA REFORMA, MES A MES", subtitulo: "Qué cambia y cuándo", tema: "noticia" as const, musica: true };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";
const PARADAS = ["ENE 2027", "MAY 2027", "JUL 2027", "2028", "2029"];
const Y0 = 430;
const PASO = 145;

export const ReformaCalendario: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const base = t.lineas[1].inicio;
  const cortes = [3, 4, 5, 6].map((k) => Math.round((t.lineas[k].inicio - base) * FPS));
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Enero w={w(1)} /></Linea>
      <Linea t={t} i={2}><Renta w={w(2)} /></Linea>
      <Linea t={t} i={3}><Parada w={w(3)} cuando="MAYO 2027" iconos={<><Botella s={170} /><Copas s={160} /></>} titulo="LICORES, VINOS Y APERITIVOS"
        clave="licores" antes="5 %" despues="IVA 19 %" valor="19" /></Linea>
      <Linea t={t} i={4}><Parada w={w(4)} cuando="JULIO 2027" iconos={<><Casa s={190} /><Celular s={150} /></>} titulo="HOSPEDAJE EN APPS"
        sub="Si el anfitrión es persona natural" subClave="anfitrion" clave="hospedaje" despues="CONSUMO 16 %" valor="16" /></Linea>
      <Linea t={t} i={5}><Parada w={w(5)} cuando="2028" iconos={<><Nube s={200} /><Portatil s={180} /></>} titulo="LA NUBE Y ALGUNAS LICENCIAS DE SOFTWARE"
        clave="nube" despues="IVA 5 %" valor="5" /></Linea>
      <Linea t={t} i={6}><Parada w={w(6)} cuando="2029" iconos={<PanelSolar s={230} />} titulo="PANELES SOLARES" sub="Pierden la exención" subClave="exencion"
        clave="paneles" antes="EXENTOS" despues="IVA 19 %" valor="19" /></Linea>
      <Linea t={t} i={1} hasta={7} sonido={false} z={5}><LineaTiempo cortes={cortes} /></Linea>
      <Linea t={t} i={7}><Pregunta w={w(7)} /></Linea>
      <Linea t={t} i={8}><Cierre w={w(8)} /></Linea>
    </>
  );
};

/** Columna de contenido a la derecha de la línea de tiempo. */
const Der: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 26 }) => (
  <div style={{ position: "absolute", top: 340, bottom: 850, left: 250, right: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

/** Línea de tiempo vertical que se ilumina en cada parada. */
const LineaTiempo: React.FC<{ cortes: number[] }> = ({ cortes }) => {
  const f = useCurrentFrame();
  const activo = cortes.filter((c) => f >= c).length;
  const prog = interpolate(f, [0, ...cortes], [0, ...cortes.map((_, i) => i + 1)], clamp);
  const avance = Math.min(activo, prog);
  const yLinea = (k: number) => Y0 + k * PASO;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: entra(f, 0, 10) }}>
      <div style={{ position: "absolute", left: 58, top: yLinea(0), width: 8, height: PASO * 4, borderRadius: 4, background: "#ffffff22" }} />
      <div style={{ position: "absolute", left: 58, top: yLinea(0), width: 8, height: PASO * avance, borderRadius: 4, background: C.oro, boxShadow: `0 0 18px ${C.oro}` }} />
      {PARADAS.map((p, k) => {
        const on = k === activo;
        const pasado = k < activo;
        const inicio = k === 0 ? 0 : cortes[k - 1];
        const s = on ? 1 + 0.25 * salta(f, inicio, FPS, 10) - 0.25 * entra(f, inicio + 14, 10) + 0.1 : 1;
        return (
          <div key={p} style={{ position: "absolute", left: 38, top: yLinea(k) - 24, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 24, background: on || pasado ? C.oro : "#2a3150", border: "5px solid #fff", scale: `${s}`,
              boxShadow: on ? `0 0 30px ${C.oro}` : "none", opacity: on || pasado ? 1 : 0.6 }} />
            <div style={{ fontFamily: bebas, fontSize: on ? 40 : 32, lineHeight: 1, width: 140, color: on ? C.oro : pasado ? "#fff" : "#ffffff66" }}>{p}</div>
          </div>
        );
      })}
    </div>
  );
};

/** "antes → después" con el dato nuevo en grande. */
const Pasa: React.FC<{ antes?: string; despues: string; at: number; tam?: number }> = ({ antes, despues, at, tam = 96 }) => {
  const f = useCurrentFrame();
  const r = salta(f, at, FPS, 10);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: bebas, fontSize: tam, lineHeight: 1 }}>
      {antes && <span style={{ color: C.gris, opacity: entra(f, at - 10), textDecoration: f >= at ? "line-through" : "none", textDecorationColor: C.rojo }}>{antes}</span>}
      {antes && <span style={{ color: C.oro, opacity: entra(f, at - 4) }}>→</span>}
      <span style={{ color: C.rojo, opacity: Math.min(1, r * 2), scale: `${r}`, textShadow: `0 0 30px ${C.rojo}66` }}>{despues}</span>
    </div>
  );
};

/** Fila compacta de la parada de enero. */
const Fila: React.FC<{ at: number; icono: React.ReactNode; titulo: string; sub?: string; antes: string; despues: string; atValor: number }> = ({ at, icono, titulo, sub, antes, despues, atValor }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 13);
  return (
    <div style={{ width: 780, display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", borderRadius: 26, background: vidrio, border: `4px solid ${C.oro}`,
      opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * 600}px 0px` }}>
      <div style={{ width: 190, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 4 }}>{icono}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: bebas, fontSize: 50, lineHeight: 1, color: "#fff" }}>{titulo}</div>
        {sub && <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 24, color: C.gris }}>{sub}</div>}
        <Pasa antes={antes} despues={despues} at={atValor} tam={72} />
      </div>
    </div>
  );
};

const Cuando: React.FC<{ texto: string }> = ({ texto }) => {
  const f = useCurrentFrame();
  return <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, color: C.oro, scale: `${salta(f, 2, FPS, 12)}`, textShadow: `0 0 40px ${C.oro}55` }}>{texto}</div>;
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={34}>
      <Sfxs cues={[[44, "pop"], [w("firmada"), "golpe", 0.7], [w("mismo"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 112, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 44, FPS, 12)}` }}>
        REFORMA TRIBUTARIA:<br /><span style={{ color: C.oro }}>EL CALENDARIO</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
        <div style={{ scale: `${salta(f, 48, FPS, 11)}`, rotate: "-6deg" }}><Calendario mes="2027" dia="?" s={190} /></div>
        <div style={{ scale: `${salta(f, w("firmada") - 4, FPS, 11)}`, rotate: "6deg" }}><Contrato s={200} /></div>
      </div>
      <Chip at={w("firmada")} color="#1fae6b" giro={-3}>LEY 2646 DE 2026 · FIRMADA</Chip>
      <Rotulo at={w("mismo")} tam={44} color={C.oro}>NO TODO CAMBIA EL MISMO DÍA</Rotulo>
    </Centro>
  );
};

const Enero: React.FC<WF> = ({ w }) => (
  <Der gap={24}>
    <Sfxs cues={[[2, "ding", 0.6], [w("celulares"), "pop"], [w("19"), "golpe", 0.7], [w("gasolina"), "pop"], [w("19", 1), "golpe", 0.7], [w("productor"), "tic"]]} />
    <Cuando texto="ENERO 2027" />
    <Fila at={w("celulares")} icono={<><Celular s={110} /><Portatil s={120} /></>} titulo="CELULARES Y COMPUTADORES" sub="De gama baja"
      antes="0 %" despues="IVA 19 %" atValor={w("19")} />
    <Fila at={w("gasolina")} icono={<Surtidor s={140} />} titulo="GASOLINA" sub="Sobre el ingreso al productor"
      antes="5 %" despues="IVA 19 %" atValor={w("19", 1)} />
  </Der>
);

const Renta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ap = w("Aplica");
  return (
    <Der gap={28}>
      <Sfxs cues={[[2, "pop"], [w("1400"), "tic"], [w("1040"), "golpe", 0.7], [w("2027"), "pop"], [w("2028"), "pop"]]} />
      <Cuando texto="ENERO 2027" />
      <div style={{ display: "flex", alignItems: "center", gap: 24, opacity: entra(f, 4) }}>
        <div style={{ scale: `${salta(f, 4, FPS, 12)}` }}><Contrato s={150} /></div>
        <div style={{ fontFamily: bebas, fontSize: 70, lineHeight: 1, color: "#fff" }}>TOPE PARA<br />DECLARAR RENTA</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Pasa antes="1.400" despues="1.040 UVT" at={w("1040")} tam={100} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 30px", borderRadius: 26, background: vidrio, border: "3px solid #ffffff44", opacity: entra(f, ap) }}>
        <div style={{ textAlign: "center", scale: `${salta(f, w("2027"), FPS, 11)}` }}>
          <Calendario mes="GANAS" dia="2027" s={150} />
        </div>
        <div style={{ fontFamily: bebas, fontSize: 80, color: C.oro, opacity: entra(f, w("2028") - 6) }}>→</div>
        <div style={{ textAlign: "center", scale: `${salta(f, w("2028"), FPS, 11)}` }}>
          <Calendario mes="DECLARAS" dia="2028" s={150} />
        </div>
      </div>
    </Der>
  );
};

const Parada: React.FC<WF & { cuando: string; iconos: React.ReactNode; titulo: string; sub?: string; subClave?: string; clave: string; antes?: string; despues: string; valor: string }> = ({
  w, cuando, iconos, titulo, sub, subClave, clave, antes, despues, valor,
}) => {
  const f = useCurrentFrame();
  const at = w(valor);
  return (
    <Der gap={26}>
      <Sfxs cues={[[2, "ding", 0.6], [w(clave), "pop"], ...(subClave ? [[w(subClave), "tic"] as [number, "tic"]] : []), [at, "golpe", 0.7]]} />
      <Cuando texto={cuando} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 20, scale: `${salta(f, Math.min(6, w(clave)), FPS, 12)}`, translate: `0px ${Math.sin(f / 9) * 6}px` }}>{iconos}</div>
      <div style={{ fontFamily: bebas, fontSize: 70, lineHeight: 1, textAlign: "center", color: "#fff", opacity: entra(f, w(clave)) }}>{titulo}</div>
      {sub && subClave && <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris, opacity: entra(f, w(subClave)) }}>{sub}</div>}
      <Pasa antes={antes} despues={despues} at={at} tam={104} />
    </Der>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  const iconos = [<Celular s={90} />, <Surtidor s={100} />, <Contrato s={100} />, <Botella s={100} />, <Casa s={110} />, <Nube s={110} />, <PanelSolar s={110} />];
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "tic"]]} />
      <div style={{ fontFamily: bebas, fontSize: 130, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿CUÁL TE<br /><span style={{ color: C.oro }}>PEGA MÁS?</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-end", gap: 18, width: 900 }}>
        {iconos.map((ic, i) => (
          <div key={i} style={{ scale: `${interpolate(f, [4 + i * 2, 12 + i * 2], [0, 1], { ...clamp, easing: suave })}` }}>{ic}</div>
        ))}
      </div>
    </Centro>
  );
};
