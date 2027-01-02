import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { FPS } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import {
  BilleteGen, Billetera, cifra3, Calculadora, Calendario, Camion, Carrito, Cielo, Contador3, Estacion, FlechaArriba, K, LetreroPrecio, MapaPlano, MonedaPastel,
  Montanas, NombreMapa, Nube, Personaje, Pin, Pizarra, Pop, SelloCaucho, Signo, SkylineBogota, Suelo, Surtidor, T, redonda, usePop, type Vista,
} from "../../v3/Caricatura";
import { Planos } from "../../v3/VideoV3";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type W = (linea: number, palabra: string, n?: number) => number;
type P = { w: W; dur: number };

// Cifras oficiales (MinEnergía / MinHacienda, 31-12-2026). Todos los contadores terminan EXACTAMENTE aquí.
const SUBE = 1770, PCT_GAS = 10.8, ACPM = 329, PCT_ACPM = 2.8, BOG_ANTES = 16331, BOG_AHORA = 18101, PROMEDIO = 17426, IMPUESTOS = 1639, RESTO = SUBE - IMPUESTOS, TANQUEADA = 17700;

const Fondo: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", inset: -80 }}><div style={{ position: "absolute", inset: 80 }}>{children}</div></div>;

const Rotulo: React.FC<{ children: React.ReactNode; color?: string; tam?: number }> = ({ children, color = "#ffd23c", tam = 50 }) => (
  <div style={{ padding: "8px 24px", borderRadius: 18, background: color, border: `5px solid ${T}`, boxShadow: `0 7px 0 ${T}`, fontFamily: redonda, fontWeight: 700, fontSize: tam, color: T, whiteSpace: "nowrap", textAlign: "center", lineHeight: 1.1 }}>{children}</div>
);

/** Don Tanqueo: conductor genérico inventado (gorra, camisa de cuadros, bigote). No se parece a nadie real. */
const DonTanqueo: React.FC<{ x: number; y: number; s?: number; expresion?: "preocupado" | "susto" | "serio" | "duda" | "neutro"; brazo?: number; salto?: number; cabeza?: number; sinGorra?: boolean; espejo?: boolean }> = (p) => (
  <Personaje {...p} piel={K.piel2} ropa="#d9453a" cuadros="#7a1f1a" gorro="gorra" gorroColor={K.azul} bigote semilla="dt" />
);

export const GasolinaV3: React.FC<{ t: Tiempos }> = ({ t }) => {
  const A = (li: number, p: string, n = 0) => Math.round((t.lineas[li].inicio + enLinea(t.lineas[li], p, n)) * FPS);
  const L = (li: number) => Math.round(t.lineas[li].inicio * FPS);
  const total = Math.ceil(t.duracion * FPS);
  const cortes = [
    0, A(0, "Y") - 4, L(1), A(1, "el", 1) - 4, A(1, "ACPM") - 4, L(2), A(2, "a") - 3, A(2, "Y") - 4,
    L(3), A(3, "De") - 4, A(3, "IVA") - 4, L(4), L(5), A(5, "pagas") - 4, L(6), L(7),
  ];
  const escenas = [Subio, Impuestos, Enero, Corriente, Acpm, Bogota, BogotaSube, Mapa13, PorQue, Pastel, Iva, Resto, Tanquea, Cuenta, Pregunta, Cierre3];
  return (
    <Planos total={total} planos={escenas.map((E, i) => {
      const desde = cortes[i];
      const dur = (cortes[i + 1] ?? total) - desde;
      const w: W = (li, p, n = 0) => A(li, p, n) - desde;
      return { desde, nodo: <E w={w} dur={dur} />, trans: i === escenas.length - 1 ? "fade" : undefined };
    })} />
  );
};

const Dia: React.FC<{ suelo?: string }> = ({ suelo = "#b9c2cf" }) => (
  <Fondo><Cielo tipo="dia" /><Nube x={60} y={520} /><Nube x={680} y={640} s={0.8} vel={0.5} /><Montanas y={1180} color="#8fcf8a" /><Suelo y={1560} color={suelo} /></Fondo>
);

// 1 · La gasolina subió 1.770 pesos por galón
const Subio: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w(0, "1770");
  const brinco = at + 22;
  const salto = f >= brinco ? Math.max(0, Math.sin(((f - brinco) / 18) * Math.PI)) * 90 * (f < brinco + 18 ? 1 : 0) : 0;
  const gy = interpolate(f, [brinco, brinco + 30], [0, -520], clamp);
  const gr = interpolate(f, [brinco, brinco + 30], [0, 300], clamp);
  return (
    <>
      <Sfxs cues={[[4, "pop"], [at - 6, "subida", 0.5], [at + 20, "ding", 0.8], [brinco, "golpe", 0.5]]} />
      <Dia />
      <Estacion y={1560} />
      <Surtidor x={540} y={1580} s={1.2} color={K.rojo} rotulo="GASOLINA">
        <Contador3 hasta={SUBE} at={at - 4} dur={24} prefijo="+$" tam={62} color="#ff6b5a" borde={false} />
        <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 30, color: "#ff6b5a" }}>/ GALÓN</div>
      </Surtidor>
      <DonTanqueo x={200} y={1660} s={1.4} expresion={f >= brinco ? "susto" : "neutro"} salto={salto} sinGorra={f >= brinco} brazo={f >= brinco ? 1 : 0} />
      {f >= brinco && (
        <svg width={170} height={100} viewBox="30 10 170 90" style={{ position: "absolute", left: 180, top: 1040 + gy, rotate: `${gr}deg` }}>
          <path d="M40 74 Q42 22 100 24 Q158 22 160 74 Z" fill={K.azul} stroke={T} strokeWidth={5} />
          <path d="M140 66 Q186 62 196 76 Q176 82 140 78 Z" fill={K.azul} stroke={T} strokeWidth={5} />
        </svg>
      )}
      <Signo x={330} y={1020} at={brinco + 4} texto="!" tam={170} color={K.rojo} />
    </>
  );
};

// 2 · Y la mayor parte son impuestos
const Impuestos: React.FC<P> = ({ w }) => {
  const at = w(0, "impuestos") - 6;
  const s = usePop(at);
  return (
    <>
      <Sfxs cues={[[2, "whoosh", 0.4], [at, "pop"], [at + 4, "golpe", 0.4]]} />
      <Dia />
      <Surtidor x={320} y={1800} s={1.8} color={K.rojo} rotulo="GASOLINA">
        <Contador3 hasta={SUBE} at={-30} dur={1} prefijo="+$" tam={62} color="#ff6b5a" borde={false} />
      </Surtidor>
      <div style={{ position: "absolute", left: 770, top: 900, translate: "-50% -50%", scale: `${s}`, opacity: s > 0.02 ? 1 : 0, transformOrigin: "0% 50%" }}>
        <svg width={420} height={420} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
          <path d="M60 60 Q40 40 70 30 L90 44 L110 30 L130 44 Q160 40 140 60 Q190 100 180 150 Q170 196 100 196 Q30 196 20 150 Q10 100 60 60 Z" fill="#e7c77b" stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <path d="M60 60 Q100 74 140 60" stroke={T} strokeWidth={6} fill="none" />
          <path d="M120 100 Q170 110 176 150 Q166 190 110 194 Z" fill="#000" opacity=".1" />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center" }}><Rotulo color={K.rojo} tam={56}>IMPUESTOS</Rotulo></div>
      </div>
      <DonTanqueo x={640} y={1720} s={0.9} expresion="duda" />
      <Signo x={640} y={1340} at={at + 6} texto="?" tam={120} />
    </>
  );
};

// 3 · Desde el primero de enero
const Enero: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w(1, "primero") - 4;
  const g = interpolate(f, [at, at + 12], [0, -180], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [at, "whoosh", 0.5], [at + 12, "pop"]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={120} y={560} /><Nube x={700} y={700} s={0.7} vel={0.5} /><Montanas y={1350} /><Suelo y={1620} color="#d99a5c" /></Fondo>
      <Pop at={2} x={540} y={1060}>
        <div style={{ position: "relative", width: 420, height: 440, perspective: 1000 }}>
          <div style={{ position: "absolute", inset: 0 }}><Calendario mes="ENE 2027" dia="1" s={420} color={K.naranja} /></div>
          <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 0%", transform: `rotateX(${g}deg)`, backfaceVisibility: "hidden", opacity: g > -90 ? 1 : 0 }}>
            <Calendario mes="DIC 2026" dia="31" s={420} color={K.azul} />
          </div>
        </div>
      </Pop>
      <DonTanqueo x={170} y={1720} s={0.95} expresion="neutro" />
    </>
  );
};

// 4 · el galón de gasolina corriente sube 10,8 %
const Corriente: React.FC<P> = ({ w }) => {
  const at = w(1, "108");
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(1, "sube") - 2, "subida", 0.5], [at + 14, "ding", 0.7]]} />
      <Dia />
      <Surtidor x={360} y={1620} s={1.35} color={K.verde} rotulo="CORRIENTE" />
      <Pop at={w(1, "sube") - 4} x={800} y={1050}><FlechaArriba s={1.6} /></Pop>
      <div style={{ position: "absolute", top: 1330, left: 560, width: 480, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Pop at={w(1, "gasolina") - 2} x={240} y={0} origen="50% 50%"><Rotulo tam={46}>GASOLINA</Rotulo></Pop>
        <div style={{ marginTop: 50 }}><Contador3 hasta={PCT_GAS} dec={1} at={at - 6} dur={16} prefijo="+" sufijo=" %" tam={130} color="#ff6b5a" /></div>
      </div>
    </>
  );
};

// 5 · El ACPM sube 329 pesos, un 2,8 % (la flecha más chica muestra la diferencia)
const Acpm: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w(1, "329");
  const x = interpolate(f, [0, 18], [1300, 740], clamp);
  return (
    <>
      <Sfxs cues={[[2, "whoosh", 0.5], [w(1, "ACPM"), "pop"], [at + 14, "pop"], [w(1, "28") + 14, "ding", 0.6]]} />
      <Dia />
      {/* gasolina: se queda con su cifra, a la izquierda */}
      <Surtidor x={200} y={1480} s={0.85} color={K.verde} rotulo="CORRIENTE" />
      <div style={{ position: "absolute", left: 330, top: 820 }}><FlechaArriba s={1.0} /></div>
      <div style={{ position: "absolute", left: 60, top: 1500, width: 380, textAlign: "center" }}>
        <Contador3 hasta={PCT_GAS} dec={1} at={-30} dur={1} prefijo="+" sufijo=" %" tam={80} color="#ff6b5a" />
      </div>
      {/* ACPM */}
      <Surtidor x={620} y={1480} s={0.85} color={K.amarillo} rotulo="ACPM" />
      <Pop at={w(1, "sube", 1) - 2} x={800} y={1060}><FlechaArriba s={0.42} color={K.naranja} /></Pop>
      <Camion x={x + 120} y={1700} s={0.75} color={K.azul} giro={-f * 6} />
      <div style={{ position: "absolute", left: 460, top: 1500, width: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Contador3 hasta={ACPM} at={at - 6} dur={14} prefijo="+$" tam={80} color="#ffd23c" />
        <Contador3 hasta={PCT_ACPM} dec={1} at={w(1, "28") - 6} dur={14} prefijo="(+" sufijo=" %)" tam={58} color="#ffd23c" />
      </div>
    </>
  );
};

// 6 · En Bogotá, la gasolina pasó de 16.331…
const Bogota: React.FC<P> = ({ w }) => (
  <>
    <Sfxs cues={[[2, "pop"], [w(2, "16331") + 10, "pop"]]} />
    <Fondo><Cielo tipo="atardecer" /><Nube x={80} y={520} s={0.9} /><SkylineBogota y={1500} /><Suelo y={1560} color="#9aa3b5" /></Fondo>
    <Pop at={2} x={600} y={1090} origen="50% 100%"><div style={{ position: "relative", width: 0, height: 0 }}><LetreroPrecio x={0} y={0} titulo="BOGOTÁ · GALÓN" antes={`$${cifra3(BOG_ANTES)}`} /></div></Pop>
    <div style={{ position: "absolute", left: 860, top: 1000, translate: "-50% 0" }}>
      <Pop at={w(2, "16331") - 4} x={0} y={0}><Rotulo tam={42} color="#bfe3ff">ANTES</Rotulo></Pop>
    </div>
    <DonTanqueo x={200} y={1720} s={1.0} expresion="neutro" />
  </>
);

// 7 · …a 18.101 pesos por galón
const BogotaSube: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const flip = w(2, "18101") - 4;
  return (
    <>
      <Sfxs cues={[[flip, "whoosh", 0.5], [flip + 10, "golpe", 0.5], [flip + 18, "ding", 0.6]]} />
      <Fondo><Cielo tipo="atardecer" /><SkylineBogota y={1600} /><Suelo y={1660} color="#9aa3b5" /></Fondo>
      <div style={{ position: "absolute", left: 0, top: 0, scale: "1.25", transformOrigin: "660px 900px", width: 1080, height: 1920 }}>
        <LetreroPrecio x={660} y={1140} titulo="BOGOTÁ · GALÓN" antes={`$${cifra3(BOG_ANTES)}`} despues={`$${cifra3(BOG_AHORA)}`} flip={flip} />
      </div>
      <DonTanqueo x={220} y={1760} s={1.35} expresion={f >= flip + 8 ? "susto" : "preocupado"} brazo={f >= flip + 8 ? 1 : 0} salto={f >= flip + 8 && f < flip + 20 ? 30 : 0} />
      <div style={{ position: "absolute", top: 1480, left: 420, right: 20, display: "flex", justifyContent: "center" }}>
        <Pop at={flip + 14} x={320} y={0} origen="50% 50%"><Rotulo tam={54}>$16.331 → $18.101</Rotulo></Pop>
      </div>
      <Signo x={260} y={1180} at={flip + 10} texto="!" tam={140} color={K.rojo} />
    </>
  );
};

// 8 · promedio de las 13 ciudades principales: 17.426
const CIUDADES: [number, number][] = [
  [-74.08, 4.61], [-75.57, 6.25], [-76.52, 3.45], [-74.8, 10.96], [-75.51, 10.39], [-73.12, 7.12], [-72.5, 7.89],
  [-75.69, 4.81], [-75.5, 5.07], [-75.23, 4.44], [-73.63, 4.14], [-77.28, 1.21], [-75.28, 2.93],
];
const VISTA_COL: Vista = { centro: [-74.2, 5.6], escala: 3900 };
const Mapa13: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const p0 = w(2, "13") - 12;
  const cuenta = w(2, "ciudades");
  const fin = w(2, "17426") + 2;
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...CIUDADES.map((_, i) => [p0 + i * 3, "tic", 0.4] as [number, "tic", number]), [fin, "ding", 0.8]]} />
      <Fondo>
        <MapaPlano geo="colombia" vista={{ ...VISTA_COL, escala: VISTA_COL.escala * interpolate(f, [0, dur], [1, 1.05], clamp) }} resaltar={[{ pais: "COL", color: K.naranja }]}>
          {(p) => {
            const c = p(-73.0, 3.2);
            return (
              <>
                <NombreMapa x={c[0]} y={c[1]} texto="COLOMBIA" tam={120} at={0} />
                {CIUDADES.map(([lon, lat], i) => { const q = p(lon, lat); return <Pin key={i} x={q[0]} y={q[1]} at={p0 + i * 3} s={0.9} />; })}
              </>
            );
          }}
        </MapaPlano>
      </Fondo>
      <Pop at={cuenta - 6} x={540} y={1560} origen="50% 50%">
        <Pizarra ancho={760} alto={330}>
          <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 50, color: "#f4f1e6" }}>PROMEDIO 13 CIUDADES</div>
          <Contador3 hasta={PROMEDIO} at={cuenta} dur={Math.max(12, fin - cuenta)} desde={15000} prefijo="$" tam={110} color="#ffd9a0" borde={false} />
        </Pizarra>
      </Pop>
    </>
  );
};

// 9 · ¿Por qué tanto?
const PorQue: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sfxs cues={[[2, "pop"], [8, "pop"], [14, "pop"]]} />
      <Fondo><Cielo tipo="dia" /><Nube x={100} y={560} /><Suelo y={1700} color="#b9c2cf" /></Fondo>
      <DonTanqueo x={540} y={1900} s={2.6} expresion="duda" brazo={0.85} cabeza={Math.sin(f / 9) * 5} />
      <Signo x={240} y={760} at={6} texto="?" tam={220} />
      <Signo x={850} y={700} at={12} texto="?" tam={260} />
      <Pop at={4} x={540} y={600} origen="50% 50%"><Rotulo tam={70}>¿POR QUÉ?</Rotulo></Pop>
    </>
  );
};

// 10 · De los 1.770 pesos, 1.639 son impuestos de la Ley de Rescate
const Pastel: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const corte = w(3, "1639") - 4;
  const k = interpolate(f, [corte, corte + 14], [0, 1], clamp);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [corte, "golpe", 0.5], [corte + 18, "ding", 0.6], [w(3, "Ley"), "pop"]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={80} y={540} s={0.8} /><Suelo y={1700} color="#d99a5c" /></Fondo>
      <div style={{ position: "absolute", top: 480, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Contador3 hasta={SUBE} at={w(3, "1770") - 6} dur={12} prefijo="$" sufijo=" DE ALZA" tam={84} color="#fff" />
      </div>
      <Pop at={2} x={540} y={1060} origen="50% 50%"><MonedaPastel s={1.15} parte={IMPUESTOS / SUBE} k={k} /></Pop>
      <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <Pop at={corte + 4} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 22px", borderRadius: 20, background: K.rojo, border: `5px solid ${T}`, boxShadow: `0 7px 0 ${T}` }}>
            <span style={{ fontFamily: redonda, fontWeight: 700, fontSize: 44, color: "#fff" }}>IMPUESTOS</span>
            <Contador3 hasta={IMPUESTOS} at={corte + 4} dur={14} prefijo="$" tam={60} color="#fff" borde={false} />
          </div>
        </Pop>
        <Pop at={corte + 14} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}>
          <div style={{ padding: "10px 22px", borderRadius: 20, background: K.amarillo, border: `5px solid ${T}`, boxShadow: `0 7px 0 ${T}`, fontFamily: redonda, fontWeight: 700, fontSize: 44, color: T }}>OTROS ${RESTO}</div>
        </Pop>
      </div>
      <div style={{ position: "absolute", top: 1520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Pop at={w(3, "Ley") - 2} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}><Rotulo tam={44} color={K.crema}>LEY DE RESCATE</Rotulo></Pop>
      </div>
    </>
  );
};

// 11 · El IVA sobre el ingreso al productor pasó del 5 al 19 %
const Iva: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const g1 = w(3, "5"), g2 = w(3, "19");
  const tacha = interpolate(f, [g2 - 2, g2 + 6], [0, 1], clamp);
  const sello = f < g2 - 12 ? g1 : g2;
  return (
    <>
      <Sfxs cues={[[2, "pop"], [g1, "golpe", 0.5], [g2, "golpe", 0.8], [g2 + 6, "ding", 0.6]]} />
      <Fondo><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #6d7fa8, #58688f)" }} /><Suelo y={1640} color="#8a6a4a" /></Fondo>
      <div style={{ position: "absolute", left: 140, top: 820, width: 800, height: 760, background: "#fffdf6", border: `5px solid ${T}`, borderRadius: 20, boxShadow: `14px 16px 0 rgba(0,0,0,.25)`, rotate: "-2deg" }}>
        <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 90, color: T, textAlign: "center", marginTop: 30 }}>IVA</div>
        <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 38, color: "#6b7186", textAlign: "center" }}>sobre el ingreso al productor</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ height: 12, width: `${70 - i * 12}%`, margin: "24px auto 0", borderRadius: 6, background: "#e3dccb" }} />)}
        <div style={{ position: "absolute", left: 90, top: 380, fontFamily: redonda, fontWeight: 700, fontSize: 130, color: "#d9453a", opacity: f >= g1 ? 0.85 : 0, rotate: "-10deg",
          border: "8px solid #d9453a", borderRadius: 18, padding: "0 20px" }}>5 %
          <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: T, transformOrigin: "0 50%", scale: `${tacha} 1`, rotate: "-12deg" }} />
        </div>
        <div style={{ position: "absolute", right: 60, top: 350, fontFamily: redonda, fontWeight: 700, fontSize: 180, color: "#d9453a", opacity: f >= g2 ? 1 : 0, rotate: "8deg",
          border: "10px solid #d9453a", borderRadius: 22, padding: "0 24px", scale: `${f >= g2 ? 1 + 0.2 * Math.max(0, 1 - (f - g2) / 8) : 1}` }}>19 %</div>
      </div>
      <div style={{ position: "absolute", left: sello === g1 ? 190 : 620, top: 740 }}><SelloCaucho golpe={sello} s={sello === g1 ? 1 : 1.3} /></div>
      <div style={{ position: "absolute", top: 1640, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Pop at={g2 + 6} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}><Rotulo tam={56}>IVA: 5 % → 19 %</Rotulo></Pop>
      </div>
    </>
  );
};

// 12 · El resto es la actualización anual de costos como el transporte
const Resto: React.FC<P> = ({ w, dur }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, dur + 10], [-300, 1200]);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w(4, "anual"), "pop"], [w(4, "transporte"), "pop"]]} />
      <Fondo><Cielo tipo="dia" /><Nube x={60} y={520} /><Nube x={640} y={620} s={0.8} vel={0.6} /><Montanas y={1100} color="#8fcf8a" /><Suelo y={1500} color="#7cc46f" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1540, height: 140, background: "#555c6e", borderTop: `5px solid ${T}`, borderBottom: `5px solid ${T}` }}>
          {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", top: 62, left: ((i * 160 - f * 8) % 1280 + 1280) % 1280 - 100, width: 90, height: 14, borderRadius: 7, background: "#fff" }} />)}
        </div>
      </Fondo>
      <Camion x={x} y={1650} s={1.0} tanque color={K.rojo} giro={f * 8} />
      <Pop at={w(4, "anual") - 4} x={860} y={880}><Calendario mes="CADA" dia="AÑO" s={230} color={K.verde} /></Pop>
      <div style={{ position: "absolute", top: 1200, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Pop at={w(4, "resto")} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}><Rotulo tam={52}>${RESTO} · COSTOS Y TRANSPORTE</Rotulo></Pop>
      </div>
    </>
  );
};

// 13 · Haz la cuenta: si tanqueas 10 galones…
const Tanquea: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w(5, "tanqueas");
  const n = Math.max(0, Math.min(10, Math.floor((f - at) / 3) + 1));
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...Array.from({ length: 10 }, (_, i) => [at + i * 3, "tic", 0.3] as [number, "tic", number]), [w(5, "10"), "ding", 0.6]]} />
      <Dia />
      <Estacion y={1560} />
      <Surtidor x={880} y={1580} s={1.0} color={K.verde} rotulo="CORRIENTE" />
      <Carrito x={470} y={1640} s={1.35} />
      <DonTanqueo x={760} y={1700} s={1.0} expresion="neutro" brazo={0.35} />
      <div style={{ position: "absolute", left: 140, top: 840, width: 640, padding: 20, borderRadius: 26, background: K.crema, border: `5px solid ${T}`, boxShadow: `0 8px 0 ${T}` }}>
        <div style={{ fontFamily: redonda, fontWeight: 700, fontSize: 40, color: T, textAlign: "center" }}>TANQUE</div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 10 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} style={{ width: 44, height: 90, borderRadius: 10, border: `4px solid ${T}`, background: i < n ? (i < 7 ? K.verde : K.amarillo) : "#d8dce6", scale: i === n - 1 ? "1.12" : "1" }} />
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1100, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Pop at={w(5, "10") - 2} x={0} y={0} origen="50% 50%" style={{ position: "relative", left: 0, top: 0, translate: "0 0" }}><Rotulo tam={64}>10 GALONES</Rotulo></Pop>
      </div>
    </>
  );
};

// 14 · …pagas 17.700 pesos más cada vez
const Cuenta: React.FC<P> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w(5, "17700");
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...[0, 1, 2, 3, 4].map((i) => [4 + i * 4, "tic", 0.3] as [number, "tic", number]), [at + 16, "ding", 0.8]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={80} y={520} s={0.8} /><Suelo y={1700} color="#d99a5c" /></Fondo>
      <Pop at={2} x={260} y={1560}><Billetera s={1.1} abierta={interpolate(f, [0, 10], [0, 1], clamp)} /></Pop>
      {[0, 1, 2, 3, 4].map((i) => {
        const t0 = 4 + i * 4;
        const k = interpolate(f, [t0, t0 + 18], [0, 1], clamp);
        if (k <= 0 || k >= 1) return null;
        const x = 260 + k * 420, y = 1460 - Math.sin(Math.PI * k) * 300 - k * 350;
        return <div key={i} style={{ position: "absolute", left: x - 85, top: y - 45 }}><BilleteGen s={0.9} giro={k * 200 + i * 30} /></div>;
      })}
      <Pop at={4} x={720} y={1020} origen="50% 50%">
        <Calculadora s={0.95}>
          <Contador3 hasta={TANQUEADA} at={at - 6} dur={22} prefijo="+$" tam={84} color="#1d3b22" borde={false} />
        </Calculadora>
      </Pop>
      <div style={{ position: "absolute", top: 1380, left: 380, right: 20, display: "flex", justifyContent: "center" }}>
        <Pop at={at + 18} x={340} y={0} origen="50% 50%"><Rotulo tam={50}>POR TANQUEADA</Rotulo></Pop>
      </div>
    </>
  );
};

// 15 · ¿Cada cuánto tanqueas?
const Pregunta: React.FC<P> = () => {
  const s = usePop(6);
  return (
    <>
      <Sfxs cues={[[2, "pop"], [6, "pop"]]} />
      <Fondo><Cielo tipo="atardecer" /><Nube x={80} y={560} /><Montanas y={1300} /><Suelo y={1640} color="#d99a5c" /></Fondo>
      <DonTanqueo x={380} y={1860} s={2.0} expresion="neutro" brazo={0.5} />
      <div style={{ position: "absolute", left: 590, top: 620, width: 420, height: 380, scale: `${s}`, opacity: s > 0.02 ? 1 : 0, transformOrigin: "20% 100%" }}>
        <svg width={420} height={380} viewBox="0 0 420 380" style={{ position: "absolute", inset: 0 }}>
          <path d="M80 300 L40 372 L140 300 Z" fill="#fff" stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <rect x="6" y="6" width="408" height="300" rx="60" fill="#fff" stroke={T} strokeWidth={5} />
          <path d="M84 298 L136 298" stroke="#fff" strokeWidth={10} />
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, width: 420, height: 300 }}>
          <div style={{ position: "absolute", left: 40, top: 20, width: 200, height: 260, scale: "0.5", transformOrigin: "0 0" }}>
            <Surtidor x={160} y={520} s={1} color={K.verde} />
          </div>
          <div style={{ position: "absolute", right: 40, top: 30, fontFamily: redonda, fontWeight: 700, fontSize: 200, color: K.amarillo, WebkitTextStroke: `8px ${T}`, paintOrder: "stroke", lineHeight: 1 }}>?</div>
        </div>
      </div>
    </>
  );
};

// 16 · Cierre fijo (Rayo lo pone VideoV3 encima)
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
