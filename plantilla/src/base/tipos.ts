export type Palabra = { texto: string; inicio: number; fin: number };
export type Linea = { texto: string; inicio: number; fin: number; palabras: Palabra[] };
export type Tiempos = { lineas: Linea[]; duracion: number };

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** Segundo en que se dice `palabra` (n-ésima vez) dentro de la línea, relativo al inicio de la línea. */
export const enLinea = (l: Linea, palabra: string, n = 0): number => {
  const p = l.palabras.filter((w) => norm(w.texto) === norm(palabra));
  if (!p.length) throw new Error(`"${palabra}" no está en: ${l.texto}`);
  return p[Math.min(n, p.length - 1)].inicio - l.inicio;
};
