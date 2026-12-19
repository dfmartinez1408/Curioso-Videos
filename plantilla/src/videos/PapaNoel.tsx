import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import {
  Abrigo, Cifra, Cinturon, Documento, Gorro, Iglesia, Marca, NinoDios, Paleta, PapaNoel, Periodico, Postal, Regalo, Rotulo, Sello, Tarjeta,
} from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Mitos de Navidad", titulo: "¿ROJO POR COCA-COLA?", subtitulo: "¿Falso o verdadero?", tema: "navidad" as const, musica: true };

export const PapaNoelVideo: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><SanNicolas w={w(1)} /></Linea>
      <Linea t={t} i={2}><Nast w={w(2)} /></Linea>
      <Linea t={t} i={3}><Traje w={w(3)} /></Linea>
      <Linea t={t} i={4}><AntesDe w={w(4)} /></Linea>
      <Linea t={t} i={5}><Sundblom w={w(5)} /></Linea>
      <Linea t={t} i={6}><TreintaYTres w={w(6)} /></Linea>
      <Linea t={t} i={7}><Veredicto w={w(7)} /></Linea>
      <Linea t={t} i={8}><Encuesta w={w(8)} /></Linea>
      <Linea t={t} i={9} hasta={10}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Copos de nieve cayendo (ambiente navideño). */
const Nieve: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i * 263) % 1080 + Math.sin(f / 30 + i) * 20;
        const y = ((f * (1 + (i % 4) * 0.4) + i * 173) % 2000) - 40;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3) * 2} fill="#fff" opacity={0.25 + (i % 3) * 0.12} />;
      })}
    </svg>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fv = w("Falso");
  const preg = 1 + 0.06 * Math.sin(f / 5);
  return (
    <>
      <Nieve />
      <Centro gap={26}>
        <Sfxs cues={[[50, "pop"], [w("mitos"), "pop"], [fv, "whoosh", 0.6], [fv + 6, "pop"], [fv + 12, "pop"]]} />
        <div style={{ position: "relative", scale: `${salta(f, 50, FPS, 12)}` }}>
          <PapaNoel s={320} />
          <div style={{ position: "absolute", top: -10, right: -90, fontFamily: bebas, fontSize: 200, color: C.oro, scale: `${preg}`,
            textShadow: `0 0 40px ${C.oro}88` }}>?</div>
        </div>
        <div style={{ fontFamily: bebas, fontSize: 70, color: "#fff", opacity: entra(f, w("mitos")), background: "rgba(0,0,0,.35)",
          border: "3px solid #ffffff44", borderRadius: 999, padding: "4px 34px" }}>UNO DE LOS MITOS MÁS REPETIDOS</div>
        <div style={{ display: "flex", gap: 30 }}>
          {[["FALSO", C.rojo], ["VERDADERO", C.verde]].map(([t, c], i) => {
            const s = salta(f, fv + 6 + i * 6, FPS, 11);
            return <div key={t} style={{ scale: `${s}`, opacity: Math.min(1, s * 2), fontFamily: bebas, fontSize: 84, color: "#fff", background: `${c}cc`,
              border: "5px solid #fff", borderRadius: 24, padding: "0 34px", rotate: `${i ? 4 : -4}deg` }}>{t}</div>;
          })}
        </div>
      </Centro>
    </>
  );
};

const SanNicolas: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={24}>
      <Sfxs cues={[[4, "pop"], [w("regalos"), "pop"]]} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
        <div style={{ scale: `${salta(f, 4, FPS, 12)}` }}><Iglesia s={280} /></div>
        <div style={{ scale: `${salta(f, w("regalos"), FPS, 10)}`, rotate: `${Math.sin(f / 8) * 4}deg` }}><Regalo s={220} /></div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 120, color: "#fff", lineHeight: 1, opacity: entra(f, w("San")) }}>SAN NICOLÁS <span style={{ color: C.oro }}>DE BARI</span></div>
      <Rotulo at={w("obispo")} tam={42} color={C.oro}>EL OBISPO DE LOS REGALOS</Rotulo>
    </Centro>
  );
};

const Nast: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const anio = w("mil");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[8, "pop"], [w("diecinueve"), "golpe"], [anio - 10, "subida"], [anio + 30, "ding", 0.7]]} />
      <div style={{ position: "relative" }}>
        <Documento at={8} encabezado="Harper's Weekly" titulo="THOMAS NAST" ancho={800}
          texto="El dibujante que hizo famoso a Santa Claus en la revista." sello="SIGLO XIX" selloAt={w("diecinueve")} selloColor={C.oroOsc} />
        <div style={{ position: "absolute", top: -90, left: -40, rotate: "-10deg", scale: `${salta(f, 6, FPS, 12)}` }}><Periodico s={160} /></div>
      </div>
      <div style={{ textAlign: "center", marginTop: 30 }}>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 34, color: C.gris, letterSpacing: 2, opacity: entra(f, w("primer")) }}>SU PRIMER DIBUJO</div>
        <Cifra hasta={1863} desde={1800} at={anio} dur={34} color={C.oro} tam={170} miles={false} />
      </div>
    </Centro>
  );
};

const Traje: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const piezas: [string, React.ReactNode, number][] = [
    ["TRAJE ROJO", <Abrigo s={150} />, w("rojo")],
    ["DETALLES BLANCOS", <div style={{ width: 150, height: 150, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 120, height: 40, borderRadius: 20, background: "#fff", border: `5px solid ${C.tinta}` }} /></div>, w("blancos")],
    ["GORRO", <Gorro s={150} />, w("gorro")],
    ["CINTURÓN NEGRO", <Cinturon s={150} />, w("cinturón")],
  ];
  return (
    <Centro gap={26}>
      <Sfxs cues={piezas.map(([, , at]) => [at, "pop"] as [number, "pop"])} />
      <div style={{ fontFamily: bebas, fontSize: 92, color: "#fff", opacity: entra(f, 2) }}>NAST <span style={{ color: C.oro }}>YA LO DIBUJABA</span> CON…</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 400px)", gap: 24 }}>
        {piezas.map(([n, ico, at]) => {
          const s = salta(f, at, FPS, 12);
          return (
            <div key={n} style={{ height: 240, borderRadius: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", border: `4px solid ${C.oro}`, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
              {ico}
              <div style={{ fontFamily: bebas, fontSize: 50, color: "#fff" }}>{n}</div>
            </div>
          );
        })}
      </div>
    </Centro>
  );
};

const AntesDe: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("postales"), "pop"], [w("publicidad"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>ANTES DE <span style={{ color: C.oro }}>1931</span> YA ERA ROJO</div>
      <Tarjeta at={w("postales")} color={C.oro} titulo="POSTALES" texto="Papá Noel ya vestido de rojo" icono={<Postal s={170} />} />
      <Tarjeta at={w("publicidad")} color={C.oro} desde="der" titulo="PUBLICIDAD" texto="Antes de la campaña de Coca-Cola" icono={<Periodico s={150} />} />
    </Centro>
  );
};

const Sundblom: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[w("mil") - 6, "pop"], [w("Sundblom"), "pop"], [w("mil") + 4, "golpe"], [w("cálido"), "ding", 0.6]]} />
      <Documento at={w("mil") - 6} encabezado="1931 · El encargo" titulo="HADDON SUNDBLOM" ancho={820}
        texto="Coca-Cola le encarga un Papá Noel cálido y sonriente." sello="1931" selloAt={w("mil") + 4} />
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: entra(f, w("cálido")), marginTop: 20 }}>
        <div style={{ scale: `${salta(f, w("cálido"), FPS, 10)}` }}><PapaNoel s={170} guino /></div>
        <div style={{ fontFamily: bebas, fontSize: 72, color: "#fff" }}>CÁLIDO Y <span style={{ color: C.oro }}>SONRIENTE</span></div>
      </div>
    </Centro>
  );
};

const TreintaYTres: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("treinta");
  const k = interpolate(f, [6, at + 40], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={20}>
      <Sfxs cues={[[4, "pop"], [6, "subida"], [Math.max(30, at + 20) + 6, "ding", 0.7]]} />
      <div style={{ scale: `${salta(f, 4, FPS, 12)}` }}><Paleta s={190} /></div>
      <Cifra hasta={33} sufijo=" AÑOS" at={6} dur={Math.max(30, at + 20)} color={C.oro} tam={210} />
      <div style={{ width: 800, opacity: entra(f, 8) }}>
        <div style={{ height: 22, borderRadius: 11, background: "#ffffff22", overflow: "hidden" }}>
          <div style={{ width: `${k * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.oro}, #d62839)` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: bebas, fontSize: 56, color: "#fff", marginTop: 6 }}>
          <span>1931</span><span style={{ opacity: k > 0.95 ? 1 : 0.3 }}>1964</span>
        </div>
      </div>
      <Rotulo at={w("marca")} tam={38} color={C.gris}>PINTÁNDOLO PARA LA MARCA</Rotulo>
    </Centro>
  );
};

const Veredicto: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fila = (txt: string, si: boolean, at: number) => {
    const s = salta(f, at, FPS, 12);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, width: 880, opacity: Math.min(1, s * 2), translate: `${(1 - s) * -400}px 0px` }}>
        <Marca si={si} at={at} s={100} />
        <div style={{ fontFamily: bebas, fontSize: 76, color: "#fff", lineHeight: 1 }}>{txt}</div>
      </div>
    );
  };
  return (
    <>
      <Nieve />
      <Centro gap={26}>
        <Sfxs cues={[[w("falso"), "golpe"], [w("inventó"), "pop"], [w("vistió"), "pop"], [w("famosa"), "ding", 0.7]]} />
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris, letterSpacing: 4, opacity: entra(f, 2) }}>VEREDICTO</div>
        <Sello at={w("falso")} texto="FALSO" color={C.rojo} giro={-6} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
          {fila("NO INVENTÓ A PAPÁ NOEL", false, w("inventó"))}
          {fila("NO LO VISTIÓ DE ROJO", false, w("vistió"))}
          {fila("SÍ HIZO FAMOSA SU IMAGEN", true, w("famosa"))}
        </div>
      </Centro>
    </>
  );
};

const Encuesta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const op = (letra: string, nombre: string, ico: React.ReactNode, at: number, col: string) => {
    const s = salta(f, at, FPS, 12);
    return (
      <div style={{ width: 420, padding: "30px 0", borderRadius: 34, textAlign: "center", border: `5px solid ${col}`, scale: `${s}`, opacity: Math.min(1, s * 2),
        background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", boxShadow: `0 0 40px ${col}44` }}>
        <div style={{ width: 70, height: 70, margin: "0 auto", borderRadius: 35, background: col, color: C.tinta, fontFamily: bebas, fontSize: 56, lineHeight: "70px" }}>{letra}</div>
        <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>{ico}</div>
        <div style={{ fontFamily: bebas, fontSize: 70, color: "#fff" }}>{nombre}</div>
      </div>
    );
  };
  return (
    <>
      <Nieve />
      <Centro gap={30}>
        <Sfxs cues={[[2, "pop"], [w("Niño"), "pop"], [w("Papá"), "pop"]]} />
        <div style={{ fontFamily: bebas, fontSize: 88, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>EN TU CASA, ¿QUIÉN<br /><span style={{ color: C.oro }}>TRAE LOS REGALOS</span>?</div>
        <div style={{ display: "flex", gap: 30 }}>
          {op("A", "NIÑO DIOS", <NinoDios s={210} />, w("Niño"), C.oro)}
          {op("B", "PAPÁ NOEL", <PapaNoel s={210} />, w("Papá"), "#ff5a6e")}
        </div>
      </Centro>
    </>
  );
};
