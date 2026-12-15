/** Springs medidos (mass = 1). Fuente: docs/clon/analisis/animaciones.md § 2.0. */
export const SPRING = {
  /** A01 navbar y CTA de carga */
  nav: { stiffness: 200, damping: 30 },
  /** A17 reveal «up» (h2, párrafos) */
  appear: { stiffness: 500, damping: 80 },
  /** A04 / A09 botón pill y flecha */
  button: { stiffness: 505, damping: 36 },
  /** A16 etiqueta (eyebrow) */
  eyebrow: { stiffness: 540, damping: 64 },
} as const;

/** Suavizado de todo valor ligado al scroll (A13/A21/A32; estimación k235 c70, sobreamortiguado). */
export const SCROLL_SMOOTH = { stiffness: 235, damping: 70 } as const;

export const EASE = {
  ui: [0.4, 0, 0.2, 1],
  word: [0.11, 0.72, 0, 1],
  carousel: [0.32, 0.72, 0, 1],
} as const;

/** A07/A14: curva del fade de párrafos (estimación, RMSE .0044), ≈600 ms. */
export const FADE = { duration: 0.6, ease: [0.7, 0, 0.25, 0.8] as [number, number, number, number] };

/** Umbral de entrada en viewport por tipo de reveal (A14 / A17 / A16). */
export const REVEAL_AMOUNT = { fade: 0.5, up: 0.3, eyebrow: "some" } as const;

/** Estado inicial de cada reveal. Debe coincidir con las reglas `html.js [data-reveal]` de app.css. */
export const REVEAL_FROM = {
  fade: { opacity: 0 },
  up: { opacity: 0.001, y: 50 },
  eyebrow: { opacity: 0.2, x: -155, scale: 0.8 },
} as const;
