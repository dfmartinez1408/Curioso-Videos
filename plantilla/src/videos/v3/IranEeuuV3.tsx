import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { FPS } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import {
  Atomo, Atril, Avion, BanderaMastil, Banderita, Bomba, Calendario, Casa, CartelMadera, Cerca, Cielo, Diana, Dron, Flecha, Globo, K, MapaPlano, Misil, Montanas,
  Nube, NombreMapa, Personaje, Piedra, Pizarra, Pop, Puf, RelojArena, Signo, Skyline, Suelo, T, Tache, Tierra, Tiza, redonda, usePop, type Vista,
} from "../../v3/Caricatura";
import { Planos } from "../../v3/VideoV3";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** Cuadro LOCAL (relativo al inicio del plano) en que se dice una palabra de una línea. */
type W = (linea: number, palabra: string, n?: number) => number;

const FONDO = -80; // los fondos se salen del cuadro para que la cámara nunca deje ver bordes
const Fondo: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", inset: FONDO }}><div style={{ position: "absolute", inset: -FONDO }}>{children}</div></div>;

const VISTA: Vista = { centro: [47.5, 30.5], escala: 1850 };
const vistaZoom = (f: number, dur: number, de = 1, a = 1.08): Vista => ({ centro: VISTA.centro, escala: VISTA.escala * interpolate(f, [0, dur], [de, a], clamp) });

/** Rótulo tipo letrero plano. */
const Rotulo: React.FC<{ children: React.ReactNode; color?: string; tam?: number }> = ({ children, color = "#ffd23c", tam = 46 }) => (
  <div style={{ padding: "6px 22px", borderRadius: 16, background: color, border: `5px solid ${T}`, boxShadow: `0 6px 0 ${T}`, fontFamily: redonda, fontWeight: 700, fontSize: tam, color: T, whiteSpace: "nowrap" }}>{children}</div>
);

export const IranEeuuV3: React.FC<{ t: Tiempos }> = ({ t }) => {
  const A = (li: number, p: string, n = 0) => Math.round((t.lineas[li].inicio + enLinea(t.lineas[li], p, n)) * FPS);
  const L = (li: number) => Math.round(t.lineas[li].inicio * FPS);
  const total = Math.ceil(t.duracion * FPS);
  const cortes = [
    0, L(1), A(1, "misiles") - 4, A(1, "guerra") - 4, L(2), A(2, "Ahora") - 4, L(3), A(3, "Israel", 0) - 4,
    L(4), A(4, "respondio") - 4, L(5), A(5, "Trump") - 4, L(6), L(7),
  ];
  const escenas = [Intro, Ataque, MapaAtaque, Fechas, Vecinos, Piedras, Trump, Israel, IranNiega, Respuesta, Pizarron, Tiempo, Pregunta, Cierre3];
  return (
    <Planos total={total} planos={escenas.map((E, i) => {
      const desde = cortes[i];
      const dur = (cortes[i + 1] ?? total) - desde;
      const w: W = (li, p, n = 0) => A(li, p, n) - desde;
      return { desde, nodo: <E w={w} dur={dur} />, trans: i === escenas.length - 1 ? "fade" : undefined };
    })} />
  );
};

type P = { w: W; dur: number };

// 1 · ¿Qué está pasando entre EE. UU. e Irán?
const Intro: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const mira = interpolate(f, [w(0, "Estados") - 4, w(0, "Estados") + 6, w(0, "Iran") - 4, w(0, "Iran") + 6], [0, -14, -14, 14], clamp);
  return (
    <>
      <Sfxs cues={[[6, "pop"], [w(0, "Estados"), "tic"], [w(0, "Iran"), "tic"], [w(0, "pasando"), "pop"]]} />
      <Fondo><Cielo tipo="dia" /><Nube x={80} y={520} s={1.1} /><Nube x={640} y={700} s={0.8} vel={0.6} /><Montanas y={1180} color="#8fcf8a" /><Suelo y={1480} color="#7cc46f" /></Fondo>
      <BanderaMastil pais="USA" x={110} y={1250} s={1.15} />
      <BanderaMastil pais="IRN" x={770} y={1250} s={1.15} fase={1.3} />
      <Pop at={4} x={660} y={1250}><Tierra s={300} /></Pop>
      <Personaje x={330} y={1600} s={1.7} expresion="preocupado" cabeza={mira} ropa={K.verde} gorroColor={K.azul} semilla="n1" />
      <Signo x={360} y={950} at={w(0, "pasando")} texto="?" />
    </>
  );
};

// 2 · El 1 de enero volvieron a atacar
const Ataque: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const x1 = interpolate(f, [4, dur + 10], [-200, 1300]);
  const x2 = interpolate(f, [w(1, "Israel") - 6, dur + 14], [-220, 1250]);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [8, "whoosh", 0.6], [w(1, "Israel") - 4, "whoosh", 0.6], [w(1, "atacar"), "golpe", 0.4]]} />
      <Fondo><Cielo tipo="noche" estrellas /><Nube x={200} y={560} s={0.9} color="#e8d9f5" vel={0.3} /><Skyline y={1500} color="#3a2f63" /><Suelo y={1560} color="#4b3c7a" /></Fondo>
      <Pop at={2} x={220} y={600}><Calendario mes="ENE 2027" dia="1" s={250} /></Pop>
      <Avion x={x1} y={760} s={1.1} pais="USA" ang={-4} />
      <Avion x={x2} y={960} s={1.0} pais="ISR" ang={-6} />
      {[0, 1].map((i) => {
        const at = w(1, "atacar") - 4 + i * 8;
        const k = interpolate(f, [at, at + 30], [0, 1], clamp);
        return f >= at ? <Misil key={i} x={-100 + k * 1300} y={1100 + i * 90 - k * 200} s={0.8} ang={-10} /> : null;
      })}
    </>
  );
};

// 3 · con misiles, aviones y drones (mapa)
const MapaAtaque: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const iconos: [string, number, React.ReactNode][] = [
    ["MISILES", w(1, "misiles"), <Misil key="m" x={80} y={50} s={0.7} />],
    ["AVIONES", w(1, "aviones"), <Avion key="a" x={90} y={50} s={0.55} estela={false} />],
    ["DRONES", w(1, "drones"), <Dron key="d" x={90} y={50} s={0.8} />],
  ];
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...iconos.map(([, a]) => [a, "pop"] as [number, "pop"]), [w(1, "aviones") + 10, "golpe", 0.35], [w(1, "drones") + 10, "golpe", 0.35]]} />
      <Fondo>
        <MapaPlano vista={vistaZoom(f, dur)} resaltar={[{ pais: "IRN", color: K.naranja }]}>
          {(p) => {
            const iran = p(54, 32.8);
            return (
              <>
                <NombreMapa x={iran[0]} y={iran[1]} texto="IRÁN" tam={150} at={0} />
                {[[51.4, 35.7], [52.5, 29.6], [48.5, 31.3], [56.3, 27.2]].map(([lon, lat], i) => {
                  const q = p(lon, lat);
                  return <Puf key={i} x={q[0]} y={q[1]} at={w(1, "misiles") + 6 + i * 9} s={0.55} />;
                })}
                {[0, 1].map((i) => {
                  const k = interpolate(f, [4 + i * 10, dur], [0, 1], clamp);
                  const a = p(30 + k * 18, 33 - i * 4 + k * 1.5);
                  return <Avion key={i} x={a[0]} y={a[1]} s={0.6} pais={i ? "ISR" : "USA"} ang={-6} />;
                })}
                {[0, 1].map((i) => {
                  const k = interpolate(f, [w(1, "drones") - 6 + i * 6, dur + 10], [0, 1], clamp);
                  const a = p(36 + k * 14, 27.5 + i * 2 + k * 2);
                  return k > 0 ? <Dron key={i} x={a[0]} y={a[1]} s={0.55} ang={-8} /> : null;
                })}
              </>
            );
          }}
        </MapaPlano>
      </Fondo>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        {iconos.map(([n, at, ic]) => <IconoRotulo key={n} at={at} texto={n}>{ic}</IconoRotulo>)}
      </div>
    </>
  );
};

const IconoRotulo: React.FC<{ at: number; texto: string; children: React.ReactNode }> = ({ at, texto, children }) => {
  const s = usePop(at);
  return (
    <div style={{ width: 300, height: 190, borderRadius: 28, background: K.crema, border: `5px solid ${T}`, boxShadow: `0 8px 0 ${T}`, scale: `${s}`, opacity: s > 0.02 ? 1 : 0, position: "relative" }}>
      <div style={{ position: "absolute", left: 60, top: 20, width: 180, height: 100 }}>{children}</div>
      <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, textAlign: "center", fontFamily: redonda, fontWeight: 700, fontSize: 44, color: T }}>{texto}</div>
    </div>
  );
};

// 4 · La guerra empezó en febrero de 2026 y estaba en pausa desde abril
const Fechas: React.FC<P> = ({ w }) => {
  const items: [string, string, number, string, string][] = [
    ["FEB", "2026", w(1, "febrero"), "EMPIEZA", K.rojo],
    ["ABR", "2026", w(1, "abril"), "PAUSA", K.azul],
    ["ENE", "2027", w(1, "abril") + 16, "VUELVE", K.naranja],
  ];
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...items.map(([, , a]) => [a, "pop"] as [number, "pop"]), [w(1, "pausa"), "tic"]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={100} y={560} s={0.9} /><Nube x={700} y={640} s={0.7} vel={0.5} /><Montanas y={1350} /><Suelo y={1620} color="#d99a5c" /></Fondo>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 80, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", textShadow: `0 7px 0 ${T}`,
          scale: `${usePop(2)}` }}>LA GUERRA</div>
      </div>
      {items.map(([m, a, at, cartel, c], i) => (
        <div key={m}>
          <Pop at={at} x={200 + i * 340} y={930}><Calendario mes={m} dia={a} s={260} color={c} /></Pop>
          <Pop at={at + 6} x={200 + i * 340} y={1230}><Rotulo color={i === 1 ? "#bfe3ff" : "#ffd23c"} tam={50}>{cartel}</Rotulo></Pop>
          {i < 2 && <Flecha de={[310 + i * 340, 940]} a={[430 + i * 340, 940]} at={items[i + 1][2] - 8} dur={8} color="#fff" curva={-0.2} />}
        </div>
      ))}
    </>
  );
};

// 5 · una pelea entre vecinos con una tregua frágil
const Barrio: React.FC<{ susto?: number; brazo?: number; children?: React.ReactNode; salto?: number }> = ({ susto = 0, brazo = 0, children, salto = 0 }) => (
  <>
    <Fondo><Cielo tipo="dia" /><Nube x={60} y={540} /><Nube x={660} y={600} s={0.8} vel={0.5} /><Montanas y={1150} color="#a6d99a" /><Suelo y={1500} color="#7cc46f" /></Fondo>
    <Casa x={200} y={1500} s={1.15} techo={K.azul} />
    <Casa x={880} y={1500} s={1.15} techo={K.rojo} pared="#ffe9c9" espejo />
    <Cerca x={540} y={1520} ancho={200} alto={230} />
    {children}
    <Personaje x={330} y={1680} s={1.3} ropa={K.amarillo} gorro="pelo" gorroColor="#5b3a1e" expresion={susto ? "susto" : "serio"} brazo={brazo} salto={salto} semilla="v1" />
    <Personaje x={750} y={1680} s={1.3} ropa={K.morado} gorro="pelo" gorroColor="#2b2b2b" piel={K.piel2} expresion={susto ? "susto" : "serio"} brazo={brazo} salto={salto} semilla="v2" espejo />
  </>
);

const Vecinos: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [w(2, "fragil") - 2, w(2, "fragil") + 14], [0, 1], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(2, "vecinos"), "pop"], [w(2, "tregua"), "pop"], [w(2, "fragil"), "golpe", 0.5]]} />
      <Barrio>
        <Pop at={w(2, "tregua") - 4} x={540} y={1120}><CartelMadera texto="TREGUA" ancho={420} grieta={g} tam={84} /></Pop>
      </Barrio>
    </>
  );
};

// 6 · Ahora volvieron a volar las piedras
const Piedras: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const at = w(2, "piedras") - 14;
  const piedras = [0, 1, 2, 3, 4, 5].map((i) => {
    const de = i % 2 ? 1 : -1; // alterna lados: la misma cantidad de piedras en cada dirección
    const t0 = at + i * 5;
    const k = interpolate(f, [t0, t0 + 22], [0, 1], clamp);
    const x = 540 - de * 360 + de * 720 * k;
    const y = 1300 - Math.sin(Math.PI * k) * 360 - i * 12;
    return k > 0 && k < 1 ? <Piedra key={i} x={x} y={y} s={0.9} giro={f * 12 * de} /> : null;
  });
  const salto = Math.max(0, Math.sin((f - at) / 4)) * 30 * (f > at && f < dur ? 1 : 0);
  return (
    <>
      <Sfxs cues={[[at, "whoosh", 0.5], [at + 10, "tic"], [at + 20, "tic"], [at + 30, "tic"]]} />
      <Barrio susto={1} brazo={0.9} salto={salto}>
        <Pop at={0} x={540} y={1120}><CartelMadera texto="TREGUA" ancho={420} grieta={1} tam={84} /></Pop>
        {piedras}
      </Barrio>
      <Signo x={340} y={1120} at={at + 4} texto="!" tam={130} />
      <Signo x={740} y={1120} at={at + 8} texto="!" tam={130} />
    </>
  );
};

// ----- Declaraciones: mismo escenario, mismo tamaño de globo para cada lado -----
const GLOBO = { ancho: 480, alto: 340 };
const Podio: React.FC<{ lado: "izq" | "der"; pais: "USA" | "ISR" | "IRN"; nombre: string; corbata: string; cabeza?: number; brazo?: number; children: React.ReactNode; globoAt: number }> = ({
  lado, pais, nombre, corbata, cabeza = 0, brazo = 0, children, globoAt,
}) => {
  const xA = lado === "izq" ? 320 : 760;
  const xG = lado === "izq" ? 720 : 360;
  return (
    <>
      <Fondo><Cielo tipo="atardecer" /><Skyline y={1400} color="#5b3f7a" tipo={pais === "USA" ? "moderno" : "oriente"} /><Suelo y={1600} color="#6b4e8f" /></Fondo>
      <BanderaMastil pais={pais} x={lado === "izq" ? 40 : 870} y={1110} s={1.1} />
      <div style={{ position: "absolute", inset: 0, scale: "1.3", transformOrigin: `${xA}px 1600px` }}>
        <Personaje x={xA} y={1360} s={1.15} gorro="traje" gorroColor="#4a3a2a" ropa="#2f3650" corbata={corbata} expresion="serio" cabeza={cabeza} brazo={brazo} semilla={nombre} />
        <Atril x={xA} y={1250} nombre={nombre} pais={pais} s={1.0} />
      </div>
      <Globo x={xG} y={760} at={globoAt} cola={lado === "izq" ? "izq" : "der"} ancho={GLOBO.ancho} alto={GLOBO.alto}>{children}</Globo>
    </>
  );
};

const Icono: React.FC<{ at: number; texto: string; children: React.ReactNode }> = ({ at, texto, children }) => {
  const s = usePop(at);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, scale: `${s}`, opacity: s > 0.02 ? 1 : 0 }}>
      <div style={{ position: "relative", width: 170, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
      <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 34, color: T }}>{texto}</div>
    </div>
  );
};

// 7 · Trump dice…
const Trump: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const brazo = interpolate(f, [w(3, "atentados") - 6, w(3, "atentados") + 4], [0, 0.55], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(3, "dice"), "pop"], [w(3, "atentados"), "pop"], [w(3, "nuclear"), "pop"]]} />
      <Podio lado="izq" pais="USA" nombre="TRUMP" corbata={K.rojo} brazo={brazo} globoAt={w(3, "dice") - 2}>
        <Icono at={w(3, "atentados")} texto="ATENTADOS"><Diana s={150} /></Icono>
        <Icono at={w(3, "nuclear") - 4} texto="PROGRAMA NUCLEAR"><Atomo s={150} /></Icono>
      </Podio>
    </>
  );
};

// 8 · Israel también habla de frenar ese programa
const Israel: React.FC<P> = ({ w }) => (
  <>
    <Sfxs cues={[[2, "pop"], [w(3, "frenar"), "golpe", 0.4]]} />
    <Podio lado="izq" pais="ISR" nombre="ISRAEL" corbata={K.azul} globoAt={4}>
      <Icono at={6} texto="FRENAR EL PROGRAMA"><Atomo s={150} /><Tache at={w(3, "frenar")} s={170} /></Icono>
    </Podio>
  </>
);

// 9 · Irán lo niega: no busca una bomba atómica (mismo globo, mismo tamaño)
const IranNiega: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const n = w(4, "niega");
  const cabeza = f > n - 4 && f < n + 40 ? Math.sin((f - n) / 2.6) * 14 : 0;
  return (
    <>
      <Sfxs cues={[[2, "pop"], [n, "pop"], [w(4, "bomba"), "pop"], [w(4, "atomica") + 4, "golpe", 0.4]]} />
      <Podio lado="der" pais="IRN" nombre="IRÁN" corbata={K.verde} cabeza={cabeza} globoAt={n}>
        <Icono at={w(4, "bomba") - 4} texto="BOMBA ATÓMICA"><Bomba s={150} /><Tache at={w(4, "atomica")} s={170} tipo="x" /></Icono>
        <Icono at={n + 4} texto="LO NIEGA">
          <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 120, color: K.rojo, WebkitTextStroke: `6px ${T}`, paintOrder: "stroke" }}>NO</div>
        </Icono>
      </Podio>
    </>
  );
};

// 10 · y respondió con misiles y drones contra Israel y objetivos de EE. UU.
const Respuesta: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const aIsr = w(4, "Israel");
  const aUsa = w(4, "Estados");
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(4, "misiles"), "whoosh", 0.5], [aIsr, "pop"], [aUsa, "pop"], [w(4, "Medio"), "tic"]]} />
      <Fondo>
        <MapaPlano vista={{ centro: [45, 30.5], escala: VISTA.escala * interpolate(f, [0, dur], [1.02, 0.98], clamp) }} resaltar={[{ pais: "IRN", color: K.naranja }, { pais: "ISR", color: "#8fc8ff" }]}>
          {(p) => {
            const iran = p(53.5, 32.5), isr = p(35, 31.4), usa = p(50.6, 27.4);
            return (
              <>
                <NombreMapa x={iran[0]} y={iran[1] - 40} texto="IRÁN" tam={120} at={0} />
                <Flecha de={[iran[0] - 60, iran[1] + 10]} a={[isr[0] + 30, isr[1]]} at={aIsr - 10} dur={16} curva={0.22} />
                <Flecha de={[iran[0] - 20, iran[1] + 60]} a={[usa[0] + 10, usa[1] - 40]} at={aUsa - 10} dur={14} curva={-0.3} />
                <Pop at={aIsr} x={isr[0] - 10} y={isr[1] - 110}><Rotulo color="#bfe3ff" tam={44}>ISRAEL</Rotulo></Pop>
                <Pop at={aUsa} x={usa[0] - 40} y={usa[1] + 90}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 18, background: K.crema, border: `5px solid ${T}`, boxShadow: `0 6px 0 ${T}` }}>
                    <Banderita pais="USA" w={70} />
                    <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 36, color: T, lineHeight: 1 }}>OBJETIVOS<br />DE EE. UU.</div>
                  </div>
                </Pop>
              </>
            );
          }}
        </MapaPlano>
      </Fondo>
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        <IconoRotulo at={w(4, "misiles")} texto="MISILES"><Misil x={80} y={50} s={0.7} ang={180} /></IconoRotulo>
        <IconoRotulo at={w(4, "drones")} texto="DRONES"><Dron x={90} y={50} s={0.8} /></IconoRotulo>
      </div>
    </>
  );
};

// 11 · Según Irán, ya hay cerca de 100 muertos (sin imágenes de víctimas)
const Pizarron: React.FC<P> = ({ w }) => (
  <>
    <Sfxs cues={[[2, "pop"], [w(5, "100"), "golpe", 0.35], [w(5, "Segun"), "tic"]]} />
    <Fondo>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #6d7fa8, #58688f)" }} />
      <Suelo y={1540} color="#8a6a4a" />
    </Fondo>
    <Pop at={2} x={540} y={1100}>
      <Pizarra ancho={860} alto={560}>
        <Tiza at={w(5, "100") - 8} tam={110}>MUERTOS ≈ 100</Tiza>
        <div style={{ height: 6, width: 520, background: "#f4f1e6", opacity: 0.5, borderRadius: 3 }} />
        <Tiza at={w(5, "Segun") + 2} tam={70} color="#ffd9a0">SEGÚN IRÁN</Tiza>
      </Pizarra>
    </Pop>
  </>
);

// 12 · Trump: "el tiempo que sea necesario"
const Tiempo: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], [0.1, 0.9], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(5, "tiempo"), "tic"], [w(5, "necesario"), "ding", 0.5]]} />
      <Fondo>
        <MapaPlano vista={vistaZoom(f, dur, 1.1, 1.16)} resaltar={[{ pais: "IRN", color: K.naranja }]} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(30,20,60,.35)" }} />
      </Fondo>
      <Pop at={2} x={540} y={1060}><div style={{ rotate: `${Math.sin(f / 14) * 4}deg` }}><RelojArena s={300} k={k} /></div></Pop>
      <Pop at={w(5, "Trump")} x={540} y={1480}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 26px", borderRadius: 22, background: K.crema, border: `5px solid ${T}`, boxShadow: `0 7px 0 ${T}` }}>
          <Banderita pais="USA" w={74} />
          <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 42, color: T, lineHeight: 1.05 }}>TRUMP: “EL TIEMPO<br />QUE SEA NECESARIO”</div>
        </div>
      </Pop>
    </>
  );
};

// 13 · ¿Crees que esto se va a calmar?
const Pregunta: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sfxs cues={[[2, "pop"], [10, "pop"]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={80} y={560} /><Nube x={700} y={680} s={0.8} vel={0.5} /><Montanas y={1250} /><Suelo y={1560} color="#d99a5c" /></Fondo>
      <Personaje x={540} y={1720} s={2.2} expresion="duda" ropa={K.verde} gorroColor={K.azul} cabeza={Math.sin(f / 10) * 6} semilla="n1" />
      <Signo x={600} y={800} at={8} texto="?" tam={220} />
    </>
  );
};

// 14 · Cierre fijo (Rayo lo pone VideoV3 encima)
const Cierre3: React.FC<P> = ({ w }) => {
  const s = usePop(w(7, "tu"));
  const b = usePop(w(7, "leo"));
  return (
    <>
      <Sfxs cues={[[w(7, "tu"), "pop"], [w(7, "leo"), "pop"]]} />
      <Fondo><Cielo tipo="atardecer" sol /><Nube x={40} y={600} /><Nube x={720} y={720} s={0.8} vel={0.5} /><Montanas y={1400} /></Fondo>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: redonda, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: "#fff",
        WebkitTextStroke: `12px ${T}`, paintOrder: "stroke", textShadow: `0 8px 0 ${T}`, scale: `${s}` }}>
        ¿Y TÚ, QUÉ TAN<br /><span style={{ color: "#ffd23c" }}>CURIOSO</span> ERES?
      </div>
      <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center", scale: `${b}` }}>
        <Rotulo tam={48}>TE LEO EN LOS COMENTARIOS</Rotulo>
      </div>
    </>
  );
};
