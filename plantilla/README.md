# Plantilla de videos de Curioso Natural (Remotion)

Arma cada video desde su guion. Incluye:

- narración de Jorge (es-MX-JorgeNeural, +15 %, pausas de 0,12 s);
- subtítulos palabra por palabra;
- Rayo, el conejo narrador;
- mapas vectoriales de Natural Earth;
- contadores, tarjetas e íconos animados.

## Hacer un video

1. Narración y tiempos de cada palabra:
   ```
   python ../herramientas/narrar.py ../NN_tema/guion.txt public/tema
   ```
   Escribe `public/tema/narracion.wav`, `tiempos.json` y `boca.json`.
2. Escenas: crea `src/videos/Tema.tsx` (guíate por `Catatumbo.tsx`) y regístralo en `src/Root.tsx`.
3. Vista previa: `npx remotion studio`
4. Render: `npx remotion render Tema out/tema.mp4 --codec=h264 --crf=18`

## Piezas (`src/base/`)

| Pieza | Qué hace |
|---|---|
| `VideoCN` | Arma el video: fondo, escenas por línea (`<Linea>`), cabecera, Rayo, subtítulos y audio. |
| `Mapa` | Cámara que se mueve entre cajas geográficas, con departamentos resaltados, países teñidos, zonas, pines y etiquetas. |
| `graficos` | `Contador`, `Tarjeta`, `Rejilla`, `Rotulo`, `Sello` e íconos (casco, dron, hoja de coca, casa, avión, escudo…). |
| `Rayo` | El narrador. Grande al inicio, luego en un círculo pequeño a la izquierda, y otra vez grande en el cierre. La boca sigue la voz. |

Los mapas usan datos de [Natural Earth](https://www.naturalearthdata.com/), que son de dominio público. Las tipografías (Bebas Neue e Inter, licencia OFL) están en `public/fonts`, así el render no depende de internet.
