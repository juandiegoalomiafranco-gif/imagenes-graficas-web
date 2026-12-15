import type { Lit } from "../../content/types";
import "./marquee.css";

export type MarqueeItem = { name: Lit; logo?: string };

/** Ancho máximo del sitio (container-site): 2 × este valor es lo que debe cubrir la pista. */
const MAX_VIEWPORT = 1920;
/** Ancho mínimo de celda (phone 200, resto 220). El reparto se calcula con el caso peor. */
const MIN_CELL = 200;

/**
 * S04 · A15: bucle CSS a 50 px/s hacia la izquierda, sin pausa en hover.
 * La pista son 2 mitades idénticas; cada mitad repite los ítems hasta medir ≥ 1 × viewport máximo,
 * así la pista cubre 2 × viewport y el desplazamiento de −50 % no deja huecos. La duración se
 * calcula en CSS (`--marquee-count` × tiempo por celda), sin medir en JS: el HTML SSR ya es correcto.
 */
export function LogoMarquee({ title, items }: { title: Lit; items: MarqueeItem[] }) {
  const n = items.length;
  const reps = n === 0 ? 0 : Math.ceil(MAX_VIEWPORT / (n * MIN_CELL));
  const cells = Array.from({ length: reps }, () => items).flat();
  const half = (hidden: boolean) =>
    cells.map((it, i) => (
      <li key={i} className="marquee__cell t-body" aria-hidden={hidden || (i >= n ? true : undefined)}>
        {it.logo ? <img src={it.logo} alt={hidden || i >= n ? "" : it.name.text} /> : <span>{it.name.text}</span>}
      </li>
    ));
  return (
    <section className="marquee" data-surface="light" aria-label={title.text}>
      <div className="marquee__row">
        <div className="marquee__label t-small">{title.text}</div>
        <div className="marquee__window">
          <div className="marquee__track" style={{ ["--marquee-count" as string]: cells.length }} data-marquee-track="">
            <ul className="marquee__half" data-marquee-half="">{half(false)}</ul>
            <ul className="marquee__half" aria-hidden="true">{half(true)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
