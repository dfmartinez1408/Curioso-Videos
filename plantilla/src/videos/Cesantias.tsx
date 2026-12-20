import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Alerta, Banco, Billete, Bolsa, Calendario, Cifra, Documento, Lupa, Reloj, Rotulo, Sello } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, inter, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip, Dia } from "./Festivos2027";

export const meta = { tag: "Guarda este video", titulo: "LO QUE TE DEBEN", subtitulo: "En enero y febrero", tema: "sabias" as const, musica: true };

export const Cesantias: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Doce w={w(1)} /></Linea>
      <Linea t={t} i={2}><Plazo w={w(2)} /></Linea>
      <Linea t={t} i={3}><Calculo w={w(3)} /></Linea>
      <Linea t={t} i={4}><Doble w={w(4)} /></Linea>
      <Linea t={t} i={5}><Segunda w={w(5)} /></Linea>
      <Linea t={t} i={6}><Retraso w={w(6)} /></Linea>
      <Linea t={t} i={7}><Domingo w={w(7)} /></Linea>
      <Linea t={t} i={8}><Fondo w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

const vidrio = "linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))";

/** Caja de vidrio con borde de color. */
const Caja: React.FC<{ at: number; color: string; children: React.ReactNode; ancho?: number; desde?: number }> = ({ at, color, children, ancho = 880, desde = -1 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 14);
  return (
    <div style={{ width: ancho, display: "flex", alignItems: "center", gap: 30, padding: "22px 36px", borderRadius: 30, background: vidrio,
      border: `4px solid ${color}`, boxShadow: `0 20px 60px rgba(0,0,0,.45), inset 0 0 40px ${color}22`,
      opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * desde * 700}px 0px` }}>{children}</div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const en = w("enero");
  const fe = w("febrero");
  return (
    <Centro gap={40}>
      <Sfxs cues={[[44, "pop"], [en, "pop"], [w("pocos"), "tic"], [fe, "pop"]]} />
      <div style={{ position: "relative", scale: `${salta(f, 44, FPS, 12)}`, rotate: `${Math.sin(f / 10) * 4}deg` }}>
        <Bolsa s={300} />
        <div style={{ position: "absolute", top: 20, right: -150, rotate: "12deg", scale: `${salta(f, w("debe"), FPS, 10)}` }}><Billete s={200} /></div>
      </div>
      <div style={{ display: "flex", gap: 50 }}>
        {[["ENERO", "1", en], ["FEBRERO", "2", fe]].map(([m, n, at]) => (
          <div key={m as string} style={{ position: "relative", scale: `${salta(f, at as number, FPS, 11)}` }}>
            <Calendario mes={m as string} dia={`${n}°`} s={240} />
          </div>
        ))}
      </div>
      <Rotulo at={w("pocos")} tam={40} color={C.gris}>UNA PLATA QUE POCOS REVISAN</Rotulo>
    </Centro>
  );
};

const Doce: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("intereses");
  const doce = w("doce");
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [at, "subida"], [doce + 6, "ding", 0.8], [w("ti"), "pop"]]} />
      <Chip at={2} color="#1fae6b" giro={-3}>LA PRIMERA</Chip>
      <Cifra hasta={12} sufijo=" %" at={at} dur={Math.max(20, doce + 6 - at)} color={C.oro} tam={280} />
      <Rotulo at={at} tam={42}>INTERESES DE TUS CESANTÍAS</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 24, scale: `${salta(f, w("ti"), FPS, 11)}`, opacity: entra(f, w("ti")) }}>
        <Billete s={170} giro={-8} />
        <div style={{ fontFamily: bebas, fontSize: 96, color: C.verde }}>¡PARA TI!</div>
      </div>
    </Centro>
  );
};

const Plazo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [w("31"), "golpe"]]} />
      <div style={{ fontFamily: inter, fontWeight: 900, fontSize: 44, letterSpacing: 6, color: C.gris, opacity: entra(f, 2) }}>PLAZO</div>
      <div style={{ position: "relative", scale: `${salta(f, 2, FPS, 11)}` }}>
        <Calendario mes="ENERO" dia="31" s={380} />
        <div style={{ position: "absolute", inset: -18, borderRadius: 52, border: `7px solid ${C.oro}`, boxShadow: `0 0 60px ${C.oro}`, opacity: entra(f, w("31")) }} />
      </div>
    </Centro>
  );
};

const Calculo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ces = w("dos");
  const int = w("doscientos");
  const fila = (txt: string, val: string, at: number) => (
    <div style={{ width: 880, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: entra(f, at), translate: `${(1 - entra(f, at)) * -60}px 0px`,
      borderBottom: "2px dashed #ffffff33", paddingBottom: 6 }}>
      <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 36, color: C.gris }}>{txt}</span>
      <span style={{ fontFamily: bebas, fontSize: 64, color: "#fff" }}>{val}</span>
    </div>
  );
  return (
    <Centro gap={20} top={360}>
      <Sfxs cues={[[w("minimo"), "tic"], [w("auxilio"), "tic"], [ces - 10, "subida"], [ces + 14, "ding", 0.7], [int - 8, "pop"], [int + 20, "ding", 0.7]]} />
      {fila("Salario mínimo 2026", "$1.750.905", w("minimo"))}
      {fila("+ Auxilio de transporte", "$249.095", w("auxilio"))}
      <div style={{ height: 10 }} />
      <Caja at={ces - 10} color={C.cielo}>
        <Banco s={130} />
        <div>
          <Cifra hasta={2000000} prefijo="$" at={ces - 10} dur={24} color="#fff" tam={110} />
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris }}>Cesantías · año completo</div>
        </div>
      </Caja>
      <Caja at={int - 8} color={C.oro} desde={1}>
        <Bolsa s={130} />
        <div>
          <Cifra hasta={240000} prefijo="$" at={int - 8} dur={28} color={C.oro} tam={110} />
          <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 32, color: C.gris }}>Intereses (12 %)</div>
        </div>
      </Caja>
    </Centro>
  );
};

const Doble: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const d = w("doble");
  const otra = w("otra");
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("ley"), "golpe"], [otra, "pop"], [d, "golpe"], [d + 8, "ding", 0.7]]} />
      <div style={{ scale: `${salta(f, 2, FPS, 11)}`, rotate: `${Math.sin(f / 4) * (f < 30 ? 4 : 1)}deg` }}><Alerta s={200} /></div>
      <div style={{ fontFamily: bebas, fontSize: 92, lineHeight: 1, color: "#fff", opacity: entra(f, 4) }}>SI NO TE LOS PAGAN A TIEMPO</div>
      <Rotulo at={w("ley")} tam={36} color={C.gris}>LEY 52 DE 1975</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: bebas, fontSize: 96, color: "#fff", opacity: entra(f, w("valor")) }}>
        <span>$240.000</span>
        <span style={{ color: C.oro, opacity: entra(f, otra) }}>+ $240.000</span>
      </div>
      <div style={{ position: "relative", display: "flex", justifyContent: "center", width: 900 }}>
        {f >= d - 2 && <Cifra hasta={480000} desde={240000} prefijo="$" at={d - 2} dur={20} color={C.verde} tam={180} />}
        <div style={{ position: "absolute", right: -40, top: -90 }}><Sello at={d + 4} texto="×2" color={C.oro} giro={10} /></div>
      </div>
    </Centro>
  );
};

const Segunda: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={70} top={380}>
      <Sfxs cues={[[2, "pop"], [w("fondo"), "golpe"], [w("14"), "pop"]]} />
      <Chip at={2} color="#1fae6b" giro={-3}>LA SEGUNDA: CESANTÍAS</Chip>
      <div style={{ position: "relative" }}>
        <Documento at={w("fondo") - 6} encabezado="Plazo 2" titulo="14 DE FEBRERO" ancho={740}
          texto="Se consignan en tu fondo, no te llegan a ti." sello="AL FONDO" selloAt={w("fondo")} selloColor={C.cielo} />
        <div style={{ position: "absolute", top: -90, left: -60, rotate: "-8deg", scale: `${salta(f, w("fondo") - 4, FPS, 12)}` }}><Banco s={170} /></div>
      </div>
    </Centro>
  );
};

const Retraso: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const sal = w("salario");
  const ret = w("retraso");
  const k = interpolate(f, [4, 110], [0, 1], clamp);
  const dias = Math.min(7, Math.floor(interpolate(f, [ret, ret + 40], [1, 8], clamp)));
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [sal, "ding", 0.6], ...Array.from({ length: 6 }, (_, i) => [ret + 6 + i * 6, "tic"] as [number, "tic"])]} />
      <div style={{ scale: `${salta(f, 2, FPS, 12)}` }}><Reloj s={200} v={k} /></div>
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, color: C.oro, scale: `${salta(f, sal - 4, FPS, 11)}` }}>1 DÍA DE SALARIO</div>
      <Rotulo at={ret - 6} tam={40}>POR CADA DÍA DE RETRASO · LEY 50 DE 1990</Rotulo>
      <div style={{ display: "flex", gap: 12, marginTop: 10, opacity: entra(f, ret) }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ width: 96, height: 96, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center",
            background: i < dias ? `${C.rojo}cc` : "rgba(255,255,255,.06)", border: `3px solid ${i < dias ? "#fff" : "#ffffff33"}`,
            fontFamily: bebas, fontSize: 56, color: "#fff" }}>{i + 1}</div>
        ))}
      </div>
    </Centro>
  );
};

const Domingo: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Centro gap={26}>
      <Sfxs cues={[[2, "pop"], [w("2027"), "pop"], [w("2027") + 8, "pop"], [w("domingo"), "golpe"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Chip at={2} color={C.rojo} giro={-4}>OJO</Chip>
        <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff", opacity: entra(f, 4) }}>EN 2027</div>
      </div>
      <Dia at={w("2027")} mes="ENERO" dia="31" semana="DOMINGO" nombre="Intereses de cesantías" color={C.oro} />
      <Dia at={w("2027") + 8} mes="FEB" dia="14" semana="DOMINGO" nombre="Consignación al fondo" color={C.oro} desde="der" />
    </Centro>
  );
};

const Fondo: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [10, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 110, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿EN QUÉ FONDO ESTÁN<br /><span style={{ color: C.oro }}>TUS CESANTÍAS?</span>
      </div>
      <div style={{ position: "relative", scale: `${salta(f, 8, FPS, 11)}` }}>
        <Banco s={260} />
        <div style={{ position: "absolute", right: -90, bottom: -10, rotate: `${Math.sin(f / 5) * 10}deg`, scale: `${salta(f, 10, FPS, 10)}` }}><Lupa s={170} /></div>
      </div>
    </Centro>
  );
};
