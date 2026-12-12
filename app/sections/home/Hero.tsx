import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import type { Lit } from "../../content/types";
import { GridRails } from "../../components/layout/GridRails";
import { PillButton } from "../../components/ui/PillButton";
import { Reveal } from "../../motion/primitives";
import { EASE, SPRING } from "../../motion/tokens";
import "./hero.css";

const D = 1.375; // A06: duración por letra
const INTERVAL = 2750;
const FIRST_DELAY = 1000; // (estimación) tras hidratar
const IN_TOTAL = 0.55; // reparto de entrada, dividido entre (n−1)
const OUT_TOTAL = 0.4125; // reparto de salida, dividido entre (n−1)

type Props = {
  /** Palabras que rotan (la primera es la visible en el HTML prerenderizado). */
  words: Lit[];
  /** Texto fijo del titular antes de la palabra rotatoria. */
  prefix: Lit;
  subtitle: Lit;
  /** `poster` es la foto de fondo; con `video` se usa de póster y el vídeo va en bucle (A10). */
  media: { poster: string; video?: string };
  cta?: { label: string; href: string };
};

/** A06: palabra rotatoria por letra. El HTML trae todas las palabras apiladas; solo la primera es visible. */
function RotatingWord({ words }: { words: string[] }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const letters = els.map((w) => Array.from(w.querySelectorAll<HTMLElement>("[data-l]")));
    let cur = 0;
    const running: { stop: () => void }[] = [];

    const tick = () => {
      const next = (cur + 1) % words.length;
      const out = letters[cur];
      const inn = letters[next];
      const outStep = out.length > 1 ? OUT_TOTAL / (out.length - 1) : 0;
      const inStep = inn.length > 1 ? IN_TOTAL / (inn.length - 1) : 0;
      // Posición de partida sin animación (motion gestiona el transform desde aquí).
      inn.forEach((l) => animate(l, { y: "150%" }, { duration: 0 }));
      out.forEach((l) => animate(l, { y: "0%" }, { duration: 0 }));
      out.forEach((l, k) => running.push(animate(l, { y: ["0%", "-150%"] }, { duration: D, ease: EASE.word, delay: k * outStep })));
      inn.forEach((l, k) => running.push(animate(l, { y: ["150%", "0%"] }, { duration: D, ease: EASE.word, delay: k * inStep })));
      if (currentRef.current) currentRef.current.textContent = words[next];
      cur = next;
    };

    let interval = 0;
    const first = window.setTimeout(() => {
      tick();
      interval = window.setInterval(tick, INTERVAL);
    }, FIRST_DELAY);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
      running.forEach((a) => a.stop());
    };
  }, [words]);

  return (
    <span className="rot" ref={rootRef}>
      <span className="sr-only" data-current-word ref={currentRef}>
        {words[0]}
      </span>
      {words.map((w, wi) => (
        <span key={w} className="rot__word" data-word={wi} data-rest={wi === 0 ? undefined : ""} aria-hidden="true">
          {Array.from(w).map((c, k) => (
            <span key={k} className="rot__l" data-l>
              {c}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/** S01 · Hero 100vh: foto con zoom lento (D4) o vídeo, H1 con palabra rotatoria (A06), subtítulo (A07) y CTA (A08). */
export function Hero({ words, prefix, subtitle, media, cta }: Props) {
  const ctaRef = useRef<HTMLDivElement>(null);

  // A08: opacity 0.001→1 e y 51→0, spring 200/30, delay 0.6 s. Estado inicial en CSS (html.js .hero__cta).
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-entered", "");
      return;
    }
    const a = animate(el, { opacity: [0.001, 1], y: [51, 0] }, { type: "spring", ...SPRING.nav, delay: 0.6 });
    a.then(() => el.setAttribute("data-entered", ""));
    return () => a.stop();
  }, []);

  return (
    <section className="hero" data-surface="media" data-section="hero">
      <div className="hero__bg" aria-hidden="true">
        {media.video ? (
          <video className="hero__media" src={media.video} poster={media.poster} autoPlay muted loop playsInline preload="auto" />
        ) : (
          <img className="hero__media hero__img" src={media.poster} alt="" fetchPriority="high" decoding="async" />
        )}
        <div className="hero__overlay" />
      </div>
      <GridRails tone="light" />
      <div className="hero__content">
        <div className="hero__col">
          <h1 className="hero__title t-h1">
            <span>{prefix.text}</span>
            <RotatingWord words={words.map((w) => w.text)} />
          </h1>
          <Reveal kind="fade" once delay={0.5} as="p" className="hero__sub t-body">
            {subtitle.text}
          </Reveal>
          {cta && (
            <div className="hero__cta" ref={ctaRef}>
              <PillButton href={cta.href} arrow>
                {cta.label}
              </PillButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
