import { useCurrentFrame } from "remotion";
import { Mapa, type Caja } from "../base/Mapa";
import { Centro, Linea } from "../base/VideoCN";
import { Anillo, Bolsa, Contador, Documento, Espadas, Rotulo, Siguenos } from "../base/graficos";
import { C, FPS, bebas, entra, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import type { WF } from "./Catatumbo";

export const meta = { tag: "¿Sabías esto?", titulo: "COLOMBIA VS. PERÚ", subtitulo: "La guerra que casi nadie recuerda", tema: "sabias" as const };

const COL: Caja = [[-79.5, -4.3], [-66.8, 12.6]];
const SUR: Caja = [[-78.5, -5.0], [-67.0, 2.5]];
const TRAPECIO: Caja = [[-73.6, -5.2], [-67.8, -0.6]];
const LET: [number, number] = [-69.94, -4.21];

const Bandera: React.FC<{ pais: "COL" | "PER"; s?: number }> = ({ pais, s = 150 }) => (
  <div style={{ width: s, height: s * 0.66, borderRadius: 10, border: `4px solid ${C.tinta}`, boxShadow: "0 10px 30px rgba(0,0,0,.5)",
    background: pais === "COL" ? "linear-gradient(#fcd116 0 50%, #003893 50% 75%, #ce1126 75%)"
      : "linear-gradient(90deg, #d91023 0 33.3%, #fff 33.3% 66.6%, #d91023 66.6%)" }} />
);

export const Leticia: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number, p: string, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  const desde = (i: number, j: number) => Math.round((t.lineas[j].inicio - t.lineas[i].inicio) * FPS);
  const d4 = desde(3, 4), d5 = desde(3, 5);
  return (
    <>
      <Linea t={t} i={0}><Inicio w={(p, n) => w(0, p, n)} /></Linea>

      {/* 1 · La "cola" de Colombia: el trapecio amazónico y Leticia */}
      <Linea t={t} i={1}>
        <Mapa
          camaras={[{ f: 0, caja: COL }, { f: w(1, "cola") - 6, caja: COL }, { f: w(1, "Amazonas") + 10, caja: TRAPECIO }]}
          resaltar={[{ depto: "Amazonas", at: w(1, "cola") }]}
          etiquetas={[
            { texto: "COLOMBIA", lon: -73.6, lat: 4.0, at: 2, hasta: w(1, "cola"), tam: 96 },
            { texto: "RÍO AMAZONAS", lon: -71.2, lat: -4.05, at: w(1, "Amazonas"), tam: 46, color: C.cielo },
            { texto: "PERÚ", lon: -72.2, lat: -2.6, at: w(1, "Amazonas") + 10, tam: 64, color: "#ff9aa3" },
            { texto: "BRASIL", lon: -69.3, lat: -2.0, at: w(1, "Amazonas") + 14, tam: 64, color: "#9be7c4" },
          ]}
          puntos={[{ nombre: "Leticia", lon: LET[0], lat: LET[1], at: w(1, "Leticia"), lado: "izq" }]}
        />
      </Linea>

      {/* 2 · Tratado Salomón-Lozano */}
      <Linea t={t} i={2}>
        <Centro gap={40}>
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            <Bandera pais="COL" /><div style={{ fontFamily: bebas, fontSize: 80, color: C.oro }}>+</div><Bandera pais="PER" />
          </div>
          <Documento at={w(2, "tratado")} encabezado="Lima · 24 de marzo de 1922" titulo="TRATADO SALOMÓN-LOZANO"
            texto="El tratado de límites entre Colombia y Perú" sello="1922" selloAt={w(2, "veintidós")} selloColor={C.oroOsc} />
        </Centro>
      </Linea>

      {/* 3-5 · El intercambio, la toma de Leticia y la huida a Brasil */}
      <Linea t={t} i={3} hasta={6}>
        <Mapa
          camaras={[{ f: 0, caja: SUR }, { f: d4 + w(4, "septiembre") - 10, caja: SUR }, { f: d4 + w(4, "septiembre") + 22, caja: TRAPECIO }]}
          resaltar={[{ depto: "Amazonas", at: w(3, "salida"), color: C.oro }]}
          tenir={[{ pais: "PER", at: 4, color: C.rojo }, { pais: "BRA", at: d5 + w(5, "Brasil"), color: C.verde }]}
          zonas={[
            { lon: -76.1, lat: 0.05, km: 95, at: w(3, "triángulo"), color: C.rojo },
            { lon: LET[0], lat: LET[1], km: 25, at: d4 + w(4, "tomaron"), color: C.rojo },
          ]}
          etiquetas={[
            { texto: "PARA COLOMBIA: SALIDA AL AMAZONAS", lon: -71.6, lat: -4.6, at: w(3, "salida"), hasta: d4, tam: 46, color: C.oro },
            { texto: "PARA PERÚ: SAN MIGUEL-SUCUMBÍOS", lon: -74.6, lat: 1.5, at: w(3, "triángulo"), hasta: d4, tam: 44, color: "#ff9aa3" },
            { texto: "BRASIL", lon: -69.4, lat: -3.0, at: d5 + w(5, "Brasil"), tam: 70, color: C.verde },
          ]}
          puntos={[{ nombre: "Leticia · 1 sep 1932", lon: LET[0], lat: LET[1], at: d4 + w(4, "septiembre"), lado: "izq" }]}
          rutas={[{ puntos: [LET, [-69.6, -4.0], [-69.2, -3.6]], at: d5 + w(5, "huir"), dur: 14, color: C.verde }]}
        />
        <Toma at={d4 + w(4, "menos")} hasta={d5} />
      </Linea>

      {/* 6 · Ola de patriotismo */}
      <Linea t={t} i={6}><Patriotismo w={(p, n) => w(6, p, n)} /></Linea>

      {/* 7 · Nueve meses de combates en la selva */}
      <Linea t={t} i={7}>
        <Mapa
          camaras={[{ f: 0, caja: [[-76.5, -4.8], [-68.8, 0.8]] }]}
          tenir={[{ pais: "PER", at: 0, color: C.rojo }]}
          puntos={[
            { nombre: "Tarapacá", lon: -69.75, lat: -2.87, at: w(7, "Tarapacá"), lado: "izq" },
            { nombre: "Güepí", lon: -75.22, lat: -0.12, at: w(7, "Güepí") },
          ]}
          etiquetas={[{ texto: "COMBATES EN PLENA SELVA", lon: -72.6, lat: -1.4, at: w(7, "combates"), tam: 54, color: C.oro }]}
        />
        <Meses at={w(7, "nueve")} />
      </Linea>

      {/* 8 · Protocolo de Río */}
      <Linea t={t} i={8}>
        <Centro>
          <Documento at={w(8, "firmó") - 6} encabezado="Río de Janeiro · 1934" titulo="PROTOCOLO DE RÍO"
            texto="Con mediación internacional, se firmó la paz. Leticia siguió siendo colombiana." sello="PAZ"
            selloAt={w(8, "Leticia")} selloColor={C.verde} />
        </Centro>
      </Linea>

      {/* 9 · Por eso hoy… */}
      <Linea t={t} i={9}>
        <Mapa
          camaras={[{ f: 0, caja: TRAPECIO }, { f: 10, caja: TRAPECIO }, { f: 50, caja: COL }]}
          resaltar={[{ depto: "Amazonas", at: 0 }]}
          puntos={[{ nombre: "Leticia", lon: LET[0], lat: LET[1], at: 0, lado: "izq" }]}
        />
        <Pildora at={w(9, "salida")} hasta={w(9, "guerra") - 20} texto="NUESTRA SALIDA AL AMAZONAS" />
        <Guerra at={w(9, "guerra") - 20} />
      </Linea>

      <Linea t={t} i={10} hasta={11}><Siguenos at={4} arriba="MÁS HISTORIA DE COLOMBIA" abajo="contada con mapas" /></Linea>
    </>
  );
};

const Inicio: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const s = salta(f, 58, FPS, 12);
  return (
    <Centro gap={34}>
      <div style={{ display: "flex", alignItems: "center", gap: 40, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
        <Bandera pais="COL" s={210} />
        <Espadas s={190} />
        <Bandera pais="PER" s={210} />
      </div>
      <Rotulo at={w("guerra")} tam={64}>¿UNA GUERRA CON PERÚ?</Rotulo>
      <div style={{ opacity: entra(f, w("trapecio")), scale: `${salta(f, w("trapecio"), FPS, 12)}`, background: C.verde, color: C.tinta,
        fontFamily: bebas, fontSize: 84, borderRadius: 24, padding: "4px 36px" }}>EL TRAPECIO AMAZÓNICO</div>
    </Centro>
  );
};

const Toma: React.FC<{ at: number; hasta: number }> = ({ at, hasta }) => {
  const f = useCurrentFrame();
  const a = entra(f, at, 12) * (1 - entra(f, hasta - 8, 8));
  return (
    <div style={{ position: "absolute", top: 340, right: 60, opacity: a, background: "rgba(8,12,28,.9)", border: `4px solid ${C.rojo}`,
      borderRadius: 26, padding: "16px 30px", textAlign: "center" }}>
      <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#ff9aa3" }}>LA TOMA DE LETICIA</div>
      <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, color: "#fff" }}>&lt; 50</div>
      <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 28, color: C.gris }}>militares y civiles peruanos</div>
    </div>
  );
};

const Patriotismo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const item = (icono: React.ReactNode, texto: string, at: number) => {
    const s = salta(f, at, FPS, 11);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
        {icono}
        <div style={{ fontFamily: bebas, fontSize: 60, color: "#fff" }}>{texto}</div>
      </div>
    );
  };
  return (
    <Centro gap={50}>
      <div style={{ fontFamily: bebas, fontSize: 120, color: C.oro, opacity: entra(f, w("patriotismo") - 6) }}>ORO PARA LA PATRIA</div>
      <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}>
        {item(<Bolsa s={170} />, "DINERO", w("dinero"))}
        {item(<Anillo s={170} c={C.cielo} />, "JOYAS", w("joyas"))}
        {item(<Anillo s={170} />, "ARGOLLAS", w("argollas"))}
      </div>
      <Rotulo at={w("financiar")} tam={40} color={C.gris}>PARA FINANCIAR LA DEFENSA</Rotulo>
    </Centro>
  );
};

const Pildora: React.FC<{ at: number; hasta: number; texto: string }> = ({ at, hasta, texto }) => {
  const f = useCurrentFrame();
  const a = entra(f, at, 12) * (1 - entra(f, hasta, 8));
  return (
    <div style={{ position: "absolute", top: 350, width: "100%", textAlign: "center", opacity: a, translate: `0px ${(1 - a) * 20}px` }}>
      <span style={{ background: C.oro, color: C.tinta, fontFamily: bebas, fontSize: 72, borderRadius: 22, padding: "4px 34px" }}>{texto}</span>
    </div>
  );
};

const Meses: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ position: "absolute", top: 340, right: 60, scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(8,12,28,.9)",
      border: `4px solid ${C.oro}`, borderRadius: 26, padding: "10px 34px", display: "flex", alignItems: "center", gap: 18 }}>
      <Contador hasta={9} at={at} dur={14} tam={150} />
      <div style={{ fontFamily: bebas, fontSize: 64, lineHeight: 0.95, color: "#fff" }}>MESES<br />DE GUERRA</div>
    </div>
  );
};

const Guerra: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ position: "absolute", top: 340, width: "100%", display: "flex", justifyContent: "center", scale: `${s}`, opacity: Math.min(1, s * 2) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, background: "rgba(8,12,28,.9)", borderRadius: 26, padding: "14px 30px",
        border: `4px solid ${C.oro}` }}>
        <Bandera pais="COL" s={110} /><div style={{ fontFamily: bebas, fontSize: 70, color: "#fff" }}>SÍ ESTUVIERON EN GUERRA</div><Bandera pais="PER" s={110} />
      </div>
    </div>
  );
};
