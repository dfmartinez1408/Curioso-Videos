#!/usr/bin/env python3
"""Genera la narración de los videos con edge-tts.

Voz: es-MX-JorgeNeural, con la velocidad aumentada un 15% (--rate=+15%)
para que los videos se sientan ágiles.

Ejemplos:
    python generar_audio.py --texto "Hola, curiosos" -o audio/intro.mp3
    python generar_audio.py --archivo guiones/video1.txt -o audio/video1.mp3
    python generar_audio.py --archivo guiones/video1.txt -o audio/video1.mp3 --subtitulos
"""

import argparse
import asyncio
import os
import sys
from pathlib import Path
from typing import Optional

import edge_tts

VOZ = "es-MX-JorgeNeural"
VELOCIDAD = "+15%"


async def generar_audio(
    texto: str,
    salida: Path,
    subtitulos: Optional[Path] = None,
    voz: str = VOZ,
    velocidad: str = VELOCIDAD,
) -> None:
    """Convierte `texto` en un MP3 en `salida` y, si se pide, un .srt con los tiempos."""
    salida.parent.mkdir(parents=True, exist_ok=True)
    # aiohttp no usa HTTPS_PROXY por sí solo; se pasa explícito si existe.
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    comunicador = edge_tts.Communicate(texto, voz, rate=velocidad, proxy=proxy)
    generador_subs = edge_tts.SubMaker() if subtitulos else None

    with salida.open("wb") as f:
        async for fragmento in comunicador.stream():
            if fragmento["type"] == "audio":
                f.write(fragmento["data"])
            elif generador_subs and fragmento["type"] in ("WordBoundary", "SentenceBoundary"):
                generador_subs.feed(fragmento)

    if generador_subs and subtitulos:
        subtitulos.parent.mkdir(parents=True, exist_ok=True)
        subtitulos.write_text(generador_subs.get_srt(), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Genera audio con edge-tts (voz es-MX-JorgeNeural, +15%%).")
    fuente = parser.add_mutually_exclusive_group(required=True)
    fuente.add_argument("--texto", help="Texto a narrar.")
    fuente.add_argument("--archivo", type=Path, help="Archivo .txt con el guion.")
    parser.add_argument("-o", "--salida", type=Path, default=Path("audio/narracion.mp3"),
                        help="Ruta del MP3 de salida (por defecto: audio/narracion.mp3).")
    parser.add_argument("--subtitulos", action="store_true",
                        help="Genera también un .srt junto al MP3.")
    parser.add_argument("--voz", default=VOZ, help=f"Voz de edge-tts (por defecto: {VOZ}).")
    parser.add_argument("--rate", default=VELOCIDAD, help=f"Velocidad (por defecto: {VELOCIDAD.replace('%', '%%')}).")
    args = parser.parse_args()

    texto = args.texto if args.texto is not None else args.archivo.read_text(encoding="utf-8")
    texto = texto.strip()
    if not texto:
        print("Error: el texto está vacío.", file=sys.stderr)
        return 1

    srt = args.salida.with_suffix(".srt") if args.subtitulos else None
    asyncio.run(generar_audio(texto, args.salida, srt, args.voz, args.rate))
    print(f"Audio generado: {args.salida}")
    if srt:
        print(f"Subtítulos generados: {srt}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
