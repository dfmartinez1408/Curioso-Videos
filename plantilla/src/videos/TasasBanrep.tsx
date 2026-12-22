import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Banco, Billete, Bolsa, Calendario, Cifra, Documento, Persona, Rotulo, Tarjeta } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Banco de la República", titulo: "SUBIÓ LA TASA", subtitulo: "¿Qué pasa con tu bolsillo?", tema: "historia" as const, musica: true };

export const TasasBanrep: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Tasa w={w(1)} /></Linea>
      <Linea t={t} i={2}><Junta w={w(2)} /></Linea>
      <Linea t={t} i={3}><Razon w={w(3)} /></Linea>
      <Linea t={t} i={4}><Traslado w={w(4)} /></Linea>
      <Linea t={t} i={5}><Suben w={w(5)} /></Linea>
      <Linea t={t} i={6}><Fija w={w(6)} /></Linea>
      <Linea t={t} i={7}><OtraCara w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Gráfica de línea que sube (se dibuja con k 0..1). */
const Sube: React.FC<{ s?: number; k: number; c?: string }> = ({ s = 200, k, c = C.rojo }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="4" y="4" width="92" height="92" rx="16" fill="rgba(255,255,255,.08)" stroke="#ffffff44" strokeWidth="3" />
    <path d="M14 78 L36 60 L52 66 L82 28" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    <path d="M70 26 L84 26 L84 40" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity={k > 0.9 ? 1 : 0} />
  </svg>
);

/** Tarjeta de crédito. */
const TarjetaCredito: React.FC<{ s?: number }> = ({ s = 120 }) => (
  <svg width={s} height={s * 0.66} viewBox="0 0 100 66">
    <rect x="3" y="3" width="94" height="60" rx="8" fill="#3d6fd8" stroke={C.tinta} strokeWidth="5" />
    <rect x="3" y="16" width="94" height="10" fill={C.tinta} />
    <rect x="12" y="36" width="16" height="12" rx="2" fill={C.oro} />
    <rect x="50" y="44" width="36" height="5" rx="2" fill="#fff" opacity={0.7} />
  </svg>
);

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const su = w("subió");
  const k = interpolate(f, [su, su + 20], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={36}>
      <Sfxs cues={[[44, "pop"], [su, "subida"], [w("nadie"), "golpe"], [w("bolsillo"), "pop"]]} />
      <div style={{ position: "relative", scale: `${salta(f, 44, FPS, 12)}` }}>
        <Banco s={300} />
        <div style={{ position: "absolute", top: -40, right: -190, scale: `${salta(f, su - 4, FPS, 11)}` }}><Sube s={190} k={k} /></div>
        <div style={{ position: "absolute", bottom: 0, left: -160, scale: `${salta(f, w("bolsillo"), FPS, 10)}` }}><Bolsa s={150} /></div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, color: "#fff", opacity: entra(f, su) }}>SUBIÓ LA <span style={{ color: C.rojo }}>TASA</span></div>
      <Chip at={w("nadie")} color={C.rojo} giro={-3}>¡CASI NADIE LO ESPERABA!</Chip>
    </Centro>
  );
};

const Tasa: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a = w("12,25");
  const b = w("12,50");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[w("viernes"), "pop"], [a, "pop"], [b, "subida"], [b + 22, "ding", 0.8]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 26, scale: `${salta(f, w("viernes"), FPS, 12)}` }}>
        <Calendario mes="DIC" dia="18" s={170} />
        <div style={{ fontFamily: bebas, fontSize: 80, lineHeight: 1, color: "#fff" }}>VIERNES<br /><span style={{ color: C.gris, fontSize: 50 }}>TASA DE POLÍTICA MONETARIA</span></div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, a), fontFamily: bebas }}>
        <span style={{ fontSize: 46, color: C.gris, fontFamily: inter, fontWeight: 800 }}>ANTES</span>
        <span style={{ fontSize: 110, color: "#fff", textDecoration: f > b + 20 ? "line-through" : "none", textDecorationColor: C.rojo }}>12,25 %</span>
      </div>
      <Cifra hasta={12.5} desde={12.25} dec={2} sufijo=" %" at={b} dur={20} color={C.rojo} tam={230} miles={false} />
      <Chip at={b + 24} color={C.rojo} giro={-3}>▲ +0,25 PUNTOS</Chip>
    </Centro>
  );
};

const Junta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const votos: [string, string, number][] = [
    ...Array.from({ length: 4 }, (_, i) => ["▲", C.rojo, w("cuatro") + i * 3] as [string, string, number]),
    ...Array.from({ length: 2 }, (_, i) => ["=", "#8a93a8", w("dos") + i * 3] as [string, string, number]),
    ["▼", C.verde, w("uno")],
  ];
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("quieta"), "golpe", 0.6], [w("dividió"), "whoosh", 0.6], ...votos.map(([, , at]) => [at, "tic"] as [number, "tic"])]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, 2) }}>
        <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 38, color: C.gris }}>LOS ANALISTAS ESPERABAN:</span>
        <span style={{ fontFamily: bebas, fontSize: 80, color: "#fff", textDecoration: f > w("dividió") ? "line-through" : "none", textDecorationColor: C.rojo }}>QUIETA</span>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 100, color: C.oro, scale: `${salta(f, w("junta"), FPS, 12)}` }}>LA JUNTA SE DIVIDIÓ</div>
      <div style={{ display: "flex", gap: 14 }}>
        {votos.map(([s, c, at], i) => {
          const k = salta(f, at, FPS, 11);
          return <div key={i} style={{ width: 112, height: 112, borderRadius: 56, background: c, border: "5px solid #fff", scale: `${k}`, opacity: Math.min(1, k * 2),
            fontFamily: bebas, fontSize: 70, lineHeight: "108px", textAlign: "center", color: "#fff", boxShadow: `0 0 30px ${c}88`, marginLeft: i === 4 || i === 6 ? 20 : 0 }}>{s}</div>;
        })}
      </div>
      <div style={{ display: "flex", gap: 40, fontFamily: bebas, fontSize: 60 }}>
        <span style={{ color: C.rojo, opacity: entra(f, w("subir")) }}>4 SUBIR</span>
        <span style={{ color: "#c3c9d6", opacity: entra(f, w("mantener")) }}>2 MANTENER</span>
        <span style={{ color: C.verde, opacity: entra(f, w("bajar")) }}>1 BAJAR</span>
      </div>
    </Centro>
  );
};

const Razon: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("inflación"), "pop"], [w("salario"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿LA <span style={{ color: C.oro }}>RAZÓN</span>?</div>
      <Tarjeta at={w("inflación")} color={C.rojo} titulo="INFLACIÓN" texto="Los precios siguen subiendo" icono={<Sube s={150} k={entra(f, w("inflación") + 4, 20)} />} />
      <Tarjeta at={w("salario")} color={C.oro} desde="der" titulo="SALARIO MÍNIMO" texto="El aumento para 2027" icono={<Billete s={150} giro={-8} />} />
    </Centro>
  );
};

const Traslado: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const pasos: [string, React.ReactNode, number][] = [
    ["BANCO DE LA REPÚBLICA", <Banco s={230} c="#f5d58a" />, 2],
    ["LOS BANCOS", <div style={{ display: "flex" }}><Banco s={170} /><Banco s={170} /></div>, w("bancos")],
    ["TÚ, EL CLIENTE", <div style={{ display: "flex", gap: 6 }}>{[0, 1, 2].map((i) => <Persona key={i} s={110} />)}</div>, w("clientes")],
  ];
  return (
    <Centro gap={10} top={350}>
      <Sfxs cues={[[2, "pop"], [w("bancos"), "pop"], [w("cara"), "golpe", 0.6], [w("trasladan"), "whoosh", 0.6], [w("clientes"), "pop"]]} />
      {pasos.map(([t, ico, at], i) => {
        const s = salta(f, at, FPS, 12);
        const flecha = i < 2 ? entra(f, pasos[i + 1][2] - 8, 10) : 0;
        return (
          <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 26, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
              {ico}
              <div style={{ fontFamily: bebas, fontSize: 86, color: "#fff", maxWidth: 520, lineHeight: 1 }}>{t}</div>
            </div>
            {i < 2 && (
              <div style={{ display: "flex", alignItems: "center", gap: 20, height: 100, opacity: flecha }}>
                <div style={{ fontFamily: bebas, fontSize: 70, color: C.rojo }}>▼</div>
                <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 40, color: C.rojo }}>{i === 0 ? "LA PLATA SALE MÁS CARA" : "SE LO TRASLADAN"}</div>
              </div>
            )}
          </div>
        );
      })}
    </Centro>
  );
};

const Suben: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const filas: [string, React.ReactNode, number][] = [
    ["TARJETAS DE CRÉDITO", <TarjetaCredito s={120} />, w("tarjetas")],
    ["CRÉDITOS DE CONSUMO", <Billete s={120} />, w("consumo")],
    ["TASA VARIABLE", <Sube s={90} k={entra(f, w("variable"), 16)} />, w("variable")],
  ];
  return (
    <Centro gap={22}>
      <Sfxs cues={[...filas.map(([, , at]) => [at, "pop"] as [number, "pop"]), [w("subir"), "golpe", 0.6]]} />
      {filas.map(([t, ico, at]) => {
        const s = salta(f, at, FPS, 13);
        return (
          <div key={t} style={{ width: 880, display: "flex", alignItems: "center", gap: 28, padding: "18px 34px", borderRadius: 28, border: `4px solid ${C.rojo}`,
            background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -700}px 0px` }}>
            <div style={{ width: 130, display: "flex", justifyContent: "center" }}>{ico}</div>
            <div style={{ flex: 1, fontFamily: bebas, fontSize: 72, color: "#fff" }}>{t}</div>
            <div style={{ fontFamily: bebas, fontSize: 80, color: C.rojo, opacity: entra(f, w("subir")), translate: `0px ${(1 - entra(f, w("subir"))) * 20}px` }}>▲</div>
          </div>
        );
      })}
      <div style={{ fontFamily: bebas, fontSize: 96, color: C.rojo, scale: `${salta(f, w("suelen"), FPS, 11)}` }}>SUELEN SUBIR</div>
    </Centro>
  );
};

const Fija: React.FC<WF> = ({ w }) => (
  <Centro gap={30} top={380}>
    <Sfxs cues={[[4, "pop"], [w("cambia"), "golpe"]]} />
    <Documento at={4} encabezado="Crédito a tasa fija" titulo="TU CUOTA NO CAMBIA" ancho={800}
      texto="La cuota que ya tienes sigue igual." sello="TRANQUILO" selloAt={w("cambia")} selloColor="#1fae6b" />
  </Centro>
);

const OtraCara: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={28}>
      <Sfxs cues={[[2, "pop"], [w("CDT"), "pop"], [w("ahorro"), "pop"], [w("más"), "ding", 0.7]]} />
      <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>LA <span style={{ color: C.verde }}>OTRA CARA</span></div>
      <Tarjeta at={w("CDT")} color={C.verde} titulo="CDT" texto="Suelen pagar un poco más" icono={<Bolsa s={140} />} />
      <Tarjeta at={w("ahorro")} color={C.verde} desde="der" titulo="AHORROS" texto="Algunas cuentas pagan más" icono={<Banco s={140} />} />
    </Centro>
  );
};

const Pregunta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={40}>
      <Sfxs cues={[[2, "pop"], [w("fija"), "pop"], [w("variable"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 116, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿TU CRÉDITO ES<br /><span style={{ color: C.oro }}>A TASA FIJA O VARIABLE?</span>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        <Chip at={w("fija")} color="#1fae6b" giro={-4}>FIJA</Chip>
        <Chip at={w("variable")} color={C.rojo} giro={4}>VARIABLE</Chip>
      </div>
      <Rotulo at={w("variable") + 4} tam={36} color={C.gris}>CUÉNTAME EN LOS COMENTARIOS</Rotulo>
    </Centro>
  );
};
