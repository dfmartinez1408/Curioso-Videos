import { interpolate, useCurrentFrame } from "remotion";
import { Mapa, type Caja } from "../base/Mapa";
import { Centro, Linea } from "../base/VideoCN";
import {
  Avion, Bandera, Burbuja, Columnas, Contador, Documento, Embajada, Estetoscopio, Maleta, Marca, Mazo, Pasaporte,
  Persona, Reloj, Rotulo, Sello, Tarjeta,
} from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta, suave } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";

export const meta = { tag: "Noticia explicada", titulo: "COLOMBIA ROMPE RELACIONES", subtitulo: "Con Cuba y Nicaragua", tema: "noticia" as const };

const BOG: [number, number] = [-74.08, 4.71];
const HAB: [number, number] = [-82.38, 23.13];
const MGA: [number, number] = [-86.27, 12.13];
const SAI: [number, number] = [-81.7, 12.55];

const COL: Caja = [[-79.5, -1.5], [-67.5, 12.5]];
const CARIBE: Caja = [[-90, 3.5], [-68, 27.5]];
const PLEITO: Caja = [[-87.8, 9.8], [-79.0, 15.6]];

/** Píldora de texto sobre el mapa (fecha, cargo, titular). */
const Pildora: React.FC<{ at: number; top: number; children: React.ReactNode; color?: string; hasta?: number }> = ({
  at, top, children, color = C.oro, hasta,
}) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 13) * (hasta ? 1 - entra(f, hasta, 8) : 1);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(8,12,28,0.9)", border: `4px solid ${color}`,
        borderRadius: 999, padding: "10px 34px", fontFamily: inter, fontWeight: 800, fontSize: 38, letterSpacing: 2, color: "#fff",
        boxShadow: `0 12px 40px rgba(0,0,0,.5), 0 0 30px ${color}44`, whiteSpace: "nowrap" }}>
        {children}
      </div>
    </div>
  );
};

export const Relaciones: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number, p: string, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const W = (i: number): WF["w"] => (p, n) => w(i, p, n);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={W(0)} /></Linea>

      {/* 1 · El anuncio: Bogotá corta los lazos con La Habana y Managua */}
      <Linea t={t} i={1}>
        <Mapa
          geo="caribe"
          camaras={[{ f: 0, caja: COL }, { f: 8, caja: COL }, { f: w(1, "anunció"), caja: CARIBE }]}
          tenir={[{ pais: "CUB", at: w(1, "ruptura") + 4, color: C.rojo }, { pais: "NIC", at: w(1, "ruptura") + 4, color: C.rojo }]}
          puntos={[
            { nombre: "Bogotá", lon: BOG[0], lat: BOG[1], at: 4 },
            { nombre: "La Habana", lon: HAB[0], lat: HAB[1], at: w(1, "anunció") + 4 },
            { nombre: "Managua", lon: MGA[0], lat: MGA[1], at: w(1, "anunció") + 10, lado: "izq" },
          ]}
          enlaces={[
            { de: BOG, a: HAB, at: w(1, "anunció") + 6, dur: 14, rompe: w(1, "ruptura") },
            { de: BOG, a: MGA, at: w(1, "anunció") + 12, dur: 14, rompe: w(1, "ruptura") + 5, curva: -0.25 },
          ]}
          etiquetas={[
            { texto: "MAR CARIBE", lon: -73.2, lat: 16.0, at: w(1, "anunció"), tam: 52, color: C.cielo },
            { texto: "CUBA", lon: -78.6, lat: 20.0, at: w(1, "ruptura") + 6, tam: 60, color: "#ff9aa3" },
            { texto: "NICARAGUA", lon: -84.9, lat: 14.7, at: w(1, "ruptura") + 10, tam: 52, color: "#ff9aa3" },
          ]}
        />
        <Pildora at={w(1, "lunes")} top={360} hasta={w(1, "presidente") - 4}>LUNES 14 DE DICIEMBRE</Pildora>
        <Pildora at={w(1, "presidente")} top={360} color={C.cielo} hasta={w(1, "ruptura") + 6}>PRESIDENTE · ABELARDO DE LA ESPRIELLA</Pildora>
        <Pildora at={w(1, "ruptura") + 10} top={360} color={C.rojo}>RUPTURA FORMAL</Pildora>
      </Linea>

      <Linea t={t} i={2}><Plazo w={W(2)} /></Linea>
      <Linea t={t} i={3}><Embajadas w={W(3)} /></Linea>
      <Linea t={t} i={4}><Argumento w={W(4)} /></Linea>
      <Linea t={t} i={5}><QueSignifica w={W(5)} /></Linea>
      <Linea t={t} i={6}><Viajar w={W(6)} /></Linea>
      <Linea t={t} i={7}><Consulares w={W(7)} /></Linea>

      {/* 8 · El viejo pleito con Nicaragua por el mar de San Andrés */}
      <Linea t={t} i={8}>
        <Mapa
          geo="caribe"
          camaras={[{ f: 0, caja: CARIBE }, { f: w(8, "Nicaragua") - 4, caja: CARIBE }, { f: w(8, "pleito") + 6, caja: PLEITO }]}
          tenir={[{ pais: "NIC", at: w(8, "Nicaragua"), color: C.rojo }]}
          zonas={[{ lon: SAI[0] + 0.3, lat: SAI[1] + 0.5, km: 150, at: w(8, "mar"), color: C.oro }]}
          puntos={[
            { nombre: "Managua", lon: MGA[0], lat: MGA[1], at: w(8, "Nicaragua") + 6, lado: "izq" },
            { nombre: "San Andrés", lon: SAI[0], lat: SAI[1], at: w(8, "San") },
          ]}
          etiquetas={[
            { texto: "NICARAGUA", lon: -85.3, lat: 13.3, at: w(8, "Nicaragua") + 10, tam: 60, color: "#ff9aa3" },
            { texto: "MAR EN DISPUTA", lon: -80.9, lat: 14.6, at: w(8, "mar") + 6, tam: 54, color: C.oro },
          ]}
          enlaces={[{ de: MGA, a: SAI, at: w(8, "pleito"), dur: 16, color: C.oro, curva: 0.3 }]}
        />
        <Haya at={w(8, "Haya")} />
      </Linea>

      <Linea t={t} i={9} hasta={10}><Cierre w={W(9)} /></Linea>
    </>
  );
};

/** 0 · Tres banderas unidas por lazos que se rompen; luego la pregunta. */
const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const rompe = Math.max(w("rompió"), 52);
  const preg = w("Qué");
  const sube = interpolate(f, [preg - 6, preg + 8], [0, 1], { ...clamp, easing: suave });
  const lazo = (x1: number, y1: number, x2: number, y2: number, d: number) => {
    const roto = f >= rompe + d;
    const g = roto ? interpolate(f, [rompe + d, rompe + d + 10], [0, 0.16], { ...clamp, easing: suave }) : 0;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const seg = (u0: number, u1: number) => `M${x1 + (x2 - x1) * u0},${y1 + (y2 - y1) * u0} L${x1 + (x2 - x1) * u1},${y1 + (y2 - y1) * u1}`;
    const col = roto ? C.rojo : C.oro;
    const k = roto ? salta(f, rompe + d, FPS, 9) : 0;
    return (
      <g>
        {[seg(0, 0.5 - g), seg(0.5 + g, 1)].map((p, i) => (
          <g key={i}>
            <path d={p} stroke={col} strokeWidth={18} strokeOpacity={0.3} strokeLinecap="round" filter="url(#bl)" />
            <path d={p} stroke={col} strokeWidth={8} strokeLinecap="round" strokeDasharray={roto ? "16 12" : undefined} />
          </g>
        ))}
        <g transform={`translate(${mx},${my}) scale(${k})`}>
          <circle r={34} fill={C.rojo} stroke="#fff" strokeWidth={6} />
          <path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>
    );
  };
  const aparece = (d: number) => salta(f, 40 + d, FPS, 12);
  const pos = { COL: [540, 470], CUB: [270, 800], NIC: [810, 800] } as const;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, scale: `${1 - sube * 0.2}`, transformOrigin: "540px 380px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <defs><filter id="bl"><feGaussianBlur stdDeviation="8" /></filter></defs>
          {f > 46 && lazo(pos.COL[0], pos.COL[1] + 60, pos.CUB[0], pos.CUB[1] - 60, 0)}
          {f > 46 && lazo(pos.COL[0], pos.COL[1] + 60, pos.NIC[0], pos.NIC[1] - 60, 5)}
        </svg>
        {(["COL", "CUB", "NIC"] as const).map((p, i) => {
          const s = aparece(i * 4);
          const sacude = p !== "COL" && f > rompe ? Math.sin((f - rompe) * 2.2) * 10 * Math.max(0, 1 - (f - rompe) / 14) : 0;
          return (
            <div key={p} style={{ position: "absolute", left: pos[p][0], top: pos[p][1], translate: `calc(-50% + ${sacude}px) -50%`,
              scale: `${s}`, opacity: Math.min(1, s * 2), textAlign: "center" }}>
              <Bandera pais={p} s={p === "COL" ? 280 : 240} f={f} />
              <div style={{ fontFamily: bebas, fontSize: 60, color: "#fff", marginTop: 4, letterSpacing: 3 }}>
                {{ COL: "COLOMBIA", CUB: "CUBA", NIC: "NICARAGUA" }[p]}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 860, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {["¿QUÉ SIGNIFICA?", "¿QUÉ CAMBIA PARA TI?"].map((x, i) => {
          const s = salta(f, i === 0 ? preg : w("Qué", 1), FPS, 12);
          return (
            <div key={x} style={{ scale: `${s}`, opacity: Math.min(1, s * 2), fontFamily: bebas, fontSize: 92, color: i ? C.oro : "#fff",
              background: "rgba(8,12,28,0.85)", border: `4px solid ${i ? C.oro : "#ffffff55"}`, borderRadius: 24, padding: "0 36px" }}>{x}</div>
          );
        })}
      </div>
    </>
  );
};

/** 2 · 24 horas para que salgan los diplomáticos. */
const Plazo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [w("veinticuatro"), w("salir") + 20], [0, 1], { ...clamp, easing: suave });
  const sal = w("diplomáticos");
  return (
    <Centro gap={40}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ scale: `${salta(f, 2, FPS, 12)}` }}><Reloj s={300} v={v} /></div>
        <div>
          <Contador hasta={24} at={w("veinticuatro")} dur={16} color={C.rojo} tam={250} />
          <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 0.8, color: "#fff", opacity: entra(f, w("horas")) }}>HORAS</div>
        </div>
      </div>
      <div style={{ position: "relative", width: 920, height: 220, overflow: "hidden" }}>
        {[0, 1, 2].map((i) => {
          const x = interpolate(f, [sal + i * 5, sal + i * 5 + 50], [-200, 1100], { ...clamp, easing: suave });
          return (
            <div key={i} style={{ position: "absolute", left: x - i * 180, bottom: 0, display: "flex", alignItems: "flex-end", gap: 2 }}>
              <Persona s={130} /><Maleta s={90} />
            </div>
          );
        })}
        <div style={{ position: "absolute", right: 0, top: 0, fontFamily: inter, fontWeight: 900, fontSize: 40, color: C.oro,
          opacity: entra(f, sal), border: `4px solid ${C.oro}`, borderRadius: 14, padding: "4px 18px" }}>SALIDA →</div>
      </div>
      <Rotulo at={w("diplomáticos")} tam={42}>DIPLOMÁTICOS DE CUBA Y NICARAGUA</Rotulo>
    </Centro>
  );
};

/** 3 · Cierre de las embajadas colombianas en La Habana y Managua. */
const Embajadas: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const col = (ciudad: string, pais: "CUB" | "NIC", at: number, sello: number, d: number) => {
    const s = salta(f, at, FPS, 13);
    return (
      <div style={{ position: "relative", width: 440, padding: "30px 0 40px", borderRadius: 34, textAlign: "center",
        background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", border: `4px solid ${f > sello ? C.rojo : "#ffffff33"}`,
        scale: `${s}`, opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * 80}px`,
        filter: f > sello ? `grayscale(${entra(f, sello, 12) * 0.6})` : undefined }}>
        <Embajada s={250} pais="COL" />
        <div style={{ fontFamily: bebas, fontSize: 84, color: "#fff", lineHeight: 1 }}>{ciudad}</div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}><Bandera pais={pais} s={90} f={f + d} /></div>
        <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: "0.72" }}><Sello at={sello} texto="CERRADA" giro={-12} /></div>
        </div>
      </div>
    );
  };
  return (
    <Centro gap={34}>
      <Rotulo at={2} color={C.oro}>EMBAJADAS DE COLOMBIA</Rotulo>
      <div style={{ display: "flex", gap: 40 }}>
        {col("LA HABANA", "CUB", 6, w("Habana"), 0)}
        {col("MANAGUA", "NIC", 14, w("Managua"), 20)}
      </div>
    </Centro>
  );
};

/** 4 · El argumento del gobierno y contra quién va la decisión. */
const Argumento: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const cambio = w("aclaró");
  const fuera = entra(f, cambio - 6, 8);
  const tarjeta = (titulo: string, icono: React.ReactNode, at: number, si: boolean, marca: number) => {
    const s = salta(f, at, FPS, 13);
    const col = f >= marca ? (si ? C.verde : C.rojo) : "#ffffff33";
    return (
      <div style={{ width: 430, padding: "34px 0", borderRadius: 34, textAlign: "center", border: `4px solid ${col}`,
        background: "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))",
        scale: `${s}`, opacity: Math.min(1, s * 2), boxShadow: f >= marca ? `0 0 50px ${col}44` : undefined }}>
        <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>{icono}</div>
        <div style={{ fontFamily: bebas, fontSize: 86, color: "#fff" }}>{titulo}</div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}><Marca si={si} at={marca} s={110} /></div>
      </div>
    );
  };
  return (
    <>
      <div style={{ opacity: 1 - fuera }}>
        <Centro>
          <Documento at={w("argumento")} encabezado="El argumento del gobierno" titulo="«REGÍMENES AUTORITARIOS»"
            texto="Así describe el presidente a los gobiernos de Cuba y Nicaragua." sello="RUPTURA" selloAt={w("autoritarios")} />
        </Centro>
      </div>
      <div style={{ opacity: entra(f, cambio, 8) }}>
        <Centro gap={36}>
          <div style={{ fontFamily: bebas, fontSize: 100, color: "#fff" }}>¿CONTRA <span style={{ color: C.oro }}>QUIÉN</span> VA?</div>
          <div style={{ display: "flex", gap: 40 }}>
            {tarjeta("LOS PUEBLOS", <div style={{ display: "flex", alignItems: "flex-end" }}><Persona s={110} /><Persona s={150} c={C.oro} /><Persona s={110} /></div>, cambio + 4, false, w("pueblos"))}
            {tarjeta("LOS GOBIERNOS", <Columnas s={190} />, cambio + 10, true, w("gobiernos"))}
          </div>
        </Centro>
      </div>
    </>
  );
};

/** 5 · Qué implica romper relaciones. */
const QueSignifica: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const bloque = (icono: React.ReactNode, titulo: string, at: number) => {
    const s = salta(f, at, FPS, 13);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 36, width: 900, padding: "26px 40px", borderRadius: 34,
        background: "linear-gradient(135deg, rgba(255,255,255,.10), rgba(255,255,255,.03))", border: `4px solid ${C.rojo}`,
        opacity: Math.min(1, s * 2), translate: `${(1 - s) * -600}px 0px` }}>
        <div style={{ position: "relative" }}>
          {icono}
          <div style={{ position: "absolute", right: -18, bottom: -10 }}><Marca si={false} at={at + 8} s={80} /></div>
        </div>
        <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 0.95, color: "#fff" }}>{titulo}</div>
      </div>
    );
  };
  return (
    <Centro gap={34}>
      <div style={{ fontFamily: bebas, fontSize: 78, color: C.oro, opacity: entra(f, 2), letterSpacing: 2 }}>ROMPER RELACIONES ES QUEDAR…</div>
      {bloque(<Embajada s={170} />, "SIN EMBAJADAS", w("embajadas"))}
      {bloque(<Burbuja s={170} c={C.cielo} />, "SIN DIÁLOGO OFICIAL", w("canales"))}
    </Centro>
  );
};

/** 6 · Lo que NO cambia: vuelos y visas. */
const Viajar: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const vuela = interpolate(f, [w("vuelos"), w("vuelos") + 60], [0, 1], clamp);
  return (
    <Centro gap={32}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, scale: `${salta(f, w("prohíbe"), FPS, 12)}` }}>
        <Marca si at={w("viajar")} s={110} />
        <div style={{ fontFamily: bebas, fontSize: 110, color: "#fff" }}>SE PUEDE <span style={{ color: C.verde }}>VIAJAR</span></div>
      </div>
      <Tarjeta at={w("vuelos")} color={C.verde} titulo="VUELOS" texto="Los comerciales siguen operando"
        icono={<div style={{ translate: `${Math.sin(vuela * 6) * 8}px ${-vuela * 10}px` }}><Avion s={170} c="#cfd8ee" /></div>} />
      <Tarjeta at={w("visas")} color={C.verde} desde="der" titulo="VISAS" texto="Las ya aprobadas siguen válidas" icono={<Pasaporte s={170} />} />
    </Centro>
  );
};

/** 7 · Lo que no está claro: trámites consulares y los estudiantes de medicina. */
const Consulares: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ej = w("ejemplo");
  const pulso = 1 + 0.06 * Math.sin(f / 5);
  return (
    <Centro gap={34}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontFamily: bebas, fontSize: 260, color: C.oro, lineHeight: 0.9, scale: `${salta(f, 4, FPS, 10) * pulso}`,
          textShadow: `0 0 50px ${C.oro}66` }}>?</div>
        <div>
          <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 0.9, color: "#fff", opacity: entra(f, 8) }}>TRÁMITES<br />CONSULARES</div>
          <div style={{ marginTop: 16 }}><Sello at={w("consulares") + 8} texto="SIN DEFINIR" color={C.oro} giro={-5} /></div>
        </div>
      </div>
      <div style={{ position: "relative" }}>
        <Tarjeta at={ej} color={C.cielo} icono={<Estetoscopio s={160} />} titulo="MEDICINA EN CUBA" texto="Colombianos que estudian allá" />
        <div style={{ position: "absolute", top: -40, right: -20, rotate: "8deg", opacity: entra(f, w("Cuba")) }}><Bandera pais="CUB" s={140} f={f} /></div>
      </div>
    </Centro>
  );
};

/** 8 · Rótulo de La Haya con mazo que golpea. */
const Haya: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  const golpe = interpolate(f, [at, at + 6, at + 10, at + 16], [-40, 10, 0, 0], clamp);
  return (
    <div style={{ position: "absolute", top: 350, width: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(8,12,28,0.92)",
        border: `4px solid ${C.oro}`, borderRadius: 30, padding: "6px 34px 6px 14px", boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>
        <Mazo s={120} g={golpe} />
        <div>
          <div style={{ fontFamily: bebas, fontSize: 78, color: "#fff", lineHeight: 1 }}>PLEITO EN LA HAYA</div>
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 28, color: C.oro, letterSpacing: 2 }}>CORTE INTERNACIONAL DE JUSTICIA</div>
        </div>
      </div>
    </div>
  );
};
