import { animate, inView } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { Icon, type IconName } from "../../components/ui/Icon";
import { GridRails } from "../../components/layout/GridRails";
import { servicios } from "../../content/home";
import type { Linea, LineaSlug, Lit } from "../../content/types";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";
import { Reveal } from "../../motion/primitives";
import { SPRING } from "../../motion/tokens";
import "./services.css";

/** Un icono de línea propio por cada una de las 8 líneas. */
const ICONO: Record<LineaSlug, IconName> = {
  "agencia-creativa": "idea",
  "soluciones-impresas": "impresion",
  "visibilidad-de-marca": "visibilidad",
  "agencia-btl": "btl",
  "promos-gifts-importados": "importados",
  "promos-gifts-en-stock": "stock",
  "promos-gifts-a-la-medida": "medida",
  "soluciones-sostenibles": "sostenible",
};

const PHONE = "(max-width: 719.98px)";

/** A27 (solo phone): el icono entra con opacity 0→1, y 69→0 y scale .9→1, y se repite al volver. */
function ServiceIcon({ name }: { name: IconName }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const phone = window.matchMedia(PHONE);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spring = { type: "spring" as const, ...SPRING.nav };
    const from = { opacity: 0, y: 69, scale: 0.9 };
    let cleanup: (() => void) | undefined;

    const setup = () => {
      cleanup?.();
      cleanup = undefined;
      if (!phone.matches || !allowsTransformMotion(getMotionPolicy())) {
        el.style.removeProperty("opacity");
        el.style.removeProperty("transform");
        el.setAttribute("data-in", "");
        return;
      }
      el.removeAttribute("data-in");
      let current: { stop: () => void } | null = null;
      const stopView = inView(
        el,
        () => {
          current?.stop();
          el.removeAttribute("data-in");
          const a = animate(el, { opacity: [0, 1], y: [69, 0], scale: [0.9, 1] }, spring);
          current = a;
          a.then(() => el.setAttribute("data-in", ""));
          return () => {
            current?.stop();
            el.removeAttribute("data-in");
            current = animate(el, from, spring);
          };
        },
        { amount: "some" },
      );
      cleanup = () => {
        stopView();
        current?.stop();
      };
    };

    setup();
    phone.addEventListener("change", setup);
    reduce.addEventListener("change", setup);
    return () => {
      phone.removeEventListener("change", setup);
      reduce.removeEventListener("change", setup);
      cleanup?.();
    };
  }, []);

  return (
    <span ref={ref} className="svc__icon" data-svc-icon>
      <Icon name={name} size={79} />
    </span>
  );
}

type Props = {
  items: Linea[];
  etiqueta?: Lit;
  titulo?: Lit;
};

/** S08 Servicios: las 8 líneas (4×2 desktop, 2 columnas tablet, 1 phone). */
export function Services({ items, etiqueta = servicios.etiqueta, titulo = servicios.titulo }: Props) {
  const root = useRef<HTMLElement>(null);
  const lineas = items.filter((l) => !l.pending);

  // Phone: la sección es sticky y la siguiente pasa por encima (A27). Con `top` = viewport − alto
  // se llega a leer toda la sección antes de que se quede fija.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const phone = window.matchMedia(PHONE);
    const apply = () => {
      if (!phone.matches) {
        el.removeAttribute("data-stick");
        el.style.removeProperty("--stick-top");
        return;
      }
      el.style.setProperty("--stick-top", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
      el.setAttribute("data-stick", "");
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    phone.addEventListener("change", apply);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      phone.removeEventListener("change", apply);
      window.removeEventListener("resize", apply);
      el.removeAttribute("data-stick");
      el.style.removeProperty("--stick-top");
    };
  }, []);

  return (
    <section ref={root} className="svc" data-surface="dark" data-services aria-labelledby="svc-titulo">
      <GridRails tone="dark" />
      <div className="svc__glow" data-glow aria-hidden="true" />
      <div className="svc__inner">
        <header className="svc__head">
          <div className="svc__head-text">
            <Eyebrow label={etiqueta.text} />
            <Reveal kind="up" as="h2" className="svc__title t-h2">
              <span id="svc-titulo">{titulo.text}</span>
            </Reveal>
          </div>
        </header>
        <ul className="svc__grid">
          {lineas.map((l) => (
            <li key={l.slug}>
              <Link
                className="svc__item"
                to={`/soluciones/${l.slug}`}
                viewTransition
                data-service={l.slug}
              >
                <ServiceIcon name={ICONO[l.slug]} />
                <div className="svc__text">
                  <h3 className="svc__name t-h4">{l.nombre.text}</h3>
                  <p className="svc__claim t-body">{l.claim.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
