import { CameraMotionBlur } from "@remotion/motion-blur";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../../base/Sfx";
import { Centro } from "../../base/VideoCN";
import { Alerta, Banco, Billete, Burbuja, Calendario } from "../../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../../base/estilo";
import { enLinea, type Tiempos } from "../../base/tipos";
import { Cierre, type WF } from "../Catatumbo";
import { CifraRebote, Kinetica, formato } from "../../v2/Texto";
import { Documento3D, Escena3D, Moneda3D, Sello3D } from "../../v2/Tres";
import { LineasV2 } from "../../v2/VideoV2";

export const meta = { tag: "DIAN · 2027", titulo: "UVT 2027", subtitulo: "El número que cambia tus cuentas", tema: "noticia" as const, grado: "economia" as const, expresion: "sonriente" as const };

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.13), rgba(255,255,255,.03))";
const sombra = "0 30px 60px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.35)";

// Cifras oficiales (Resolución 000045 del 23-12-2026). Los contadores terminan EXACTAMENTE en estos valores.
const UVT_2027 = 55673;
const UVT_2026 = 52374;
const MULTA = 556730;        // 10 UVT
const CUATRO_X_MIL = 19485550; // 350 UVT

export const Uvt2027V2: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <LineasV2 t={t} escenas={[
      { nodo: <Enero w={w(0)} /> },
      { nodo: <QueEs w={w(1)} />, fuga: true },
      { nodo: <Resolucion w={w(2)} /> },
      { nodo: <Multa w={w(3)} /> },
      { nodo: <CuatroXMil w={w(4)} /> },
      { nodo: <Renta w={w(5)} />, fuga: true },
      { nodo: <Cuando w={w(6)} /> },
      { nodo: <Pregunta w={w(7)} /> },
      { nodo: <Cierre w={w(8)} />, trans: "fade" },
    ]} />
  );
};

/** Título de sección con número dorado. */
const Titulo: React.FC<{ at?: number; top?: number; children: React.ReactNode; tam?: number }> = ({ at = 2, top = 350, children, tam = 88 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center" }}><Kinetica at={at} tam={tam}>{children}</Kinetica></div>
);

const Equivale: React.FC<{ at: number; texto: string }> = ({ at, texto }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ padding: "8px 28px", borderRadius: 40, background: `${C.oro}22`, border: `3px solid ${C.oro}`, fontFamily: bebas, fontSize: 56, color: C.oro,
      scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: sombra }}>{texto}</div>
  );
};

const Enero: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const giro = interpolate(f, [w("enero") - 6, w("enero") + 6], [0, -180], { ...clamp, easing: suave });
  const uvt = w("UVT");
  return (
    <>
      <Sfxs cues={[[30, "pop"], [w("enero") - 6, "whoosh", 0.5], [w("numero"), "tic"], [w("DIAN"), "tic"], [uvt, "ding", 0.6]]} />
      <Titulo at={30} top={345}>DESDE EL 1 DE ENERO</Titulo>
      <div style={{ position: "absolute", top: 470, left: 120, width: 300, height: 320 }}><CameraMotionBlur shutterAngle={180} samples={6}>
        <div style={{ position: "absolute", inset: 0, perspective: 900, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "absolute", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.6))" }}><Calendario mes="ENE 2027" dia="1" s={260} /></div>
          <div style={{ position: "absolute", transformOrigin: "50% 0%", transform: `rotateX(${giro}deg)`, backfaceVisibility: "hidden", opacity: giro > -90 ? 1 : 0 }}>
            <Calendario mes="DIC 2026" dia="31" s={260} />
          </div>
        </div>
      </CameraMotionBlur></div>
      <Escena3D top={430} alto={460} piso={-1.0} claves={[{ f: 0, pos: [0, 0.6, 5.2], mira: [1.3, 0, 0] }, { f: 150, pos: [0.4, 0.9, 4.6], mira: [1.3, 0, 0] }]}>
        <Moneda3D position={[1.5, 0.1, 0]} r={1.05} rotation={[Math.PI / 2, f / 22, 0]} />
      </Escena3D>
      <div style={{ position: "absolute", top: 560, left: 420, width: 320, textAlign: "center", fontFamily: bebas, fontSize: 130, color: C.tinta,
        opacity: entra(f, 34), textShadow: "0 2px 0 #ffe9a8", translate: `${Math.sin(f / 22) * 4}px 0px` }}>UVT</div>
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Kinetica at={uvt} tam={110} color={C.oro} brillo={`${C.oro}88`}>LA UVT 2027</Kinetica>
      </div>
    </>
  );
};

const QueEs: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cifra = w("55673");
  const fase = interpolate(f, [w("2027") - 8, w("2027") + 4], [0, 1], { ...clamp, easing: suave });
  const chips: [string, number][] = [["MULTAS", w("multas")], ["TOPES", w("topes")], ["IMPUESTOS", w("impuestos")]];
  return (
    <>
      <Sfxs cues={[[2, "pop"], ...chips.map(([, a]) => [a, "tic"] as [number, "tic"]), [cifra - 20, "subida", 0.6], [cifra + 22, "ding", 0.8]]} />
      {/* fase 1: qué es */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - fase, translate: `0px ${-fase * 60}px` }}>
        <Titulo>¿QUÉ ES LA UVT?</Titulo>
        <div style={{ position: "absolute", top: 480, left: 0, right: 0, textAlign: "center", fontFamily: inter, fontWeight: 800, fontSize: 40, color: C.gris, opacity: entra(f, 6) }}>
          La unidad que usa la DIAN para fijar…
        </div>
        {/* regla con divisiones en perspectiva */}
        <div style={{ position: "absolute", top: 580, left: 140, width: 800, height: 110, perspective: 700 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 14, background: `linear-gradient(180deg, #ffe08a, ${C.oro})`, boxShadow: sombra,
            transform: `rotateX(28deg) rotateZ(${-3 + Math.sin(f / 30) * 1.5}deg)`, overflow: "hidden", scale: `${interpolate(f, [6, 20], [0, 1], { ...clamp, easing: suave })} 1`, transformOrigin: "0% 50%" }}>
            {Array.from({ length: 41 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: 10 + i * 19.5, top: 0, width: 3, height: i % 5 ? 30 : 56, background: C.tinta }} />
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22 }}>
          {chips.map(([n, a]) => {
            const s = salta(f, a, FPS, 12);
            return <div key={n} style={{ padding: "12px 30px", borderRadius: 22, background: vidrio, border: "3px solid #ffffff44", fontFamily: bebas, fontSize: 64, color: "#fff",
              scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: sombra }}>{n}</div>;
          })}
        </div>
      </div>
      {/* fase 2: la cifra */}
      <div style={{ position: "absolute", inset: 0, opacity: fase }}>
        <Titulo at={w("2027") - 4} tam={80}>UVT 2027</Titulo>
        <Escena3D top={440} alto={360} piso={-0.9} claves={[{ f: 0, pos: [2.2, 1.8, 5], mira: [0, -0.4, 0] }, { f: 240, pos: [-1.6, 1.6, 4.6], mira: [0, -0.4, 0] }]}>
          {Array.from({ length: 9 }, (_, i) => {
            const at = cifra - 10 + i * 3;
            const y = interpolate(f, [at, at + 10], [3.4, -0.9 + 0.045 + (i % 5) * 0.09], { ...clamp, easing: suave });
            const x = i < 5 ? -0.55 : 0.55;
            return f >= at - 1 ? <Moneda3D key={i} position={[x, y, 0]} rotation={[0, i * 0.8, 0]} r={0.5} /> : null;
          })}
        </Escena3D>
        <div style={{ position: "absolute", top: 790, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <CifraRebote hasta={UVT_2027} at={cifra - 4} dur={24} prefijo="$" tam={210} color={C.oro} />
        </div>
        <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center", fontFamily: bebas, fontSize: 56, color: C.gris, opacity: entra(f, w("pesos", 0)) }}>PESOS</div>
      </div>
    </>
  );
};

const Resolucion: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ya = w("confirmo") + 8;
  const y = interpolate(f, [ya - 12, ya, ya + 4, ya + 20], [2.6, -1.16, -1.16, 2.8], { ...clamp, easing: suave });
  const sube = w("sube");
  const k = interpolate(f, [sube, sube + 20], [0, 1], { ...clamp, easing: suave });
  return (
    <>
      <Sfxs cues={[[2, "pop"], [ya, "golpe"], [w("23"), "pop"], [sube, "subida", 0.5], [w("630"), "ding", 0.6], [w("52374"), "pop"]]} />
      <Escena3D top={320} alto={430} claves={[{ f: 0, pos: [0.8, 4.4, 4.2], mira: [0, -1.2, 0.1] }, { f: 200, pos: [-0.4, 3.4, 3.2], mira: [0, -1.2, 0.1] }]}>
        <Documento3D encabezado="DIAN" titulo="RESOLUCIÓN 000045" sello={{ texto: "UVT $55.673", color: "#1f6fd1" }} sellado={f >= ya}
          position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, -0.05]} />
        <Sello3D color="#1f6fd1" position={[0, y, 0.62]} rotation={[0, 0.2, 0]} />
      </Escena3D>
      <div style={{ position: "absolute", top: 740, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <div style={{ scale: `${salta(f, w("23"), FPS, 11)}` }}><Calendario mes="DIC 2026" dia="23" s={120} /></div>
        <Kinetica at={w("Resolucion")} tam={60} color={C.gris}>RESOLUCIÓN 000045</Kinetica>
      </div>
      {/* barras con profundidad 2026 vs 2027 */}
      <div style={{ position: "absolute", top: 890, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 60, opacity: entra(f, sube - 4) }}>
        {[["2026", UVT_2026, w("52374"), "#7f8fb3"], ["2027", UVT_2027, sube, C.oro]].map(([a, v, at, c]) => {
          const h = 60 + 90 * ((v as number) - 48000) / (UVT_2027 - 48000) * interpolate(f, [at as number, (at as number) + 14], [0, 1], { ...clamp, easing: suave });
          return (
            <div key={a as string} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontFamily: bebas, fontSize: 46, color: "#fff", opacity: entra(f, at as number) }}>${formato(v as number, 0)}</div>
              <div style={{ width: 150, height: h, borderRadius: "10px 10px 0 0", background: `linear-gradient(90deg, ${c}, ${c}cc 70%, #00000055)`,
                boxShadow: `14px 14px 0 rgba(0,0,0,.35), ${sombra}` }} />
              <div style={{ fontFamily: bebas, fontSize: 40, color: C.gris }}>{a}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", top: 40, left: "calc(50% + 210px)", scale: `${k}` }}>
          <CifraRebote hasta={6.3} dec={2} at={w("630")} dur={14} prefijo="+" sufijo=" %" tam={64} color="#3ecf8e" />
        </div>
      </div>
    </>
  );
};

const Multa: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("556730");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("multa"), "golpe", 0.5], [at + 22, "ding", 0.7], [at + 30, "pop"]]} />
      <Kinetica at={2} tam={100}>¿QUÉ CAMBIA?</Kinetica>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ scale: `${salta(f, 8, FPS, 11)}`, rotate: `${Math.sin(f / 9) * 6}deg`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.55))" }}><Alerta s={170} c={C.rojo} /></div>
        <Kinetica at={10} tam={80}>MULTA MÍNIMA DIAN</Kinetica>
      </div>
      <CifraRebote hasta={MULTA} at={at - 2} dur={24} prefijo="$" tam={190} color={C.oro} />
      <Equivale at={at + 30} texto="= 10 UVT" />
    </Centro>
  );
};

const CuatroXMil: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("19");
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("4"), "tic"], [at, "subida", 0.4], [w("550") + 4, "ding", 0.7], [w("mes"), "pop"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ scale: `${salta(f, 2, FPS, 11)}`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.55))" }}><Banco s={170} /></div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <Kinetica at={2} tam={92} color={C.oro}>4 POR MIL</Kinetica>
          <Kinetica at={6} tam={64}>CUENTA EXENTA</Kinetica>
        </div>
      </div>
      <div style={{ position: "relative", width: 700, height: 130 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 200 + i * 110, top: 10 - i * 8, opacity: entra(f, at + i * 4), rotate: `${-8 + i * 8}deg`,
            translate: `0px ${(1 - entra(f, at + i * 4)) * -60 + Math.sin(f / 12 + i) * 5}px`, filter: "drop-shadow(0 18px 20px rgba(0,0,0,.5))" }}><Billete s={150} giro={0} /></div>
        ))}
      </div>
      <Kinetica at={w("libre")} tam={60} color={C.gris}>LIBRE HASTA</Kinetica>
      <CifraRebote hasta={CUATRO_X_MIL} at={at} dur={Math.max(20, w("550") - at)} prefijo="$" tam={150} color={C.oro} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Kinetica at={w("mes")} tam={64}>AL MES</Kinetica>
        <Equivale at={w("mes") + 8} texto="= 350 UVT" />
      </div>
    </Centro>
  );
};

const Renta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const uvt = w("1040");
  const mill = w("579");
  return (
    <>
      <Sfxs cues={[[2, "pop"], [w("ley"), "tic"], [w("baja"), "whoosh", 0.4], [uvt, "pop"], [mill - 16, "subida", 0.5], [mill + 16, "ding", 0.8]]} />
      <Titulo at={2}>OJO CON LA RENTA</Titulo>
      <Escena3D top={440} alto={380} claves={[{ f: 0, pos: [-0.6, 4.4, 4.0], mira: [0, -1.2, 0.1] }, { f: 380, pos: [0.6, 3.6, 3.4], mira: [0, -1.2, 0.1] }]}>
        <Documento3D encabezado="DIAN" titulo="DECLARACIÓN DE RENTA" position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0.08]} />
      </Escena3D>
      <div style={{ position: "absolute", top: 470, left: 60, opacity: entra(f, w("ley")), padding: "6px 18px", borderRadius: 14, background: "rgba(8,12,28,.8)", border: "2px solid #ffffff44",
        fontFamily: inter, fontWeight: 800, fontSize: 26, color: C.gris }}>Ley 2646 de 2026</div>
      <div style={{ position: "absolute", top: 820, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Kinetica at={w("baja")} tam={64} color={C.gris}>TOPE PARA DECLARAR:</Kinetica>
          <CifraRebote hasta={1040} at={uvt - 2} dur={16} sufijo=" UVT" tam={96} color="#fff" />
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, opacity: entra(f, mill - 6) }}>
          <span style={{ fontFamily: bebas, fontSize: 80, color: C.oro }}>≈</span>
          <CifraRebote hasta={57.9} dec={1} at={mill - 4} dur={20} prefijo="$" sufijo=" MILLONES" tam={110} color={C.oro} />
        </div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris, opacity: entra(f, w("ingresos")) }}>de ingresos en el año</div>
      </div>
    </>
  );
};

const Cuando: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a = w("2027"), b = w("2028");
  const k = interpolate(f, [a + 4, b], [0, 1], { ...clamp, easing: suave });
  return (
    <Centro gap={40}>
      <Sfxs cues={[[2, "pop"], [a, "pop"], [b, "ding", 0.6]]} />
      <Kinetica at={2} tam={110} color={C.oro}>OJO</Kinetica>
      <div style={{ position: "relative", width: 860, height: 230 }}>
        <div style={{ position: "absolute", top: 104, left: 130, width: 600, height: 10, borderRadius: 5, background: "#ffffff22" }} />
        <div style={{ position: "absolute", top: 104, left: 130, width: 600 * k, height: 10, borderRadius: 5, background: C.oro, boxShadow: `0 0 20px ${C.oro}` }} />
        {[["GANAS", "2027", a, 0], ["DECLARAS", "2028", b, 1]].map(([t1, y, at, i]) => {
          const s = salta(f, at as number, FPS, 12);
          return (
            <div key={y as string} style={{ position: "absolute", top: 0, [i ? "right" : "left"]: 0, width: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ fontFamily: bebas, fontSize: 48, color: C.gris, opacity: entra(f, at as number) }}>{t1}</div>
              <div style={{ width: 200, height: 110, borderRadius: 26, background: i ? `linear-gradient(160deg, #ffe08a, ${C.oro})` : vidrio, border: `3px solid ${C.oro}`,
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: bebas, fontSize: 84, color: i ? C.tinta : "#fff", scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: sombra }}>{y}</div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: "14px 28px", borderRadius: 20, background: "rgba(8,12,28,.75)", border: "2px solid #ffffff33", fontFamily: inter, fontWeight: 800, fontSize: 30, color: C.gris,
        textAlign: "center", opacity: entra(f, b + 10) }}>
        Hay otros topes: patrimonio, consumos y consignaciones
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={36}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <Kinetica at={2} tam={130}>¿TÚ DECLARAS <span style={{ color: C.oro }}>RENTA?</span></Kinetica>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ scale: `${salta(f, 4, FPS, 11)}`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.5))" }}><Banco s={180} /></div>
        <div style={{ scale: `${salta(f, 8, FPS, 10)}`, translate: `0px ${Math.sin(f / 8) * 8 - 80}px` }}><Burbuja s={130} /></div>
      </div>
    </Centro>
  );
};
