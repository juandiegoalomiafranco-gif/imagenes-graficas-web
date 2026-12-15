import { animate, inView } from "motion/react";
import { createElement, useEffect, useRef, type ElementType, type ReactNode } from "react";
import { getMotionPolicy, useMotionPolicy } from "./policy";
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

/** Política `gentle` (D13): solo el fundido de opacidad, sin y/x/scale. */
const GENTLE_FROM = {
  fade: { opacity: 0 },
  up: { opacity: 0.001 },
  eyebrow: { opacity: 0.2 },
} as const;

function transitionFor(kind: RevealKind, delay: number, gentle = false) {
  if (kind === "fade" || gentle) return { ...FADE, delay };
  const s = kind === "up" ? SPRING.appear : SPRING.eyebrow;
  return { type: "spring" as const, ...s, delay };
}

/**
 * Reveal al entrar en viewport.
 * SSR: el HTML sale sin estilos en línea ocultos. El estado inicial vive en CSS
 * (`html.js [data-reveal]:not([data-revealed])`, app.css); tras hidratar se anima con
 * keyframes explícitos y al terminar se marca `data-revealed`. Sin JS (sin `.js`) todo es
 * visible. Con movimiento reducido (`gentle`, D13) solo se hace el fundido de opacidad.
 * El eyebrow observa su contenedor (`.eyebrow`, con overflow:hidden): el span ya está trasladado
 * −155 px y dentro de la máscara nunca intersecaría.
 */
export function Reveal({ kind, once, delay = 0, as = "div", className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const repeat = once === undefined ? kind === "eyebrow" : !once;
  const policy = useMotionPolicy();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const gentle = getMotionPolicy() === "gentle";
    const from = gentle ? GENTLE_FROM[kind] : REVEAL_FROM[kind];
    const fromKeys = Object.fromEntries(
      Object.entries(from).map(([k, v]) => [k, [v, (TO[kind] as Record<string, number>)[k]]]),
    );
    const target = kind === "eyebrow" && el.parentElement ? el.parentElement : el;
    let current: { stop: () => void } | null = null;

    let stopInView: (() => void) | undefined;
    stopInView = inView(
      target,
      () => {
        current?.stop();
        el.removeAttribute("data-revealed");
        const a = animate(el, fromKeys, transitionFor(kind, delay, gentle));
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
          current = animate(el, from as Record<string, number>, transitionFor(kind, 0, gentle));
        };
      },
      { amount: REVEAL_AMOUNT[kind] },
    );
    return () => {
      stopInView?.();
      current?.stop();
    };
  }, [kind, delay, repeat, policy]);

  return createElement(as, { ref, className, "data-reveal": kind }, children);
}
