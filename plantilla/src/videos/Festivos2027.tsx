import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Alfiler, Calendario, Cifra, Documento, Guardar, Rotulo, Sello } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Guarda este video", titulo: "FESTIVOS 2027", subtitulo: "Uno nuevo · tres en sábado", tema: "noticia" as const, musica: true };

export const Festivos2027: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Ley w={w(1)} /></Linea>
      <Linea t={t} i={2}><Diecinueve w={w(2)} /></Linea>
      <Linea t={t} i={3}><Sabados w={w(3)} /></Linea>
      <Linea t={t} i={4}><Trece w={w(4)} /></Linea>
      <Linea t={t} i={5}><Primero w={w(5)} /></Linea>
      <Linea t={t} i={6}><SemanaSanta w={w(6)} /></Linea>
      <Linea t={t} i={7}><Julio w={w(7)} /></Linea>
      <Linea t={t} i={8}><SinFestivo w={w(8)} /></Linea>
      <Linea t={t} i={9}><Puente w={w(9)} /></Linea>
      <Linea t={t} i={10}><Cierre w={w(10)} /></Linea>
    </>
  );
};

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

/** Píldora de color que salta. */
export const Chip: React.FC<{ at: number; color: string; children: React.ReactNode; giro?: number }> = ({ at, color, children, giro = 0 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 11);
  return (
    <div style={{ scale: `${s}`, opacity: Math.min(1, s * 2), rotate: `${giro}deg`, fontFamily: bebas, fontSize: 80, color: "#fff", background: `${color}dd`,
      border: "5px solid #fff", borderRadius: 24, padding: "0 34px", boxShadow: `0 0 40px ${color}66`, whiteSpace: "nowrap" }}>{children}</div>
  );
};

/** Fila con hoja de calendario, día de la semana y nombre del festivo. */
export const Dia: React.FC<{ at: number; mes: string; dia: string; semana: string; nombre: string; color: string; triste?: boolean; desde?: "izq" | "der" }> = ({
  at, mes, dia, semana, nombre, color, triste, desde = "izq",
}) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 14);
  return (
    <div style={{ width: 880, display: "flex", alignItems: "center", gap: 34, padding: "18px 34px", borderRadius: 30, background: vidrio,
      border: `4px solid ${color}`, boxShadow: `0 20px 60px rgba(0,0,0,.45), inset 0 0 40px ${color}22`,
      opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * (desde === "izq" ? -700 : 700)}px 0px` }}>
      <Calendario mes={mes} dia={dia} s={140} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: bebas, fontSize: 88, lineHeight: 0.95, color: triste ? "#ffb3ba" : "#fff" }}>{semana}</div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris }}>{nombre}</div>
      </div>
      {triste && <div style={{ fontSize: 80, opacity: entra(f, at + 8) }}>✕</div>}
    </div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const vaiven = Math.sin(f / 12) * 3;
  return (
    <Centro gap={40}>
      <Sfxs cues={[[44, "pop"], [w("estrena"), "pop"], [w("tres"), "golpe"]]} />
      <div style={{ scale: `${salta(f, 44, FPS, 12)}`, rotate: `${vaiven}deg` }}>
        <Calendario mes="FESTIVOS" dia="2027" s={340} />
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        <Chip at={w("estrena")} color="#1fae6b" giro={-4}>+1 NUEVO</Chip>
        <Chip at={w("tres")} color={C.rojo} giro={4}>3 EN SÁBADO</Chip>
      </div>
    </Centro>
  );
};

const Ley: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const corre = w("corre");
  const flecha = interpolate(f, [corre, corre + 16], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={70} top={370}>
      <Sfxs cues={[[4, "pop"], [w("creado"), "golpe"], [w("9"), "pop"], [corre, "whoosh", 0.7], [w("12"), "ding", 0.7]]} />
      <Documento at={4} encabezado="Ley 2578 de 2026" titulo="VIRGEN DE CHIQUINQUIRÁ" ancho={880}
        texto="Nuevo festivo nacional." sello="NUEVO" selloAt={w("creado")} selloColor="#1fae6b" />
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ scale: `${salta(f, w("9"), FPS, 12)}`, opacity: f >= w("9") ? 1 - 0.45 * flecha : 0 }}><Calendario mes="JULIO" dia="9" s={210} /></div>
        <div style={{ fontFamily: bebas, fontSize: 130, color: C.oro, opacity: flecha, translate: `${(1 - flecha) * -60}px 0px` }}>➜</div>
        <div style={{ position: "relative", scale: `${salta(f, w("12"), FPS, 11)}` }}>
          <Calendario mes="LUNES" dia="12" s={210} />
          <div style={{ position: "absolute", inset: -14, borderRadius: 34, border: `6px solid ${C.oro}`, boxShadow: `0 0 50px ${C.oro}`, opacity: entra(f, w("12") + 6) }} />
        </div>
      </div>
    </Centro>
  );
};

const Diecinueve: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("diecinueve");
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "subida"], [Math.max(24, at + 6), "ding", 0.8]]} />
      <Cifra hasta={19} at={2} dur={Math.max(24, at + 6)} color={C.oro} tam={300} />
      <Rotulo at={4} tam={44}>FESTIVOS EN 2027</Rotulo>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 64px)", gap: 14, marginTop: 20 }}>
        {Array.from({ length: 19 }, (_, i) => {
          const s = salta(f, 4 + i * 2, FPS, 13);
          const nuevo = i === 18;
          return <div key={i} style={{ width: 64, height: 64, borderRadius: 14, scale: `${s}`, background: nuevo ? "#1fae6b" : C.oro,
            border: `4px solid ${nuevo ? "#fff" : C.tinta}`, boxShadow: nuevo ? "0 0 30px #1fae6b" : "none" }} />;
        })}
      </div>
      <Rotulo at={44} tam={32} color={C.gris}>ANTES ERAN 18</Rotulo>
    </Centro>
  );
};

const Sabados: React.FC<WF> = ({ w }) => (
  <Centro gap={18} top={350}>
    <div style={{ fontFamily: bebas, fontSize: 80, lineHeight: 1, color: "#fff", opacity: entra(0 + useCurrentFrame(), 2) }}>LA MALA: <span style={{ color: C.rojo }}>CAEN SÁBADO</span></div>
    <Sfxs cues={[[2, "pop"], [w("Trabajo") - 4, "pop"], [w("agosto") - 4, "pop"], [w("Navidad") - 4, "pop"], [w("corren"), "golpe"]]} />
    <Dia at={w("Trabajo") - 4} mes="MAYO" dia="1" semana="SÁBADO" nombre="Día del Trabajo" color={C.rojo} triste />
    <Dia at={w("agosto") - 4} mes="AGO" dia="7" semana="SÁBADO" nombre="Batalla de Boyacá" color={C.rojo} triste desde="der" />
    <Dia at={w("Navidad") - 4} mes="DIC" dia="25" semana="SÁBADO" nombre="Navidad" color={C.rojo} triste />
    <div style={{ position: "absolute", top: 370, right: -10 }}><Sello at={w("corren")} texto="NO SE CORREN" color={C.rojo} giro={-10} /></div>
  </Centro>
);

const Trece: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("trece");
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "subida"], [Math.max(20, at + 4), "ding", 0.8]]} />
      <Cifra hasta={13} at={2} dur={Math.max(20, at + 4)} color={C.verde} tam={300} />
      <Rotulo at={4} tam={46}>FINES DE SEMANA LARGOS</Rotulo>
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        {Array.from({ length: 13 }, (_, i) => {
          const s = salta(f, 6 + i * 2, FPS, 13);
          return <div key={i} style={{ width: 52, height: 90, borderRadius: 12, scale: `${s}`, background: `linear-gradient(180deg, ${C.verde}, #1a8f61)`,
            border: `4px solid ${C.tinta}` }} />;
        })}
      </div>
    </Centro>
  );
};

const Primero: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={28}>
      <Sfxs cues={[[2, "pop"], [w("Año"), "pop"], [w("Reyes"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 100, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>EL PRIMERO <span style={{ color: C.oro }}>LLEGA YA</span></div>
      <Dia at={w("Año")} mes="ENERO" dia="1" semana="VIERNES" nombre="Año Nuevo" color={C.oro} />
      <Dia at={w("Reyes")} mes="ENERO" dia="11" semana="LUNES" nombre="Reyes Magos" color={C.oro} desde="der" />
    </Centro>
  );
};

const SemanaSanta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const dias: [string, string, number][] = [["JUE", "25", w("jueves")], ["VIE", "26", w("viernes")], ["SÁB", "27", w("viernes") + 8], ["DOM", "28", w("viernes") + 14]];
  return (
    <Centro gap={80} top={370}>
      <Sfxs cues={[[4, "pop"], ...dias.map(([, , at]) => [at, "tic"] as [number, "tic"]), [w("marzo"), "golpe"]]} />
      <Documento at={4} encabezado="Marzo 2027" titulo="SEMANA SANTA" ancho={820}
        texto="Jueves 25 y viernes 26: el puente más largo del año." sello="4 DÍAS" selloAt={w("marzo")} selloColor="#1fae6b" />
      <div style={{ display: "flex", gap: 20 }}>
        {dias.map(([d, n, at], i) => {
          const s = salta(f, at, FPS, 12);
          return (
            <div key={d} style={{ width: 170, height: 170, borderRadius: 26, scale: `${s}`, opacity: Math.min(1, s * 2), textAlign: "center",
              background: i < 2 ? `linear-gradient(160deg, ${C.oro}, ${C.oroOsc})` : vidrio, border: `4px solid ${i < 2 ? "#fff" : C.oro}` }}>
              <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 34, color: i < 2 ? C.tinta : C.gris, marginTop: 14 }}>{d}</div>
              <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: i < 2 ? C.tinta : "#fff" }}>{n}</div>
            </div>
          );
        })}
      </div>
    </Centro>
  );
};

const Julio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  // julio de 2027 empieza en jueves (columna 3 con L=0)
  const marcas: Record<number, number> = { 5: w("5"), 12: w("12"), 20: w("20") };
  const celdas = [...Array(3).fill(0), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  return (
    <Centro gap={20} top={360}>
      <Sfxs cues={[[2, "pop"], ...Object.values(marcas).map((at) => [at, "pop"] as [number, "pop"]), [w("estrella"), "ding", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>JULIO <span style={{ color: C.oro }}>★ EL MES ESTRELLA</span></div>
      <div style={{ padding: 20, borderRadius: 30, background: vidrio, border: "3px solid #ffffff33", opacity: entra(f, 4) }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 104px)", gap: 8 }}>
          {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
            <div key={i} style={{ textAlign: "center", fontFamily: inter, fontWeight: 900, fontSize: 30, color: C.gris }}>{d}</div>
          ))}
          {celdas.map((n, i) => {
            const at = marcas[n];
            const s = at !== undefined ? salta(f, at, FPS, 10) : 0;
            return (
              <div key={i} style={{ height: 70, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: bebas, fontSize: 50,
                color: n === 0 ? "transparent" : s > 0.5 ? C.tinta : "#ffffffcc", background: n === 0 ? "transparent" : at !== undefined ? `rgba(245,184,46,${s})` : "rgba(255,255,255,.06)",
                scale: `${1 + 0.25 * s * (1 - Math.min(1, (f - (at ?? 0)) / 20))}`, boxShadow: s > 0.5 ? `0 0 30px ${C.oro}` : "none" }}>{n || ""}</div>
            );
          })}
        </div>
      </div>
    </Centro>
  );
};

const SinFestivo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const meses: [string, number][] = [["ENE", 2], ["FEB", 0], ["MAR", 3], ["ABR", 0], ["MAY", 3], ["JUN", 1], ["JUL", 3], ["AGO", 2], ["SEP", 0], ["OCT", 1], ["NOV", 2], ["DIC", 2]];
  const ceros: Record<string, number> = { FEB: w("febrero"), ABR: w("abril"), SEP: w("septiembre") };
  return (
    <Centro gap={22} top={360}>
      <Sfxs cues={[[2, "whoosh", 0.5], ...Object.values(ceros).map((at) => [at, "golpe", 0.7] as [number, "golpe", number])]} />
      <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 36, color: C.gris, letterSpacing: 3, opacity: entra(f, 2) }}>FESTIVOS POR MES · 2027</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 200px)", gap: 18 }}>
        {meses.map(([m, n], i) => {
          const at = ceros[m];
          const s = salta(f, 2 + i * 1.5, FPS, 13);
          const k = at !== undefined ? entra(f, at, 8) : 0;
          return (
            <div key={m} style={{ height: 160, borderRadius: 26, textAlign: "center", scale: `${s * (1 + 0.12 * k * Math.max(0, 1 - (f - at) / 18))}`,
              background: at !== undefined ? `rgba(255,71,87,${0.1 + 0.45 * k})` : vidrio, border: `4px solid ${at !== undefined && k > 0.5 ? C.rojo : n === 3 ? C.oro : "#ffffff33"}`,
              opacity: at !== undefined ? 0.45 + 0.55 * k : 0.75 }}>
              <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 32, color: "#fff", marginTop: 10 }}>{m}</div>
              <div style={{ fontFamily: bebas, fontSize: 100, lineHeight: 1, color: at !== undefined ? "#fff" : n === 3 ? C.oro : "#fff" }}>{n}</div>
            </div>
          );
        })}
      </div>
    </Centro>
  );
};

const Puente: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const g = w("Guárdalo");
  return (
    <Centro gap={40}>
      <Sfxs cues={[[2, "pop"], [g, "pop"], [g + 6, "ding", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 112, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿QUÉ PUENTE<br /><span style={{ color: C.oro }}>VAS A APROVECHAR?</span>
      </div>
      <div style={{ rotate: `${Math.sin(f / 6) * 6}deg`, scale: `${salta(f, 6, FPS, 10)}` }}><Alfiler s={260} /></div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "10px 40px", borderRadius: 999, background: C.oro, scale: `${salta(f, g, FPS, 10)}` }}>
        <Guardar s={80} c="#fff" />
        <div style={{ fontFamily: bebas, fontSize: 90, color: C.tinta }}>GUÁRDALO</div>
      </div>
    </Centro>
  );
};
