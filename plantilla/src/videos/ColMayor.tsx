import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Abuelos, Barras, Calendario, Cifra, Columnas, Documento, Lupa, Marca, Rejilla, Rotulo, Tarjeta } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Noticia explicada", titulo: "COLOMBIA MAYOR", subtitulo: "Pago doble · letra pequeña", tema: "historia" as const, musica: true };

export const ColMayor: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Beneficiarios w={w(1)} /></Linea>
      <Linea t={t} i={2}><Doble w={w(2)} /></Linea>
      <Linea t={t} i={3}><Fecha w={w(3)} /></Linea>
      <Linea t={t} i={4}><Billones w={w(4)} /></Linea>
      <Linea t={t} i={5}><LetraPequena w={w(5)} /></Linea>
      <Linea t={t} i={6}><Primeros w={w(6)} /></Linea>
      <Linea t={t} i={7}><NoTodos w={w(7)} /></Linea>
      <Linea t={t} i={8}><Cobro w={w(8)} /></Linea>
      <Linea t={t} i={9} hasta={10}><Cierre w={w(9)} /></Linea>
    </>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const doble = w("doble"), ojo = w("pequeña");
  const lupaX = interpolate(f, [ojo, ojo + 40], [-160, 160], { ...clamp, easing: suave });
  return (
    <Centro gap={26}>
      <Sfxs cues={[[50, "pop"], [doble, "golpe"], [ojo, "whoosh", 0.6]]} />
      <div style={{ position: "relative", scale: `${salta(f, 50, FPS, 12)}` }}>
        <Abuelos s={330} />
        <div style={{ position: "absolute", top: -30, right: -110, scale: `${salta(f, doble, FPS, 9)}`, rotate: "10deg", background: C.verde,
          color: C.tinta, fontFamily: bebas, fontSize: 96, borderRadius: 24, padding: "0 26px", border: "5px solid #fff", boxShadow: `0 0 40px ${C.verde}88` }}>×2</div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", opacity: entra(f, doble - 4) }}>PAGO <span style={{ color: C.verde }}>DOBLE</span> EN DICIEMBRE</div>
      <div style={{ position: "relative", opacity: entra(f, ojo - 4), display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 30, color: C.gris, letterSpacing: 1, border: "2px dashed #ffffff44", borderRadius: 12, padding: "8px 18px" }}>
          * aumento a $400.000: aplican condiciones
        </div>
        <div style={{ position: "absolute", left: "50%", top: -40, translate: `${lupaX}px 0px` }}><Lupa s={130} /></div>
      </div>
    </Centro>
  );
};

const Beneficiarios: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const dos = w("dos");
  return (
    <Centro gap={20}>
      <Sfxs cues={[[dos - 14, "subida"], [dos + 26, "ding", 0.7]]} />
      <Cifra hasta={2.8} dec={1} sufijo=" M" at={Math.max(4, dos - 10)} dur={34} color={C.oro} tam={250} />
      <Rotulo at={w("adultos")} tam={42}>ADULTOS MAYORES CON GIRO DOBLE</Rotulo>
      <Rejilla n={24} cols={8} at={w("adultos")} cada={1.2} gap={10} render={(i) => <div style={{ opacity: i % 5 === 2 ? 1 : 0.75 }}><Abuelos s={100} /></div>} />
      <div style={{ fontFamily: bebas, fontSize: 64, color: C.verde, opacity: entra(f, w("Navidad")) }}>ANTES DE NAVIDAD</div>
    </Centro>
  );
};

const Doble: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a460 = w("cuatrocientos"), a230 = w("doscientos");
  return (
    <Centro gap={14}>
      <Sfxs cues={[[a460 + 6, "pop"], [a460 + 24, "ding", 0.7], [a230 + 6, "pop"], [w("doble"), "golpe"]]} />
      <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", opacity: entra(f, 2) }}>¿CUÁNTO <span style={{ color: C.oro }}>RECIBEN</span>?</div>
      <div style={{ position: "relative" }}>
        <Barras max={460000} alto={360} ancho={260} guias
          barras={[
            { etiqueta: "CADA MES", sub: "pesos (hasta)", valor: 230000, texto: "$230.000", color: C.oro, at: a230 },
            { etiqueta: "DICIEMBRE", sub: "pesos (hasta)", valor: 460000, texto: "$460.000", color: C.verde, at: a460 },
          ]} />
        <div style={{ position: "absolute", top: 70, right: -120, scale: `${salta(f, w("doble"), FPS, 9)}`, background: C.rojo, color: "#fff",
          fontFamily: bebas, fontSize: 70, borderRadius: 18, padding: "0 18px", border: "4px solid #fff", rotate: "-8deg" }}>×2</div>
      </div>
    </Centro>
  );
};

const Fecha: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={26}>
      <Sfxs cues={[[4, "pop"], [w("veintitrés"), "ding", 0.7]]} />
      <div style={{ scale: `${salta(f, 4, FPS, 12)}` }}><Calendario mes="DICIEMBRE" dia="23" s={380} /></div>
      <div style={{ fontFamily: bebas, fontSize: 100, color: "#fff", opacity: entra(f, w("miércoles") - 4) }}>MIÉRCOLES · <span style={{ color: C.verde }}>EMPIEZAN LOS PAGOS</span></div>
    </Centro>
  );
};

const Billones: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("uno");
  return (
    <Centro gap={22}>
      <Sfxs cues={[[at - 10, "subida"], [at + 26, "ding", 0.7], [w("Congreso"), "pop"]]} />
      <Cifra hasta={1.1} dec={1} prefijo="$" sufijo=" BILLONES" at={Math.max(2, at - 6)} dur={30} color={C.oro} tam={190} />
      <div style={{ scale: `${salta(f, w("Congreso"), FPS, 12)}` }}><Columnas s={220} /></div>
      <Rotulo at={w("Congreso")} tam={44}>APROBADOS POR EL CONGRESO</Rotulo>
      <Rotulo at={w("adición")} tam={34} color={C.gris}>ADICIÓN AL PRESUPUESTO</Rotulo>
    </Centro>
  );
};

const LetraPequena: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [w("pequeña"), w("gradual")], [-260, 260], { ...clamp, easing: suave });
  return (
    <Centro gap={10}>
      <Sfxs cues={[[w("pequeña"), "whoosh", 0.6], [w("cuatrocientos"), "pop"], [w("gradual"), "golpe"]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="La letra pequeña" titulo="HASTA $400.000 AL MES" ancho={820}
          texto="El aumento será gradual: no para todos al mismo tiempo." sello="GRADUAL" selloAt={w("gradual")} />
        <div style={{ position: "absolute", top: 120, left: "50%", translate: `${x - 70}px 0px`, opacity: entra(f, w("pequeña")) * (1 - entra(f, w("gradual"), 8)) }}>
          <Lupa s={170} />
        </div>
      </div>
    </Centro>
  );
};

/** 42.800 frente a 2,8 millones: círculos con área proporcional. */
const Primeros: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cuarenta = w("cuarenta");
  const R = 190, r = R * Math.sqrt(42800 / 2800000);
  const kBig = salta(f, 4, FPS, 14), kSmall = salta(f, cuarenta, FPS, 9);
  return (
    <Centro gap={16}>
      <Sfxs cues={[[4, "pop"], [cuarenta, "pop"], [cuarenta + 30, "ding", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 80, color: "#fff", opacity: entra(f, 2) }}>EN <span style={{ color: C.oro }}>2027</span> EMPIEZA SOLO CON</div>
      <Cifra hasta={42800} at={cuarenta} dur={30} color={C.oro} tam={200} />
      <div style={{ position: "relative", width: 900, height: 2 * R + 20 }}>
        <svg width={900} height={2 * R + 20} style={{ position: "absolute" }}>
          <circle cx={330} cy={R + 10} r={R * kBig} fill="#7f8db3" fillOpacity={0.25} stroke="#7f8db3" strokeWidth={4} strokeDasharray="10 8" />
          <circle cx={330 + R - r - 30} cy={R + 10 + R - r - 40} r={r * kSmall} fill={C.oro} stroke="#fff" strokeWidth={4} style={{ filter: `drop-shadow(0 0 14px ${C.oro})` }} />
        </svg>
        <div style={{ position: "absolute", left: 230, top: R - 40, width: 200, textAlign: "center", fontFamily: inter, fontWeight: 800, fontSize: 30,
          color: C.gris, opacity: entra(f, 10) }}>2,8 M<br />beneficiarios</div>
        <div style={{ position: "absolute", left: 600, top: R + 40, width: 290, fontFamily: inter, fontWeight: 800, fontSize: 32, color: "#fff",
          opacity: entra(f, w("noventa")) }}>personas de <span style={{ color: C.oro }}>90 años</span> o más</div>
      </div>
    </Centro>
  );
};

const NoTodos: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[w("no"), "golpe"], [w("enero"), "pop"]]} />
      <Marca si={false} at={w("no")} s={260} />
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, color: "#fff", textAlign: "center", scale: `${salta(f, w("todos"), FPS, 12)}` }}>
        NO <span style={{ color: C.rojo }}>TODOS</span><br />RECIBIRÁN $400.000
      </div>
      <div style={{ fontFamily: bebas, fontSize: 80, color: C.oro, opacity: entra(f, w("enero")) }}>DESDE ENERO</div>
    </Centro>
  );
};

const Cobro: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("oficiales"), "ding", 0.6], [w("nunca"), "golpe"]]} />
      <div style={{ fontFamily: bebas, fontSize: 92, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿CÓMO <span style={{ color: C.oro }}>COBRAR</span>?</div>
      <Tarjeta at={w("Prosperidad")} color={C.verde} titulo="CANALES OFICIALES" texto="Solo los de Prosperidad Social" icono={<Marca si at={w("oficiales")} s={130} />} />
      <Tarjeta at={w("nunca")} color={C.rojo} desde="der" titulo="NUNCA PAGUES" texto="para recibir el subsidio" icono={<Marca si={false} at={w("nunca") + 6} s={130} />} />
    </Centro>
  );
};
