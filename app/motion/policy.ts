import { useEffect, useState } from "react";

/**
 * Política de movimiento (decisión D13, 2026-12-13, «término medio»):
 * - `full`: sin «Reducir movimiento» del sistema → todo igual que la referencia.
 * - `gentle`: con «Reducir movimiento» → se mantienen el scroll suave (Lenis), los fundidos de
 *   opacidad y los cambios de color; se quitan desplazamientos grandes, zoom, escalas, rotaciones,
 *   parallax, marquee y la palabra rotatoria (todo queda en su estado final).
 */
export type MotionPolicy = "full" | "gentle";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Lectura puntual (fuera de React o dentro de efectos). En SSR devuelve `full`. */
export function getMotionPolicy(): MotionPolicy {
  if (typeof window === "undefined" || !window.matchMedia) return "full";
  return window.matchMedia(QUERY).matches ? "gentle" : "full";
}

/** ¿Se permiten desplazamientos, escalas, rotaciones, zoom, parallax y bucles de movimiento? */
export const allowsTransformMotion = (p: MotionPolicy = getMotionPolicy()) => p === "full";

/** Hook reactivo: se actualiza si el usuario cambia el ajuste del sistema con la página abierta. */
export function useMotionPolicy(): MotionPolicy {
  const [policy, setPolicy] = useState<MotionPolicy>("full");
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const sync = () => setPolicy(mq.matches ? "gentle" : "full");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return policy;
}
