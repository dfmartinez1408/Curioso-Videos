# Curioso-Videos

## Generar la narración (edge-tts)

La voz es `es-CO-SalomeNeural`, con la velocidad reducida un 5% (`--rate=-5%`) para que suene más pausada y natural.

```bash
pip install -r requirements.txt

# Desde un texto
python generar_audio.py --texto "Hola, curiosos" -o audio/intro.mp3

# Desde un guion, con subtítulos .srt
python generar_audio.py --archivo guiones/video1.txt -o audio/video1.mp3 --subtitulos
```

Desde la línea de comandos, lo mismo sin el script:

```bash
edge-tts --voice es-CO-SalomeNeural --rate=-5% --text "Hola, curiosos" --write-media audio/intro.mp3
```
