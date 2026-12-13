import { animate, inView } from "motion/react";
import { useEffect, useRef } from "react";
import { GridRails } from "../../components/layout/GridRails";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PillButton } from "../../components/ui/PillButton";
import type { Cifra, Lit } from "../../content/types";
import { FADE } from "../../motion/tokens";
import { getMotionPolicy } from "../../motion/policy";
import "./stats.css";

/** A24: conteo lineal de 1,5 s, ≈50 ms de retardo. */
const COUNT = { duration: 1.5, delay: 0.05 } as const;
/** A25 (estimación): spring k650 c43 del contenedor de cada cifra, con 0,19 s de retardo. */
const BOX_SPRING = { type: "spring", stiffness: 650, damping: 43, delay: 0.19 } as const;

/** AspektaVF no trae «²»: se pinta como «m» + <sup> con «2» dibujado por CSS; el «²» real queda oculto para conservar el texto. */
function renderSuffix(suffix: string) {
  const i = suffix.indexOf("²");
  if (i < 0) return suffix;
  return (
    <>
      {suffix.slice(0, i)}
      <sup className="sup2" data-sup="2">
        <span className="sup2__g">²</span>
      </sup>
      {suffix.slice(i + 1)}
    </>
  );
}


/** Política D13: con `gentle` los contadores muestran el valor final y la caja solo hace fundido. */
const gentle = () => getMotionPolicy() === "gentle";

/** Formato es-CO: punto de miles. (`Intl` con es-CO no agrupa los números de 4 cifras.) */
export function formatMiles(n: number) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Cifra con conteo (A24). El HTML (SSR, sin JS o con movimiento reducido) lleva el valor final.
 * Tras hidratar vuelve a 0 y cuenta al entrar en el viewport; al salir se reinicia a 0.
 */
function Counter({ item }: { item: Cifra }) {
  const num = useRef<HTMLSpanElement>(null);
  const { value } = item;

  useEffect(() => {
    const el = num.current;
    if (!el || gentle()) return;
    const write = (v: number) => {
      el.textContent = formatMiles(v);
    };
    write(0);
    let run: { stop: () => void } | null = null;
    const stopInView = inView(
      el,
      () => {
        run?.stop();
        run = animate(0, value, { ...COUNT, ease: "linear", onUpdate: write, onComplete: () => write(value) });
        return () => {
          run?.stop();
          write(0);
        };
      },
      { amount: 0.5 },
    );
    return () => {
      stopInView();
      run?.stop();
      write(value);
    };
  }, [value]);

  const final = `${item.prefix ?? ""}${formatMiles(value)}${item.suffix}`;
  return (
    <>
      <span className="t-stat stat__figure" data-counter aria-hidden="true">
        {item.prefix}
        <span ref={num} data-counter-num>{formatMiles(value)}</span>
        {item.suffix && <span className="stat__suffix">{renderSuffix(item.suffix)}</span>}
      </span>
      <span className="stat__sr">{final}</span>
    </>
  );
}

/** A25: contenedor de cada cifra, una sola vez (estado inicial en CSS; ver stats.css). */
function StatBox({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const soft = gentle();
    let current: { stop: () => void } | null = null;
    const stop = inView(
      el,
      () => {
        current = soft
          ? animate(el, { opacity: [0.001, 1] }, { ...FADE, delay: BOX_SPRING.delay })
          : animate(el, { opacity: [0.001, 1], y: [26, 0], scale: [0.9, 1] }, BOX_SPRING);
        (current as unknown as Promise<void>).then(() => el.setAttribute("data-revealed", ""));
        queueMicrotask(() => stop());
      },
      { amount: 0.5 },
    );
    return () => {
      stop();
      current?.stop();
    };
  }, []);
  return (
    <div className="stat__box" data-stat-box ref={ref}>
      {children}
    </div>
  );
}

type Props = {
  etiqueta: string;
  titulo: Lit;
  texto?: Lit;
  items: Cifra[];
  cta?: { label: string; href: string };
};

/** S07 · Cifras: cabecera partida + fila de 3 celdas con contador (A24/A25). */
export function Stats({ etiqueta, titulo, texto, items, cta }: Props) {
  return (
    <section className="stats" data-surface="light" data-section="stats">
      <GridRails tone="light" />
      <div className="stats__inner">
        <header className="stats__head">
          <Eyebrow label={etiqueta} />
          <div className="stats__split">
            <h2 className="t-h2 stats__title">{titulo.text}</h2>
            <div className="stats__aside">
              {texto && <p className="t-body stats__text">{texto.text}</p>}
              {cta && (
                <div>
                  <PillButton href={cta.href} arrow>
                    {cta.label}
                  </PillButton>
                </div>
              )}
            </div>
          </div>
        </header>
        <ul className="stats__row">
          {items.map((it) => (
            <li className="stat" key={it.label.text} data-stat>
              <StatBox>
                <Counter item={it} />
                <p className="t-body stat__label">{it.label.text}</p>
              </StatBox>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
