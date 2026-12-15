import { cifras, ctaFinal, sostenibilidad } from "../../content/home";
import { microcopy } from "../../content/microcopy";
import { CtaBand } from "./CtaBand";
import { GradientBand } from "./GradientBand";
import { Stats } from "./Stats";

const relleno = { minHeight: "120vh", background: "var(--color-paper)" } as const;

/** Laboratorio de S07, P04 y S10 con espacio de scroll antes y después de cada una. */
export default function StatsLab() {
  return (
    <div>
      <div data-surface="light" data-lab-spacer style={relleno} />
      <Stats
        etiqueta={microcopy.secciones.cifras}
        titulo={cifras.titulo}
        texto={cifras.texto}
        items={cifras.items}
        cta={{ label: microcopy.cta.cotizar, href: "/contacto" }}
      />
      <div data-surface="light" data-lab-spacer style={relleno} />
      <GradientBand
        title={sostenibilidad.titulo}
        body={sostenibilidad.texto}
        cta={{ label: microcopy.cta.verCompromiso, href: sostenibilidad.href }}
      />
      <div data-surface="light" data-lab-spacer style={relleno} />
      <CtaBand
        title={ctaFinal.titulo}
        image={ctaFinal.imagen}
        cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }}
      />
      <div data-surface="light" data-lab-spacer style={relleno} />
    </div>
  );
}
