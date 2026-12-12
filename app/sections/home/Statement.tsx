import { useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import type { Lit } from "../../content/types";
import { CornerMarkers } from "../../components/ui/CornerMarkers";
import { GridRails } from "../../components/layout/GridRails";
import "./statement.css";

const BASE = 0.15;
const HOLD_MS = 750; // A12 (estimación)

/**
 * S02 · A11 + A12. Cada letra pasa de opacidad 0.15 a 1 de forma lineal y secuencial (1/N del progreso),
 * con `useScroll({ offset: ["start 0.9", "end 0.6"] })` sobre el titular y sin suavizado. Al llegar a 1
 * (solo hacia delante) la letra recibe `.is-flash` ~0.75 s y vuelve en 300 ms lineales.
 * SSR: el HTML lleva el texto completo sin estilos en línea; el control de opacidad se activa al hidratar.
 * Con movimiento reducido no se toca nada (todas las letras a opacidad 1, sin destello).
 */
export function Statement({ text }: { text: Lit }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.6"] });

  useEffect(() => {
    const h = ref.current;
    if (!h || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(h.querySelectorAll<HTMLElement>("[data-letter]"));
    const n = letters.length;
    const prev = letters.map(() => BASE);
    const timers = new Map<number, number>();
    let lastP = scrollYProgress.get();

    const unflash = (i: number) => {
      const t = timers.get(i);
      if (t !== undefined) clearTimeout(t);
      timers.delete(i);
      letters[i].classList.remove("is-flash");
    };
    const update = (p: number, flash: boolean) => {
      for (let i = 0; i < n; i++) {
        const v = Math.min(1, Math.max(0, p * n - i));
        const o = BASE + (1 - BASE) * v;
        letters[i].style.opacity = String(o);
        if (flash && o >= 1 && prev[i] < 1) {
          letters[i].classList.add("is-flash");
          const t = window.setTimeout(() => unflash(i), HOLD_MS);
          timers.set(i, t);
        } else if (o < 1 && letters[i].classList.contains("is-flash")) {
          unflash(i);
        }
        prev[i] = o;
      }
    };

    update(scrollYProgress.get(), false);
    const raf = requestAnimationFrame(() => {
      lastP = scrollYProgress.get();
      update(lastP, false);
    });
    const off = scrollYProgress.on("change", (p) => {
      update(p, p > lastP);
      lastP = p;
    });
    return () => {
      cancelAnimationFrame(raf);
      off();
      timers.forEach((t) => clearTimeout(t));
      letters.forEach((l) => {
        l.style.opacity = "";
        l.classList.remove("is-flash");
      });
    };
  }, [scrollYProgress]);

  // Las palabras no se parten; los espacios son letras (cuentan para el reparto, como en A11).
  let idx = 0;
  const partes = text.text.split(/(\s)/).filter((s) => s !== "");

  return (
    <section className="statement" data-surface="light" data-section="statement">
      <GridRails tone="light" />
      <CornerMarkers />
      <h2 ref={ref} className="statement__text">
        <span className="sr-only">{text.text}</span>
        <span aria-hidden="true">
          {partes.map((p, wi) => {
            const letras = Array.from(p).map((c) => (
              <span key={idx} className="statement__l" data-letter={idx++}>
                {c}
              </span>
            ));
            return /\s/.test(p) ? letras : (
              <span key={wi} className="statement__w">
                {letras}
              </span>
            );
          })}
        </span>
      </h2>
    </section>
  );
}
