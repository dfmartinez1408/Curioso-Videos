import { interpolate, useCurrentFrame } from "remotion";
import { Centro, Linea } from "../base/VideoCN";
import { Arbol, Barco, Bunuelo, Caja, Documento, Mazorca, Natilla as IcoNatilla, Queso, Rotulo, Sello, Tarjeta, Trigo } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inOut, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Tradiciones de diciembre", titulo: "¿SON COLOMBIANOS?", subtitulo: "Natilla y buñuelos", tema: "tradicion" as const };

const Plato: React.FC<{ at: number; s?: number }> = ({ at, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10 * s, scale: `${s}` }}>
      <div style={{ scale: `${salta(f, at, FPS, 12)}` }}><IcoNatilla s={300} /></div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginLeft: -20 }}>
        <div style={{ scale: `${salta(f, at + 6, FPS, 12)}` }}><Bunuelo s={110} /></div>
        <div style={{ display: "flex", marginTop: -20 }}>
          <div style={{ scale: `${salta(f, at + 9, FPS, 12)}` }}><Bunuelo s={110} /></div>
          <div style={{ scale: `${salta(f, at + 12, FPS, 12)}` }}><Bunuelo s={110} /></div>
        </div>
      </div>
    </div>
  );
};

export const Natilla: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number, p: string, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      {/* 0 · ¿Son colombianos? */}
      <Linea t={t} i={0}><Inicio w={(p, n) => w(0, p, n)} /></Linea>
      {/* 1 · Llegaron de España */}
      <Linea t={t} i={1}><Viaje w={(p, n) => w(1, p, n)} /></Linea>
      {/* 2 · La natilla viene de las coladas */}
      <Linea t={t} i={2}><Coladas w={(p, n) => w(2, p, n)} /></Linea>
      {/* 3 · Ingredientes locales */}
      <Linea t={t} i={3}><Locales w={(p, n) => w(3, p, n)} /></Linea>
      {/* 4 · Los buñuelos de los recetarios */}
      <Linea t={t} i={4}>
        <Centro>
          <Documento at={w(4, "recetarios") - 6} encabezado="Recetarios · siglos XVIII y XIX" titulo="BUÑUELOS"
            texto="De harina de trigo, sin queso y a veces bañados en almíbar." sello="SIN QUESO" selloAt={w(4, "queso")} />
        </Centro>
      </Linea>
      {/* 5 · El buñuelo de queso es colombiano */}
      <Linea t={t} i={5}><DeQueso w={(p, n) => w(5, p, n)} /></Linea>
      {/* 6 · No eran comida de Navidad */}
      <Linea t={t} i={6}><TodoElAno w={(p, n) => w(6, p, n)} /></Linea>
      {/* 7 · Novenas y mezclas en caja */}
      <Linea t={t} i={7}>
        <Pareja hasta={w(7, "novenas") - 6} />
        <Centro gap={44}>
          <Tarjeta at={w(7, "novenas")} color="#2fa35a" icono={<Arbol s={150} f={0} />} titulo="LAS NOVENAS" texto="La cita de cada noche" />
          <Tarjeta at={w(7, "mezclas")} color={C.naranja} desde="der" icono={<Caja s={150} />} titulo="MEZCLA EN CAJA" texto="Más fácil hacerlos en casa" />
        </Centro>
      </Linea>
      {/* 8 · ¿De qué equipo eres? */}
      <Linea t={t} i={8}><Equipos w={(p, n) => w(8, p, n)} /></Linea>
      {/* 9 · Cierre */}
      <Linea t={t} i={9} hasta={10}><Cierre w={(p, n) => w(9, p, n)} /></Linea>
    </>
  );
};

const Inicio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={40}>
      <Plato at={56} s={1.35} />
      <div style={{ display: "flex", gap: 30, alignItems: "center", opacity: entra(f, w("colombianos")) }}>
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff" }}>¿COLOMBIANOS?</div>
      </div>
      <Sello at={w("Bueno")} texto="NO DEL TODO" color={C.oro} giro={-6} />
    </Centro>
  );
};

const Viaje: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const u = interpolate(f, [w("llegaron"), w("Colonia") + 10], [0, 1], { ...clamp, easing: inOut });
  // arco de España (derecha) a Colombia (izquierda)
  const x = 850 - 620 * u, y = 760 - Math.sin(u * Math.PI) * 260;
  const pill = (t: string, left: number, color: string, at: number) => (
    <div style={{ position: "absolute", top: 820, left, translate: "-50% 0", opacity: entra(f, at), background: color, color: C.tinta,
      fontFamily: bebas, fontSize: 70, borderRadius: 22, padding: "2px 30px" }}>{t}</div>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <path d="M 850 760 Q 540 240 230 760" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
      </svg>
      {pill("ESPAÑA", 850, C.oro, w("España"))}
      {pill("COLOMBIA", 230, "#fcd116", w("Colonia"))}
      <div style={{ position: "absolute", left: x - 120, top: y - 200, opacity: entra(f, w("llegaron") - 6), rotate: `${Math.cos(u * Math.PI) * 8}deg` }}>
        <div style={{ scale: "-1 1" }}><Barco s={240} /></div>
      </div>
      <div style={{ position: "absolute", top: 380, width: "100%", textAlign: "center" }}>
        <Rotulo at={w("Colonia")} tam={44} color={C.gris}>EN LA ÉPOCA DE LA COLONIA</Rotulo>
      </div>
      <div style={{ position: "absolute", top: 960, width: "100%", textAlign: "center", scale: `${salta(f, w("árabes"), FPS, 12)}` }}>
        <span style={{ display: "inline-block", border: `5px solid ${C.oro}`, color: C.oro, fontFamily: bebas, fontSize: 84,
          borderRadius: 999, padding: "0 44px", background: "rgba(0,0,0,.25)" }}>RAÍCES ÁRABES</span>
      </div>
    </>
  );
};

const Coladas: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <div style={{ fontFamily: bebas, fontSize: 140, color: "#fff", opacity: entra(f, w("natilla")) }}>NATILLA</div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ scale: `${salta(f, w("harina"), FPS, 12)}` }}><Trigo s={170} /></div>
        <div style={{ fontFamily: bebas, fontSize: 90, color: C.oro, opacity: entra(f, w("leche")) }}>+</div>
        <div style={{ scale: `${salta(f, w("leche"), FPS, 12)}` }}>
          <svg width={150} height={170} viewBox="0 0 100 112">
            <path d="M34 6 L66 6 L66 22 L78 40 L78 104 L22 104 L22 40 L34 22 Z" fill="#fff" stroke={C.tinta} strokeWidth="5" strokeLinejoin="round" />
            <rect x="22" y="54" width="56" height="30" fill={C.cielo} stroke={C.tinta} strokeWidth="4" />
          </svg>
        </div>
      </div>
      <Rotulo at={w("coladas")} tam={42} color={C.gris}>VIENE DE LAS COLADAS DE HARINA Y LECHE ESPAÑOLAS</Rotulo>
    </Centro>
  );
};

const Locales: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Rotulo at={w("ingredientes")} tam={56} color={C.oro}>INGREDIENTES LOCALES</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ scale: `${salta(f, w("ingredientes"), FPS, 12)}` }}><Mazorca s={180} /></div>
        <div style={{ scale: `${salta(f, w("locales"), FPS, 12)}` }}>
          <svg width={180} height={150} viewBox="0 0 120 100">
            <path d="M14 40 L60 20 L106 40 L106 76 L60 96 L14 76 Z" fill="#8a4b1f" stroke={C.tinta} strokeWidth="5" strokeLinejoin="round" />
            <path d="M14 40 L60 60 L106 40 M60 60 L60 96" fill="none" stroke={C.tinta} strokeWidth="4" />
            <path d="M24 44 L52 56" stroke="#c07a3a" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 28, color: C.gris, textAlign: "center" }}>PANELA</div>
        </div>
        <div style={{ fontFamily: bebas, fontSize: 100, color: C.oro, opacity: entra(f, w("volverse")) }}>→</div>
        <div style={{ scale: `${salta(f, w("postre"), FPS, 12)}` }}><IcoNatilla s={240} /></div>
      </div>
      <div style={{ opacity: entra(f, w("nuestro")), scale: `${salta(f, w("nuestro"), FPS, 12)}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <span style={{ fontFamily: bebas, fontSize: 96, color: "#fff" }}>UN POSTRE <span style={{ color: C.oro }}>NUESTRO</span></span>
        <div style={{ width: 360, height: 24, borderRadius: 12, overflow: "hidden", background: "linear-gradient(#fcd116 0 50%, #003893 50% 75%, #ce1126 75%)" }} />
      </div>
    </Centro>
  );
};

const DeQueso: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ scale: `${salta(f, w("buñuelo"), FPS, 12)}` }}><Bunuelo s={240} /></div>
        <div style={{ fontFamily: bebas, fontSize: 110, color: C.oro, opacity: entra(f, w("queso")) }}>+</div>
        <div style={{ scale: `${salta(f, w("queso"), FPS, 12)}` }}><Queso s={210} /></div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 120, color: "#fff", opacity: entra(f, w("buñuelo")) }}>BUÑUELO DE QUESO</div>
      <div style={{ scale: `${salta(f, w("colombiana") - 6, FPS, 10)}`, background: "linear-gradient(#fcd116 0 50%, #003893 50% 75%, #ce1126 75%)",
        borderRadius: 18, padding: "4px 34px", border: `4px solid ${C.tinta}` }}>
        <span style={{ fontFamily: bebas, fontSize: 70, color: C.tinta }}>VERSIÓN COLOMBIANA</span>
      </div>
    </Centro>
  );
};

const TodoElAno: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const meses = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const arranque = w("comían");
  return (
    <Centro gap={34}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, opacity: entra(f, w("Navidad") - 4) }}>
        <div style={{ position: "relative" }}>
          <Arbol s={150} f={f} />
          <div style={{ position: "absolute", left: -10, top: 66, width: 170, height: 12, background: C.rojo, borderRadius: 6, rotate: "-30deg",
            scale: `${interpolate(f, [w("Navidad") + 4, w("Navidad") + 10], [0, 1], clamp)} 1` }} />
        </div>
        <div style={{ fontFamily: bebas, fontSize: 84, lineHeight: 0.95, color: "#fff" }}>NO ERAN COMIDA<br /><span style={{ color: C.oro }}>DE NAVIDAD</span></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 200px)", gap: 16 }}>
        {meses.map((m, i) => {
          const on = entra(f, arranque + i * 2, 6);
          return (
            <div key={m} style={{ height: 96, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              background: on > 0.5 ? C.oro : "rgba(255,255,255,.08)", border: `3px solid ${on > 0.5 ? C.oro : "rgba(255,255,255,.2)"}`,
              fontFamily: bebas, fontSize: 54, color: on > 0.5 ? C.tinta : "#fff", scale: `${1 + 0.08 * Math.sin(on * Math.PI)}` }}>
              {m}
            </div>
          );
        })}
      </div>
      <Rotulo at={w("cualquier")} tam={42} color={C.gris}>SE COMÍAN TODO EL AÑO</Rotulo>
    </Centro>
  );
};

const Pareja: React.FC<{ hasta: number }> = ({ hasta }) => {
  const f = useCurrentFrame();
  const a = 1 - entra(f, hasta, 8);
  return (
    <div style={{ opacity: a }}>
      <Centro gap={30}>
        <Plato at={0} s={1.2} />
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff", opacity: entra(f, 4) }}>LA PAREJA DE <span style={{ color: C.oro }}>DICIEMBRE</span></div>
      </Centro>
    </div>
  );
};

const Equipos: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const op = (titulo: string, icono: React.ReactNode, at: number, color: string, letra: string) => {
    const s = salta(f, at, FPS, 12);
    return (
      <div style={{ width: 420, borderRadius: 34, border: `5px solid ${color}`, background: "rgba(255,255,255,.06)", padding: "30px 20px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 14, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
        <div style={{ fontFamily: bebas, fontSize: 60, color: C.tinta, background: color, width: 80, height: 80, borderRadius: 40,
          display: "flex", alignItems: "center", justifyContent: "center" }}>{letra}</div>
        <div style={{ height: 200, display: "flex", alignItems: "center" }}>{icono}</div>
        <div style={{ fontFamily: bebas, fontSize: 64, lineHeight: 0.95, color: "#fff", textAlign: "center" }}>{titulo}</div>
      </div>
    );
  };
  return (
    <Centro gap={40}>
      <div style={{ fontFamily: bebas, fontSize: 110, color: C.oro, opacity: entra(f, 0) }}>¿DE QUÉ EQUIPO ERES?</div>
      <div style={{ display: "flex", gap: 40 }}>
        {op("BUÑUELO CON NATILLA", <div style={{ display: "flex", alignItems: "flex-end" }}><IcoNatilla s={200} /><div style={{ marginLeft: -50 }}><Bunuelo s={100} /></div></div>, w("buñuelo"), C.oro, "A")}
        {op("NATILLA SOLA", <IcoNatilla s={240} />, w("natilla", 1), C.naranja, "B")}
      </div>
    </Centro>
  );
};
