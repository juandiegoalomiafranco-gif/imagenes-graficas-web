import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Icon, type IconName } from "../../components/ui/Icon";
import type { Lit } from "../../content/types";
import { allowsTransformMotion, useMotionPolicy } from "../../motion/policy";
import { SCROLL_SMOOTH } from "../../motion/tokens";
import "./value-cards.css";

export type ValueCardItem = { num: string; title: Lit; body?: Lit; icon?: IconName; meta?: Lit[] };

/**
 * A13: opacidad 0.5→1 e y −32→0 del título, ligadas al scroll con `target` = el propio título y
 * `offset ["start end","end end"]`. SSR: el estado inicial (0.5 / −32) nunca es opacity 0.
 * Política D13 (`gentle`): se mantiene el fundido de opacidad 0.5→1 y se quita el desplazamiento y.
 */
function ScrollTitle({ className, variant, children }: { className: string; variant: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const moves = allowsTransformMotion(useMotionPolicy());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, SCROLL_SMOOTH);
  const opacity = useTransform(p, [0, 1], [0.5, 1]);
  const y = useTransform(p, [0, 1], [-32, 0]);
  return (
    <motion.h3
      ref={ref}
      className={className}
      data-value-title=""
      data-variant={variant}
      style={{ opacity, y: moves ? y : 0 }}
    >
      {children}
    </motion.h3>
  );
}

/**
 * S03 (variante N): tarjetas de valor en fila (2 columnas; 1 en phone). Se reutiliza para los
 * testimonios con `variant="quote"` y `meta = [cargo, empresa]`.
 */
export function ValueCards({
  items,
  variant = "value",
  label,
}: {
  items: ValueCardItem[];
  variant?: "value" | "quote";
  label?: string;
}) {
  return (
    <section className="vc" data-surface="light" data-variant={variant} aria-label={label}>
      <ul className="vc__list">
        {items.map((it) => (
          <li key={it.num} className="vc__card" data-value-card="">
            <div className="vc__top">
              {it.icon ? <Icon name={it.icon} size={100} /> : <span />}
              <span className="t-label vc__num">{it.num}</span>
            </div>
            <div className="vc__text">
              <ScrollTitle className={`vc__title ${variant === "quote" ? "t-h4" : "t-h3"}`} variant={variant}>
                {it.title.text}
              </ScrollTitle>
              {it.body && <p className="t-body vc__body">{it.body.text}</p>}
              {it.meta && it.meta.length > 0 && (
                <p className="t-label vc__meta">
                  {it.meta.map((m, i) => (
                    <span key={i}>{m.text}</span>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
