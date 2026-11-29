import { Reveal } from "../../motion/primitives";

/** Etiqueta de sección (A16): cuadrado 10×10 + gap 14 + texto que entra desde la izquierda dentro de una máscara. */
export function Eyebrow({ label }: { label: string }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow__mark" aria-hidden="true" />
      <Reveal kind="eyebrow" as="span" className="eyebrow__text t-eyebrow">
        {label}
      </Reveal>
    </div>
  );
}
