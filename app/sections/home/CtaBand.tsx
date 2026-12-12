import { animate, inView, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { CornerMarkers } from "../../components/ui/CornerMarkers";
import { GridRails } from "../../components/layout/GridRails";
import { PillButton } from "../../components/ui/PillButton";
import type { Img, Lit } from "../../content/types";
import "./cta-band.css";

/** Suavizado de valores ligados al scroll (animaciones.md § 2.0, estimación). */
const SCROLL_SMOOTH = { stiffness: 200, damping: 60, mass: 1 } as const;
/** A33: spring ≈k200 c30; la línea 2 entra ≈25 ms después. */
const LINE_SPRING = { type: "spring", stiffness: 200, damping: 30 } as const;
const LINE_FROM = { opacity: 0.001, y: 44 } as const;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A33: una línea del titular; aparece y desaparece en ambos sentidos. Estado inicial en CSS (cta-band.css). */
function Line({ index, children }: { index: number; children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      el.setAttribute("data-revealed", "");
      return;
    }
    let current: { stop: () => void } | null = null;
    const stop = inView(
      el,
      () => {
        current?.stop();
        el.removeAttribute("data-revealed");
        const a = animate(el, { opacity: [LINE_FROM.opacity, 1], y: [LINE_FROM.y, 0] }, { ...LINE_SPRING, delay: index * 0.025 });
        current = a;
        a.then(() => el.setAttribute("data-revealed", ""));
        return () => {
          current?.stop();
          el.removeAttribute("data-revealed");
          current = animate(el, { ...LINE_FROM }, LINE_SPRING);
        };
      },
      { amount: 0.3 },
    );
    return () => {
      stop();
      current?.stop();
    };
  }, [index]);
  return (
    <span className="cta-band__line" data-cta-line ref={ref}>
      {children}
    </span>
  );
}

type Props = {
  /** Las líneas del titular (una por bloque). */
  title: Lit[];
  image: Img;
  cta: { label: string; href: string };
};

/** S10 · Banda CTA de 80vh: foto con zoom-out ligado al scroll (A32), titular en líneas (A33) y píldora. */
export function CtaBand({ title, image, cta }: Props) {
  const ref = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(useSpring(scrollYProgress, SCROLL_SMOOTH), [0, 1], [1.1, 1]);

  const write = (v: number) => {
    if (img.current && !reducedMotion()) img.current.style.transform = `scale(${v})`;
  };
  useMotionValueEvent(scale, "change", write);
  useEffect(() => write(scale.get()), [scale]);

  return (
    <section className="cta-band" data-surface="media" data-section="cta-band" ref={ref}>
      <div className="cta-band__media" aria-hidden="true">
        <img
          ref={img}
          className="cta-band__img"
          src={image.src}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="cta-band__scrim" />
      </div>
      <GridRails tone="dark" />
      <CornerMarkers />
      <div className="cta-band__content">
        <h2 className="t-h2 cta-band__title">
          {title.map((l, i) => (
            <Line key={l.text} index={i}>
              {l.text}
            </Line>
          ))}
        </h2>
        <PillButton href={cta.href}>{cta.label}</PillButton>
      </div>
    </section>
  );
}
