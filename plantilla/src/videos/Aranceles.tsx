import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import {
  Azucar, Bandera, Barras, Barril, Bolsa, Cafe, Caja, Camiseta, Cemento, Chocolate, Cifra, Contenedor, Documento, Esmeralda,
  Flor, Lingote, Mazorca, Mochila, Palma, Pulpa, Rotulo, Tarjeta, Trigo,
} from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Lluvia } from "./Salario2027";

export const meta = { tag: "Noticia explicada", titulo: "COLOMBIA Y EE. UU.", subtitulo: "Acuerdo sin aranceles", tema: "noticia" as const, musica: true };

export const Aranceles: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Antes w={w(1)} /></Linea>
      <Linea t={t} i={2}><Cero w={w(2)} /></Linea>
      <Linea t={t} i={3}><Diez w={w(3)} /></Linea>
      <Linea t={t} i={4}><DeCada100 w={w(4)} /></Linea>
      <Linea t={t} i={5}><CafeNoEsNuevo w={w(5)} /></Linea>
      <Linea t={t} i={6}><ACambio w={w(6)} /></Linea>
      <Linea t={t} i={7}><Total w={w(7)} /></Linea>
      <Linea t={t} i={8} hasta={9}><Cierre w={w(8)} /></Linea>
    </>
  );
};

/** 0 · Banderas unidas por una ruta comercial con un contenedor que viaja; luego las dos preguntas. */
const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const preg = w("Qué");
  const sube = interpolate(f, [preg - 6, preg + 8], [0, 1], { ...clamp, easing: suave });
  const ruta = interpolate(f, [56, 80], [0, 1], { ...clamp, easing: suave });
  const viaje = ((f - 60) % 70) / 70;
  const firma = w("firmaron");
  return (
    <>
      <div style={{ position: "absolute", inset: 0, scale: `${1 - sube * 0.22}`, transformOrigin: "540px 380px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <path d="M250 640 Q540 470 830 640" fill="none" stroke={C.oro} strokeWidth={8} strokeLinecap="round" strokeDasharray="20 16"
            strokeDashoffset={-f * 2} opacity={ruta} />
        </svg>
        {f > 60 && (
          <div style={{ position: "absolute", left: 250 + 580 * viaje, top: 640 - Math.sin(viaje * Math.PI) * 170 - 120 + (1 - Math.sin(viaje * Math.PI)) * 0,
            translate: "-50% 0", opacity: Math.sin(viaje * Math.PI) * ruta }}>
            <Contenedor s={150} />
          </div>
        )}
        {([["COL", 250, "COLOMBIA"], ["USA", 830, "EE. UU."]] as const).map(([p, x, n], i) => {
          const s = salta(f, 44 + i * 6, FPS, 12);
          return (
            <div key={p} style={{ position: "absolute", left: x, top: 640, translate: "-50% -50%", scale: `${s}`, opacity: Math.min(1, s * 2), textAlign: "center" }}>
              <Bandera pais={p} s={250} f={f + i * 13} />
              <div style={{ fontFamily: bebas, fontSize: 62, color: "#fff", letterSpacing: 3 }}>{n}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", top: 820, width: "100%", display: "flex", justifyContent: "center" }}>
          <div style={{ scale: `${salta(f, Math.max(firma, 58), FPS, 12)}`, background: C.verde, color: C.tinta, fontFamily: bebas, fontSize: 70,
            borderRadius: 20, padding: "0 30px", boxShadow: `0 0 40px ${C.verde}66` }}>ACUERDO: MENOS ARANCELES</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 880, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {["¿QUÉ PRODUCTOS GANAN?", "¿QUÉ DA COLOMBIA A CAMBIO?"].map((x, i) => {
          const s = salta(f, i === 0 ? preg : w("qué", 1), FPS, 12);
          return (
            <div key={x} style={{ scale: `${s}`, opacity: Math.min(1, s * 2), fontFamily: bebas, fontSize: 84, color: i ? C.oro : "#fff",
              background: "rgba(8,12,28,0.88)", border: `4px solid ${i ? C.oro : "#ffffff55"}`, borderRadius: 24, padding: "0 34px" }}>{x}</div>
          );
        })}
      </div>
      <Sfxs cues={[[44, "pop"], [50, "pop"], [Math.max(firma, 58), "ding", 0.7], [preg, "pop"], [w("qué", 1), "pop"]]} />
    </>
  );
};

/** 1 · El 12,5 % extra que pagaban: caja que llega a la aduana y recibe la etiqueta roja. */
const Antes: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 34], [-520, 0], { ...clamp, easing: suave });
  const doce = w("doce");
  const tag = salta(f, doce, FPS, 9);
  return (
    <Centro gap={26}>
      <Sfxs cues={[[doce - 16, "subida"], [doce, "golpe"], [doce + 30, "ding", 0.6]]} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
        <div style={{ translate: `${x}px 0px`, position: "relative" }}>
          <Caja s={210} texto="EXPORT." />
          <div style={{ position: "absolute", top: -40, right: -70, rotate: `${12 + Math.sin(f / 6) * 4}deg`, scale: `${tag}`, opacity: Math.min(1, tag * 2),
            background: C.rojo, color: "#fff", fontFamily: bebas, fontSize: 56, borderRadius: 12, padding: "0 16px", border: "4px solid #fff" }}>+12,5 %</div>
        </div>
        <div style={{ textAlign: "center", opacity: entra(f, 6) }}>
          <Bandera pais="USA" s={170} f={f} />
          <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 30, color: C.gris, letterSpacing: 2, marginTop: 6 }}>ADUANA EE. UU.</div>
        </div>
      </div>
      <Cifra hasta={12.5} dec={1} sufijo=" %" at={w("pagaban")} dur={Math.max(24, doce - w("pagaban") + 14)} color={C.rojo} tam={260} />
      <Rotulo at={w("arancel")} tam={40}>ARANCEL EXTRA QUE PAGABAN HASTA AHORA</Rotulo>
    </Centro>
  );
};

type Prod = { nombre: string; icono: React.ReactNode; at: number };

/** Mosaico de productos que aparecen a su palabra y luego reciben su nuevo arancel. */
const Mosaico: React.FC<{ titulo: React.ReactNode; prods: Prod[]; marca: string; color: string; marcaAt: number; cols: number }> = ({
  titulo, prods, marca, color, marcaAt, cols,
}) => {
  const f = useCurrentFrame();
  const ancho = cols === 3 ? 290 : 330;
  return (
    <Centro gap={34}>
      <div style={{ fontFamily: bebas, fontSize: 104, lineHeight: 1, color: "#fff", opacity: entra(f, 2) }}>{titulo}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 26, justifyContent: "center", width: cols * ancho + (cols - 1) * 26 }}>
        {prods.map((p, i) => {
          const s = salta(f, p.at, FPS, 12);
          const m = salta(f, marcaAt + i * 3, FPS, 9);
          return (
            <div key={p.nombre} style={{ position: "relative", width: ancho, height: 230, borderRadius: 30, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))",
              border: `4px solid ${f >= marcaAt ? color : "#ffffff30"}`, scale: `${s}`, opacity: Math.min(1, s * 2),
              boxShadow: f >= marcaAt ? `0 0 40px ${color}44` : undefined }}>
              {p.icono}
              <div style={{ fontFamily: bebas, fontSize: 44, color: "#fff", marginTop: 2, whiteSpace: "nowrap" }}>{p.nombre}</div>
              <div style={{ position: "absolute", top: -22, right: -14, scale: `${m}`, opacity: Math.min(1, m * 2), background: color, color: C.tinta,
                fontFamily: bebas, fontSize: 54, borderRadius: 16, padding: "0 14px", border: "4px solid #fff", rotate: "8deg" }}>{marca}</div>
            </div>
          );
        })}
      </div>
    </Centro>
  );
};

const Cero: React.FC<WF> = ({ w }) => {
  const prods: Prod[] = [
    { nombre: "FLORES", icono: <Flor s={130} />, at: w("flores") },
    { nombre: "ROPA", icono: <Camiseta s={130} />, at: w("ropa") },
    { nombre: "ACEITE DE PALMA", icono: <Palma s={130} />, at: w("palma") },
    { nombre: "ESMERALDAS", icono: <Esmeralda s={130} />, at: w("esmeraldas") },
    { nombre: "ARTESANÍAS", icono: <Mochila s={130} />, at: w("artesanías") },
  ];
  const cero = w("cero");
  return (
    <>
      <Sfxs cues={[...prods.map((p) => [p.at, "pop"] as [number, "pop"]), [cero, "golpe"], [cero + 4, "ding", 0.7]]} />
      <Mosaico titulo={<>ARANCEL <span style={{ color: C.verde }}>0 %</span></>} prods={prods} marca="0 %" color={C.verde} marcaAt={cero} cols={3} />
    </>
  );
};

const Diez: React.FC<WF> = ({ w }) => {
  const prods: Prod[] = [
    { nombre: "AZÚCAR", icono: <Azucar s={130} />, at: w("azúcar") },
    { nombre: "CHOCOLATES", icono: <Chocolate s={130} />, at: w("chocolates") },
    { nombre: "CEMENTO", icono: <Cemento s={130} />, at: w("cemento") },
    { nombre: "PULPAS DE FRUTA", icono: <Pulpa s={130} />, at: w("pulpas") },
  ];
  const diez = w("diez");
  return (
    <>
      <Sfxs cues={[...prods.map((p) => [p.at, "pop"] as [number, "pop"]), [diez, "golpe"]]} />
      <Mosaico titulo={<>BAJAN AL <span style={{ color: C.naranja }}>10 %</span></>} prods={prods} marca="10 %" color={C.naranja} marcaAt={diez} cols={2} />
    </>
  );
};

/** 4 · De cada US$100 exportados a EE. UU.: antes 69, ahora 81 sin arancel. */
const DeCada100: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ahora = w("ochenta"), antes = w("sesenta");
  return (
    <Centro gap={16}>
      <Sfxs cues={[[ahora - 14, "subida"], [ahora + 8, "pop"], [ahora + 26, "ding", 0.7], [antes + 8, "pop"]]} />
      <div style={{ textAlign: "center", opacity: entra(f, 2) }}>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris, letterSpacing: 2 }}>DE CADA</div>
        <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 0.95, color: C.oro }}>US$100</div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris, letterSpacing: 1 }}>QUE COLOMBIA LE VENDE A EE. UU.</div>
      </div>
      <Barras max={81} alto={330} ancho={250} guias
        barras={[
          { etiqueta: "ANTES", sub: "sin arancel", valor: 69, texto: "US$69", color: C.naranja, at: antes },
          { etiqueta: "AHORA", sub: "sin arancel", valor: 81, texto: "US$81", color: C.verde, at: ahora },
        ]} />
    </Centro>
  );
};

/** 5 · El café no es nuevo: documento con sello y luego los tres que nunca pagaron. */
const CafeNoEsNuevo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cambio = w("café", 1);
  const fuera = entra(f, cambio - 6, 8);
  const tres: [string, React.ReactNode, number][] = [
    ["CAFÉ", <Cafe s={150} f={f} />, cambio],
    ["PETRÓLEO", <Barril s={150} />, w("petróleo")],
    ["ORO", <Lingote s={150} />, w("oro")],
  ];
  return (
    <>
      <Sfxs cues={[[w("café"), "pop"], [w("nuevo"), "golpe"], ...tres.map(([, , at]) => [at, "pop"] as [number, "pop"])]} />
      <div style={{ opacity: 1 - fuera }}>
        <Centro gap={20}>
          <div style={{ scale: `${salta(f, w("café"), FPS, 12)}` }}><Cafe s={190} f={f} /></div>
          <Documento at={w("Ojo")} encabezado="¿Falso o verdadero?" titulo="«EL CAFÉ QUEDA SIN ARANCEL»" ancho={820}
            texto="Lo que circula en redes sobre el acuerdo." sello="NO ES NUEVO" selloAt={w("nuevo")} />
        </Centro>
      </div>
      <div style={{ opacity: entra(f, cambio, 8) }}>
        <Centro gap={36}>
          <div style={{ display: "flex", gap: 30 }}>
            {tres.map(([n, ico, at]) => {
              const s = salta(f, at, FPS, 12);
              return (
                <div key={n} style={{ width: 270, padding: "26px 0", borderRadius: 30, textAlign: "center", scale: `${s}`, opacity: Math.min(1, s * 2),
                  background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", border: `4px solid ${C.oro}` }}>
                  {ico}
                  <div style={{ fontFamily: bebas, fontSize: 60, color: "#fff" }}>{n}</div>
                </div>
              );
            })}
          </div>
          <div style={{ fontFamily: bebas, fontSize: 88, color: "#fff", textAlign: "center", lineHeight: 1, opacity: entra(f, w("nunca")) }}>
            NUNCA PAGARON<br /><span style={{ color: C.oro }}>ESTA SOBRETASA</span>
          </div>
        </Centro>
      </div>
    </>
  );
};

/** 6 · Lo que da y lo que recibe Colombia. */
const ACambio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const casa = w("Casa");
  return (
    <Centro gap={24} top={380}>
      <Sfxs cues={[[2, "pop"], [casa, "pop"], [w("eliminará"), "pop"], [w("agrícolas"), "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 80, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿Y QUÉ DA <span style={{ color: C.oro }}>A CAMBIO</span>?</div>
      <div style={{ scale: `${salta(f, casa, FPS, 12)}`, background: "rgba(8,12,28,.9)", border: `4px solid ${C.cielo}`, borderRadius: 999,
        padding: "8px 30px", fontFamily: inter, fontWeight: 800, fontSize: 36, color: "#fff", letterSpacing: 2 }}>SEGÚN LA CASA BLANCA</div>
      <Tarjeta at={w("eliminará")} color={C.oro} titulo="COLOMBIA DA" texto="Sin aranceles ni cupos a productos agrícolas de EE. UU."
        icono={<div style={{ display: "flex", alignItems: "flex-end" }}><Mazorca s={120} /><div style={{ marginLeft: -40 }}><Trigo s={110} /></div></div>} />
      <Tarjeta at={w("agrícolas") + 8} color={C.verde} desde="der" titulo="COLOMBIA RECIBE" texto="Menos aranceles para sus exportaciones"
        icono={<Contenedor s={170} c={C.verde} />} />
    </Centro>
  );
};

/** 7 · US$2.100 millones en exportaciones beneficiadas. */
const Total: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("suman");
  return (
    <>
      <Lluvia desde={at} />
      <Sfxs cues={[[at, "subida"], [w("millones") + 6, "ding"]]} />
      <Centro gap={24}>
        <div style={{ scale: `${salta(f, 4, FPS, 12)}` }}><Bolsa s={200} /></div>
        <Cifra hasta={2100} prefijo="US$" sufijo=" M" at={at} dur={Math.max(30, w("millones") - at + 6)} color={C.verde} tam={220} />
        <Rotulo at={w("exportaciones")} tam={44} color={C.oro}>EN EXPORTACIONES BENEFICIADAS</Rotulo>
        <Rotulo at={w("millones") + 6} tam={34} color={C.gris}>(DOS MIL CIEN MILLONES DE DÓLARES)</Rotulo>
      </Centro>
    </>
  );
};
