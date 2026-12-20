import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Bandera, Calzones, Campana, Copas, Documento, Maleta, Marca, Periodico, Reloj, Rotulo, Tarjeta, Uvas } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "¿Falso o verdadero?", titulo: "LAS 12 UVAS", subtitulo: "¿Un invento de vendedores?", tema: "uva" as const, musica: true };

const LILA = "#c77dff";

export const DoceUvas: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Espana w={w(1)} /></Linea>
      <Linea t={t} i={2}><Alicante w={w(2)} /></Linea>
      <Linea t={t} i={3}><Prensa w={w(3)} /></Linea>
      <Linea t={t} i={4}><Ricos w={w(4)} /></Linea>
      <Linea t={t} i={5}><Veredicto w={w(5)} /></Linea>
      <Linea t={t} i={6}><Meses w={w(6)} /></Linea>
      <Linea t={t} i={7}><Colombia w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Confeti dorado y lila cayendo suave. */
const Confeti: React.FC<{ n?: number }> = ({ n = 30 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (i * 211) % 1080 + Math.sin(f / 25 + i) * 30;
        const y = ((f * (1.2 + (i % 3) * 0.5) + i * 197) % 2000) - 40;
        return <rect key={i} x={x} y={y} width={10} height={18} rx={3} fill={i % 2 ? C.oro : LILA} opacity={0.35}
          transform={`rotate(${f * 3 + i * 40} ${x + 5} ${y + 9})`} />;
      })}
    </svg>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const vend = w("vendedores");
  const hist = w("historia");
  return (
    <>
      <Confeti />
      <Centro gap={30}>
        <Sfxs cues={[[50, "pop"], [vend, "pop"], [w("cuentan"), "tic"], [hist, "golpe"]]} />
        <div style={{ position: "relative", scale: `${salta(f, 50, FPS, 12)}` }}>
          <Uvas s={320} />
          <div style={{ position: "absolute", top: -20, right: -140, scale: `${salta(f, 58, FPS, 11)}` }}><Reloj s={170} v={interpolate(f, [50, 190], [0.85, 1], clamp)} /></div>
          <div style={{ position: "absolute", bottom: 10, left: -110, fontFamily: bebas, fontSize: 160, color: C.oro, textShadow: `0 0 40px ${C.oro}88`, scale: `${salta(f, 60, FPS, 11)}` }}>12</div>
        </div>
        <div style={{ fontFamily: bebas, fontSize: 84, lineHeight: 1, textAlign: "center", color: "#fff", opacity: entra(f, vend - 6) }}>
          ¿LAS INVENTARON <span style={{ color: LILA }}>VENDEDORES DE UVA?</span>
        </div>
        <div style={{ display: "flex", gap: 26 }}>
          <Chip at={w("cuentan")} color="#7b2cbf" giro={-4}>ESO CUENTAN…</Chip>
          <Chip at={hist} color={C.rojo} giro={4}>NO ES TODO</Chip>
        </div>
      </Centro>
    </>
  );
};

const Espana: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const camp = w("campanadas");
  const g = f > camp ? Math.sin((f - camp) / 4) * 22 * Math.exp(-(f - camp) / 40) : 0;
  return (
    <Centro gap={40} top={380}>
      <Sfxs cues={[[4, "pop"], [camp, "ding", 0.8], [camp + 10, "ding", 0.5], [w("Puerta"), "golpe"]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="Madrid · España" titulo="PUERTA DEL SOL" ancho={800}
          texto="Una uva por cada campanada del reloj." sello="ORIGEN" selloAt={w("Puerta")} selloColor={C.oroOsc} />
        <div style={{ position: "absolute", top: -100, left: -60, scale: `${salta(f, camp - 4, FPS, 11)}` }}><Campana s={180} g={g} /></div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 30, opacity: entra(f, w("Madrid")) }}>
        <div style={{ width: 80, height: 54, borderRadius: 6, overflow: "hidden", border: "3px solid #fff", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, background: "#c60b1e" }} /><div style={{ flex: 2, background: "#ffc400" }} /><div style={{ flex: 1, background: "#c60b1e" }} />
        </div>
        <div style={{ fontFamily: bebas, fontSize: 80, color: "#fff" }}>NACIÓ EN <span style={{ color: C.oro }}>ESPAÑA</span></div>
      </div>
    </Centro>
  );
};

const Alicante: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const anio = w("mil");
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[4, "pop"], [anio, "subida"], [w("Alicante"), "pop"], [w("suerte"), "golpe"]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="La versión famosa · Alicante" titulo="LA COSECHA DE 1909" ancho={820}
          texto="Sobró uva y se vendió como «uvas de la suerte»." sello="VERSIÓN FAMOSA" selloAt={w("suerte")} selloColor={C.cielo} />
        <div style={{ position: "absolute", top: -100, left: -50, rotate: "-12deg", scale: `${salta(f, 6, FPS, 12)}` }}><Uvas s={170} /></div>
      </div>
      <div style={{ display: "flex", gap: 14, opacity: entra(f, w("sobró")) }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{ scale: `${salta(f, w("sobró") + i * 3, FPS, 12)}`, translate: `0px ${Math.sin(f / 6 + i) * 6}px` }}><Uvas s={110} /></div>
        ))}
      </div>
    </Centro>
  );
};

const Prensa: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const o = w("ochenta");
  const k = interpolate(f, [o, o + 24], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[4, "pop"], [o + 6, "golpe"], [w("Nochevieja"), "ding", 0.6]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="Prensa de Madrid" titulo="YA EN 1882" ancho={800}
          texto="Los periódicos ya hablaban de comer uvas en Nochevieja." sello="ANTES" selloAt={o + 6} selloColor={C.rojo} />
        <div style={{ position: "absolute", top: -90, left: -60, rotate: "-10deg", scale: `${salta(f, 2, FPS, 12)}` }}><Periodico s={160} /></div>
      </div>
      <div style={{ width: 820, opacity: entra(f, o) }}>
        <div style={{ position: "relative", height: 16, borderRadius: 8, background: "#ffffff22" }}>
          <div style={{ position: "absolute", right: 0, width: `${k * 100}%`, height: "100%", borderRadius: 8, background: `linear-gradient(90deg, ${C.rojo}, ${C.cielo})` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: bebas, fontSize: 64, marginTop: 4 }}>
          <span style={{ color: C.rojo, opacity: k > 0.9 ? 1 : 0.3 }}>1882</span>
          <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, color: C.gris, alignSelf: "center", opacity: k }}>27 AÑOS ANTES</span>
          <span style={{ color: C.cielo }}>1909</span>
        </div>
      </div>
    </Centro>
  );
};

const Ricos: React.FC<WF> = ({ w }) => {
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("champán"), "ding", 0.5], [w("versión"), "tic"], [w("calle"), "pop"], [w("burla"), "pop"]]} />
      <Tarjeta at={2} color={C.oro} titulo="CLASE ALTA" texto="Champán y uvas · Madrid" icono={<Copas s={150} />} />
      <Rotulo at={w("versión")} tam={36} color={C.gris}>SEGÚN UNA VERSIÓN…</Rotulo>
      <Tarjeta at={w("calle")} color={LILA} desde="der" titulo="LA CALLE" texto="Los imita, como burla" icono={<Uvas s={150} />} />
    </Centro>
  );
};

const Veredicto: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const fila = (txt: string, si: boolean, at: number) => {
    const s = salta(f, at, FPS, 12);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, width: 900, opacity: Math.min(1, s * 2), translate: `${(1 - s) * -400}px 0px` }}>
        <Marca si={si} at={at} s={100} />
        <div style={{ fontFamily: bebas, fontSize: 72, color: "#fff", lineHeight: 1 }}>{txt}</div>
      </div>
    );
  };
  return (
    <>
      <Confeti n={18} />
      <Centro gap={30}>
        <Sfxs cues={[[2, "pop"], [w("inventó"), "golpe"], [w("empujón"), "ding", 0.8]]} />
        <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 36, color: C.gris, letterSpacing: 4, opacity: entra(f, 2) }}>VEREDICTO</div>
        <div style={{ fontFamily: bebas, fontSize: 140, lineHeight: 1, color: C.oro, scale: `${salta(f, 2, FPS, 11)}`, textShadow: `0 0 40px ${C.oro}66` }}>A MEDIAS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 10 }}>
          {fila("LA COSECHA NO INVENTÓ LA TRADICIÓN", false, w("inventó"))}
          {fila("PERO LE DIO EL EMPUJÓN (1909)", true, w("empujón"))}
        </div>
      </Centro>
    </>
  );
};

const Meses: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const camp = w("campanada");
  const g = Math.sin(f / 5) * 18;
  return (
    <Centro gap={20}>
      <Sfxs cues={[...m.map((_, i) => [2 + i * 5, "tic"] as [number, "tic"]), [camp, "ding", 0.7]]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 130px)", gap: 16 }}>
        {m.map((t, i) => {
          const s = salta(f, 2 + i * 5, FPS, 12);
          return (
            <div key={t} style={{ textAlign: "center", scale: `${s}`, opacity: Math.min(1, s * 2) }}>
              <Uvas s={110} />
              <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 28, color: "#fff" }}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, opacity: entra(f, camp - 4) }}>
        <Campana s={130} g={g} />
        <div style={{ fontFamily: bebas, fontSize: 74, lineHeight: 1, color: "#fff" }}>1 CAMPANADA = <span style={{ color: C.oro }}>1 DESEO</span></div>
      </div>
    </Centro>
  );
};

const Colombia: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("maleta"), "pop"], [w("calzones"), "pop"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 24, scale: `${salta(f, 2, FPS, 12)}` }}>
        <Bandera pais="COL" s={130} f={f} />
        <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff" }}>EN COLOMBIA <span style={{ color: C.oro }}>SE JUNTA CON…</span></div>
      </div>
      <Tarjeta at={w("maleta")} color={C.cielo} titulo="LA MALETA" texto="Para viajar el año entrante" icono={<Maleta s={150} />} />
      <Tarjeta at={w("calzones")} color={C.oro} desde="der" titulo="CALZONES" texto="Amarillos, para la suerte" icono={<Calzones s={150} />} />
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  const icos = [<Uvas s={170} />, <Maleta s={150} />, <Calzones s={160} />];
  return (
    <>
      <Confeti />
      <Centro gap={40}>
        <Sfxs cues={[[2, "pop"], [8, "pop"], [12, "pop"], [16, "pop"]]} />
        <div style={{ fontFamily: bebas, fontSize: 130, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
          ¿TÚ CUÁL HACES<br /><span style={{ color: C.oro }}>EL 31?</span>
        </div>
        <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
          {icos.map((ico, i) => <div key={i} style={{ scale: `${salta(f, 8 + i * 4, FPS, 10)}`, translate: `0px ${Math.sin(f / 5 + i) * 8}px` }}>{ico}</div>)}
        </div>
      </Centro>
    </>
  );
};
