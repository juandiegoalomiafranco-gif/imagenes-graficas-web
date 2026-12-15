import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { Picture } from "../../components/ui/Picture";
import { GridRails } from "../../components/layout/GridRails";
import { PillButton } from "../../components/ui/PillButton";
import type { Img, Lit } from "../../content/types";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";
import { Reveal } from "../../motion/primitives";
import { SPRING } from "../../motion/tokens";
import "./hero.css";

const D = 1375; // A06: ms por letra
const EASE_WORD = "cubic-bezier(0.11, 0.72, 0, 1)"; // A06 (EASE.word)
const INTERVAL = 2750;
const FIRST_DELAY = 1000; // (estimación) tras hidratar
const IN_TOTAL = 550; // reparto de entrada en ms, dividido entre (n−1)
const OUT_TOTAL = 412.5; // reparto de salida en ms, dividido entre (n−1)
/** A07: el subtítulo entra después del CTA (medido: +0,37–0,48 s en desktop, +0,08–0,2 s en móvil). */
const SUB_DELAY = { desktop: 1.05, phone: 0.7 };

type Props = {
  /** Palabras que rotan (la primera es la visible en el HTML prerenderizado). */
  words: Lit[];
  /** Texto fijo del titular antes de la palabra rotatoria. */
  prefix: Lit;
  subtitle: Lit;
  /**
   * Fondo (A10). `slides`: secuencia en bucle de ~7 s por foto con fundido de 1 s y zoom lento (sustituto
   * provisional del vídeo de la referencia, ciclo de ~28 s). `video`: vídeo propio en bucle cuando exista.
   * `poster`: primera imagen y respaldo.
   */
  media: { poster: string; slides?: Img[]; video?: string };
  cta?: { label: string; href: string };
};

/**
 * A06: palabra rotatoria por letra con WAAPI (`Element.animate`, en el compositor como la referencia).
 * El HTML trae todas las palabras apiladas; solo la primera es visible. Se pausa fuera de pantalla.
 */
function RotatingWord({ words }: { words: string[] }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || words.length < 2 || !allowsTransformMotion(getMotionPolicy())) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-word]")).map((w) =>
      Array.from(w.querySelectorAll<HTMLElement>("[data-l]")),
    );
    const anims = new Map<HTMLElement, Animation>();
    const run = (el: HTMLElement, from: string, to: string, delay: number) => {
      anims.get(el)?.cancel();
      anims.set(
        el,
        el.animate([{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }], {
          duration: D,
          easing: EASE_WORD,
          delay,
          fill: "both",
        }),
      );
    };

    let cur = 0;
    const tick = () => {
      const next = (cur + 1) % words.length;
      const out = letters[cur];
      const inn = letters[next];
      const outStep = out.length > 1 ? OUT_TOTAL / (out.length - 1) : 0;
      const inStep = inn.length > 1 ? IN_TOTAL / (inn.length - 1) : 0;
      out.forEach((l, k) => run(l, "0%", "-150%", k * outStep));
      inn.forEach((l, k) => run(l, "150%", "0%", k * inStep));
      if (currentRef.current) currentRef.current.textContent = words[next];
      cur = next;
    };

    let interval = 0;
    let first = 0;
    const start = (delay: number) => {
      if (interval || first) return;
      first = window.setTimeout(() => {
        first = 0;
        tick();
        interval = window.setInterval(tick, INTERVAL);
      }, delay);
    };
    const stop = () => {
      clearTimeout(first);
      clearInterval(interval);
      first = 0;
      interval = 0;
    };
    // Solo rota mientras el hero está en pantalla (la referencia no gasta frames fuera de vista).
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start(first || interval ? 0 : INTERVAL) : stop()));
    start(FIRST_DELAY);
    io.observe(root);
    return () => {
      io.disconnect();
      stop();
      anims.forEach((a) => a.cancel());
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

/** Fondo del hero: vídeo, secuencia de fotos (fundido + zoom lento en CSS, en el compositor) o foto fija con zoom. */
function HeroBackground({ media }: { media: Props["media"] }) {
  if (media.video) {
    return <video className="hero__media" src={media.video} poster={media.poster} autoPlay muted loop playsInline preload="auto" />;
  }
  if (media.slides && media.slides.length > 1) {
    return (
      <div className="hero__slides" style={{ ["--n" as string]: media.slides.length }}>
        {media.slides.map((img, i) => (
          <Picture
            key={img.src}
            img={img}
            priority={i === 0}
            className="hero__media hero__slide"
            style={{ ["--i" as string]: i }}
          />
        ))}
      </div>
    );
  }
  return <Picture img={{ src: media.poster, alt: "" }} priority className="hero__media hero__img" />;
}

/** S01 · Hero 100vh: fondo en movimiento (A10), H1 con palabra rotatoria (A06), subtítulo (A07) y CTA (A08). */
export function Hero({ words, prefix, subtitle, media, cta }: Props) {
  const ctaRef = useRef<HTMLDivElement>(null);
  // El retraso solo se usa en el efecto del Reveal (no afecta al HTML): sin riesgo de desajuste al hidratar.
  const subDelay =
    typeof window !== "undefined" && window.matchMedia("(min-width: 75rem)").matches ? SUB_DELAY.desktop : SUB_DELAY.phone;

  // A08: opacity 0.001→1 e y 51→0, spring 200/30, delay 0.6 s. Con «Reducir movimiento», solo el fundido.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const full = allowsTransformMotion(getMotionPolicy());
    const a = animate(el, full ? { opacity: [0.001, 1], y: [51, 0] } : { opacity: [0.001, 1] }, {
      type: "spring",
      ...SPRING.nav,
      delay: 0.6,
    });
    a.then(() => el.setAttribute("data-entered", ""));
    return () => a.stop();
  }, []);

  return (
    <section className="hero" data-surface="media" data-section="hero">
      <div className="hero__bg" aria-hidden="true">
        <HeroBackground media={media} />
        <div className="hero__overlay" />
      </div>
      <GridRails tone="light" />
      <div className="hero__content">
        <div className="hero__col">
          <h1 className="hero__title t-h1">
            <span>{prefix.text}</span>
            <RotatingWord words={words.map((w) => w.text)} />
          </h1>
          <Reveal kind="fade" once delay={subDelay} as="p" className="hero__sub t-body">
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
