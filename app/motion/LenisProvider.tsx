import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { cancelFrame, frame } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const LenisContext = createContext<Lenis | null>(null);

/** Smooth scroll (A39). Un solo bucle de frames compartido con motion; apagado con movimiento reducido. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    let update: ((d: { timestamp: number }) => void) | null = null;

    const stop = () => {
      if (update) cancelFrame(update);
      instance?.destroy();
      instance = null;
      update = null;
      setLenis(null);
    };
    const start = () => {
      if (instance) return;
      instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, autoRaf: false });
      const l = instance;
      update = ({ timestamp }) => l.raf(timestamp);
      frame.update(update, true);
      setLenis(l);
    };
    const sync = () => (mq.matches ? stop() : start());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Instancia de Lenis (null con movimiento reducido o antes de hidratar): úsala para `scrollTo`. */
export function useLenis() {
  return useContext(LenisContext);
}
