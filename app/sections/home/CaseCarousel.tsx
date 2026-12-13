import { animate, motion, useMotionValue } from "motion/react";
import { Link } from "react-router";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { GridRails } from "../../components/layout/GridRails";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PillButton } from "../../components/ui/PillButton";
import { casos } from "../../content/home";
import { lineas } from "../../content/lineas";
import { microcopy } from "../../content/microcopy";
import type { Lit } from "../../content/types";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";
import { Reveal } from "../../motion/primitives";
import "./carousel.css";

export type CarouselCard = {
  title: Lit;
  image: string;
  /** Alt de la foto tomado del contenido; vacío si la foto es decorativa. */
  alt?: string;
  meta: { label: string; value: Lit }[];
  href?: string;
};

/** Dettol (único caso documentado) y el primer proyecto publicable de cada línea. */
export function casosToCards(fuente: typeof casos = casos): CarouselCard[] {
  const { caso, proyectos } = fuente;
  const cards: CarouselCard[] = [
    {
      title: caso.proyecto.texto,
      image: caso.imagenes[0].src,
      alt: "",
      meta: [{ label: microcopy.meta.cliente, value: caso.cliente }],
      href: "/casos-de-exito",
    },
  ];
  for (const p of proyectos) {
    if (p.pending) continue;
    const meta: CarouselCard["meta"] = [
      { label: microcopy.meta.linea, value: lineas.find((l) => l.slug === p.linea)!.nombre },
    ];
    if (p.cliente) meta.push({ label: microcopy.meta.cliente, value: p.cliente });
    cards.push({
      title: p.titulo,
      image: p.imagen.src,
      alt: p.imagen.alt === "" ? "" : p.imagen.alt.text,
      meta,
      href: `/soluciones/${p.linea}`,
    });
  }
  return cards;
}

/** A29: spring de la pista (k240 c28, estimación). */
const SLIDE = { type: "spring", stiffness: 240, damping: 28 } as const;
const reducido = () => !allowsTransformMotion(getMotionPolicy());
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const Flecha = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="M2 7.5h11M8.5 3l4.5 4.5L8.5 12" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

type Props = { cards: CarouselCard[]; href?: string };

/** S09 Carrusel: flechas, puntos y arrastre con snap, sin autoplay. */
export function CaseCarousel({ cards, href = "/casos-de-exito" }: Props) {
  const c = microcopy.carrusel;
  const uid = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [step, setStep] = useState(0);
  const indexRef = useRef(0);
  const dragged = useRef(false);
  const maxIndex = Math.max(0, cards.length - visible);

  // Mide el paso (ancho de tarjeta + gap) y cuántas tarjetas caben; recoloca sin animar al cambiar el ancho.
  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const medir = () => {
      const first = tr.children[0] as HTMLElement | undefined;
      if (!first) return;
      const cardW = first.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(tr).columnGap) || 0;
      const nuevoPaso = cardW + gap;
      const vis = Math.max(1, Math.round((vp.getBoundingClientRect().width + gap) / nuevoPaso));
      const i = clamp(indexRef.current, 0, Math.max(0, cards.length - vis));
      indexRef.current = i;
      setVisible(vis);
      setStep(nuevoPaso);
      setIndex(i);
      x.set(-i * nuevoPaso);
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(vp);
    return () => ro.disconnect();
  }, [cards.length, x]);

  /** `wrap`: las flechas y el teclado dan la vuelta (prev en el inicio → último; next en el final → primero). */
  const goTo = useCallback(
    (i: number, wrap = false) => {
      const n = maxIndex + 1;
      const t = wrap ? ((i % n) + n) % n : clamp(i, 0, maxIndex);
      indexRef.current = t;
      setIndex(t);
      animate(x, -t * step, reducido() ? { duration: 0 } : SLIDE);
    },
    [maxIndex, step, x],
  );

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (k !== "ArrowLeft" && k !== "ArrowRight" && k !== "Home" && k !== "End") return;
    e.preventDefault();
    goTo(k === "ArrowLeft" ? indexRef.current - 1 : k === "ArrowRight" ? indexRef.current + 1 : k === "Home" ? 0 : maxIndex, k === "ArrowLeft" || k === "ArrowRight");
  };

  // Una tarjeta que recibe foco (Tab) debe quedar a la vista.
  const alFoco = (i: number) => {
    const cur = indexRef.current;
    if (i < cur) goTo(i);
    else if (i >= cur + visible) goTo(i - visible + 1);
  };

  return (
    <section className="cc" data-surface="light" data-carousel-section aria-labelledby={`${uid}-h`}>
      <GridRails tone="light" />
      <header className="cc__head">
        <div className="cc__head-text">
          <Eyebrow label={microcopy.secciones.proyectos} />
          <Reveal kind="up" as="h2" className="cc__title t-h2">
            <span id={`${uid}-h`}>{c.region}</span>
          </Reveal>
        </div>
        <div className="cc__cta">
          <PillButton href={href} arrow>
            {microcopy.cta.verCasos}
          </PillButton>
        </div>
      </header>

      <div
        role="region"
        aria-roledescription={c.rol}
        aria-label={c.region}
        data-carousel
        onKeyDown={onKeyDown}
      >
        <div className="cc__stage">
          <button
            type="button"
            className="cc__arrow"
            data-dir="prev"
            data-carousel-prev
            aria-label={c.anterior}
            onClick={() => goTo(index - 1, true)}
          >
            <Flecha />
          </button>
          <button
            type="button"
            className="cc__arrow"
            data-dir="next"
            data-carousel-next
            aria-label={c.siguiente}
            onClick={() => goTo(index + 1, true)}
          >
            <Flecha />
          </button>
          <div ref={viewport} className="cc__viewport">
            <motion.div
              ref={track}
              className="cc__track"
              data-carousel-track
              style={{ x }}
              drag="x"
              dragConstraints={{ left: -maxIndex * step, right: 0 }}
              dragElastic={0.3}
              dragMomentum={false}
              onPointerDownCapture={() => {
                dragged.current = false;
              }}
              onDrag={(_, info) => {
                if (Math.abs(info.offset.x) > 4) dragged.current = true;
              }}
              onDragEnd={(_, info) => {
                const proyectado = -x.get() - info.velocity.x * 0.2;
                goTo(Math.round(proyectado / step));
              }}
              onClickCapture={(e) => {
                if (dragged.current) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
            >
              {cards.map((card, i) => {
                const cuerpo = (
                  <>
                    <img
                      className="cc__img"
                      src={card.image}
                      alt={card.alt ?? ""}
                      width={467}
                      height={463}
                      loading="lazy"
                      draggable={false}
                    />
                    <span className="cc__layer" data-layer="gris" aria-hidden="true" />
                    <span className="cc__layer" data-layer="tinte" aria-hidden="true" />
                    <span className="cc__layer" data-layer="crema" aria-hidden="true" />
                    <span className="cc__layer" data-layer="degradado" aria-hidden="true" />
                    <span className="cc__layer" data-layer="velo" aria-hidden="true" />
                    <h3 className="cc__title-card t-h4">
                      {card.title.text}
                    </h3>
                    <dl className="cc__meta">
                      {card.meta.map((m) => (
                        <div key={m.label} className="cc__meta-row">
                          <dt className="t-label">{m.label}</dt>
                          <dd className="t-body">{m.value.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                );
                return (
                  <div
                    key={`${card.title.text}-${i}`}
                    className="cc__slide"
                    role="group"
                    aria-roledescription={c.rolDiapositiva}
                    aria-label={c.posicion(i + 1, cards.length)}
                    style={{ "--i": i } as CSSProperties}
                    onFocus={() => alFoco(i)}
                    data-card
                  >
                    {card.href ? (
                      <Link className="cc__card" to={card.href} viewTransition draggable={false}>
                        {cuerpo}
                      </Link>
                    ) : (
                      <div className="cc__card">{cuerpo}</div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
        <div className="cc__dots-row">
          <div className="cc__dots">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                className="cc__dot"
                data-carousel-dot
                aria-label={c.irA(i + 1, maxIndex + 1)}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
        <div className="cc__sr" aria-live="polite" aria-atomic="true">
          {c.posicion(index + 1, maxIndex + 1)}
        </div>
      </div>
    </section>
  );
}
