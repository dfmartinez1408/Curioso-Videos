import { interpolate, useCurrentFrame } from "remotion";
import { Mapa } from "../base/Mapa";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Avion, Burbuja, Casa, Casco, Contador, Dron, Escudo, HojaCoca, Persona, Rejilla, Rotulo, Sello, Tarjeta } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";

export const meta = { tag: "Noticia explicada", titulo: "¿QUÉ ES EL CATATUMBO?", subtitulo: "Y por qué hay guerra allí" };

const COL: [[number, number], [number, number]] = [[-79.5, -4.3], [-66.8, 12.6]];
const NDS: [[number, number], [number, number]] = [[-73.9, 6.9], [-71.9, 9.3]];
const CAT: [[number, number], [number, number]] = [[-73.75, 7.85], [-72.35, 8.95]];

/** Escenas del video de Catatumbo, una por línea del guion. */
export const Catatumbo: React.FC<{ t: Tiempos }> = ({ t }) => {
  // cuadro (relativo al inicio de la línea i) en que se dice `p`
  const w = (i: number, p: string, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const desde = (i: number, j: number) => Math.round((t.lineas[j].inicio - t.lineas[i].inicio) * FPS);
  const d12 = desde(1, 2);

  return (
    <>
      {/* 0 · Gancho: seis soldados, ataque con drones */}
      <Linea t={t} i={0}><Gancho w={(p, n) => w(0, p, n)} /></Linea>

      {/* 1-2 · Mapa: Colombia → Norte de Santander → Catatumbo y sus municipios */}
      <Linea t={t} i={1} hasta={3}>
        <Mapa
          camaras={[
            { f: 0, caja: COL }, { f: w(1, "Norte"), caja: COL }, { f: w(1, "Norte") + 32, caja: NDS },
            { f: d12, caja: NDS }, { f: d12 + 28, caja: CAT },
          ]}
          resaltar={[{ depto: "Norte de Santander", at: w(1, "Norte"), suaveDesde: d12 }]}
          tenir={[{ pais: "VEN", at: w(1, "Venezuela"), color: C.rojo }]}
          zonas={[{ lon: -73.05, lat: 8.45, km: 42, at: d12 + 10, color: C.rojo }]}
          etiquetas={[
            { texto: "COLOMBIA", lon: -73.6, lat: 3.6, at: 4, hasta: w(1, "Norte") + 10, tam: 90 },
            { texto: "NORTE DE SANTANDER", lon: -72.95, lat: 7.55, at: w(1, "Norte") + 28, hasta: d12, tam: 62, color: C.oro },
            { texto: "VENEZUELA", lon: -72.2, lat: 8.95, at: w(1, "Venezuela"), hasta: d12, tam: 60, color: "#ff9aa3" },
          ]}
          puntos={[
            { nombre: "Tibú", lon: -72.74, lat: 8.64, at: d12 + w(2, "Tibú") },
            { nombre: "El Tarra", lon: -73.09, lat: 8.58, at: d12 + w(2, "Tarra"), lado: "izq" },
            { nombre: "Ábrego", lon: -73.22, lat: 8.08, at: d12 + w(2, "Ábrego"), lado: "izq" },
          ]}
        />
        <Insignia at={d12 + w(2, "quince")} />
      </Linea>

      {/* 3 · Coca */}
      <Linea t={t} i={3}><Coca w={(p, n) => w(3, p, n)} /></Linea>

      {/* 4 · ELN contra Frente 33 */}
      <Linea t={t} i={4}>
        <Centro gap={44}>
          <Tarjeta at={w(4, "ELN")} color={C.rojo} desde="izq" icono={<Escudo letra="ELN" c={C.rojo} s={170} />}
            titulo="ELN" texto="Guerrilla" />
          <VS at={w(4, "Frente") - 4} />
          <Tarjeta at={w(4, "Frente")} color={C.naranja} desde="der" icono={<Escudo letra="33" c={C.naranja} s={170} />}
            titulo="FRENTE 33" texto="Disidencia de las FARC" />
          <Rotulo at={w(4, "repartieron")} tam={40} color={C.oro}>SE REPARTIERON EL TERRITORIO</Rotulo>
        </Centro>
      </Linea>

      {/* 5 · 16 de enero de 2025: ofensiva del ELN */}
      <Linea t={t} i={5}><Ofensiva w={(p, n) => w(5, p, n)} /></Linea>

      {/* 6 · Desplazados */}
      <Linea t={t} i={6}>
        <Centro gap={26}>
          <Contador hasta={100000} prefijo="+" at={w(6, "más")} dur={26} color={C.rojo} tam={220} />
          <Rotulo at={w(6, "desplazados") - 4}>DESPLAZADOS EN UN AÑO</Rotulo>
          <Rejilla n={40} cols={10} at={w(6, "guerra")} cada={0.9} gap={16}
            render={(i) => <Persona s={66} c={i % 7 === 3 ? C.rojo : "#dfe6ff"} />} />
          <Rotulo at={w(6, "cien")} tam={30} color={C.gris}>CADA FIGURA ≈ 2.500 PERSONAS</Rotulo>
        </Centro>
      </Linea>

      {/* 7 · Ofensiva del Gobierno y ataque en Ábrego */}
      <Linea t={t} i={7}><Gobierno w={(p, n) => w(7, p, n)} /></Linea>

      {/* 8 · Población civil atrapada */}
      <Linea t={t} i={8}><Atrapada w={(p, n) => w(8, p, n)} /></Linea>

      {/* 9 · Cierre */}
      <Linea t={t} i={9} hasta={10}><Cierre w={(p, n) => w(9, p, n)} /></Linea>
    </>
  );
};

export type WF = { w: (p: string, n?: number) => number };

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const vuelo = interpolate(f, [w("ataque") - 6, w("drones") + 10], [1, 0], { ...clamp, easing: suave });
  const preg = w("dónde");
  const fuera = entra(f, preg - 6, 8);
  return (
    <>
      <div style={{ opacity: 1 - fuera }}>
        <Centro top={330} bottom={850} gap={24}>
          <div style={{ translate: `${vuelo * 700}px ${-vuelo * 200 + Math.sin(f / 6) * 8}px`, opacity: f > w("ataque") - 6 ? 1 : 0 }}>
            <Dron s={420} helices={f * 1.3} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Contador hasta={6} at={60} dur={14} color={C.rojo} tam={260} />
            <div style={{ fontFamily: bebas, fontSize: 92, lineHeight: 0.95, color: "#fff", opacity: entra(f, 66),
              translate: `${(1 - entra(f, 66)) * 40}px 0px` }}>SOLDADOS<br />MUERTOS</div>
          </div>
          <Rejilla n={6} cols={6} at={62} cada={3} render={() => <Casco s={130} />} />
          <Rotulo at={w("Catatumbo")} tam={40} color={C.oro}>ATAQUE CON DRONES · CATATUMBO</Rotulo>
        </Centro>
      </div>
      <Centro top={360} bottom={850} gap={20}>
        {["¿DÓNDE QUEDA?", "¿POR QUÉ HAY GUERRA?"].map((x, i) => {
          const s = salta(f, i === 0 ? preg : w("por"), FPS, 12);
          return (
            <div key={x} style={{ fontFamily: bebas, fontSize: 150, color: i ? C.oro : "#fff", scale: `${s}`,
              opacity: Math.min(1, s * 2), textShadow: "0 10px 40px rgba(0,0,0,.6)" }}>{x}</div>
          );
        })}
      </Centro>
    </>
  );
};

const Insignia: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ position: "absolute", top: 330, right: 70, scale: `${s}`, opacity: Math.min(1, s * 2),
      background: C.oro, borderRadius: 24, padding: "14px 30px", textAlign: "center", boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>
      <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 0.9, color: C.tinta }}>≈ 15</div>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 28, color: C.tinta, letterSpacing: 2 }}>MUNICIPIOS</div>
    </div>
  );
};

const Coca: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro top={350} bottom={850} gap={16}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ rotate: `${Math.sin(f / 20) * 6}deg`, scale: `${salta(f, 0, FPS, 12)}` }}><HojaCoca s={170} /></div>
        <Rotulo at={4} tam={46} color={C.verde}>DE LAS ZONAS CON<br />MÁS COCA DEL PAÍS</Rotulo>
      </div>
      <Contador hasta={43867} at={w("casi")} dur={36} color={C.verde} tam={250} />
      <Rotulo at={w("hectáreas")} tam={44}>HECTÁREAS DE COCA EN 2023</Rotulo>
      <Rejilla n={44} cols={11} at={w("cuarenta")} cada={0.7} gap={10}
        render={(i) => <div style={{ width: 56, height: 56, borderRadius: 11, background: i === 43 ? "rgba(46,229,157,.45)" : C.verde,
          border: `3px solid ${C.tinta}` }} />} />
      <div style={{ display: "flex", gap: 40, opacity: entra(f, w("Naciones")) }}>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 28, color: C.gris }}>■ = 1.000 HECTÁREAS</div>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 28, color: C.gris }}>FUENTE: ONU · UNODC-SIMCI</div>
      </div>
    </Centro>
  );
};

const VS: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 8);
  return (
    <div style={{ fontFamily: bebas, fontSize: 120, color: C.oro, scale: `${s}`, rotate: `${(1 - s) * 90}deg`,
      opacity: Math.min(1, s * 2), margin: "-34px 0", textShadow: `0 0 30px ${C.oro}88` }}>VS</div>
  );
};

const Ofensiva: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cal = salta(f, w("dieciséis"), FPS, 12);
  const ruta = entra(f, w("rutas"), 22);
  return (
    <Centro top={330} bottom={850} gap={30}>
      <div style={{ position: "relative" }}>
        <div style={{ width: 420, borderRadius: 30, overflow: "hidden", background: "#f4efe4", scale: `${cal}`,
          rotate: `${(1 - cal) * -12}deg`, boxShadow: "0 24px 60px rgba(0,0,0,.55)", border: `5px solid ${C.tinta}` }}>
          <div style={{ background: C.rojo, fontFamily: bebas, fontSize: 70, color: "#fff", textAlign: "center",
            borderBottom: `5px solid ${C.tinta}` }}>ENERO</div>
          <div style={{ fontFamily: bebas, fontSize: 240, lineHeight: 1, color: C.tinta, textAlign: "center" }}>16</div>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 40, color: "#6b6378", textAlign: "center", paddingBottom: 14,
            opacity: entra(f, w("veinticinco")) }}>2025</div>
        </div>
        </div>
      <div style={{ marginTop: -60, zIndex: 2 }}><Sello at={w("lanzó")} texto="OFENSIVA DEL ELN" giro={-5} /></div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, opacity: entra(f, w("control")) }}>
        <HojaCoca s={110} />
        <div style={{ fontFamily: bebas, fontSize: 64, color: C.verde }}>COCA</div>
        <svg width={260} height={60} viewBox="0 0 260 60">
          <path d="M10 30 L230 30" stroke={C.oro} strokeWidth="10" strokeLinecap="round" strokeDasharray="230" strokeDashoffset={230 * (1 - ruta)} />
          <path d="M210 10 L246 30 L210 50 Z" fill={C.oro} opacity={ruta} />
        </svg>
        <div style={{ fontFamily: bebas, fontSize: 64, color: "#ff9aa3", opacity: ruta }}>VENEZUELA</div>
      </div>
      <Rotulo at={w("control")} tam={36} color={C.gris}>LA PELEA: EL CONTROL DE LA COCA Y DE LAS RUTAS</Rotulo>
    </Centro>
  );
};

const Gobierno: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const vuelo = interpolate(f, [w("bombardeos") - 10, w("bombardeos") + 40], [-500, 1400], clamp);
  return (
    <>
      <div style={{ position: "absolute", top: 330, left: vuelo, rotate: "-6deg" }}><Avion s={300} /></div>
      <Centro top={440} bottom={850} gap={50}>
        <Tarjeta at={w("Gobierno")} color={C.cielo} desde="izq" icono={<Avion s={170} />} titulo="GOBIERNO"
          texto="Ofensiva con bombardeos" />
        <Tarjeta at={w("Ejército")} color={C.rojo} desde="der" icono={<Dron s={190} helices={f} c="#8a98b8" />} titulo="ÁBREGO"
          texto="Ataque con drones, atribuido al ELN" />
      </Centro>
    </>
  );
};

const Atrapada: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const flecha = (color: string, x: number, y: number, rot: number, at: number, etiqueta: string, ex: number, ey: number) => {
    const a = entra(f, at, 16);
    const empuje = Math.sin(f / 5) * 6;
    const dx = Math.cos((rot * Math.PI) / 180), dy = Math.sin((rot * Math.PI) / 180);
    return (
      <>
        <div style={{ position: "absolute", left: x - 85 - dx * ((1 - a) * 120 - empuje), top: y - 40 - dy * ((1 - a) * 120 - empuje),
          rotate: `${rot}deg`, opacity: a }}>
          <svg width={170} height={80} viewBox="0 0 170 80"><path d="M4 24 L110 24 L110 4 L166 40 L110 76 L110 56 L4 56 Z" fill={color} stroke={C.tinta} strokeWidth="5" strokeLinejoin="round" /></svg>
        </div>
        <div style={{ position: "absolute", left: ex, top: ey, translate: "-50% -50%", opacity: a, fontFamily: bebas, fontSize: 52,
          color, whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>{etiqueta}</div>
      </>
    );
  };
  return (
    <>
      {flecha(C.rojo, 190, 700, 0, 0, "ELN", 170, 620)}
      {flecha(C.naranja, 890, 700, 180, 4, "FRENTE 33", 900, 620)}
      {flecha(C.cielo, 540, 420, 90, w("sigue"), "BOMBARDEOS", 780, 420)}
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ scale: `${salta(f, 0, FPS, 12)}` }}><Casa s={300} /></div>
        <div style={{ display: "flex", gap: 8, marginTop: -40, alignItems: "flex-end" }}>
          {[70, 56, 44].map((s, i) => <div key={i} style={{ scale: `${salta(f, 6 + i * 3, FPS, 12)}` }}><Persona s={s} c="#f4efe4" /></div>)}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1010, width: "100%" }}>
        <Rotulo at={w("población")} tam={50} color={C.oro}>LA POBLACIÓN CIVIL, ATRAPADA</Rotulo>
      </div>
    </>
  );
};

export const Cierre: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const s = salta(f, w("tú"), FPS, 12);
  const b = salta(f, w("leo"), FPS, 12);
  return (
    <>
      <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", fontFamily: bebas, fontSize: 120,
        lineHeight: 1, color: "#fff", scale: `${s}`, opacity: Math.min(1, s * 2) }}>
        ¿Y TÚ, QUÉ TAN<br /><span style={{ color: C.oro }}>CURIOSO</span> ERES?
      </div>
      <div style={{ position: "absolute", top: 1130, width: "100%", display: "flex", justifyContent: "center", alignItems: "center",
        gap: 20, scale: `${b}`, opacity: Math.min(1, b * 2) }}>
        <Burbuja s={110} />
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 40, color: "#fff" }}>TE LEO EN LOS COMENTARIOS</div>
      </div>
      <Sfxs cues={[[w("tú"), "pop"], [w("leo"), "pop"]]} />
    </>
  );
};
