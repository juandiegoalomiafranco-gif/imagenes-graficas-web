import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import "./patterns.css";

type Props = { src: string; alt?: string; eager?: boolean; className?: string };

/**
 * Foto con parallax suave ligado al scroll (P01 / P06): la imagen es un 14 % más alta que su
 * marco y se desplaza ±6 % de su alto mientras el marco cruza el viewport. Con movimiento
 * reducido el CSS anula la transformación (patterns.css), sin estilos ocultos en el HTML.
 */
export function ParallaxImage({ src, alt = "", eager = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div ref={ref} className={`parallax ${className ?? ""}`.trim()}>
      <motion.img
        className="parallax__img"
        src={src}
        alt={alt}
        style={{ y }}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
