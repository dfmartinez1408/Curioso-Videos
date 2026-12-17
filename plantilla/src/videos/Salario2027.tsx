import { interpolate, useCurrentFrame } from "remotion";
import { Centro, Linea } from "../base/VideoCN";
import { Sfxs } from "../base/Sfx";
import { Barras, Billete, Bolsa, Bus, Calendario, Cifra, Columnas, Maleta, Marca, Persona, Rotulo, Sello, cifra } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Noticia explicada", titulo: "SALARIO MÍNIMO 2027", subtitulo: "Ya es oficial: +10,1 %", tema: "sabias" as const, musica: true };

const S26 = 1750905, S27 = 1927746, AUX = 294254;

export const Salario2027: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Queda w={w(1)} /></Linea>
      <Linea t={t} i={2}><Aumento w={w(2)} /></Linea>
      <Linea t={t} i={3}><Transporte w={w(3)} /></Linea>
      <Linea t={t} i={4}><Suma w={w(4)} /></Linea>
      <Linea t={t} i={5}><Acuerdo w={w(5)} /></Linea>
      <Linea t={t} i={6}><Pedidos w={w(6)} /></Linea>
      <Linea t={t} i={7}><Decreto w={w(7)} /></Linea>
      <Linea t={t} i={8}><Enero w={w(8)} /></Linea>
      <Linea t={t} i={9} hasta={10}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Lluvia de billetes que caen detrás de las cifras. */
export const Lluvia: React.FC<{ desde: number; n?: number }> = ({ desde, n = 9 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = ((i * 137) % 900) + 40;
        const y = interpolate(f - desde - i * 4, [0, 90], [260, 1150], clamp);
        const a = interpolate(f - desde - i * 4, [0, 10, 70, 90], [0, 0.55, 0.55, 0], clamp);
        return <div key={i} style={{ position: "absolute", left: x, top: y, opacity: a }}><Billete s={120} giro={(f + i * 40) * (i % 2 ? 2 : -2)} /></div>;
      })}
    </>
  );
};

/** Flecha que sube con trazo animado. */
const FlechaSube: React.FC<{ at: number; s?: number; color?: string }> = ({ at, s = 220, color = C.verde }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: suave });
  const L = 200;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 18px ${color}88)` }}>
      <path d="M8 86 L36 58 L52 70 L88 22" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      <path d="M66 20 L90 18 L88 42" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={k > 0.9 ? 1 : 0} />
    </svg>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const sube = w("sube");
  return (
    <Centro gap={20}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, 50) }}>
        <div style={{ scale: `${salta(f, 50, FPS, 12)}` }}><Billete s={260} giro={-8} /></div>
        <FlechaSube at={sube} s={200} />
      </div>
      <Cifra hasta={10.1} dec={1} prefijo="+" sufijo=" %" at={sube} dur={26} color={C.verde} tam={250} />
      <Rotulo at={w("oficial")} tam={44} color={C.oro}>SALARIO MÍNIMO 2027 · YA ES OFICIAL</Rotulo>
      <Sfxs cues={[[50, "pop"], [sube - 18, "subida"], [sube + 24, "ding"]]} />
    </Centro>
  );
};

const Queda: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Lluvia desde={w("millón")} />
      <Sfxs cues={[[w("millón") - 16, "subida"], [w("millón"), "pop"], [w("millón") + 5, "pop"], [w("millón") + 10, "pop"], [w("millón") + 48, "ding"]]} />
      <Centro gap={26}>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: C.gris, opacity: entra(f, 2) }}>SALARIO MÍNIMO MENSUAL 2027</div>
        <Cifra hasta={S27} desde={S26} prefijo="$" at={w("millón")} dur={50} color={C.verde} tam={210} />
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ scale: `${salta(f, w("millón") + i * 5, FPS, 12)}`, marginLeft: i ? -90 : 0 }}><Billete s={200} giro={-10 + i * 10} /></div>)}
        </div>
      </Centro>
    </>
  );
};

/** Barras horizontales 2026 vs 2027 con la diferencia. */
const Aumento: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fila = (anio: string, v: number, color: string, at: number) => {
    const k = interpolate(f, [at, at + 24], [0, 1], { ...clamp, easing: suave });
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, at, 8) }}>
        <div style={{ width: 120, fontFamily: bebas, fontSize: 70, color: "#fff" }}>{anio}</div>
        <div style={{ width: 760 * (v / S27) * k, height: 86, borderRadius: 16, background: `linear-gradient(90deg, ${color}aa, ${color})`,
          display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 20, boxShadow: `0 0 30px ${color}44` }}>
          <span style={{ fontFamily: bebas, fontSize: 56, color: C.tinta, opacity: k > 0.8 ? 1 : 0 }}>${cifra(v)}</span>
        </div>
      </div>
    );
  };
  return (
    <Centro gap={28}>
      <Sfxs cues={[[4, "pop"], [12, "pop"], [w("ciento") + 38, "ding"]]} />
      <Cifra hasta={S27 - S26} prefijo="+$" at={w("ciento")} dur={40} color={C.verde} tam={200} />
      <Rotulo at={w("más")} tam={44} color={C.oro}>MÁS AL MES</Rotulo>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 20 }}>
        {fila("2026", S26, "#7f8db3", 4)}
        {fila("2027", S27, C.verde, 12)}
      </div>
    </Centro>
  );
};

const Transporte: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 40], [-500, 0], { ...clamp, easing: suave });
  return (
    <Centro gap={24}>
      <div style={{ position: "relative", translate: `${x}px 0px` }}>
        <Bus s={340} f={f} />
        <div style={{ position: "absolute", top: -30, right: -150, scale: `${salta(f, w("dieciocho"), FPS, 10)}`, background: C.rojo, color: "#fff",
          fontFamily: bebas, fontSize: 90, borderRadius: 24, padding: "0 26px", rotate: "8deg", border: "5px solid #fff",
          boxShadow: `0 0 40px ${C.rojo}88` }}>+18 %</div>
      </div>
      <Rotulo at={w("auxilio")} tam={42} color={C.gris}>AUXILIO DE TRANSPORTE 2027</Rotulo>
      <Cifra hasta={AUX} prefijo="$" at={w("hasta")} dur={Math.max(30, w("cuatro", 1) - w("hasta"))} color={C.oro} tam={200} />
      <Sfxs cues={[[w("dieciocho"), "golpe"], [w("cuatro", 1), "ding"]]} />
      <Rotulo at={w("todavía")} tam={40} color={C.oro}>SUBE MÁS QUE EL SALARIO</Rotulo>
    </Centro>
  );
};

/** Ecuación: salario + auxilio = total. */
const Suma: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fila = (txt: string, sub: string, color: string, at: number, signo?: string) => {
    const s = salta(f, at, FPS, 13);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: Math.min(1, s * 2), translate: `${(1 - s) * 300}px 0px` }}>
        <div style={{ width: 70, fontFamily: bebas, fontSize: 100, color: C.gris, textAlign: "center" }}>{signo}</div>
        <div style={{ width: 640 }}>
          <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, color }}>{txt}</div>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: C.gris }}>{sub}</div>
        </div>
      </div>
    );
  };
  const tot = w("millones");
  return (
    <Centro gap={14}>
      <Sfxs cues={[[w("Sumando"), "pop"], [w("Sumando") + 8, "pop"], [tot - 14, "subida"], [tot + 38, "ding"]]} />
      {fila(`$${cifra(S27)}`, "SALARIO MÍNIMO", "#fff", w("Sumando"))}
      {fila(`$${cifra(AUX)}`, "AUXILIO DE TRANSPORTE", "#fff", w("Sumando") + 8, "+")}
      <div style={{ width: 760, height: 6, background: C.oro, borderRadius: 3, scale: `${entra(f, tot - 6)} 1` }} />
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ scale: `${salta(f, tot, FPS, 10)}` }}><Bolsa s={170} /></div>
        <div>
          <Cifra hasta={2222000} prefijo="≈$" at={tot} dur={40} color={C.verde} tam={150} />
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: C.oro, opacity: entra(f, tot + 20) }}>AL MES</div>
        </div>
      </div>
    </Centro>
  );
};

/** Gobierno, empresarios y sindicatos se juntan: hubo acuerdo. */
const Acuerdo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const junta = interpolate(f, [w("acuerdo") - 14, w("acuerdo")], [0, 1], { ...clamp, easing: suave });
  const actor = (nombre: string, icono: React.ReactNode, at: number, x0: number, color: string) => {
    const s = salta(f, at, FPS, 12);
    return (
      <div style={{ width: 300, textAlign: "center", scale: `${s}`, opacity: Math.min(1, s * 2), translate: `${x0 * (1 - junta)}px 0px` }}>
        <div style={{ width: 200, height: 200, margin: "0 auto", borderRadius: 110, background: `${color}22`, border: `6px solid ${color}`,
          display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${color}44` }}>{icono}</div>
        <div style={{ fontFamily: bebas, fontSize: 54, color: "#fff", marginTop: 10 }}>{nombre}</div>
      </div>
    );
  };
  const ok = w("acuerdo");
  return (
    <Centro gap={20} top={370}>
      <div style={{ textAlign: "center", scale: `${salta(f, w("curioso"), FPS, 12)}` }}>
        <div style={{ fontFamily: bebas, fontSize: 108, lineHeight: 1, color: "#fff" }}>PRIMERA VEZ</div>
        <div style={{ fontFamily: bebas, fontSize: 68, color: C.oro }}>EN <span style={{ fontSize: 92 }}>3</span> AÑOS</div>
      </div>
      <div style={{ display: "flex", position: "relative" }}>
        {actor("GOBIERNO", <Columnas s={140} />, w("Gobierno"), -50, C.cielo)}
        {actor("EMPRESARIOS", <Maleta s={130} />, w("empresarios"), 0, "#6c8cff")}
        {actor("LA MAYORÍA DE SINDICATOS", <div style={{ display: "flex", alignItems: "flex-end" }}><Persona s={70} /><Persona s={95} c={C.oro} /><Persona s={70} /></div>, w("mayoría"), 50, C.rojo)}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Marca si at={ok} s={110} />
        <Sello at={ok + 4} texto="HUBO ACUERDO" color={C.verde} giro={-4} />
        <Sfxs cues={[[w("Gobierno"), "pop"], [w("empresarios"), "pop"], [w("mayoría"), "pop"], [ok, "ding", 0.8], [ok + 4, "golpe"]]} />
      </div>
    </Centro>
  );
};

const Pedidos: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={20}>
      <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", opacity: entra(f, 2) }}>¿CUÁNTO PEDÍA <span style={{ color: C.oro }}>CADA LADO</span>?</div>
      <Sfxs cues={[[w("seis") + 10, "pop"], [w("seis") + 32, "pop"], [w("dieciséis") + 10, "pop"]]} />
      <Barras max={16} alto={400} guias
        barras={[
          { etiqueta: "EMPRESARIOS", sub: "pedían", valor: 6.77, texto: "6,77 %", color: "#5b8cff", at: w("seis") },
          { etiqueta: "ACUERDO", sub: "quedó", valor: 10.1, texto: "10,1 %", color: C.verde, at: w("seis") + 22 },
          { etiqueta: "SINDICATOS", sub: "pedían", valor: 16, texto: "16 %", color: C.rojo, at: w("dieciséis") },
        ]} />
    </Centro>
  );
};

const Decreto: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={20}>
      <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", opacity: entra(f, 2) }}>AUMENTO <span style={{ color: C.oro }}>2026 VS. 2027</span></div>
      <div style={{ position: "relative" }}>
        <Sfxs cues={[[w("hubo"), "golpe"], [w("decreto"), "golpe"], [w("veintitrés") + 6, "pop"], [w("veintitrés") + 32, "pop"]]} />
        <Barras max={23} alto={400} ancho={260} guias
          barras={[
            { etiqueta: "2026", sub: "por decreto", valor: 23, texto: "23 %", color: C.naranja, at: w("veintitrés") - 4 },
            { etiqueta: "2027", sub: "por acuerdo", valor: 10.1, texto: "10,1 %", color: C.verde, at: w("veintitrés") + 22 },
          ]} />
        <div style={{ position: "absolute", top: 140, left: 0, right: 0, display: "flex", justifyContent: "center",
          opacity: 1 - entra(f, w("veintitrés") - 8, 8) }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
            <Sello at={w("hubo")} texto="SIN ACUERDO" color={C.rojo} giro={-6} />
            <div style={{ scale: "0.8" }}><Sello at={w("decreto")} texto="POR DECRETO" color={C.naranja} giro={4} /></div>
          </div>
        </div>
      </div>
    </Centro>
  );
};

const Enero: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const p = w("regir");
  const sale = interpolate(f, [p - 10, p], [0, -90], { ...clamp, easing: suave });
  const entraHoja = interpolate(f, [p, p + 12], [90, 0], { ...clamp, easing: suave });
  return (
    <Centro gap={30}>
      <Sfxs cues={[[p - 8, "whoosh", 0.7], [p + 4, "pop"], [p + 10, "ding"]]} />
      <div style={{ perspective: 1400, height: 420, display: "flex", alignItems: "center", scale: `${salta(f, 2, FPS, 12)}` }}>
        {f < p
          ? <div style={{ rotate: `x ${sale}deg`, transformOrigin: "center bottom" }}><Calendario mes="DICIEMBRE" dia="31" s={380} /></div>
          : <div style={{ rotate: `x ${entraHoja}deg`, transformOrigin: "center top" }}><Calendario mes="ENERO 2027" dia="1" s={380} /></div>}
      </div>
      <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", opacity: entra(f, 4) }}>EMPIEZA A <span style={{ color: C.verde }}>REGIR</span></div>
    </Centro>
  );
};
