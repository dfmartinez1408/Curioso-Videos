import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { Centro } from "../../base/VideoCN";
import { Burbuja, Calendario, Escudo } from "../../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import { Cierre, type WF } from "../Catatumbo";
import { CifraRebote, Kinetica } from "../../v2/Texto";
import { Carro3D, Documento3D, Escena3D, Moto3D, Sello3D } from "../../v2/Tres";
import { LineasV2 } from "../../v2/VideoV2";

export const meta = { tag: "Circular 13 de 2026", titulo: "SOAT 2027", subtitulo: "Ya es oficial: cuánto pagas", tema: "noticia" as const, grado: "economia" as const, expresion: "normal" as const };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.13), rgba(255,255,255,.03))";
const sombra = "0 30px 60px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.35)";
const VERDE = "#1a9e60";

// Cifras oficiales (Circular 13 de 2026, Superfinanciera). Los contadores terminan EXACTAMENTE en estos valores.
const MOTO = 364700;
const MOTO_SUBE = 21400;
const CARRO = 462600;

export const SoatOficialV2: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <LineasV2 t={t} escenas={[
      { nodo: <Oficial w={w(0)} /> },
      { nodo: <Circular w={w(1)} /> },
      { nodo: <Subidas w={w(2)} />, fuga: true },
      { nodo: <Precio w={w(3)} /> },
      { nodo: <Moto w={w(4)} /> },
      { nodo: <Carro w={w(5)} /> },
      { nodo: <Topes w={w(6)} />, fuga: true },
      { nodo: <Pregunta w={w(7)} /> },
      { nodo: <Cierre w={w(8)} />, trans: "fade" },
    ]} />
  );
};

const Titulo: React.FC<{ at?: number; top?: number; children: React.ReactNode; tam?: number; color?: string }> = ({ at = 2, top = 350, children, tam = 88, color }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center" }}><Kinetica at={at} tam={tam} color={color}>{children}</Kinetica></div>
);

const Ficha: React.FC<{ at: number; children: React.ReactNode; color?: string; tam?: number }> = ({ at, children, color = C.oro, tam = 52 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ padding: "8px 26px", borderRadius: 40, background: `${color}22`, border: `3px solid ${color}`, fontFamily: bebas, fontSize: tam, color,
      scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: sombra, whiteSpace: "nowrap" }}>{children}</div>
  );
};

const Oficial: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ya = w("oficial");
  const y = interpolate(f, [ya - 12, ya, ya + 4, ya + 20], [2.6, -1.16, -1.16, 2.8], { ...clamp, easing: suave });
  const golpe = interpolate(f, [ya, ya + 2, ya + 10], [0, 1, 0], clamp);
  const moto = w("motos");
  const mx = interpolate(f, [moto - 10, moto + 8], [3.5, 1.15], { ...clamp, easing: suave });
  return (
    <>
      <Sfxs cues={[[30, "pop"], [ya - 20, "subida", 0.6], [ya, "golpe"], [moto - 10, "whoosh", 0.6], [w("mas"), "ding", 0.6]]} />
      <Titulo at={30} top={345}>SOAT 2027: <span style={{ color: C.oro }}>YA ES OFICIAL</span></Titulo>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${golpe * 6}px` }}>
        <Escena3D top={430} alto={560} claves={[{ f: 0, pos: [0.6, 4.2, 4.4], mira: [0.3, -1.1, 0.1] }, { f: ya, pos: [0.2, 3.4, 3.8], mira: [0.4, -1.1, 0.1] }, { f: 150, pos: [-0.3, 3.0, 3.9], mira: [0.5, -1.0, 0.1] }]}>
          <Documento3D encabezado="Póliza SOAT" titulo="TARIFAS 2027" sello={{ texto: "OFICIAL", color: VERDE }} sellado={f >= ya}
            position={[-0.55, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0.08]} escala={0.9} />
          <Sello3D color={VERDE} position={[-0.55, y, 0.55]} rotation={[0, 0.2, 0]} />
          {f >= moto - 11 && <Moto3D position={[mx, -1.18 + 0.32 * 0.7, 0.4]} rotation={[0, -0.5, 0]} escala={0.7} giro={-f / 3} />}
        </Escena3D>
      </div>
      <div style={{ position: "absolute", top: 990, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Kinetica at={moto} tam={84}>LAS MOTOS <span style={{ color: C.rojo }}>PAGAN MÁS</span></Kinetica>
      </div>
    </>
  );
};

const Circular: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("30"), "pop"], [w("Circular"), "pop"], [w("primero"), "tic"], [w("iguales"), "ding", 0.6]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ scale: `${salta(f, 4, FPS, 11)}`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.55))" }}><Calendario mes="DIC 2026" dia="30" s={170} /></div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
          <Kinetica at={w("Superfinanciera")} tam={70} color={C.gris}>SUPERFINANCIERA</Kinetica>
          <Kinetica at={w("Circular")} tam={96}>CIRCULAR <span style={{ color: C.oro }}>13</span></Kinetica>
          <Kinetica at={w("2026")} tam={60} color={C.gris}>DE 2026</Kinetica>
        </div>
      </div>
      {/* documento que se desliza */}
      <div style={{ width: 620, padding: "26px 34px", borderRadius: 22, background: "#f4efe4", boxShadow: `${sombra}, 16px 16px 0 rgba(0,0,0,.25)`, rotate: `${-2 + Math.sin(f / 40)}deg`,
        opacity: entra(f, w("Circular")), translate: `0px ${(1 - entra(f, w("Circular"))) * 80}px` }}>
        <div style={{ fontFamily: bebas, fontSize: 44, color: C.tinta }}>TARIFAS SOAT 2027</div>
        {[0.9, 0.75, 0.85, 0.6].map((k, i) => <div key={i} style={{ height: 12, width: `${k * 100}%`, marginTop: 14, borderRadius: 6, background: "#c9c2b2" }} />)}
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        <Ficha at={w("rigen")}>RIGE DESDE EL 1 DE ENERO</Ficha>
      </div>
      <Ficha at={w("iguales")} color="#3ecf8e">✓ IGUALES A LA PROPUESTA</Ficha>
    </Centro>
  );
};

const Subidas: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a = w("630"), b = w("345");
  const cols: { at: number; n: string; cat: string; ej: string; v: number; h: number; color: string }[] = [
    { at: 2, n: "14", cat: "CATEGORÍAS", ej: "Motos, taxis…", v: 6.3, h: 330, color: C.rojo },
    { at: w("otras"), n: "23", cat: "CATEGORÍAS", ej: "Las demás (promedio)", v: 3.45, h: 180, color: C.oro },
  ];
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w("motos"), "tic"], [w("taxis"), "tic"], [a, "ding", 0.6], [w("otras"), "pop"], [b, "ding", 0.6]]} />
      <Titulo at={2}>¿CUÁNTO SUBE?</Titulo>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 70 }}>
        {cols.map((c, i) => {
          const at = i ? b : a;
          const k = interpolate(f, [at - 10, at + 10], [0, 1], { ...clamp, easing: suave });
          return (
            <div key={i} style={{ width: 380, height: 620, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 10, opacity: entra(f, c.at) }}>
              <CifraRebote hasta={c.v} dec={2} at={at - 8} dur={16} prefijo="+" sufijo=" %" tam={100} color={c.color} />
              <div style={{ position: "relative", width: 190, height: c.h * k, borderRadius: "12px 12px 0 0", background: `linear-gradient(90deg, ${c.color}, ${c.color}cc 70%, #00000066)`,
                boxShadow: `18px 18px 0 rgba(0,0,0,.35), ${sombra}` }}>
                <div style={{ position: "absolute", top: -14, left: 7, right: -7, height: 14, background: c.color, filter: "brightness(1.3)", transform: "skewX(-45deg)", opacity: k > 0.02 ? 1 : 0 }} />
              </div>
              <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", lineHeight: 0.9 }}>{c.n}</div>
              <div style={{ fontFamily: bebas, fontSize: 44, color: C.gris }}>{c.cat}</div>
              <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 28, color: C.gris }}>{c.ej}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

/** Etiqueta de precio con volumen, colgando y balanceándose. */
const Etiqueta: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 11);
  return (
    <div style={{ transformOrigin: "50% 0%", rotate: `${Math.sin(f / 14) * 5 * s}deg`, scale: `${s}`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 4, height: 60, background: "#ffffff88" }} />
      <div style={{ position: "relative", padding: "26px 46px 26px 70px", background: `linear-gradient(160deg, #ffe08a, ${C.oro})`, clipPath: "polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)",
        fontFamily: bebas, fontSize: 80, color: C.tinta, filter: "drop-shadow(14px 14px 0 rgba(0,0,0,.35))" }}>
        <div style={{ position: "absolute", left: 30, top: "50%", width: 22, height: 22, marginTop: -11, borderRadius: 11, background: "#0b1224" }} />
        {children}
      </div>
    </div>
  );
};

const Precio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={34}>
      <Sfxs cues={[[2, "pop"], [w("precio"), "pop"], [w("ADRES"), "tic"], [w("RUNT"), "tic"]]} />
      <Kinetica at={2} tam={80} color={C.gris}>EJEMPLOS</Kinetica>
      <Etiqueta at={w("precio") - 2}>PRECIO MÁXIMO</Etiqueta>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris, opacity: entra(f, w("contribucion")) }}>ya incluye la contribución a</div>
      <div style={{ display: "flex", gap: 22 }}>
        <Ficha at={w("ADRES")} tam={64}>ADRES</Ficha>
        <Ficha at={w("RUNT")} tam={64}>RUNT</Ficha>
      </div>
    </Centro>
  );
};

const Moto: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("364700");
  const mas = w("21400");
  return (
    <>
      <Sfxs cues={[[2, "whoosh", 0.5], [w("100"), "tic"], [w("200"), "tic"], [at - 18, "subida", 0.5], [at + 20, "ding", 0.8], [mas, "pop"]]} />
      <Titulo at={2}>MOTO DE 100 A 200 C. C.</Titulo>
      <Escena3D top={440} alto={440} piso={-0.6} claves={[{ f: 0, pos: [2.6, 1.0, 3.6], mira: [0, 0.1, 0] }, { f: 300, pos: [-2.2, 1.2, 3.4], mira: [0, 0.1, 0] }]}>
        <Moto3D position={[interpolate(f, [0, 16], [-3, 0], { ...clamp, easing: suave }), -0.6 + 0.384, 0]} rotation={[0, 0, 0]} escala={1.2} giro={-Math.max(0, 16 - f) / 2} />
      </Escena3D>
      <div style={{ position: "absolute", top: 870, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <Kinetica at={w("hasta")} tam={70} color={C.gris}>HASTA</Kinetica>
          <CifraRebote hasta={MOTO} at={at - 4} dur={24} prefijo="$" tam={170} color={C.oro} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: entra(f, mas - 4) }}>
          <CifraRebote hasta={MOTO_SUBE} at={mas - 4} dur={16} prefijo="+$" tam={80} color={C.rojo} />
          <span style={{ fontFamily: bebas, fontSize: 56, color: C.gris }}>VS. 2026</span>
        </div>
      </div>
    </>
  );
};

const Carro: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("462600");
  return (
    <>
      <Sfxs cues={[[2, "whoosh", 0.5], [w("1500"), "tic"], [w("10"), "tic"], [at - 18, "subida", 0.5], [at + 20, "ding", 0.8]]} />
      <Titulo at={2}>CARRO FAMILIAR</Titulo>
      <Escena3D top={430} alto={400} piso={-0.6} claves={[{ f: 0, pos: [-2.8, 1.3, 3.8], mira: [0, 0.2, 0] }, { f: 260, pos: [2.4, 1.5, 3.6], mira: [0, 0.2, 0] }]}>
        <Carro3D position={[interpolate(f, [0, 16], [3.5, 0], { ...clamp, easing: suave }), -0.6 + 0.3, 0]} rotation={[0, Math.PI, 0]} giro={-Math.max(0, 16 - f) / 2} />
      </Escena3D>
      <div style={{ position: "absolute", top: 830, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 18 }}>
          <Ficha at={w("1500")}>MENOS DE 1.500 C. C.</Ficha>
          <Ficha at={w("10")}>MENOS DE 10 AÑOS</Ficha>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <Kinetica at={w("hasta")} tam={70} color={C.gris}>HASTA</Kinetica>
          <CifraRebote hasta={CARRO} at={at - 4} dur={24} prefijo="$" tam={170} color={C.oro} />
        </div>
      </div>
    </>
  );
};

const Topes: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const n = w("Ninguna");
  return (
    <Centro gap={34}>
      <Sfxs cues={[[2, "pop"], [w("topes"), "golpe", 0.5], [n, "pop"]]} />
      <Kinetica at={2} tam={120}><span style={{ color: C.oro }}>OJO:</span> SON TOPES</Kinetica>
      <div style={{ scale: `${salta(f, w("topes") - 2, FPS, 11)}`, translate: `0px ${Math.sin(f / 10) * 8}px`, filter: `drop-shadow(0 30px 40px rgba(0,0,0,.55)) drop-shadow(0 0 30px ${VERDE}66)` }}>
        <Escudo s={260} c={VERDE} letra="✓" />
      </div>
      <div style={{ padding: "18px 34px", borderRadius: 24, background: vidrio, border: "3px solid #ffffff44", boxShadow: sombra, textAlign: "center",
        opacity: entra(f, n), translate: `0px ${(1 - entra(f, n)) * 40}px` }}>
        <div style={{ fontFamily: bebas, fontSize: 66, color: "#fff" }}>NINGUNA ASEGURADORA</div>
        <div style={{ fontFamily: bebas, fontSize: 66, color: C.oro, opacity: entra(f, w("cobrar")) }}>TE PUEDE COBRAR MÁS</div>
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <Kinetica at={2} tam={120}>¿CUÁNDO VENCE <span style={{ color: C.oro }}>TU SOAT?</span></Kinetica>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ scale: `${salta(f, 4, FPS, 11)}`, rotate: `${Math.sin(f / 10) * 4}deg`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.5))" }}><Calendario mes="¿MES?" dia="?" s={220} /></div>
        <div style={{ scale: `${salta(f, 8, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 90}px` }}><Burbuja s={130} /></div>
      </div>
    </Centro>
  );
};
