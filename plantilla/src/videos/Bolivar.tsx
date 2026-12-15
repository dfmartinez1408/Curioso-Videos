import { interpolate, useCurrentFrame } from "remotion";
import { Mapa } from "../base/Mapa";
import { Centro, Linea } from "../base/VideoCN";
import {
  Casa, Columnas, Contador, Documento, Estetoscopio, Pulmones, Rejilla, Rotulo, SillaDeManos, Siguenos, Tarjeta, Vela,
} from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import type { WF } from "./Catatumbo";

export const meta = { tag: "Historia de Colombia", titulo: "17 DE DICIEMBRE, 1830", subtitulo: "La muerte de Simón Bolívar", tema: "historia" as const };

const BOG: [number, number] = [-74.07, 4.71];
const CTG: [number, number] = [-75.51, 10.39];
const BAQ: [number, number] = [-74.8, 10.96];
const SMR: [number, number] = [-74.2, 11.24];
// Bogotá → Honda → río Magdalena → Calamar → Cartagena
const RIO: [number, number][] = [BOG, [-74.75, 5.2], [-74.6, 6.2], [-73.9, 7.1], [-73.8, 8.2], [-74.43, 9.24], [-74.92, 10.25], CTG];

export const Bolivar: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number, p: string, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const desde = (i: number, j: number) => Math.round((t.lineas[j].inicio - t.lineas[i].inicio) * FPS);
  const d2 = desde(1, 2), d3 = desde(1, 3);
  return (
    <>
      <Linea t={t} i={0}><Inicio w={(p, n) => w(0, p, n)} /></Linea>

      {/* 1-3 · El viaje: Bogotá → Magdalena → Cartagena → Barranquilla → Santa Marta */}
      <Linea t={t} i={1} hasta={4}>
        <Mapa
          camaras={[
            { f: 0, caja: [[-79.5, -4.3], [-66.8, 12.6]] }, { f: 30, caja: [[-79.5, -4.3], [-66.8, 12.6]] },
            { f: w(1, "Bogotá"), caja: [[-77.8, 3.8], [-72.0, 11.6]] },
            { f: d3, caja: [[-77.8, 3.8], [-72.0, 11.6]] }, { f: d3 + 30, caja: [[-76.0, 9.6], [-73.6, 11.7]] },
          ]}
          tenir={[{ pais: "VEN", at: w(1, "partiendo") - 6, color: C.rojo }, { pais: "ECU", at: w(1, "partiendo"), color: C.rojo }]}
          etiquetas={[
            { texto: "GRAN COLOMBIA", lon: -73.5, lat: 1.0, at: 6, hasta: w(1, "Bogotá"), tam: 84, color: C.oro },
            { texto: "VENEZUELA", lon: -70.6, lat: 7.4, at: w(1, "partiendo"), hasta: d2, tam: 56, color: "#ff9aa3" },
            { texto: "RÍO MAGDALENA", lon: -73.55, lat: 7.6, at: d2 + 6, hasta: d3, tam: 44, color: C.cielo },
          ]}
          rutas={[
            { puntos: RIO, at: d2, dur: w(2, "Cartagena") - 2 },
            { puntos: [CTG, BAQ], at: d2 + w(2, "Barranquilla") - 4, dur: 12 },
            { puntos: [BAQ, SMR], at: d3 + w(3, "Santa"), dur: 18 },
          ]}
          puntos={[
            { nombre: "Bogotá · mayo 1830", lon: BOG[0], lat: BOG[1], at: w(1, "Bogotá"), lado: "izq" },
            { nombre: "Cartagena", lon: CTG[0], lat: CTG[1], at: d2 + w(2, "Cartagena"), lado: "izq" },
            { nombre: "Barranquilla", lon: BAQ[0], lat: BAQ[1], at: d2 + w(2, "Barranquilla"), lado: "izq" },
            { nombre: "Santa Marta · 1 dic", lon: SMR[0], lat: SMR[1], at: d3 + w(3, "Marta"), lado: "izq" },
          ]}
        />
        <RumboEuropa at={w(1, "Europa")} hasta={d2} />
        <Salud desde={d2 + w(2, "salud")} hasta={d3 + w(3, "silla")} />
        <Silla at={d3 + w(3, "silla")} />
      </Linea>

      {/* 4 · La hacienda de Joaquín de Mier */}
      <Linea t={t} i={4}>
        <Centro gap={40}>
          <Tarjeta at={w(4, "Joaquín")} color={C.oro} icono={<div style={{ width: 150, height: 100, borderRadius: 10, border: `4px solid ${C.tinta}`, background: "linear-gradient(#c60b1e 0 25%, #ffc400 25% 75%, #c60b1e 75%)" }} />}
            titulo="JOAQUÍN DE MIER" texto="Español, le prestó su hacienda" />
          <HaciendaQuinta at={w(4, "Quinta")} />
        </Centro>
      </Linea>

      {/* 5 · El médico y los 33 boletines */}
      <Linea t={t} i={5}>
        <Centro gap={26}>
          <Tarjeta at={w(5, "médico")} color={C.cielo} icono={<Estetoscopio s={150} />} titulo="DR. RÉVÉREND" texto="Médico francés" />
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 10 }}>
            <Contador hasta={33} at={w(5, "treinta")} dur={20} tam={220} />
            <Rotulo at={w(5, "boletines")} tam={46}>BOLETINES<br />MÉDICOS</Rotulo>
          </div>
          <Rejilla n={33} cols={11} at={w(5, "treinta")} cada={0.6} gap={10}
            render={() => <div style={{ width: 44, height: 56, background: "#f4efe4", borderRadius: 6, border: `3px solid ${C.tinta}`,
              backgroundImage: "repeating-linear-gradient(#f4efe4 0 9px, #b9ad94 9px 11px)", backgroundPosition: "0 8px" }} />} />
        </Centro>
      </Linea>

      {/* 6 · La última proclama */}
      <Linea t={t} i={6}>
        <Centro>
          <Documento at={w(6, "proclama") - 10} encabezado="Última proclama · 10 de diciembre" titulo="«BAJARÉ TRANQUILO»"
            texto="Si mi muerte contribuye a que cesen los partidos y se consolide la unión, yo bajaré tranquilo al sepulcro."
            sello="1830" selloAt={w(6, "sepulcro")} selloColor={C.oroOsc} ancho={820} />
        </Centro>
      </Linea>

      {/* 7 · 17 de diciembre, 1:00 p. m., 47 años */}
      <Linea t={t} i={7}><Muerte w={(p, n) => w(7, p, n)} /></Linea>

      {/* 8 · ¿De qué murió? */}
      <Linea t={t} i={8}>
        <Centro gap={44}>
          <Tarjeta at={w(8, "tuberculosis")} color={C.oro} icono={<Pulmones s={150} />} titulo="TUBERCULOSIS" texto="La versión oficial" />
          <Tarjeta at={w(8, "historiadores")} color={C.rojo} desde="der"
            icono={<div style={{ fontFamily: bebas, fontSize: 170, lineHeight: 1, color: C.rojo, width: 150, textAlign: "center" }}>?</div>}
            titulo="OTRAS CAUSAS" texto="Algunos historiadores aún las discuten" />
        </Centro>
      </Linea>

      {/* 9 · Hoy es museo */}
      <Linea t={t} i={9}>
        <Centro gap={26}>
          <div style={{ scale: `1` }}><Columnas s={300} /></div>
          <Rotulo at={w(9, "museo")} tam={110} color="#fff"><span style={{ fontFamily: bebas, fontWeight: 400 }}>HOY ES MUSEO</span></Rotulo>
          <Rotulo at={w(9, "monumento")} tam={38} color={C.oro}>MONUMENTO NACIONAL · SANTA MARTA</Rotulo>
        </Centro>
      </Linea>

      <Linea t={t} i={10} hasta={11}><Siguenos at={4} arriba="MÁS HISTORIA DE COLOMBIA" abajo="contada en un minuto" /></Linea>
    </>
  );
};

const Inicio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ciudad = (nombre: string, at: number, ok: boolean) => {
    const s = salta(f, at, FPS, 12);
    const tachon = interpolate(f, [at + 8, at + 16], [0, 100], clamp);
    return (
      <div style={{ position: "relative", scale: `${s}`, opacity: Math.min(1, s * 2), fontFamily: bebas, fontSize: ok ? 130 : 100,
        color: ok ? C.tinta : "#fff", background: ok ? C.oro : "rgba(255,255,255,0.08)", border: ok ? "none" : "3px solid rgba(255,255,255,.25)",
        borderRadius: 24, padding: "4px 40px", boxShadow: ok ? `0 16px 50px ${C.oro}55` : "none" }}>
        {nombre}
        {!ok && <div style={{ position: "absolute", left: 24, top: "52%", height: 10, width: `calc(${tachon}% - 48px)`, background: C.rojo, borderRadius: 5, rotate: "-4deg" }} />}
      </div>
    );
  };
  return (
    <>
      <Centro top={360} gap={30}>
        <div style={{ opacity: entra(f, 58), display: "flex", alignItems: "center", gap: 24 }}>
          <Vela s={130} f={f} />
          <div style={{ fontFamily: bebas, fontSize: 96, lineHeight: 0.95, color: "#fff" }}>MURIÓ<br /><span style={{ color: C.oro }}>SIMÓN BOLÍVAR</span></div>
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          {ciudad("CARACAS", w("Caracas"), false)}
          {ciudad("BOGOTÁ", w("Bogotá"), false)}
        </div>
        {ciudad("SANTA MARTA", w("Marta"), true)}
        <Rotulo at={w("enfermo")} tam={38} color={C.gris}>MUY ENFERMO Y LEJOS DE TODO</Rotulo>
      </Centro>
    </>
  );
};

const RumboEuropa: React.FC<{ at: number; hasta: number }> = ({ at, hasta }) => {
  const f = useCurrentFrame();
  const a = entra(f, at, 12) * (1 - entra(f, hasta - 10, 10));
  return (
    <div style={{ position: "absolute", top: 340, right: 70, opacity: a, translate: `${(1 - a) * 60}px 0px`, background: "rgba(8,12,28,.88)",
      border: `3px solid ${C.oro}`, borderRadius: 20, padding: "12px 26px", fontFamily: bebas, fontSize: 60, color: "#fff" }}>
      RUMBO A EUROPA →
    </div>
  );
};

const Salud: React.FC<{ desde: number; hasta: number }> = ({ desde, hasta }) => {
  const f = useCurrentFrame();
  const a = entra(f, desde, 12) * (1 - entra(f, hasta + 30, 10));
  const nivel = interpolate(f, [desde, hasta], [80, 12], clamp);
  const col = nivel > 50 ? C.oro : C.rojo;
  return (
    <div style={{ position: "absolute", top: 340, left: 70, width: 400, opacity: a, background: "rgba(8,12,28,.88)", borderRadius: 20,
      padding: "16px 24px", border: "3px solid rgba(255,255,255,.2)" }}>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#fff" }}>SALUD DE BOLÍVAR</div>
      <div style={{ height: 26, borderRadius: 13, background: "rgba(255,255,255,.12)", marginTop: 10, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${nivel}%`, background: col, borderRadius: 13, boxShadow: `0 0 16px ${col}` }} />
      </div>
    </div>
  );
};

const Silla: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ position: "absolute", top: 900, right: 60, scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(8,12,28,.9)",
      border: `3px solid ${C.oro}`, borderRadius: 26, padding: "14px 26px", display: "flex", alignItems: "center", gap: 16 }}>
      <SillaDeManos s={170} />
      <div style={{ fontFamily: bebas, fontSize: 54, lineHeight: 0.95, color: "#fff" }}>EN SILLA<br />DE MANOS</div>
    </div>
  );
};

const HaciendaQuinta: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
      <Casa s={230} c="#f4efe4" />
      <div style={{ fontFamily: bebas, fontSize: 84, lineHeight: 0.95, color: "#fff" }}>QUINTA DE<br /><span style={{ color: C.oro }}>SAN PEDRO</span><br />ALEJANDRINO</div>
    </div>
  );
};

const Muerte: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={20}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ opacity: entra(f, 0) }}><Vela s={220} f={f} /></div>
        <div>
          <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 0.95, color: "#fff", opacity: entra(f, w("diecisiete")) }}>17 DIC. 1830</div>
          <div style={{ fontFamily: bebas, fontSize: 80, color: C.oro, opacity: entra(f, w("una")) }}>1:00 P. M.</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 20 }}>
        <Contador hasta={47} at={w("cuarenta") - 4} dur={18} color={C.rojo} tam={260} />
        <Rotulo at={w("años")} tam={56}>AÑOS</Rotulo>
      </div>
    </Centro>
  );
};
