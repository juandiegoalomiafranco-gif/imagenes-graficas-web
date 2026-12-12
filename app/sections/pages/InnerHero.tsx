import { GridRails } from "../../components/layout/GridRails";
import { Reveal } from "../../motion/primitives";
import { ParallaxImage } from "./ParallaxImage";
import "./patterns.css";

export type PatternImage = { src: string; alt?: string };

type Props = {
  title: string;
  lead?: string;
  image?: PatternImage;
};

/** P01 · Hero interno claro: título a la izquierda, texto breve a la derecha y foto a sangre con parallax. */
export function InnerHero({ title, lead, image }: Props) {
  return (
    <section className="pat inner-hero" data-pattern="inner-hero" data-surface="light">
      <GridRails tone="light" />
      <div className="inner-hero__top">
        <Reveal kind="up" as="h1" className="inner-hero__title t-h2">
          {title}
        </Reveal>
        {lead ? (
          <Reveal kind="fade" as="p" className="inner-hero__lead t-body">
            {lead}
          </Reveal>
        ) : null}
      </div>
      {image ? (
        <div className="inner-hero__media">
          <ParallaxImage src={image.src} alt={image.alt ?? ""} eager />
        </div>
      ) : null}
    </section>
  );
}
