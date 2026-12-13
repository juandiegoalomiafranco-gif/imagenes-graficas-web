import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { cancelFrame, frame } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const LenisContext = createContext<Lenis | null>(null);

/**
 * Smooth scroll (A39). Un solo bucle de frames compartido con motion. Política D13: Lenis queda
 * ACTIVO también con «Reducir movimiento» (política `gentle`); el scroll suave no es un desplazamiento
 * de elementos.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, autoRaf: false });
    const update = ({ timestamp }: { timestamp: number }) => instance.raf(timestamp);
    frame.update(update, true);
    setLenis(instance);
    return () => {
      cancelFrame(update);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Instancia de Lenis (null antes de hidratar): úsala para `scrollTo`. */
export function useLenis() {
  return useContext(LenisContext);
}
