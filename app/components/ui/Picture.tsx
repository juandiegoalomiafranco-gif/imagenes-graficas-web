import type { CSSProperties } from "react";
import manifiesto from "../../content/imagenes.generated.json";
import type { Img } from "../../content/types";

type Variante = { base: string; w: number; h: number; widths: number[] };
const MANIFIESTO = manifiesto as Record<string, Variante>;

type Props = {
  img: Img | { src: string; alt: string };
  /** Atributo `sizes` del <img>; por defecto ocupa el ancho del viewport. */
  sizes?: string;
  /** Imágenes del primer pantallazo: carga inmediata y prioridad alta. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Texto alternativo: el literal del contenido o "" (decorativa). */
const altDe = (img: Props["img"]) => (typeof img.alt === "string" ? img.alt : img.alt.text);

/**
 * Imagen con variantes AVIF/WebP generadas por `scripts/optimize-images.mjs`.
 * Si la imagen no está en el manifiesto, cae a un <img> simple con el src original.
 */
export function Picture({ img, sizes = "100vw", priority = false, className, style }: Props) {
  const v = MANIFIESTO[img.src];
  const comunes = {
    alt: altDe(img),
    className,
    style,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  if (!v) return <img src={img.src} {...comunes} />;
  const set = (ext: string) => v.widths.map((w) => `${v.base}-${w}.${ext} ${w}w`).join(", ");
  const mayor = v.widths[v.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${v.base}-${mayor}.webp`}
        width={v.w}
        height={v.h}
        {...comunes}
      />
    </picture>
  );
}
