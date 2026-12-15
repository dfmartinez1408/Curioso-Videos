import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, spring, staticFile } from "remotion";

// Tipografías servidas desde public/fonts (el render no depende de internet).
const LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";
const LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
export const bebas = "Bebas Neue";
export const inter = "Inter";
for (const [fam, file, weight] of [["Bebas Neue", "bebas", "400"], ["Inter", "inter", "100 900"]] as const) {
  loadFont({ family: fam, url: staticFile(`fonts/${file}-latin.woff2`), weight, unicodeRange: LATIN });
  loadFont({ family: fam, url: staticFile(`fonts/${file}-latin-ext.woff2`), weight, unicodeRange: LATIN_EXT });
}

export const C = {
  fondo1: "#070b18",
  fondo2: "#111a36",
  oro: "#f5b82e",
  oroOsc: "#c98a0b",
  rojo: "#ff4757",
  naranja: "#ff8a3d",
  verde: "#2ee59d",
  cielo: "#4cc3ff",
  blanco: "#ffffff",
  gris: "#9aa6c8",
  tinta: "#2b2238",
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const suave = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);

/** 0→1 entre los cuadros `at` y `at+dur`, con salida suave. */
export const entra = (f: number, at: number, dur = 14) =>
  interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: suave });

/** Resorte con rebote corto, para que los elementos "salten" al aparecer. */
export const salta = (f: number, at: number, fps = FPS, damping = 11) =>
  spring({ frame: f - at, fps, config: { damping, stiffness: 170, mass: 0.8 } });

/** Número en formato colombiano: 43.867 */
export const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
