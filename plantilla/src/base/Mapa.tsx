import { geoGraticule10, geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import geoNorte from "../geo/sudamerica_norte.json";
import geoCaribe from "../geo/caribe.json";
import { C, bebas, clamp, entra, inOut, inter, salta, suave } from "./estilo";

type FC = FeatureCollection<Geometry, Record<string, string | null>>;
type Geo = { paises: FC; deptos: FC; rios: FC; lagos: FC };
/** Geografías disponibles: "norte" (norte de Suramérica) y "caribe" (Caribe y Centroamérica). */
const GEOS = { norte: geoNorte as unknown as Geo, caribe: geoCaribe as unknown as Geo };

/** Enlace diplomático: arco animado entre dos puntos que puede romperse. */
export type Enlace = { de: [number, number]; a: [number, number]; at: number; dur?: number; rompe?: number; color?: string; curva?: number };

export type Caja = [[number, number], [number, number]]; // [[oeste, sur], [este, norte]]
export type Camara = { f: number; caja: Caja };
export type Punto = { nombre: string; lon: number; lat: number; at: number; lado?: "izq" | "der" };
export type Etiqueta = { texto: string; lon: number; lat: number; at: number; hasta?: number; tam?: number; color?: string };

const CENTRO: [number, number] = [540, 760];
const AREA: [number, number] = [940, 820];

const ajuste = (caja: Caja) => {
  const p = geoMercator().fitSize(AREA, { type: "MultiPoint", coordinates: [caja[0], caja[1]] });
  return {
    escala: p.scale(),
    centro: [(caja[0][0] + caja[1][0]) / 2, (caja[0][1] + caja[1][1]) / 2] as [number, number],
  };
};

/**
 * Mapa vectorial (Natural Earth) con cámara animada entre cajas geográficas,
 * departamentos resaltados, países teñidos, zonas con brillo, pines y etiquetas.
 */
export const Mapa: React.FC<{
  camaras: Camara[];
  resaltar?: { depto: string; at: number; color?: string; suaveDesde?: number }[];
  tenir?: { pais: string; at: number; color: string }[];
  zonas?: { lon: number; lat: number; km: number; at: number; color?: string }[];
  puntos?: Punto[];
  etiquetas?: Etiqueta[];
  rutas?: { puntos: [number, number][]; at: number; dur: number; color?: string }[];
  enlaces?: Enlace[];
  entrada?: number;
  geo?: keyof typeof GEOS;
}> = ({ camaras, resaltar = [], tenir = [], zonas = [], puntos = [], etiquetas = [], rutas = [], enlaces = [], entrada = 0, geo = "norte" }) => {
  const GEO = GEOS[geo];
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cams = useMemo(() => camaras.map((c) => ({ f: c.f, ...ajuste(c.caja) })), [camaras]);

  // cámara: interpola centro y escala (logarítmica) entre los puntos clave
  let i = cams.findIndex((c) => c.f > f);
  if (i === -1) i = cams.length;
  const A = cams[Math.max(0, i - 1)], B = cams[Math.min(i, cams.length - 1)];
  const k = A === B ? 1 : interpolate(f, [A.f, B.f], [0, 1], { ...clamp, easing: inOut });
  const escala = Math.exp(Math.log(A.escala) + (Math.log(B.escala) - Math.log(A.escala)) * k);
  const centro: [number, number] = [A.centro[0] + (B.centro[0] - A.centro[0]) * k, A.centro[1] + (B.centro[1] - A.centro[1]) * k];
  const proj = geoMercator().scale(escala).center(centro).translate(CENTRO).clipExtent([[-60, -60], [1140, 1980]]);
  const path = geoPath(proj);
  const xy = (lon: number, lat: number) => proj([lon, lat]) as [number, number];
  const aparece = entra(f, entrada, 18);

  return (
    <AbsoluteFill style={{ opacity: aparece }}>
      <svg width={1080} height={1920}>
        <defs>
          <radialGradient id="mar" cx="50%" cy="42%" r="70%">
            <stop offset="0" stopColor="#10224a" /><stop offset="1" stopColor="#060b1a" />
          </radialGradient>
          <filter id="brillo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
          <radialGradient id="zona"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#mar)" />
        <path d={path(geoGraticule10()) ?? ""} fill="none" stroke="#2a4a8a" strokeOpacity={0.25} strokeWidth={1} />
        {GEO.paises.features.map((p, j) => {
          const a3 = p.properties.ADM0_A3;
          const t = tenir.find((x) => x.pais === a3);
          const ta = t ? entra(f, t.at, 16) : 0;
          return (
            <g key={j}>
              <path d={path(p) ?? ""} fill={a3 === "COL" ? "#2f4a86" : "#1a2849"}
                stroke={a3 === "COL" ? "#8fa8e8" : "#3e5284"} strokeWidth={a3 === "COL" ? 3 : 1.5} />
              {t && <path d={path(p) ?? ""} fill={t.color} fillOpacity={0.4 * ta} stroke={t.color} strokeOpacity={ta} strokeWidth={3} />}
            </g>
          );
        })}
        {GEO.deptos.features.map((d, j) => (
          <path key={j} d={path(d) ?? ""} fill="none" stroke="#3c5596" strokeOpacity={0.7} strokeWidth={1.2} />
        ))}
        {GEO.lagos.features.map((d, j) => <path key={j} d={path(d) ?? ""} fill="#0c1a3a" />)}
        {GEO.rios.features.map((d, j) => (
          <path key={j} d={path(d) ?? ""} fill="none" stroke={C.cielo} strokeOpacity={0.35} strokeWidth={2} />
        ))}
        {resaltar.map((r, j) => {
          const d = GEO.deptos.features.find((x) => x.properties.name === r.depto);
          if (!d) throw new Error(`No existe el departamento ${r.depto}`);
          const a = entra(f, r.at, 16);
          const pulso = (0.75 + 0.25 * Math.sin((f - r.at) / 7)) * (r.suaveDesde ? 1 - 0.75 * entra(f, r.suaveDesde, 20) : 1);
          const col = r.color ?? C.oro;
          return (
            <g key={j} opacity={a}>
              <path d={path(d) ?? ""} fill={col} fillOpacity={0.55 * pulso} filter="url(#brillo)" />
              <path d={path(d) ?? ""} fill={col} fillOpacity={0.35 * pulso} stroke={col} strokeWidth={4} />
            </g>
          );
        })}
        {rutas.map((r, j) => {
          const xyz = r.puntos.map(([lo, la]) => xy(lo, la));
          const segs = xyz.slice(1).map((q, k) => Math.hypot(q[0] - xyz[k][0], q[1] - xyz[k][1]));
          const total = segs.reduce((a, b) => a + b, 0);
          const avance = interpolate(f, [r.at, r.at + r.dur], [0, total], { ...clamp, easing: inOut });
          let resto = avance; let punta = xyz[0];
          for (let k = 0; k < segs.length && resto > 0; k++) {
            const u = Math.min(1, resto / segs[k]);
            punta = [xyz[k][0] + (xyz[k + 1][0] - xyz[k][0]) * u, xyz[k][1] + (xyz[k + 1][1] - xyz[k][1]) * u];
            resto -= segs[k];
          }
          const d = "M" + xyz.map((q) => `${q[0]},${q[1]}`).join(" L");
          const col = r.color ?? C.oro;
          return f < r.at ? null : (
            <g key={`r${j}`}>
              <path d={d} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray={`${avance} ${total + 10}`} filter="url(#brillo)" />
              <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray={`${avance} ${total + 10}`} />
              <circle cx={punta[0]} cy={punta[1]} r={13} fill="#fff" stroke={col} strokeWidth={6} />
            </g>
          );
        })}
        {enlaces.map((e, j) => {
          if (f < e.at) return null;
          const p0 = xy(...e.de), p2 = xy(...e.a);
          const dx = p2[0] - p0[0], dy = p2[1] - p0[1];
          const L = Math.hypot(dx, dy);
          const k = (e.curva ?? 0.22) * L;
          const c: [number, number] = [(p0[0] + p2[0]) / 2 + (dy / L) * k, (p0[1] + p2[1]) / 2 - (dx / L) * k];
          const pt = (u: number): [number, number] => [
            (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * c[0] + u * u * p2[0],
            (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * c[1] + u * u * p2[1]];
          const tramo = (u0: number, u1: number) => {
            const n = 40; let d = "";
            for (let q = 0; q <= n; q++) { const [x, y] = pt(u0 + ((u1 - u0) * q) / n); d += `${q ? "L" : "M"}${x},${y}`; }
            return d;
          };
          const dib = interpolate(f, [e.at, e.at + (e.dur ?? 20)], [0, 1], { ...clamp, easing: inOut });
          const roto = e.rompe !== undefined && f >= e.rompe;
          const g = roto ? interpolate(f, [e.rompe!, e.rompe! + 12], [0, 0.13], { ...clamp, easing: suave }) : 0;
          const col = roto ? C.rojo : (e.color ?? C.oro);
          const flujo = -((f - e.at) * 3) % 40;
          const linea = (d: string, key: string) => (
            <g key={key}>
              <path d={d} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={16} strokeLinecap="round" filter="url(#brillo)" />
              <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round"
                strokeDasharray={roto ? "18 14" : undefined} strokeDashoffset={roto ? 0 : undefined} />
              {!roto && <path d={d} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={3} strokeLinecap="round"
                strokeDasharray="6 34" strokeDashoffset={flujo} />}
            </g>
          );
          const [mx, my] = pt(0.5);
          const sx = roto ? salta(f, e.rompe!, fps, 9) : 0;
          return (
            <g key={`e${j}`}>
              {roto ? [linea(tramo(0, 0.5 - g), "a"), linea(tramo(0.5 + g, 1), "b")] : linea(tramo(0, dib), "a")}
              {roto && (
                <g transform={`translate(${mx},${my}) scale(${sx})`}>
                  <circle r={40} fill={C.rojo} stroke="#fff" strokeWidth={6} />
                  <path d="M-15,-15 L15,15 M15,-15 L-15,15" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
        {zonas.map((z, j) => {
          const [x, y] = xy(z.lon, z.lat);
          const [x2] = xy(z.lon + z.km / 111, z.lat);
          const a = entra(f, z.at, 20);
          const r = Math.abs(x2 - x) * (0.9 + 0.1 * Math.sin((f - z.at) / 9));
          return (
            <g key={j} opacity={a}>
              <circle cx={x} cy={y} r={r * 1.25} fill={z.color ?? C.rojo} fillOpacity={0.25} filter="url(#brillo)" />
              <circle cx={x} cy={y} r={r} fill="none" stroke={z.color ?? C.rojo} strokeWidth={4} strokeDasharray="14 10"
                style={{ rotate: `${f * 0.6}deg`, transformOrigin: `${x}px ${y}px` }} />
            </g>
          );
        })}
      </svg>
      {etiquetas.map((e, j) => {
        const [x, y] = xy(e.lon, e.lat);
        const a = entra(f, e.at, 14) * (e.hasta ? 1 - entra(f, e.hasta, 10) : 1);
        return (
          <div key={j} style={{ position: "absolute", left: x, top: y, translate: `-50% ${-50 + (1 - a) * 30}%`,
            opacity: a, fontFamily: bebas, fontSize: e.tam ?? 64, color: e.color ?? C.blanco, letterSpacing: 4,
            whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>
            {e.texto}
          </div>
        );
      })}
      {puntos.map((p, j) => {
        const [x, y] = xy(p.lon, p.lat);
        const s = salta(f, p.at, fps, 10);
        const onda = ((f - p.at) % 40) / 40;
        const izq = p.lado === "izq";
        return f < p.at ? null : (
          <div key={j} style={{ position: "absolute", left: x, top: y }}>
            <div style={{ position: "absolute", width: 90, height: 90, left: -45, top: -45, borderRadius: 45,
              border: `4px solid ${C.oro}`, opacity: 1 - onda, scale: `${0.3 + onda}` }} />
            <div style={{ position: "absolute", width: 26, height: 26, left: -13, top: -13, borderRadius: 13,
              background: C.oro, border: "5px solid #fff", scale: `${s}`, boxShadow: `0 0 24px ${C.oro}` }} />
            <div style={{ position: "absolute", top: -34, [izq ? "right" : "left"]: 30, scale: `${s}`,
              transformOrigin: izq ? "right center" : "left center", background: "rgba(8,12,28,0.88)",
              border: `3px solid ${C.oro}`, borderRadius: 16, padding: "6px 20px", whiteSpace: "nowrap",
              fontFamily: inter, fontWeight: 800, fontSize: 40, color: "#fff" }}>
              {p.nombre}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
