import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Avion, Billete, BolsaCompra, Caja, Calendario, Carrito, Celular, Cifra, Documento, Rotulo } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Ley de Rescate", titulo: "TEMU · SHEIN · AMAZON", subtitulo: "Desde enero, más caro", tema: "ciruela" as const, musica: true };

const ROSA = "#ff7ab6";
const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

export const TemuSheinIva: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Hoy w={w(1)} /></Linea>
      <Linea t={t} i={2}><Excepcion w={w(2)} /></Linea>
      <Linea t={t} i={3}><Iva w={w(3)} /></Linea>
      <Linea t={t} i={4}><Ejemplo w={w(4)} /></Linea>
      <Linea t={t} i={5}><Plataforma w={w(5)} /></Linea>
      <Linea t={t} i={6}><Aplica w={w(6)} /></Linea>
      <Linea t={t} i={7}><Firma w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Nombre de tienda en texto plano (sin logos). */
const Tienda: React.FC<{ at: number; nombre: string; tam?: number }> = ({ at, nombre, tam = 84 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return <div style={{ scale: `${s}`, opacity: Math.min(1, s * 2), fontFamily: bebas, fontSize: tam, color: "#fff", padding: "4px 34px", borderRadius: 20,
    background: vidrio, border: "3px solid #ffffff55", whiteSpace: "nowrap" }}>{nombre}</div>;
};

/** Caja de vidrio con borde de color, entra deslizándose. */
const Fila: React.FC<{ at: number; color: string; icono: React.ReactNode; children: React.ReactNode; desde?: number }> = ({ at, color, icono, children, desde = -1 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 14);
  return (
    <div style={{ width: 880, display: "flex", alignItems: "center", gap: 30, padding: "22px 36px", borderRadius: 30, background: vidrio,
      border: `4px solid ${color}`, boxShadow: `0 20px 60px rgba(0,0,0,.45), inset 0 0 40px ${color}22`,
      opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * desde * 700}px 0px` }}>
      {icono}<div>{children}</div>
    </div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={34}>
      <Sfxs cues={[[44, "pop"], [w("Temu"), "pop"], [w("Shein"), "pop"], [w("Amazon"), "pop"], [w("enero"), "pop"], [w("caro"), "golpe"]]} />
      <div style={{ position: "relative", scale: `${salta(f, 44, FPS, 12)}` }}>
        <Caja s={280} texto="PEDIDO" />
        <div style={{ position: "absolute", top: -20, right: -150, rotate: `${Math.sin(f / 9) * 6}deg` }}><BolsaCompra s={160} /></div>
        <div style={{ position: "absolute", bottom: 0, left: -190, scale: `${salta(f, w("enero"), FPS, 11)}` }}><Calendario mes="ENERO" dia="1" s={160} /></div>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        <Tienda at={w("Temu")} nombre="TEMU" />
        <Tienda at={w("Shein")} nombre="SHEIN" />
        <Tienda at={w("Amazon")} nombre="AMAZON" />
      </div>
      <Chip at={w("caro")} color={C.rojo} giro={-3}>▲ MÁS CARO</Chip>
    </Centro>
  );
};

const Hoy: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[4, "pop"], [w("doscientos"), "pop"], [w("IVA"), "golpe"], [w("correo"), "tic"], [w("mensajeria"), "tic"]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="Hoy" titulo="HASTA US$200: SIN IVA" ancho={840}
          texto="Paquetes del exterior que llegan por correo o mensajería." sello="EXENTO" selloAt={w("IVA")} selloColor="#1fae6b" />
        <div style={{ position: "absolute", top: -100, left: -50, rotate: "-10deg", scale: `${salta(f, 2, FPS, 12)}` }}><Caja s={160} texto="US$200" /></div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <Chip at={w("correo")} color="#7b3fa0">CORREO</Chip>
        <Chip at={w("mensajeria")} color="#7b3fa0">MENSAJERÍA</Chip>
      </div>
    </Centro>
  );
};

const Excepcion: React.FC<WF> = ({ w }) => (
  <Centro gap={30} top={380}>
    <Sfxs cues={[[2, "pop"], [w("elimina"), "golpe"]]} />
    <Documento at={2} encabezado="Ley de Rescate" titulo="SE ACABA LA EXCEPCIÓN" ancho={800}
      texto="Sale del Estatuto Tributario la exención de IVA para estos paquetes." sello="ELIMINADA" selloAt={w("elimina")} selloColor={C.rojo} />
  </Centro>
);

const Iva: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("IVA");
  const d = w("diecinueve");
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [10, "subida"], [d + 8, "ding", 0.8]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 26, scale: `${salta(f, 2, FPS, 12)}` }}>
        <Calendario mes="ENERO" dia="1" s={180} />
        <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: "#fff" }}>DESDE<br /><span style={{ color: ROSA }}>2027</span></div>
      </div>
      <Cifra hasta={19} sufijo=" %" at={10} dur={Math.max(20, d + 8 - 10)} color={C.rojo} tam={290} />
      <Rotulo at={Math.min(at, 20)} tam={46}>IVA GENERAL EN ESAS COMPRAS</Rotulo>
    </Centro>
  );
};

const Ejemplo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const c = w("cien");
  const d = w("diecinueve");
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [c, "pop"], [d, "golpe", 0.7], [d + 14, "ding", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>EJEMPLO</div>
      <Fila at={Math.min(c, 10)} color={C.cielo} icono={<Carrito s={140} />}>
        <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: "#fff" }}>PEDIDO: US$100</div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris }}>Precio del producto</div>
      </Fila>
      <Fila at={d} color={C.rojo} desde={1} icono={<Billete s={140} giro={-10} />}>
        <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 1, color: C.rojo }}>+ US$19 O MÁS</div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris }}>IVA del 19 %</div>
      </Fila>
      <div style={{ fontFamily: bebas, fontSize: 80, color: C.oro, opacity: entra(f, d + 14), scale: `${salta(f, d + 14, FPS, 11)}` }}>TOTAL: DESDE US$119</div>
    </Centro>
  );
};

const Plataforma: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const p = w("pagar");
  const toque = interpolate(f, [p, p + 4, p + 10], [1, 0.85, 1], clamp);
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("plataformas"), "pop"], [p, "tic"], [p + 6, "ding", 0.6]]} />
      <div style={{ fontFamily: bebas, fontSize: 100, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        LO COBRA <span style={{ color: ROSA }}>LA PLATAFORMA</span>
      </div>
      <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Celular s={300} /></div>
      <div style={{ fontFamily: bebas, fontSize: 70, color: "#fff", background: C.rojo, borderRadius: 999, padding: "6px 50px", scale: `${salta(f, p - 6, FPS, 10) * toque}`,
        boxShadow: `0 0 40px ${C.rojo}88` }}>PAGAR · IVA INCLUIDO</div>
    </Centro>
  );
};

const Aplica: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const g = w("general");
  const vuelo = interpolate(f, [g, g + 60], [-500, 500], { ...clamp, easing: suave });
  return (
    <Centro gap={30}>
      <Sfxs cues={[[w("Temu"), "pop"], [w("Shein"), "pop"], [w("AliExpress"), "pop"], [w("Amazon"), "pop"], [g, "whoosh", 0.8], [w("correo"), "tic"]]} />
      <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: C.gris, opacity: entra(f, 2) }}>APLICA A</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 400px)", gap: 20, justifyItems: "center" }}>
        <Tienda at={w("Temu")} nombre="TEMU" tam={84} />
        <Tienda at={w("Shein")} nombre="SHEIN" tam={84} />
        <Tienda at={w("AliExpress")} nombre="ALIEXPRESS" tam={84} />
        <Tienda at={w("Amazon")} nombre="AMAZON" tam={84} />
      </div>
      <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", opacity: entra(f, g) }}>Y TIENDAS <span style={{ color: ROSA }}>DEL EXTERIOR</span></div>
      <div style={{ height: 120, width: 1000, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 500 - 110 + vuelo, top: 10, opacity: f >= g ? 1 : 0 }}><Avion s={220} /></div>
      </div>
      <Rotulo at={w("correo")} tam={38} color={C.gris}>QUE ENVÍAN POR CORREO O MENSAJERÍA</Rotulo>
    </Centro>
  );
};

const Firma: React.FC<WF> = ({ w }) => (
  <Centro gap={70} top={380}>
    <Sfxs cues={[[2, "pop"], [6, "pop"], [w("firma"), "golpe"]]} />
    <Chip at={2} color={C.rojo} giro={-3}>OJO</Chip>
    <Documento at={6} encabezado="Ley de Rescate" titulo="FALTA LA FIRMA" ancho={780}
      texto="Aprobada en el Congreso; pendiente de la sanción presidencial." sello="PENDIENTE" selloAt={w("firma")} selloColor={C.oroOsc} />
  </Centro>
);

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"], [12, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿VAS A ADELANTAR<br /><span style={{ color: ROSA }}>TUS COMPRAS?</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ scale: `${salta(f, 8, FPS, 10)}`, rotate: `${Math.sin(f / 6) * 6}deg` }}><BolsaCompra s={200} /></div>
        <div style={{ scale: `${salta(f, 12, FPS, 10)}` }}><Calendario mes="ANTES DE" dia="ENE" s={190} /></div>
      </div>
    </Centro>
  );
};
