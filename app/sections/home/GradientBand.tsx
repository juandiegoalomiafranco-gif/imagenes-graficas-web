import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import { PillButton } from "../../components/ui/PillButton";
import type { Lit } from "../../content/types";
import "./gradient-band.css";

type Props = {
  title: Lit;
  body?: Lit;
  cta?: { label: string; href: string };
};

/**
 * P04 · Banda de declaración con degradado ligado al scroll (100vh).
 * `--p` (0→1) = progreso con offset ["start end","start start"]: la banda entra por abajo oscura con
 * resplandor y al llegar arriba queda en `--color-paper`. Todo el color se resuelve en CSS desde `--p`
 * (gradient-band.css). Con movimiento reducido no se enlaza al scroll: queda el estado oscuro.
 */
export function GradientBand({ title, body, cta }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });

  const write = (v: number) => ref.current?.style.setProperty("--p", String(Math.min(1, Math.max(0, v))));
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) write(v);
  });
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) write(scrollYProgress.get());
  }, [scrollYProgress]);

  return (
    <section className="gband" data-surface="dark" data-section="gradient-band" ref={ref}>
      <div className="gband__glow" aria-hidden="true" />
      <div className="gband__content">
        <h2 className="t-h1 gband__title">{title.text}</h2>
        {body && <p className="t-body gband__body">{body.text}</p>}
        {cta && (
          <PillButton href={cta.href} arrow>
            {cta.label}
          </PillButton>
        )}
      </div>
    </section>
  );
}
