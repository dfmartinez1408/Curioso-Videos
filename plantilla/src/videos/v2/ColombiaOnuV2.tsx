import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { Centro } from "../../base/VideoCN";
import { Bandera, Burbuja, Calendario, Mazo } from "../../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import { Cierre, type WF } from "../Catatumbo";
import { Kinetica } from "../../v2/Texto";
import { Escena3D, Mesa3D } from "../../v2/Tres";
import { LineasV2 } from "../../v2/VideoV2";

export const meta = { tag: "Noticia explicada", titulo: "COLOMBIA EN LA ONU", subtitulo: "El Consejo de Seguridad y el ataque a Cuba", tema: "noticia" as const, grado: "dura" as const, expresion: "serio" as const, musica: 0 };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.12), rgba(255,255,255,.03))";
const sombra = "0 30px 60px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.35)";
const NEUTRO = "#4cc3ff";      // puestos de EE. UU. y Colombia (sin color de celebración)
const CRITICA = "#d9707a";     // rojo suave para la mayoría que criticó
const COL = 13, USA = 2;       // puestos visibles en primer plano

export const ColombiaOnuV2: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const off4 = Math.round((t.lineas[4].inicio - t.lineas[3].inicio) * FPS);
  return (
    <LineasV2 t={t} escenas={[
      { nodo: <Consejo w={w(0)} /> },
      { nodo: <QuePaso w={w(1)} /> },
      { nodo: <Mayoria w={w(2)} /> },
      { nodo: <Posturas w3={w(3)} w4={w(4)} off4={off4} />, lineas: 2 },
      { nodo: <Resultado w={w(5)} /> },
      { nodo: <Pregunta w={w(6)} /> },
      { nodo: <Cierre w={w(7)} />, trans: "fade" },
    ]} />
  );
};

const Chip: React.FC<{ at: number; pais: "COL" | "USA" | "CUB"; texto: string }> = ({ at, pais, texto }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 22px 8px 10px", borderRadius: 18, background: "rgba(8,12,28,.85)", border: `3px solid ${NEUTRO}`,
      scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: sombra }}>
      <Bandera pais={pais} s={70} f={f} />
      <span style={{ fontFamily: bebas, fontSize: 48, color: "#fff" }}>{texto}</span>
    </div>
  );
};

const Consejo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const col = w("Colombia"), usa = w("Unidos");
  return (
    <>
      <Sfxs cues={[[30, "pop"], [col + 10, "ding", 0.5], [usa, "ding", 0.5], [w("explico"), "tic"]]} />
      <div style={{ position: "absolute", top: 345, left: 0, right: 0, textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={30} tam={84}>COLOMBIA, ÚNICO RESPALDO</Kinetica><br />
        <Kinetica at={36} tam={64} color={C.gris}>EN EL CONSEJO DE SEGURIDAD</Kinetica>
      </div>
      <Escena3D top={470} alto={500} piso={-0.95} claves={[{ f: 0, pos: [0, 5.2, 6.2], mira: [0, -0.3, 0] }, { f: 240, pos: [1.2, 3.8, 5.4], mira: [0, -0.3, 0] }]}>
        <Mesa3D position={[0, -0.3, 0]} giro={interpolate(f, [0, 240], [-0.12, 0.12])}
          color={(i) => (i === COL && f >= col + 10) || (i === USA && f >= usa) ? NEUTRO : null} />
      </Escena3D>
      <div style={{ position: "absolute", top: 960, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
        <Chip at={col + 10} pais="COL" texto="COLOMBIA" />
        <Chip at={usa} pais="USA" texto="EE. UU." />
      </div>
      <div style={{ position: "absolute", top: 1060, left: 0, right: 0, textAlign: "center", fontFamily: inter, fontWeight: 800, fontSize: 30, color: C.gris, opacity: entra(f, usa + 8) }}>
        2 de 15 miembros respaldaron el ataque
      </div>
    </>
  );
};

const QuePaso: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const rompe = w("rompio");
  const reu = w("reunion");
  const k = interpolate(f, [rompe, rompe + 12], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={22} top={380}>
      <Sfxs cues={[[2, "pop"], [w("28"), "tic"], [rompe, "golpe", 0.6], [reu, "pop"], [w("Rusia"), "tic"], [w("China"), "tic"]]} />
      <Kinetica at={2} tam={110}>¿QUÉ PASÓ?</Kinetica>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ scale: `${salta(f, w("28") - 4, FPS, 11)}`, filter: "drop-shadow(0 20px 30px rgba(0,0,0,.5))" }}><Calendario mes="DIC" dia="28" s={140} /></div>
        <Kinetica at={w("bombardeo")} tam={56} color={C.gris}>BOMBARDEO EN LA HABANA</Kinetica>
      </div>
      <div style={{ position: "relative", width: 900, height: 230 }}>
        {[["LA HABANA", "CUB", 0], ["WASHINGTON", "USA", 1]].map(([n, p, i]) => (
          <div key={n as string} style={{ position: "absolute", top: 10, [i ? "right" : "left"]: 0, width: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
            opacity: entra(f, w("Cuba") - 6) }}>
            <Bandera pais={p as "CUB" | "USA"} s={110} f={f} />
            <span style={{ fontFamily: bebas, fontSize: 40, color: "#fff" }}>{n}</span>
          </div>
        ))}
        {[-1, 1].map((lado) => (
          <div key={lado} style={{ position: "absolute", top: 50, left: lado < 0 ? 240 : 450, width: 210, height: 8, borderRadius: 4,
            background: k > 0 ? CRITICA : C.gris, opacity: entra(f, w("Cuba") - 4) * (1 - 0.5 * k),
            translate: `${lado * k * 26}px ${k * 18}px`, rotate: `${lado * k * 12}deg`, transformOrigin: lado < 0 ? "0% 50%" : "100% 50%" }} />
        ))}
        <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", fontFamily: bebas, fontSize: 52, color: CRITICA, opacity: entra(f, rompe + 4) }}>
          CUBA ROMPE RELACIONES CON EE. UU.
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: entra(f, reu), scale: `${0.9 + 0.1 * salta(f, reu, FPS, 12)}` }}>
        <div style={{ padding: "10px 34px", borderRadius: 20, background: vidrio, border: `3px solid ${C.oro}`, boxShadow: sombra, fontFamily: bebas, fontSize: 64, color: "#fff" }}>
          PIDE REUNIÓN DE EMERGENCIA
        </div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris }}>
          <span style={{ opacity: entra(f, w("apoyo")) }}>Con apoyo de </span>
          <span style={{ color: "#fff", opacity: entra(f, w("Rusia")) }}>Rusia</span>
          <span style={{ opacity: entra(f, w("China")) }}> y </span>
          <span style={{ color: "#fff", opacity: entra(f, w("China")) }}>China</span>
        </div>
      </div>
    </Centro>
  );
};

const Mayoria: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const may = w("mayoria");
  const gut = w("Guterres");
  return (
    <>
      <Sfxs cues={[[2, "pop"], [may, "pop"], [gut, "pop"], [w("internacional"), "tic"]]} />
      <div style={{ position: "absolute", top: 345, left: 0, right: 0, textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={2} tam={64} color={C.gris}>MARTES 29 DE DICIEMBRE</Kinetica><br />
        <Kinetica at={may} tam={84}>LA MAYORÍA CRITICÓ EL ATAQUE</Kinetica>
      </div>
      <Escena3D top={470} alto={430} piso={-0.95} claves={[{ f: 0, pos: [-1.0, 4.2, 5.6], mira: [0, -0.3, 0] }, { f: 260, pos: [0.8, 3.6, 5.2], mira: [0, -0.3, 0] }]}>
        <Mesa3D position={[0, -0.3, 0]} giro={0.1}
          color={(i) => (i === COL || i === USA ? NEUTRO : f >= may + Math.abs(i - 7) * 1.5 ? CRITICA : null)} />
      </Escena3D>
      <div style={{ position: "absolute", top: 900, left: 90, right: 90, padding: "20px 30px", borderRadius: 26, background: vidrio, border: "3px solid #ffffff44", boxShadow: sombra,
        opacity: entra(f, gut), translate: `0px ${(1 - entra(f, gut)) * 40}px` }}>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 28, color: C.gris }}>António Guterres, secretario general de la ONU:</div>
        <div style={{ fontFamily: bebas, fontSize: 60, color: "#fff", opacity: entra(f, w("violo")) }}>“VIOLÓ EL DERECHO INTERNACIONAL”</div>
      </div>
    </>
  );
};

const Microfono: React.FC<{ s?: number }> = ({ s = 90 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <rect x="38" y="8" width="24" height="46" rx="12" fill="#9aa6c8" stroke={C.tinta} strokeWidth="5" />
    <path d="M28 40 Q28 66 50 66 Q72 66 72 40 M50 66 V86 M34 90 H66" fill="none" stroke={C.tinta} strokeWidth="6" strokeLinecap="round" />
    <path d="M42 22 H58 M42 32 H58" stroke={C.tinta} strokeWidth="3" opacity=".5" />
  </svg>
);

/** Postura de un país: tarjeta de tamaño fijo (idéntica para ambos lados). */
const Postura: React.FC<{ pais: "COL" | "CUB"; titulo: string; quien: string; items: [string, number][]; at: number }> = ({ pais, titulo, quien, items, at }) => {
  const f = useCurrentFrame();
  const on = entra(f, at, 10);
  return (
    <div style={{ width: 480, height: 700, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "24px 22px", borderRadius: 30, background: vidrio,
      border: `3px solid ${on > 0.5 ? NEUTRO : "#ffffff33"}`, opacity: 0.35 + 0.65 * on, boxShadow: on > 0.5 ? `${sombra}, 0 0 40px ${NEUTRO}33` : sombra }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Bandera pais={pais} s={110} f={f} />
        <Microfono s={80} />
      </div>
      <div style={{ fontFamily: bebas, fontSize: 60, color: "#fff", lineHeight: 1 }}>{titulo}</div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, color: C.gris, textAlign: "center", opacity: on }}>{quien}</div>
      {items.map(([txt, a]) => {
        const s = salta(f, a, FPS, 13);
        return <div key={txt} style={{ width: "100%", padding: "14px 18px", borderRadius: 18, background: "rgba(8,12,28,0.72)", borderLeft: `8px solid ${C.oro}`,
          fontFamily: inter, fontWeight: 800, fontSize: 32, lineHeight: 1.25, color: "#fff", opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * 40}px` }}>{txt}</div>;
      })}
    </div>
  );
};

const Posturas: React.FC<{ w3: WF["w"]; w4: WF["w"]; off4: number }> = ({ w3, w4, off4 }) => {
  const r = (p: string, n = 0) => off4 + w4(p, n);
  return (
    <Centro gap={0} top={350}>
      <Sfxs cues={[[2, "pop"], [w3("defendio"), "pop"], [w3("victima"), "pop"], [off4, "whoosh", 0.5], [r("respondio"), "pop"], [r("2016"), "pop"]]} />
      <div style={{ display: "flex", gap: 24 }}>
        <Postura pais="COL" titulo="COLOMBIA" quien="Embajador Mauricio Gaona" at={2} items={[
          ["Defendió el ataque", w3("defendio")],
          ["“Colombia es víctima del régimen cubano”", w3("victima")],
        ]} />
        <Postura pais="CUB" titulo="CUBA" quien="Embajador de Cuba" at={off4} items={[
          ["Respondió con dureza", r("respondio")],
          ["El Acuerdo de Paz de 2016 se negoció en La Habana", r("Acuerdo")],
        ]} />
      </div>
    </Centro>
  );
};

const Resultado: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const sellos: [string, number][] = [["SIN RESOLUCIÓN", w("resolucion")], ["SIN VOTACIÓN", w("votacion")]];
  return (
    <Centro gap={34}>
      <Sfxs cues={[[2, "pop"], ...sellos.map(([, at]) => [at, "golpe", 0.5] as [number, "golpe", number])]} />
      <Kinetica at={2} tam={110}>¿RESULTADO?</Kinetica>
      <div style={{ translate: `0px ${Math.sin(f / 8) * 10}px`, rotate: `${-20 + Math.sin(f / 10) * 4}deg`, filter: "drop-shadow(0 30px 40px rgba(0,0,0,.55))", scale: `${salta(f, 4, FPS, 11)}` }}>
        <Mazo s={320} />
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {sellos.map(([n, at], i) => {
          const s = interpolate(f, [at, at + 6], [2.2, 1], { ...clamp, easing: suave });
          return <div key={n} style={{ padding: "12px 26px", border: `6px solid ${C.gris}`, borderRadius: 12, fontFamily: bebas, fontSize: 64, color: "#e6ebf5",
            rotate: `${i ? 4 : -4}deg`, scale: `${s}`, opacity: entra(f, at, 4), boxShadow: sombra, background: "rgba(8,12,28,.6)" }}>{n}</div>;
        })}
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <Kinetica at={2} tam={110}>¿TÚ QUÉ OPINAS</Kinetica><br />
        <Kinetica at={5} tam={90} color={C.oro}>DE LA POSTURA DE COLOMBIA?</Kinetica>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
        <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Bandera pais="COL" s={200} f={f} /></div>
        <div style={{ scale: `${salta(f, 10, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 70}px` }}><Burbuja s={140} /></div>
      </div>
    </Centro>
  );
};
