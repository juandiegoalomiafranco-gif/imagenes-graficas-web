import { altTexto } from "../../content/types";
import { useRef, useState } from "react";
import { proyectos } from "../../content/casos";
import { lineas, paginaSoluciones } from "../../content/lineas";
import { microcopy } from "../../content/microcopy";
import { compromisos, equidad, hero, planta, reconocimientos } from "../../content/nosotros";
import { politicaDatos } from "../../content/legales";
import { FaqAccordion } from "./FaqAccordion";
import { FILTER_ALL, FilterGrid, type FilterItem } from "./FilterGrid";
import { InnerHero } from "./InnerHero";
import { LegalLayout, LegalSection } from "./LegalLayout";
import { PhotoBand } from "./PhotoBand";
import { SideDrawer } from "./SideDrawer";
import { SplitHeader } from "./SplitHeader";
import { StepAccordion } from "./StepAccordion";

const nombreDe = (slug: string) => lineas.find((l) => l.slug === slug)!.nombre.text;

/** Proyectos reales (sin los marcados «pendiente») como ítems de P08. */
const reales: FilterItem[] = proyectos
  .filter((p) => !p.pending)
  .map((p, i) => ({
    id: `${p.linea}-${i}`,
    group: p.linea,
    title: p.titulo.text,
    description: p.descripcion.text,
    image: { src: p.imagen.src },
    meta: [
      { label: microcopy.meta.linea, value: nombreDe(p.linea) },
      ...(p.cliente ? [{ label: microcopy.meta.cliente, value: p.cliente.text }] : []),
    ],
  }));

const conProyectos = lineas.filter((l) => reales.some((r) => r.group === l.slug));
const tabs = [
  { id: FILTER_ALL, label: microcopy.listado.todas },
  ...conProyectos.map((l) => ({ id: l.slug, label: l.nombre.text })),
];

/** SOLO PARA EL LAB: ítems reales repetidos hasta 27 para probar 9 → 18 → 27 con independencia del contenido. */
const sinteticos: FilterItem[] = Array.from({ length: 27 }, (_, i) => {
  const base = reales[i % reales.length];
  return { ...base, id: `lab-${i}` };
});

export default function PatternsLab() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const premio = reconocimientos.items[0];

  return (
    <div>
      <InnerHero title={hero.titulo.text} lead={hero.texto.text} image={{ src: hero.imagen.src, alt: altTexto(hero.imagen) }} />

      <SplitHeader
        eyebrow={microcopy.secciones.sostenibilidad}
        title={equidad.titulo.text}
        lead={equidad.comfandi.texto.text}
        action={{ label: equidad.comfandi.enlace.etiqueta.text, href: equidad.comfandi.enlace.href }}
      />

      <StepAccordion
        eyebrow={microcopy.secciones.pasos}
        title={paginaSoluciones.texto.text}
        items={paginaSoluciones.diferenciales}
        autoAdvanceMs={8000}
      />

      <PhotoBand
        image={{ src: planta.imagen.src }}
        caption={{
          title: planta.titulo.text,
          text: planta.texto.text,
          action: { label: microcopy.cta.verVideo, href: planta.video.href },
        }}
      />

      <FaqAccordion
        eyebrow={microcopy.secciones.compromisos}
        title={compromisos[0].titulo.text}
        lead={compromisos[2].intro?.text}
        items={compromisos.map((g) => ({
          question: g.titulo.text,
          answer: (
            <>
              {g.intro ? <p>{g.intro.text}</p> : null}
              <ul>
                {g.items.map((it) => (
                  <li key={it.text}>{it.text}</li>
                ))}
              </ul>
              {g.cita ? <p>{g.cita.texto.text}</p> : null}
            </>
          ),
        }))}
      />

      <div data-lab="filter-real">
        <FilterGrid tabs={tabs} items={reales} pageSize={9} />
      </div>

      <div data-lab="filter-synthetic" data-lab-synthetic>
        <FilterGrid tabs={[{ id: FILTER_ALL, label: microcopy.listado.todas }]} items={sinteticos} pageSize={9} />
      </div>

      <section className="pat" data-pattern="drawer-demo" data-surface="light" style={{ padding: "64px 16px" }}>
        <button
          ref={trigger}
          type="button"
          data-drawer-trigger
          onClick={() => setOpen(true)}
          style={{ background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer", color: "inherit" }}
          className="t-h4"
        >
          {premio.title.text}
        </button>
        <SideDrawer
          open={open}
          onClose={() => setOpen(false)}
          title={premio.title.text}
          subtitle={reconocimientos.titulo.text}
          image={{ src: planta.imagen.src }}
          returnFocusTo={trigger}
        >
          <p>{premio.body?.text}</p>
        </SideDrawer>
      </section>

      <LegalLayout title={microcopy.legales.politicaDatos.titulo} intro={<p>{microcopy.legales.politicaDatos.texto}</p>}>
        <LegalSection heading={politicaDatos.documento.etiqueta.text}>
          <p>
            <a className="pat-link" href={politicaDatos.documento.href}>
              {microcopy.cta.abrirPdf} {microcopy.enlaces.pdf}
            </a>
          </p>
        </LegalSection>
      </LegalLayout>

    </div>
  );
}
