# Curioso-Videos

## Generar la narración (edge-tts)

La voz es `es-MX-JorgeNeural`, con la velocidad aumentada un 15% (`--rate=+15%`) para que los videos se sientan rápidos.

```bash
pip install -r requirements.txt

# Desde un texto
python generar_audio.py --texto "Hola, curiosos" -o audio/intro.mp3

# Desde un guion, con subtítulos .srt
python generar_audio.py --archivo guiones/video1.txt -o audio/video1.mp3 --subtitulos
```

Desde la línea de comandos, lo mismo sin el script:

```bash
edge-tts --voice es-MX-JorgeNeural --rate=+15% --text "Hola, curiosos" --write-media audio/intro.mp3
```

## Cambiar la voz de un video ya terminado

`herramientas/` tiene el proceso con el que se pasaron a la voz de Jorge los videos ya programados. Sirve cuando solo existe el MP4 final, con los subtítulos ya incrustados:

1. `ocr.py <carpeta>`: lee los subtítulos incrustados cuadro por cuadro (tesseract) y guarda `caps.json` con sus tiempos.
2. `transcribe.py small <carpeta>`: transcribe la voz original con Whisper y guarda `asr.json` con los tiempos de cada palabra.
3. Escribir `guion.txt` en la carpeta, con una frase por línea y los números en letras, revisando la transcripción contra los subtítulos.
4. `revoz.py <carpeta>`: genera cada frase con Jorge, ubica cada frase en el momento en que aparece su subtítulo y desacelera solo lo necesario cada tramo del video para que los subtítulos sigan sincronizados. El resultado es `<carpeta>_jorge.mp4`.

Cada carpeta debe contener `original.mp4`. Requisitos: `ffmpeg`, `tesseract-ocr` + `tesseract-ocr-spa`, `pip install openai-whisper pillow numpy`.

Para videos nuevos, lo ideal es generar la narración con Jorge **antes** de montar el video, para que subtítulos y animaciones se ajusten a esa voz desde el inicio.

Los guiones de los videos de diciembre de 2026 están en `guiones/`.
