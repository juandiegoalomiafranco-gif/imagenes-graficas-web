import { useEffect, useId, useState } from "react";
import { GridRails } from "../../components/layout/GridRails";
import { Eyebrow } from "../../components/ui/Eyebrow";
import type { Item } from "../../content/types";
import { Reveal } from "../../motion/primitives";
import "./patterns.css";

type Props = {
  eyebrow: string;
  title: string;
  /** 3–4 pasos (P03 son 4 columnas; la plantilla de línea puede traer 3). */
  items: Item[];
  /** Avance automático en ms; 0 lo desactiva. Con movimiento reducido nunca avanza. */
  autoAdvanceMs?: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/**
 * P03 · Acordeón de proceso. Desktop: 4 columnas de 440 px; la activa se expande (transición de
 * 900 ms) y las demás se pliegan a 40 px. Phone/tablet: lista vertical con línea de progreso.
 * Avanza solo cada `autoAdvanceMs`; se pausa con el puntero o el foco dentro y se detiene con
 * movimiento reducido. Todo el texto está en el HTML; el plegado es CSS.
 */
export function StepAccordion({ eyebrow, title, items, autoAdvanceMs = 8000 }: Props) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const n = items.length;

  useEffect(() => {
    if (!autoAdvanceMs || reduced || paused || n < 2) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), autoAdvanceMs);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced, autoAdvanceMs, n]);

  return (
    <section
      className="pat steps"
      data-pattern="step-accordion"
      data-surface="light"
      data-paused={paused}
      style={{ "--step-ms": `${autoAdvanceMs}ms` } as React.CSSProperties}
    >
      <GridRails tone="light" />
      <div className="steps__inner">
        <div className="steps__label">
          <Eyebrow label={eyebrow} />
        </div>
        <div className="steps__main">
          <Reveal kind="up" as="h2" className="steps__title t-h2">
            {title}
          </Reveal>
          <ol
            className="steps__list"
            data-active={active}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
            }}
          >
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <li key={`${uid}-${i}`} className="step" data-step={i} data-active={isActive}>
                  <span className="step__bar" aria-hidden="true" />
                  <button
                    type="button"
                    className="step__head"
                    id={`${uid}-h${i}`}
                    aria-expanded={isActive}
                    aria-controls={`${uid}-p${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="step__num t-h4">{pad(i + 1)}</span>
                    <span className="step__title t-h4">{item.title.text}</span>
                  </button>
                  <div className="step__panel" id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-h${i}`}>
                    {item.body ? <p className="step__text t-body">{item.body.text}</p> : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
