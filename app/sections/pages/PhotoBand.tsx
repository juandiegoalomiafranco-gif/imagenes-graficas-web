import { GridRails } from "../../components/layout/GridRails";
import { PillButton } from "../../components/ui/PillButton";
import { ParallaxImage } from "./ParallaxImage";
import type { PatternImage } from "./InnerHero";
import "./patterns.css";

type Props = {
  image: PatternImage;
  /** Enmarcada en la retícula (1408 px) en lugar de a sangre. */
  framed?: boolean;
  /** Se oculta en phone (como en /contacto). */
  hideOnPhone?: boolean;
  /** Pie opcional bajo la foto: título, texto y un enlace (p. ej. el vídeo de la planta). */
  caption?: { title?: string; text?: string; action?: { label: string; href: string } };
};

/** P06 · Banda de foto separadora con parallax vertical. */
export function PhotoBand({ image, framed = false, hideOnPhone = false, caption }: Props) {
  return (
    <section
      className="pat photo-band"
      data-pattern="photo-band"
      data-surface="light"
      data-framed={framed}
      data-hide-phone={hideOnPhone}
    >
      <GridRails tone="light" />
      <div className="photo-band__media">
        <ParallaxImage src={image.src} alt={image.alt ?? ""} />
      </div>
      {caption ? (
        <div className="photo-band__caption">
          {caption.title ? <h2 className="photo-band__caption-title t-h4">{caption.title}</h2> : null}
          {caption.text ? <p className="photo-band__caption-text t-body">{caption.text}</p> : null}
          {caption.action ? <PillButton href={caption.action.href} arrow>{caption.action.label}</PillButton> : null}
        </div>
      ) : null}
    </section>
  );
}
