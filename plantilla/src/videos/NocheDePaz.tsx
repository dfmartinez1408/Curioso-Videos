import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Arbol, Casco, Cifra, Documento, Guitarra, Iglesia, Manos, Nota, Paloma, Regalo, Rotulo, Sello, Tarjeta } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Historias de Navidad", titulo: "NOCHE DE PAZ", subtitulo: "La canción que paró una guerra", tema: "pino" as const, musica: true };

export const NocheDePaz: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Mohr w={w(1)} /></Linea>
      <Linea t={t} i={2}><Gruber w={w(2)} /></Linea>
      <Linea t={t} i={3}><Estreno w={w(3)} /></Linea>
      <Linea t={t} i={4}><Guerra w={w(4)} /></Linea>
      <Linea t={t} i={5}><Trincheras w={w(5)} /></Linea>
      <Linea t={t} i={6}><Tregua w={w(6)} /></Linea>
      <Linea t={t} i={7}><NoDuro w={w(7)} /></Linea>
      <Linea t={t} i={8}><Idiomas w={w(8)} /></Linea>
      <Linea t={t} i={9}><Pregunta w={w(9)} /></Linea>
      <Linea t={t} i={10}><Cierre w={w(10)} /></Linea>
    </>
  );
};

/** Copos de nieve cayendo. */
const Nieve: React.FC<{ n?: number }> = ({ n = 36 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (i * 263) % 1080 + Math.sin(f / 30 + i) * 20;
        const y = ((f * (1 + (i % 4) * 0.4) + i * 173) % 2000) - 40;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3) * 2} fill="#fff" opacity={0.22 + (i % 3) * 0.12} />;
      })}
    </svg>
  );
};

/** Notas musicales que suben flotando alrededor de un punto. */
const Notas: React.FC<{ at: number; n?: number; ancho?: number; color?: string }> = ({ at, n = 6, ancho = 600, color = C.oro }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0 }}>
      {Array.from({ length: n }, (_, i) => {
        const t = ((f - at - i * 9) % 70 + 70) % 70;
        const vis = f >= at + i * 9 ? 1 : 0;
        const x = ((i % 2 ? 1 : -1) * (ancho / 2) * (0.4 + 0.6 * ((i * 37) % 10) / 10)) + Math.sin((f + i * 20) / 10) * 18;
        const y = 60 - t * 4;
        return <div key={i} style={{ position: "absolute", left: x - 35, top: y - 35, opacity: vis * interpolate(t, [0, 10, 55, 70], [0, 0.9, 0.9, 0]), rotate: `${Math.sin(t / 8) * 15}deg` }}>
          <Nota s={60 + (i % 3) * 14} c={color} />
        </div>;
      })}
    </div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const en = w("enemigos");
  const mano = w("mano");
  const juntos = interpolate(f, [mano - 6, mano + 14], [0, 1], { ...clamp, easing: suave });
  const titulo = w("Noche");
  return (
    <>
      <Nieve />
      <Centro gap={30}>
        <Sfxs cues={[[40, "pop"], [en, "whoosh", 0.6], [mano + 6, "pop"], [titulo, "ding", 0.8]]} />
        <div style={{ position: "relative", width: 900, height: 380, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Notas at={40} ancho={700} />
          <div style={{ scale: `${salta(f, 40, FPS, 12)}`, translate: `0px ${Math.sin(f / 10) * 10}px` }}><Paloma s={340} f={f} /></div>
          <div style={{ position: "absolute", left: 20 + juntos * 60, bottom: 0, opacity: entra(f, en), translate: `${(1 - entra(f, en)) * -300}px 0px` }}><Casco s={170} c="#6b7a5a" /></div>
          <div style={{ position: "absolute", right: 20 + juntos * 60, bottom: 0, opacity: entra(f, en), translate: `${(1 - entra(f, en)) * 300}px 0px`, scale: "-1 1" }}><Casco s={170} c="#8a7a50" /></div>
        </div>
        <div style={{ height: 150, display: "flex", alignItems: "center" }}>
          {f < titulo ? (
            <div style={{ scale: `${salta(f, mano + 4, FPS, 11)}` }}><Manos s={150} /></div>
          ) : (
            <div style={{ fontFamily: bebas, fontSize: 150, lineHeight: 1, color: C.oro, scale: `${salta(f, titulo, FPS, 11)}`, textShadow: `0 0 50px ${C.oro}88` }}>NOCHE DE PAZ</div>
          )}
        </div>
      </Centro>
    </>
  );
};

const Mohr: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const anio = w("mil");
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[4, "pop"], [w("Joseph"), "pop"], [w("letra"), "golpe"], [anio, "subida"], [w("dieciseis") + 8, "ding", 0.7]]} />
      <div style={{ position: "relative" }}>
        <Documento at={4} encabezado="Oberndorf · Austria" titulo="JOSEPH MOHR" ancho={820}
          texto="Sacerdote. Escribe la letra de «Stille Nacht»." sello="LA LETRA" selloAt={w("letra")} selloColor={C.oroOsc} />
        <div style={{ position: "absolute", top: -100, left: -50, rotate: "-8deg", scale: `${salta(f, 2, FPS, 12)}` }}><Iglesia s={170} /></div>
      </div>
      <Cifra hasta={1816} desde={1750} at={anio} dur={Math.max(20, w("dieciseis") + 8 - anio)} color={C.oro} tam={190} miles={false} />
    </Centro>
  );
};

const Gruber: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const m = w("musica");
  return (
    <Centro gap={22}>
      <Sfxs cues={[[2, "pop"], [w("Franz"), "pop"], [w("maestro"), "tic"], [m, "ding", 0.7]]} />
      <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 38, letterSpacing: 4, color: C.gris, opacity: entra(f, 2) }}>DOS AÑOS DESPUÉS · 1818</div>
      <div style={{ fontFamily: bebas, fontSize: 122, lineHeight: 1, color: "#fff", scale: `${salta(f, w("Franz"), FPS, 12)}` }}>FRANZ XAVER <span style={{ color: C.oro }}>GRUBER</span></div>
      <Rotulo at={w("maestro")} tam={40} color={C.gris}>MAESTRO Y ORGANISTA</Rotulo>
      <div style={{ position: "relative", width: 700, height: 340, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Notas at={m - 10} ancho={560} />
        <div style={{ scale: `${salta(f, 6, FPS, 12)}`, rotate: `${Math.sin(f / 9) * 4}deg` }}><Guitarra s={300} /></div>
        <div style={{ position: "absolute", bottom: 0, right: 0 }}><Sello at={m} texto="LA MÚSICA" color={C.oro} giro={-8} /></div>
      </div>
    </Centro>
  );
};

const Estreno: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Nieve n={24} />
      <Centro gap={80} top={380}>
        <Sfxs cues={[[4, "pop"], [w("dieciocho"), "golpe"], [w("guitarra"), "pop"]]} />
        <Documento at={4} encabezado="Nochebuena" titulo="24 DE DICIEMBRE DE 1818" ancho={880}
          texto="Primera vez que se canta. Con guitarra." sello="ESTRENO" selloAt={w("dieciocho")} selloColor={C.rojo} />
        <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: entra(f, w("guitarra")) }}>
          <div style={{ scale: `${salta(f, w("guitarra"), FPS, 11)}` }}><Guitarra s={170} /></div>
          <div style={{ fontFamily: bebas, fontSize: 80, color: "#fff" }}>CON <span style={{ color: C.oro }}>GUITARRA</span></div>
        </div>
      </Centro>
    </>
  );
};

const Guerra: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [4, 50], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "subida"], [w("Primera"), "golpe"]]} />
      <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 38, letterSpacing: 4, color: C.gris, opacity: entra(f, 2) }}>CASI UN SIGLO DESPUÉS</div>
      <div style={{ width: 820, opacity: entra(f, 2) }}>
        <div style={{ height: 18, borderRadius: 9, background: "#ffffff22", overflow: "hidden" }}>
          <div style={{ width: `${k * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.oro}, ${C.rojo})` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: bebas, fontSize: 60, color: "#fff", marginTop: 4 }}>
          <span>1818</span><span style={{ opacity: k > 0.95 ? 1 : 0.3, color: C.rojo }}>1914</span>
        </div>
      </div>
      <div style={{ scale: `${salta(f, w("Primera") - 4, FPS, 11)}` }}><Casco s={260} c="#5c6b4a" /></div>
      <div style={{ fontFamily: bebas, fontSize: 104, lineHeight: 1, color: "#fff", textAlign: "center", scale: `${salta(f, w("Primera"), FPS, 12)}` }}>
        PRIMERA <span style={{ color: C.rojo }}>GUERRA MUNDIAL</span>
      </div>
    </Centro>
  );
};

const Trincheras: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Nieve n={20} />
      <Centro gap={30}>
        <Sfxs cues={[[2, "pop"], [w("alemanes"), "whoosh", 0.6], [w("cantaron"), "ding", 0.5], [w("britanicos"), "whoosh", 0.6], [w("villancicos"), "ding", 0.5]]} />
        <div style={{ fontFamily: bebas, fontSize: 96, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>NAVIDAD DE <span style={{ color: C.oro }}>1914</span></div>
        <Tarjeta at={w("alemanes")} color={C.oro} titulo="ALEMANES" texto="Cantan «Stille Nacht»"
          icono={<div style={{ rotate: `${Math.sin(f / 7) * 8}deg` }}><Nota s={140} c={C.oro} /></div>} />
        <div style={{ fontFamily: bebas, fontSize: 60, color: C.gris, opacity: entra(f, w("britanicos") - 6) }}>⇅</div>
        <Tarjeta at={w("britanicos")} color={C.cielo} desde="der" titulo="BRITÁNICOS" texto="Responden con villancicos"
          icono={<div style={{ rotate: `${Math.sin(f / 7 + 2) * 8}deg` }}><Nota s={140} c={C.cielo} /></div>} />
      </Centro>
    </>
  );
};

const Tregua: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Nieve />
      <Centro gap={70} top={380}>
        <Sfxs cues={[[4, "pop"], [w("mano"), "pop"], [w("regalos"), "pop"], [w("Tregua"), "golpe"]]} />
        <Documento at={4} encabezado="Navidad de 1914" titulo="LA TREGUA DE NAVIDAD" ancho={780}
          texto="Salen de las trincheras, se dan la mano e intercambian regalos." sello="TREGUA" selloAt={w("Tregua")} selloColor="#1fae6b" />
        <div style={{ display: "flex", gap: 80, alignItems: "center" }}>
          <div style={{ scale: `${salta(f, w("mano"), FPS, 11)}` }}><Manos s={250} /></div>
          <div style={{ scale: `${salta(f, w("regalos"), FPS, 11)}`, rotate: `${Math.sin(f / 8) * 5}deg` }}><Regalo s={210} /></div>
        </div>
      </Centro>
    </>
  );
};

const NoDuro: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const g = w("guerra");
  return (
    <Centro gap={40}>
      <Sfxs cues={[[w("duro"), "golpe"], [g, "golpe", 0.6]]} />
      <div style={{ position: "relative", width: 700, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: 1 - 0.6 * entra(f, w("duro") + 4), filter: `grayscale(${entra(f, w("duro") + 4)})` }}><Regalo s={220} /></div>
        <div style={{ position: "absolute" }}><Sello at={w("duro")} texto="NO DURÓ" color={C.rojo} giro={-10} /></div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 86, lineHeight: 1.05, textAlign: "center", color: "#fff", opacity: entra(f, w("pasadas")) }}>
        PASADAS LAS FIESTAS,<br /><span style={{ color: C.rojo, opacity: entra(f, g) }}>LA GUERRA SIGUIÓ</span>
      </div>
    </Centro>
  );
};

const Idiomas: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("trescientos");
  const frases = ["Silent Night", "Stille Nacht", "Douce nuit", "Astro del ciel", "Noite feliz", "Cicha noc", "Stilla natt", "Noche de paz"];
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "subida"], [Math.max(26, at + 8), "ding", 0.8]]} />
      <div style={{ position: "relative", width: 1000, height: 330, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {frases.map((t, i) => {
          const a = (i / frases.length) * Math.PI * 2 + f / 60;
          return <div key={t} style={{ position: "absolute", left: 500 + Math.cos(a) * 400 - 150, top: 150 + Math.sin(a) * 140, width: 300, textAlign: "center",
            fontFamily: inter, fontWeight: 800, fontSize: 32, color: "#ffffff", opacity: entra(f, 4 + i * 3) * (0.35 + 0.3 * (1 + Math.sin(a)) / 2) }}>{t}</div>;
        })}
        <Cifra hasta={300} prefijo="+" at={2} dur={Math.max(26, at + 8)} color={C.oro} tam={260} />
      </div>
      <Rotulo at={4} tam={42}>IDIOMAS A LOS QUE ESTÁ TRADUCIDA</Rotulo>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Nieve />
      <Centro gap={30}>
        <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
        <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>¿Y EN TU <span style={{ color: C.oro }}>CASA</span>?</div>
        <Rotulo at={4} tam={42} color={C.gris}>¿QUÉ VILLANCICO NO PUEDE FALTAR?</Rotulo>
        <div style={{ scale: `${salta(f, 8, FPS, 11)}` }}><Arbol s={300} f={f} /></div>
      </Centro>
    </>
  );
};
