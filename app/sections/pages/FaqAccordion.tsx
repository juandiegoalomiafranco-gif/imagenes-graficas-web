import { useId, useState, type ReactNode } from "react";
import { GridRails } from "../../components/layout/GridRails";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { Reveal } from "../../motion/primitives";
import "./patterns.css";

export type FaqItem = { question: string; answer: ReactNode };

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  items: FaqItem[];
  /** El primer ítem viene abierto (como en la referencia). */
  openFirst?: boolean;
};

function Chevron() {
  return (
    <svg className="faq__chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * P07 · Acordeón de preguntas. Ítems independientes (abrir uno no cierra los demás), con
 * `<button aria-expanded>` y región asociada. La respuesta siempre está en el HTML; el cierre
 * es CSS (altura animada con grid y `visibility`).
 */
export function FaqAccordion({ eyebrow, title, lead, items, openFirst = true }: Props) {
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set(openFirst && items.length ? [0] : []));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section className="pat faq" data-pattern="faq-accordion" data-surface="light">
      <GridRails tone="light" />
      <div className="faq__inner">
        <div className="faq__head">
          <Eyebrow label={eyebrow} />
          <Reveal kind="up" as="h2" className="faq__title t-h2">
            {title}
          </Reveal>
          {lead ? <p className="faq__lead t-body">{lead}</p> : null}
        </div>
        <ul className="faq__list">
          {items.map((item, i) => {
            const isOpen = open.has(i);
            return (
              <li key={`${uid}-${i}`} className="faq__item" data-open={isOpen}>
                <h3 className="faq__q t-h5">
                  <button
                    type="button"
                    className="faq__btn"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span className="faq__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                    <Chevron />
                  </button>
                </h3>
                <div className="faq__panel" data-open={isOpen} id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`}>
                  <div className="faq__panel-clip">
                    <div className="faq__answer t-body">{item.answer}</div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
