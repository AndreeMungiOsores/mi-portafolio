import manifest from "./manifest-2d.json";
import type { Reel } from "./reels";

/**
 * Animación 2D y motion graphics hechos con Claude. Es un conjunto APARTE de
 * los videos con IA de `reels.ts`: otra carpeta (`public/videos-2d`), otro
 * manifiesto (`manifest-2d.json`) y su propia sección en /servicios/videos.
 *
 * Para añadir una pieza: copiar el .mp4 a una carpeta, correr
 *   npm run videos -- "<carpeta>" 2d
 * y escribir aquí su título y etiqueta. El orden de la galería es el de ORDER.
 */
const COPY: Record<string, { title: string; tag: string }> = {
  "animacion-gatos-parque-kennedy": { title: "Los gatos del Parque Kennedy", tag: "Animación 2D" },
  "animacion-pajarito-negro-de-lima": { title: "El pajarito negro de Lima", tag: "Animación 2D" },
  "animacion-consumo-electrico": { title: "¿Cuánta luz gastan tus aparatos enchufados?", tag: "Animación 2D" },
  "animacion-ceba-san-martin": { title: "Spot CEBA San Martín de Porres", tag: "Animación 2D" },
  "animacion-eurobraces-ortodoncia": { title: "Ortodoncia: ¿mentón hacia atrás?", tag: "Motion graphics" },
};
const ORDER = Object.keys(COPY);

export const animReels: Reel[] = manifest
  .map((entry) => ({ ...entry, ...(COPY[entry.slug] ?? { title: entry.slug, tag: "Animación 2D" }) }))
  .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
