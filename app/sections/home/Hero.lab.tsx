import { declaracion, hero } from "../../content/home";
import { microcopy } from "../../content/microcopy";
import { Hero } from "./Hero";
import { Statement } from "./Statement";

/** Laboratorio S01 + S02 con contenido real y un bloque alto debajo para hacer scroll. */
export default function HeroLab() {
  return (
    <>
      <Hero
        words={hero.palabras}
        prefix={hero.prefijo}
        subtitle={hero.subtitulo}
        media={{ poster: hero.imagen.src, slides: hero.fotos }}
        cta={{ label: microcopy.cta.cotizar, href: "/contacto" }}
      />
      <Statement text={declaracion} />
      <div data-surface="light" style={{ height: "150vh", background: "var(--color-paper)" }} />
    </>
  );
}
