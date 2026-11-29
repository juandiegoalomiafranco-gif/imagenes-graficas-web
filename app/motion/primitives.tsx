import { animate, inView } from "motion/react";
import { createElement, useEffect, useRef, type ElementType, type ReactNode } from "react";
import { FADE, REVEAL_AMOUNT, REVEAL_FROM, SPRING } from "./tokens";

export type RevealKind = "fade" | "up" | "eyebrow";

type Props = {
  kind: RevealKind;
  /** Una sola vez (fade/up) o con repetición (eyebrow por defecto, A16). */
  once?: boolean;
  delay?: number;
  as?: ElementType;
  className?: string;
  children?: ReactNode;
};

const TO = {
  fade: { opacity: 1 },
  up: { opacity: 1, y: 0 },
  eyebrow: { opacity: 1, x: 0, scale: 1 },
} as const;

function transitionFor(kind: RevealKind, delay: number) {
  if (kind === "fade") return { ...FADE, delay };
  const s = kind === "up" ? SPRING.appear : SPRING.eyebrow;
  return { type: "spring" as const, ...s, delay };
}

/**
 * Reveal al entrar en viewport.
 * SSR: el HTML sale sin estilos en línea ocultos. El estado inicial vive en CSS
 * (`html.js [data-reveal]:not([data-revealed])`, app.css); tras hidratar se anima con
 * keyframes explícitos y al terminar se marca `data-revealed`. Sin JS (sin `.js`) todo es
 * visible; con movimiento reducido no hay estado oculto ni animación.
 */
export function Reveal({ kind, once, delay = 0, as = "div", className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const repeat = once === undefined ? kind === "eyebrow" : !once;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-revealed", "");
      return;
    }
    const from = REVEAL_FROM[kind];
    const fromKeys = Object.fromEntries(
      Object.entries(from).map(([k, v]) => [k, [v, (TO[kind] as Record<string, number>)[k]]]),
    );
    let current: { stop: () => void } | null = null;

    let stopInView: (() => void) | undefined;
    stopInView = inView(
      el,
      () => {
        current?.stop();
        el.removeAttribute("data-revealed");
        const a = animate(el, fromKeys, transitionFor(kind, delay));
        current = a;
        a.then(() => el.setAttribute("data-revealed", ""));
        if (!repeat) {
          queueMicrotask(() => stopInView?.());
          return;
        }
        // Al salir del viewport (por abajo o arriba) vuelve al estado inicial con el mismo spring.
        return () => {
          current?.stop();
          el.removeAttribute("data-revealed");
          current = animate(el, from as Record<string, number>, transitionFor(kind, 0));
        };
      },
      { amount: REVEAL_AMOUNT[kind] },
    );
    return () => {
      stopInView?.();
      current?.stop();
    };
  }, [kind, delay, repeat]);

  return createElement(as, { ref, className, "data-reveal": kind }, children);
}
