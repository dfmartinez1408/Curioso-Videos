# Créditos y licencias de los recursos

Todo lo que usan los videos de Curioso Natural es propio o es libre de derechos o tiene una licencia comercial gratuita.
Al agregar un recurso nuevo, anótalo aquí con su fuente y su licencia.

## Audio

| Recurso | Fuente | Licencia |
|---|---|---|
| Cama musical (`public/sfx/cama.wav`) | Sintetizada por nosotros con `herramientas/musica.py` (pad de acordes + pulso grave) | Propia, sin derechos de terceros |
| Efectos: whoosh, pop, ding, golpe, tic, subida (`public/sfx/*.wav`) | Sintetizados con `herramientas/sfx.py` | Propia, sin derechos de terceros |
| Voz del narrador | Microsoft Edge TTS (es-MX-JorgeNeural; pruebas con es-CO-GonzaloNeural y es-CO-SalomeNeural) vía la librería `edge-tts` (GPL-3.0) | Servicio de síntesis de Microsoft. **Antes de monetizar, revisa sus términos de uso.** |

## Imagen y tipografía

| Recurso | Fuente | Licencia |
|---|---|---|
| Rayo, el conejo narrador (`public/rayo`, `public/rayo2`) | Dibujado en SVG por nosotros; las variantes v2 salen de `herramientas/rayo_v2.py` | Propia |
| Íconos (`src/base/graficos.tsx`) | Dibujados en SVG por nosotros | Propia |
| Bebas Neue | Dharma Type, vía Google Fonts | SIL Open Font License 1.1 |
| Inter | Rasmus Andersson, vía Google Fonts | SIL Open Font License 1.1 |
| Fredoka (estilo caricatura v3) | The Fredoka Project Authors, vía el paquete npm @fontsource/fredoka | SIL Open Font License 1.1 |
| Mapas (`src/geo/*.json`, incluido `medio_oriente.json` de ne_50m_admin_0_countries) | Natural Earth (naturalearthdata.com) | Dominio público |
| Ilustraciones del estilo caricatura v3 (personajes genéricos, banderas simplificadas, aviones, casas, mapas planos) | Dibujadas en SVG por nosotros en `src/v3/Caricatura.tsx` | Propia |
| Texturas v2: grano, papel y bokeh | Generadas en código (feTurbulence de SVG, canvas 2D, CSS) | Propia |
| Modelos 3D v2: documento, sello, monedas, paquete, casa y contrato | Construidos en código con geometrías de three.js | Propia |
| Entorno de luz 3D (RoomEnvironment) | Ejemplos de three.js | MIT |

## Software

| Librería | Licencia |
|---|---|
| Remotion y sus paquetes `@remotion/*` (three, transitions, motion-blur, light-leaks, media, fonts) | Remotion License: gratis para personas y empresas pequeñas; las empresas de más de 3 personas necesitan licencia de empresa (remotion.dev/license) |
| three.js | MIT |
| @react-three/fiber | MIT |
| d3-geo | ISC |
| React | MIT |
| FFmpeg (posproducción de voz y medición de volumen) | LGPL/GPL |
