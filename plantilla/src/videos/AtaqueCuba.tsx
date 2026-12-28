import { interpolate, useCurrentFrame } from "remotion";
import { Mapa, type Caja } from "../base/Mapa";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Avion, Balanza, Bandera, Burbuja, Calendario, Lupa } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Última hora", titulo: "EE. UU. ATACÓ A CUBA", subtitulo: "Qué pasó, por qué y qué viene", tema: "noticia" as const, musica: false };

const HAB: [number, number] = [-82.36, 23.14];
const MIA: [number, number] = [-80.19, 25.76];
const ESTRECHO: Caja = [[-86.5, 19.6], [-74.0, 30.6]];
const HABANA: Caja = [[-84.0, 22.25], [-80.7, 24.05]];
const NEUTRO = "#5b7bb0";
const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

export const AtaqueCuba: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const off3 = Math.round((t.lineas[3].inicio - t.lineas[2].inicio) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><QuePaso w={w(1)} /></Linea>
      <Linea t={t} i={2} hasta={4}><Versiones w2={w(2)} w3={w(3)} off3={off3} /></Linea>
      <Linea t={t} i={3} sonido={false}><Sfxs cues={[[0, "whoosh", 0.5]]} /></Linea>
      <Linea t={t} i={4}><PorQue w={w(4)} /></Linea>
      <Linea t={t} i={5}><YAhora w={w(5)} /></Linea>
      <Linea t={t} i={6}><Pregunta w={w(6)} /></Linea>
      <Linea t={t} i={7}><Cierre w={w(7)} /></Linea>
    </>
  );
};

/** Píldora de texto sobre el mapa. */
const Pildora: React.FC<{ at: number; top: number; children: React.ReactNode; color?: string; hasta?: number }> = ({ at, top, children, color = C.oro, hasta }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 13) * (hasta ? 1 - entra(f, hasta, 8) : 1);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(8,12,28,0.9)", border: `4px solid ${color}`, borderRadius: 999,
        padding: "10px 34px", fontFamily: inter, fontWeight: 800, fontSize: 38, letterSpacing: 2, color: "#fff",
        boxShadow: `0 12px 40px rgba(0,0,0,.5), 0 0 30px ${color}44`, whiteSpace: "nowrap" }}>{children}</div>
    </div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const preguntas: [string, number][] = [["¿QUÉ PASÓ?", w("paso")], ["¿POR QUÉ?", w("por")], ["¿QUÉ VIENE?", w("viene")]];
  return (
    <>
      <Mapa geo="caribe" entrada={0}
        camaras={[{ f: 0, caja: ESTRECHO }, { f: 120, caja: [[-85.5, 20.4], [-75.0, 29.6]] }]}
        tenir={[{ pais: "USA", at: w("Unidos"), color: NEUTRO }, { pais: "CUB", at: w("Cuba"), color: NEUTRO }]}
        puntos={[{ nombre: "Miami", lon: MIA[0], lat: MIA[1], at: w("Unidos") + 4 }, { nombre: "La Habana", lon: HAB[0], lat: HAB[1], at: w("Cuba") + 4, lado: "izq" }]}
        enlaces={[{ de: MIA, a: HAB, at: w("ataco"), dur: 14, color: C.oro, curva: 0.3 }]}
        etiquetas={[{ texto: "EE. UU.", lon: -81.4, lat: 27.4, at: w("Unidos"), tam: 64, color: "#cfe0ff" }, { texto: "CUBA", lon: -78.4, lat: 21.0, at: w("Cuba"), tam: 64, color: "#cfe0ff" }]}
      />
      <Sfxs cues={[[w("Unidos"), "pop"], [w("ataco"), "whoosh", 0.7], [w("Cuba"), "pop"], ...preguntas.map(([, at]) => [at, "tic"] as [number, "tic"])]} />
      <Pildora at={44} top={360} color={C.oro}>28 DE DICIEMBRE DE 2026</Pildora>
      <div style={{ position: "absolute", top: 1010, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        {preguntas.map(([p, at]) => {
          const s = salta(f, at, FPS, 12);
          return <div key={p} style={{ scale: `${s}`, opacity: Math.min(1, s * 2), padding: "8px 24px", borderRadius: 18, background: "rgba(8,12,28,0.88)",
            border: `3px solid ${C.cielo}`, fontFamily: bebas, fontSize: 54, color: "#fff" }}>{p}</div>;
        })}
      </div>
    </>
  );
};

const Luna: React.FC<{ s?: number }> = ({ s = 200 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M62 10 A40 40 0 1 0 90 62 A32 32 0 1 1 62 10 Z" fill="#f3e6b4" stroke={C.tinta} strokeWidth="5" strokeLinejoin="round" />
    {[[20, 18, 3], [84, 30, 2.5], [76, 88, 2], [12, 70, 2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" />)}
  </svg>
);

const QuePaso: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cut = w("aviones") - 6;
  const a = 1 - entra(f, cut, 8);
  const vx = interpolate(f, [cut + 6, w("bombardearon") + 14], [-260, 1340], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w("28"), "ding", 0.5], [cut + 6, "whoosh", 0.7], [w("militar"), "pop"], [w("astillero"), "pop"]]} />
      {a > 0 && (
        <Centro gap={30}>
          <div style={{ opacity: a, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <div style={{ fontFamily: bebas, fontSize: 130, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿QUÉ PASÓ?</div>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div style={{ scale: `${salta(f, 6, FPS, 11)}`, rotate: `${Math.sin(f / 12) * 6}deg` }}><Luna s={190} /></div>
              <div style={{ scale: `${salta(f, w("28"), FPS, 11)}` }}><Calendario mes="DIC" dia="28" s={170} /></div>
            </div>
            <div style={{ fontFamily: bebas, fontSize: 70, color: C.cielo, opacity: entra(f, w("madrugada")) }}>MADRUGADA DEL 28 DE DICIEMBRE</div>
          </div>
        </Centro>
      )}
      {f >= cut && (
        <>
          <Mapa geo="caribe" entrada={cut}
            camaras={[{ f: cut, caja: ESTRECHO }, { f: cut + 22, caja: HABANA }]}
            tenir={[{ pais: "CUB", at: cut, color: NEUTRO }]}
            zonas={[{ lon: HAB[0], lat: HAB[1], km: 18, at: w("bombardearon"), color: C.oro }]}
            puntos={[{ nombre: "Puerto de La Habana", lon: HAB[0], lat: HAB[1], at: w("puerto") }]}
            etiquetas={[{ texto: "GOLFO DE MÉXICO", lon: -83.2, lat: 23.75, at: cut + 20, tam: 38, color: C.cielo }]}
          />
          <div style={{ position: "absolute", left: vx, top: 520 + Math.sin(f / 5) * 6, opacity: entra(f, cut + 6) }}><Avion s={260} /></div>
          <Pildora at={w("F35")} top={360} color={C.cielo} hasta={w("militar") - 4}>AVIONES F-35 DE EE. UU.</Pildora>
          <Pildora at={w("militar")} top={360} color={C.oro} hasta={w("astillero") - 2}>INSTALACIÓN MILITAR</Pildora>
          <Pildora at={w("astillero")} top={360} color={C.oro}>+ ASTILLERO NAVAL</Pildora>
        </>
      )}
    </>
  );
};

/** Columna de una versión (mismo tamaño y estilo para ambos lados). */
const Columna: React.FC<{ pais: "USA" | "CUB"; titulo: string; at: number; items: [string, number][] }> = ({ pais, titulo, at, items }) => {
  const f = useCurrentFrame();
  const on = entra(f, at, 10);
  return (
    <div style={{ width: 480, height: 690, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "26px 22px", borderRadius: 30,
      background: vidrio, border: `4px solid ${on > 0.5 ? C.cielo : "#ffffff33"}`, opacity: 0.35 + 0.65 * on, boxShadow: on > 0.5 ? `0 0 40px ${C.cielo}33` : "none" }}>
      <div style={{ scale: `${0.9 + 0.1 * salta(f, at, FPS, 12)}` }}><Bandera pais={pais} s={150} f={f} /></div>
      <div style={{ fontFamily: bebas, fontSize: 50, lineHeight: 1, color: "#fff", textAlign: "center" }}>{titulo}</div>
      {items.map(([txt, a]) => {
        const s = salta(f, a, FPS, 13);
        return <div key={txt} style={{ width: "100%", padding: "14px 18px", borderRadius: 18, background: "rgba(8,12,28,0.7)", borderLeft: `8px solid ${C.oro}`,
          fontFamily: inter, fontWeight: 800, fontSize: 33, lineHeight: 1.25, color: "#fff", opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * 40}px` }}>{txt}</div>;
      })}
    </div>
  );
};

const Versiones: React.FC<{ w2: WF["w"]; w3: WF["w"]; off3: number }> = ({ w2, w3, off3 }) => {
  const r = (p: string, n = 0) => off3 + w3(p, n);
  return (
    <Centro gap={0} top={350}>
      <Sfxs cues={[[2, "pop"], [w2("drones"), "pop"], [w2("destruyo"), "tic"], [w2("secreto"), "tic"], [r("niega"), "pop"], [r("limitado"), "pop"], [r("agresion"), "pop"]]} />
      <div style={{ display: "flex", gap: 24 }}>
        <Columna pais="USA" titulo="VERSIÓN DE EE. UU." at={2} items={[
          ["Trump: lo destruyó", w2("destruyo")],
          ["Un programa de drones y misiles ofensivos", w2("drones")],
          ["Washington: Cuba lo armaba en secreto", w2("Washington")],
        ]} />
        <Columna pais="CUB" titulo="VERSIÓN DE CUBA" at={off3} items={[
          ["Lo niega", r("niega")],
          ["Díaz-Canel: golpe limitado, 1 herido e incendio controlado", r("limitado")],
          ["Cancillería: agresión injustificada que viola el derecho internacional", r("agresion")],
        ]} />
      </div>
    </Centro>
  );
};

const PorQue: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cap = w("captura");
  const pr = w("presion");
  const k = interpolate(f, [w("Washington"), pr + 10], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [cap, "pop"], [w("Washington"), "subida"], [pr, "ding", 0.5]]} />
      <div style={{ fontFamily: bebas, fontSize: 120, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿POR QUÉ <span style={{ color: C.oro }}>AHORA?</span></div>
      <div style={{ position: "relative", width: 900, height: 300 }}>
        <div style={{ position: "absolute", left: 0, top: 0, scale: `${salta(f, cap - 4, FPS, 11)}` }}><Calendario mes="ENE" dia="2026" s={170} /></div>
        <div style={{ position: "absolute", right: 0, top: 0, scale: `${salta(f, 6, FPS, 11)}` }}><Calendario mes="DIC" dia="2026" s={170} /></div>
        <div style={{ position: "absolute", left: 190, top: 90, width: 520, height: 26, borderRadius: 13, background: "#ffffff22" }} />
        <div style={{ position: "absolute", left: 190, top: 90 - 10 * k, width: 520 * k, height: 26 + 20 * k, borderRadius: 23,
          background: `linear-gradient(90deg, ${C.cielo}, ${C.oro})`, boxShadow: `0 0 24px ${C.oro}88` }} />
        <div style={{ position: "absolute", left: 0, top: 210, width: 300, fontFamily: inter, fontWeight: 800, fontSize: 32, color: "#fff", opacity: entra(f, cap) }}>Captura de Maduro</div>
        <div style={{ position: "absolute", right: 0, top: 210, width: 220, textAlign: "right", fontFamily: inter, fontWeight: 800, fontSize: 32, color: "#fff", opacity: entra(f, 8) }}>Ataque</div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 80, color: C.oro, opacity: entra(f, pr - 2), scale: `${salta(f, pr - 2, FPS, 11)}` }}>MÁS PRESIÓN SOBRE LA ISLA</div>
    </Centro>
  );
};

/** Globo de postura (mismo tamaño para ambos lados). */
const Postura: React.FC<{ pais: "USA" | "CUB"; quien: string; texto: string; at: number }> = ({ pais, quien, texto, at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 13);
  return (
    <div style={{ width: 470, height: 400, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "24px 22px", borderRadius: 32,
      background: vidrio, border: `4px solid ${C.cielo}`, opacity: 0.3 + 0.7 * Math.min(1, s * 1.5), scale: `${0.9 + 0.1 * s}` }}>
      <Bandera pais={pais} s={120} f={f} />
      <div style={{ fontFamily: bebas, fontSize: 52, color: C.oro }}>{quien}</div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 34, lineHeight: 1.25, textAlign: "center", color: "#fff", opacity: Math.min(1, s * 2) }}>{texto}</div>
    </div>
  );
};

const YAhora: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a = w("Trump");
  const b = w("Cuba", 1);
  const g = interpolate(f, [a, a + 20, b, b + 20], [0, -10, -10, 0], clamp) + Math.sin(f / 12) * 2;
  return (
    <Centro gap={22} top={350}>
      <Sfxs cues={[[2, "pop"], [a, "pop"], [b, "pop"], [w("escalada"), "tic"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿Y AHORA?</div>
        <div style={{ scale: `${salta(f, 6, FPS, 11)}` }}><Balanza s={150} g={g} /></div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <Postura pais="USA" quien="TRUMP" texto="Amenaza con un ataque mayor si Cuba responde" at={a} />
        <Postura pais="CUB" quien="CUBA" texto="Responderá con fuerza a una nueva agresión, pero evitará una escalada" at={b} />
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 124, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿QUÉ CREES<br /><span style={{ color: C.oro }}>QUE PASARÁ?</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ scale: `${salta(f, 6, FPS, 11)}`, rotate: `${Math.sin(f / 8) * 6}deg` }}><Lupa s={200} /></div>
        <div style={{ scale: `${salta(f, 10, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 80}px` }}><Burbuja s={150} /></div>
      </div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris, opacity: entra(f, 12) }}>CUÉNTAME EN LOS COMENTARIOS</div>
    </Centro>
  );
};
