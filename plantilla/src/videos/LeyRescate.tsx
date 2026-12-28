import { interpolate, useCurrentFrame } from "remotion";
import { Sfxs } from "../base/Sfx";
import { Centro, Linea } from "../base/VideoCN";
import { Barras, Bolsa, Botella, Calendario, Cifra, Columnas, Documento, Marca, Mazo, Persona, Rotulo, Tijeras } from "../base/graficos";
import { C, FPS, bebas, clamp, entra, salta } from "../base/estilo";
import { enLinea, type Tiempos } from "../base/tipos";
import { Cierre, type WF } from "./Catatumbo";
import { Chip } from "./Festivos2027";

export const meta = { tag: "Aprobada por el Congreso", titulo: "LEY DE RESCATE", subtitulo: "4 cambios para tu bolsillo", tema: "noticia" as const, musica: true };

export const LeyRescate: React.FC<{ t: Tiempos }> = ({ t }) => {
  const w = (i: number): WF["w"] => (p, n = 0) => Math.round(enLinea(t.lineas[i], p, n) * FPS);
  return (
    <>
      <Linea t={t} i={0}><Gancho w={w(0)} /></Linea>
      <Linea t={t} i={1}><Firma w={w(1)} /></Linea>
      <Linea t={t} i={2}><Uno w={w(2)} /></Linea>
      <Linea t={t} i={3}><Mensual w={w(3)} /></Linea>
      <Linea t={t} i={4}><Dos w={w(4)} /></Linea>
      <Linea t={t} i={5}><Tres w={w(5)} /></Linea>
      <Linea t={t} i={6}><Cuatro w={w(6)} /></Linea>
      <Linea t={t} i={7}><Meta w={w(7)} /></Linea>
      <Linea t={t} i={8}><Pregunta w={w(8)} /></Linea>
      <Linea t={t} i={9}><Cierre w={w(9)} /></Linea>
    </>
  );
};

/** Número del cambio en círculo + título, arriba de cada escena. */
export const Cambio: React.FC<{ n: number; titulo: string; at?: number }> = ({ n, titulo, at = 2 }) => {
  const f = useCurrentFrame();
  const s = salta(f, at, FPS, 12);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22, scale: `${s}`, opacity: Math.min(1, s * 2) }}>
      <div style={{ width: 96, height: 96, borderRadius: 48, background: C.oro, color: C.tinta, fontFamily: bebas, fontSize: 80, lineHeight: "100px",
        textAlign: "center", boxShadow: `0 0 36px ${C.oro}88`, border: "5px solid #fff" }}>{n}</div>
      <div style={{ fontFamily: bebas, fontSize: 88, color: "#fff", lineHeight: 1 }}>{titulo}</div>
    </div>
  );
};

const Gancho: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const ap = w("aprobó");
  const golpe = interpolate(f, [ap - 8, ap, ap + 8], [0, 1, 0], clamp);
  const cu = w("cuatro");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[44, "pop"], [ap, "golpe"], [w("Rescate"), "ding", 0.6], ...[0, 1, 2, 3].map((i) => [cu + i * 4, "pop"] as [number, "pop"]), [w("bolsillo"), "pop"]]} />
      <div style={{ position: "relative", scale: `${salta(f, 44, FPS, 12)}` }}>
        <Columnas s={280} />
        <div style={{ position: "absolute", top: -30, right: -170 }}><Mazo s={190} g={golpe} /></div>
        <div style={{ position: "absolute", bottom: 0, left: -150, scale: `${salta(f, w("bolsillo"), FPS, 10)}` }}><Bolsa s={150} /></div>
      </div>
      <div style={{ fontFamily: bebas, fontSize: 120, lineHeight: 1, color: C.oro, scale: `${salta(f, w("Ley"), FPS, 11)}`, textShadow: `0 0 40px ${C.oro}66` }}>LEY DE RESCATE</div>
      <div style={{ display: "flex", gap: 24 }}>
        {[1, 2, 3, 4].map((n, i) => {
          const s = salta(f, cu + i * 4, FPS, 11);
          return <div key={n} style={{ width: 110, height: 110, borderRadius: 26, scale: `${s}`, opacity: Math.min(1, s * 2), background: "rgba(255,255,255,.08)",
            border: `4px solid ${C.cielo}`, fontFamily: bebas, fontSize: 84, lineHeight: "112px", textAlign: "center", color: "#fff" }}>{n}</div>;
        })}
      </div>
    </Centro>
  );
};

const Firma: React.FC<WF> = ({ w }) => (
  <Centro gap={70} top={380}>
    <Sfxs cues={[[2, "pop"], [6, "pop"], [w("firma"), "golpe"]]} />
    <Chip at={2} color={C.rojo} giro={-3}>OJO</Chip>
    <Documento at={6} encabezado="Aprobada en el Congreso" titulo="LEY DE RESCATE" ancho={780}
      texto="Falta la sanción presidencial." sello="FALTA LA FIRMA" selloAt={w("firma")} selloColor={C.rojo} />
  </Centro>
);

const Uno: React.FC<WF> = ({ w }) => {
  const a = w("1.400");
  const b = w("1.040");
  const m = w("54");
  return (
    <Centro gap={14} top={350}>
      <Sfxs cues={[[w("tope"), "pop"], [a, "pop"], [b, "golpe", 0.7], [m - 6, "subida"], [m + 14, "ding", 0.7]]} />
      <Cambio n={1} titulo="DECLARAR RENTA" />
      <Barras max={1400} alto={320} ancho={250} guias barras={[
        { etiqueta: "ANTES", valor: 1400, texto: "1.400 UVT", color: C.cielo, at: w("gente") },
        { etiqueta: "CON LA LEY", valor: 1040, texto: "1.040 UVT", color: C.oro, at: b },
      ]} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
        <span style={{ fontFamily: bebas, fontSize: 70, color: C.gris, opacity: entra(useCurrentFrame(), m - 6) }}>≈</span>
        <Cifra hasta={54} prefijo="$" sufijo=" MILLONES/AÑO" at={m - 6} dur={20} color={C.verde} tam={96} />
      </div>
    </Centro>
  );
};

const Mensual: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("cuatro");
  const dec = w("Declarar", 1);
  const pagar = w("pagar");
  return (
    <Centro gap={30}>
      <Sfxs cues={[[at - 6, "subida"], [w("mes") + 4, "ding", 0.7], [w("declarar"), "pop"], [dec, "pop"], [pagar, "golpe"]]} />
      <Rotulo at={2} tam={40} color={C.gris}>EN PROMEDIO, SI TE ENTRAN MÁS DE</Rotulo>
      <Cifra hasta={4.5} dec={1} prefijo="$" sufijo=" M" at={Math.min(at - 6, 20)} dur={Math.max(20, w("mes") + 4 - Math.min(at - 6, 20))} color={C.oro} tam={220} />
      <Rotulo at={w("mes")} tam={46}>AL MES → TE TOCA DECLARAR</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 30, opacity: entra(f, dec) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><Marca si at={dec} s={80} /><span style={{ fontFamily: bebas, fontSize: 90, color: "#fff" }}>DECLARAR</span></div>
        <span style={{ fontFamily: bebas, fontSize: 130, color: C.oro, scale: `${salta(f, pagar, FPS, 10)}` }}>≠</span>
        <span style={{ fontFamily: bebas, fontSize: 90, color: "#fff", opacity: entra(f, pagar) }}>PAGAR</span>
      </div>
      <Rotulo at={pagar} tam={34} color={C.gris}>NO SIEMPRE</Rotulo>
    </Centro>
  );
};

const Dos: React.FC<WF> = ({ w }) => {
  const a = w("41");
  const b = w("33");
  return (
    <Centro gap={16} top={360}>
      <Sfxs cues={[[w("exenta"), "pop"], [a, "pop"], [b, "golpe", 0.7]]} />
      <Cambio n={2} titulo="RENTA EXENTA" />
      <Rotulo at={w("asalariados")} tam={36} color={C.gris}>DE LOS ASALARIADOS · AL AÑO</Rotulo>
      <Barras max={41} alto={300} ancho={260} guias barras={[
        { etiqueta: "ANTES", valor: 41, texto: "~$41 M", color: C.cielo, at: Math.min(a, w("asalariados")) },
        { etiqueta: "CON LA LEY", valor: 33, texto: "~$33 M", color: C.rojo, at: b },
      ]} />
    </Centro>
  );
};

const Tres: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const a = w("5");
  const b = w("19");
  return (
    <Centro gap={14} top={350}>
      <Sfxs cues={[[2, "pop"], [w("Licores"), "pop"], [a, "pop"], [b, "golpe"], [w("transicion"), "tic"]]} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Cambio n={3} titulo="EL TRAGO" />
        <div style={{ scale: `${salta(f, w("Licores"), FPS, 11)}`, rotate: `${Math.sin(f / 8) * 6}deg` }}><Botella s={130} /></div>
      </div>
      <Rotulo at={w("Licores")} tam={36} color={C.gris}>IVA DE LICORES Y VINOS</Rotulo>
      <Barras max={19} alto={300} ancho={250} guias barras={[
        { etiqueta: "HOY", valor: 5, texto: "5 %", color: C.cielo, at: a },
        { etiqueta: "EN 4 MESES", sub: "tras la transición", valor: 19, texto: "19 %", color: C.rojo, at: b },
      ]} />
    </Centro>
  );
};

const Cuatro: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const el = w("eliminar");
  const rec = w("recortar");
  return (
    <Centro gap={24}>
      <Sfxs cues={[[2, "pop"], [w("seis"), "ding", 0.6], [w("fusionar"), "whoosh", 0.6], [el, "golpe", 0.7], [rec, "pop"]]} />
      <Cambio n={4} titulo="FACULTADES" />
      <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: entra(f, w("seis") - 4) }}>
        <div style={{ scale: `${salta(f, w("seis") - 4, FPS, 11)}` }}><Calendario mes="PLAZO" dia="6" s={170} /></div>
        <div style={{ fontFamily: bebas, fontSize: 90, color: "#fff" }}>MESES PARA<br /><span style={{ color: C.oro }}>EL PRESIDENTE</span></div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: 10 }}>
        {[0, 1, 2].map((i) => {
          const x = i === 1 ? entra(f, el, 10) : 0;
          return <div key={i} style={{ position: "relative", opacity: entra(f, w("fusionar") + i * 3) * (1 - 0.6 * x),
            translate: `${i === 0 ? entra(f, w("fusionar") + 6) * 40 : i === 2 ? entra(f, w("fusionar") + 6) * -40 : 0}px 0px` }}>
            <Columnas s={140} />
            {i === 1 && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, color: C.rojo,
              opacity: x, fontFamily: bebas }}>✕</div>}
          </div>;
        })}
        <div style={{ scale: `${salta(f, rec - 4, FPS, 11)}`, marginLeft: 20 }}><Tijeras s={150} a={0.5 + 0.5 * Math.sin(f / 3)} /></div>
        <div style={{ display: "flex", gap: 4 }}>
          {Array.from({ length: 4 }, (_, i) => <div key={i} style={{ opacity: entra(f, rec - 4) * (i === 3 ? 1 - entra(f, rec + 6) * 0.8 : 1) }}><Persona s={52} /></div>)}
        </div>
      </div>
    </Centro>
  );
};

const Meta: React.FC<WF> = ({ w }) => {
  const f = useCurrentFrame();
  const at = w("2");
  return (
    <Centro gap={20}>
      <Sfxs cues={[[2, "subida"], [Math.max(22, at + 6), "ding", 0.8], [w("2030"), "pop"]]} />
      <Rotulo at={2} tam={40} color={C.gris}>LA META: AHORRAR</Rotulo>
      <Cifra hasta={2} sufijo=" %" at={2} dur={Math.max(22, at + 6)} color={C.oro} tam={280} />
      <Rotulo at={w("PIB") - 4} tam={46}>DEL PIB</Rotulo>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, opacity: entra(f, w("hacia")), scale: `${salta(f, w("hacia"), FPS, 12)}` }}>
        <div style={{ fontFamily: bebas, fontSize: 80, color: "#fff" }}>HACIA</div>
        <Calendario mes="META" dia="2030" s={200} />
      </div>
    </Centro>
  );
};

const Pregunta: React.FC<WF> = () => {
  const f = useCurrentFrame();
  return (
    <Centro gap={30}>
      <Sfxs cues={[[2, "pop"], [8, "pop"]]} />
      <div style={{ fontFamily: bebas, fontSize: 130, lineHeight: 1, textAlign: "center", color: "#fff", scale: `${salta(f, 2, FPS, 12)}` }}>
        ¿ESTA LEY<br /><span style={{ color: C.oro }}>TE TOCA A TI?</span>
      </div>
      <div style={{ scale: `${salta(f, 8, FPS, 10)}`, rotate: `${Math.sin(f / 5) * 6}deg` }}><Bolsa s={220} /></div>
    </Centro>
  );
};
