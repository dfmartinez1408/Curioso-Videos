import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { FPS, H, W } from "./base/estilo";
import { VideoCN, type PropsVideo } from "./base/VideoCN";
import { VideoV2 } from "./v2/VideoV2";
import { LeyYaEsLeyV2, meta as metaLeyYaEsLeyV2 } from "./videos/v2/LeyYaEsLeyV2";
import { ColombiaOnuV2, meta as metaColombiaOnuV2 } from "./videos/v2/ColombiaOnuV2";
import { Uvt2027V2, meta as metaUvt2027V2 } from "./videos/v2/Uvt2027V2";
import { VideoV3 } from "./v3/VideoV3";
import { IranEeuuV3 } from "./videos/v3/IranEeuuV3";
import { GasolinaV3 } from "./videos/v3/GasolinaV3";
import { SoatOficialV2, meta as metaSoatOficialV2 } from "./videos/v2/SoatOficialV2";
import { Bolivar, meta as metaBolivar } from "./videos/Bolivar";
import { Catatumbo, meta as metaCatatumbo } from "./videos/Catatumbo";
import { Leticia, meta as metaLeticia } from "./videos/Leticia";
import { Natilla, meta as metaNatilla } from "./videos/Natilla";
import { Relaciones, meta as metaRelaciones } from "./videos/Relaciones";
import { Salario2027, meta as metaSalario2027 } from "./videos/Salario2027";
import { Aranceles, meta as metaAranceles } from "./videos/Aranceles";
import { ColMayor, meta as metaColMayor } from "./videos/ColMayor";
import { PapaNoelVideo, meta as metaPapaNoel } from "./videos/PapaNoel";
import { Festivos2027, meta as metaFestivos } from "./videos/Festivos2027";
import { NocheDePaz, meta as metaNocheDePaz } from "./videos/NocheDePaz";
import { Cesantias, meta as metaCesantias } from "./videos/Cesantias";
import { DoceUvas, meta as metaDoceUvas } from "./videos/DoceUvas";
import { LeyRescate, meta as metaLeyRescate } from "./videos/LeyRescate";
import { TasasBanrep, meta as metaTasasBanrep } from "./videos/TasasBanrep";
import { TemuSheinIva, meta as metaTemuSheinIva } from "./videos/TemuSheinIva";
import { ContratistasOps, meta as metaContratistasOps } from "./videos/ContratistasOps";
import { LeyYaEsLey, meta as metaLeyYaEsLey } from "./videos/LeyYaEsLey";
import { Soat2027, meta as metaSoat2027 } from "./videos/Soat2027";
import { AtaqueCuba, meta as metaAtaqueCuba } from "./videos/AtaqueCuba";
import { ReformaCalendario, meta as metaReformaCalendario } from "./videos/ReformaCalendario";
import { OpsRecortes, meta as metaOpsRecortes } from "./videos/OpsRecortes";

/** Lee tiempos.json y boca.json de la carpeta del video y fija la duración. */
const cargar: CalculateMetadataFunction<PropsVideo> = async ({ props }) => {
  const [tiempos, boca] = await Promise.all([
    fetch(staticFile(`${props.carpeta}/tiempos.json`)).then((r) => r.json()),
    fetch(staticFile(`${props.carpeta}/boca.json`)).then((r) => r.json()),
  ]);
  return { durationInFrames: Math.ceil(tiempos.duracion * FPS), props: { ...props, tiempos, boca } };
};

const videos = [
  { id: "Catatumbo", carpeta: "catatumbo", Escenas: Catatumbo, meta: metaCatatumbo },
  { id: "Bolivar", carpeta: "bolivar", Escenas: Bolivar, meta: metaBolivar },
  { id: "Leticia", carpeta: "leticia", Escenas: Leticia, meta: metaLeticia },
  { id: "Natilla", carpeta: "natilla", Escenas: Natilla, meta: metaNatilla },
  { id: "Relaciones", carpeta: "relaciones", Escenas: Relaciones, meta: metaRelaciones },
  { id: "Salario2027", carpeta: "salario2027", Escenas: Salario2027, meta: metaSalario2027 },
  { id: "Aranceles", carpeta: "aranceles", Escenas: Aranceles, meta: metaAranceles },
  { id: "ColMayor", carpeta: "colmayor", Escenas: ColMayor, meta: metaColMayor },
  { id: "PapaNoel", carpeta: "papanoel", Escenas: PapaNoelVideo, meta: metaPapaNoel },
  { id: "Festivos2027", carpeta: "festivos2027", Escenas: Festivos2027, meta: metaFestivos },
  { id: "NocheDePaz", carpeta: "nochedepaz", Escenas: NocheDePaz, meta: metaNocheDePaz },
  { id: "Cesantias", carpeta: "cesantias", Escenas: Cesantias, meta: metaCesantias },
  { id: "DoceUvas", carpeta: "docesuvas", Escenas: DoceUvas, meta: metaDoceUvas },
  { id: "LeyRescate", carpeta: "leyrescate", Escenas: LeyRescate, meta: metaLeyRescate },
  { id: "TasasBanrep", carpeta: "tasasbanrep", Escenas: TasasBanrep, meta: metaTasasBanrep },
  { id: "TemuSheinIva", carpeta: "temusheiniva", Escenas: TemuSheinIva, meta: metaTemuSheinIva },
  { id: "ContratistasOps", carpeta: "contratistasops", Escenas: ContratistasOps, meta: metaContratistasOps },
  { id: "LeyYaEsLey", carpeta: "leyrescateyaesley", Escenas: LeyYaEsLey, meta: metaLeyYaEsLey },
  { id: "Soat2027", carpeta: "soat2027", Escenas: Soat2027, meta: metaSoat2027 },
  { id: "AtaqueCuba", carpeta: "ataquecuba", Escenas: AtaqueCuba, meta: metaAtaqueCuba },
  { id: "ReformaCalendario", carpeta: "reformacalendario", Escenas: ReformaCalendario, meta: metaReformaCalendario },
  { id: "OpsRecortes", carpeta: "opsrecortes", Escenas: OpsRecortes, meta: metaOpsRecortes },
];

// Plantilla v2 (piloto): fondo 2.5D, 3D, transiciones, acabado de cine, Rayo v2 y voz v2. La v1 sigue intacta.
const videosV2 = [
  { id: "LeyYaEsLeyV2", carpeta: "leyrescateyaesley_v2", Escenas: LeyYaEsLeyV2, meta: metaLeyYaEsLeyV2 },
  { id: "ColombiaOnuV2", carpeta: "colombiaonu", Escenas: ColombiaOnuV2, meta: metaColombiaOnuV2 },
  { id: "Uvt2027V2", carpeta: "uvt2027", Escenas: Uvt2027V2, meta: metaUvt2027V2 },
  { id: "SoatOficialV2", carpeta: "soatoficial", Escenas: SoatOficialV2, meta: metaSoatOficialV2 },
];

// Estilo v3 "caricatura explicativa" (ilustración plana 2D): ESTILO POR DEFECTO desde el 2-1-2027. Ver ESTILO_CARICATURA.md y V3.md.
const videosV3 = [
  { id: "IranEeuuV3", carpeta: "iran", Escenas: IranEeuuV3 },
  { id: "GasolinaV3", carpeta: "gasolina", Escenas: GasolinaV3 },
];

export const RemotionRoot: React.FC = () => (
  <>
    {videosV3.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={(p: PropsVideo) => <VideoV3 {...p} Escenas={v.Escenas} />}
        durationInFrames={FPS * 60}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ carpeta: v.carpeta, tiempos: null, boca: [] } as PropsVideo}
        calculateMetadata={cargar}
      />
    ))}
    {videosV2.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={(p: PropsVideo) => <VideoV2 {...p} {...v.meta} Escenas={v.Escenas} />}
        durationInFrames={FPS * 60}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ carpeta: v.carpeta, tiempos: null, boca: [] } as PropsVideo}
        calculateMetadata={cargar}
      />
    ))}
    {videos.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={(p: PropsVideo) => <VideoCN {...p} {...v.meta} Escenas={v.Escenas} />}
        durationInFrames={FPS * 60}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ carpeta: v.carpeta, tiempos: null, boca: [] } as PropsVideo}
        calculateMetadata={cargar}
      />
    ))}
  </>
);
