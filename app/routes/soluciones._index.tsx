import { ctaFinal, sostenibilidad } from "../content/home";
import { lineas, paginaSoluciones } from "../content/lineas";
import { microcopy } from "../content/microcopy";
import { CtaBand } from "../sections/home/CtaBand";
import { GradientBand } from "../sections/home/GradientBand";
import { Services } from "../sections/home/Services";
import { InnerHero } from "../sections/pages/InnerHero";
import { PhotoBand } from "../sections/pages/PhotoBand";
import { StepAccordion } from "../sections/pages/StepAccordion";
import { pageMeta } from "../seo/meta";

export const meta = () => pageMeta("/soluciones");

export default function Soluciones() {
  return (
    <>
      <InnerHero title={paginaSoluciones.titulo.text} image={{ src: paginaSoluciones.imagen.src }} />
      <Services items={lineas.filter((l) => !l.pending)} />
      <StepAccordion
        eyebrow={microcopy.secciones.pasos}
        title={paginaSoluciones.texto.text}
        items={paginaSoluciones.diferenciales}
        autoAdvanceMs={8000}
      />
      <GradientBand
        title={sostenibilidad.titulo}
        body={sostenibilidad.texto}
        cta={{ label: microcopy.cta.verCompromiso, href: sostenibilidad.href }}
      />
      <PhotoBand image={{ src: paginaSoluciones.foto.src }} />
      <CtaBand title={ctaFinal.titulo} image={ctaFinal.imagen} cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }} />
    </>
  );
}
