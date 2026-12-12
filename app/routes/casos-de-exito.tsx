import { useRef, useState } from "react";
import { Picture } from "../components/ui/Picture";
import { ctaFinal } from "../content/home";
import { dettol, masCasos, pagina, proyectos } from "../content/casos";
import { lineas } from "../content/lineas";
import { microcopy } from "../content/microcopy";
import { CtaBand } from "../sections/home/CtaBand";
import { FILTER_ALL, FilterGrid, type FilterItem } from "../sections/pages/FilterGrid";
import { InnerHero } from "../sections/pages/InnerHero";
import { SideDrawer } from "../sections/pages/SideDrawer";
import { SplitHeader } from "../sections/pages/SplitHeader";
import { pageMeta } from "../seo/meta";
import { mostrar, Pendiente } from "./pendiente";
import "./casos-de-exito.css";

export const meta = () => pageMeta("/casos-de-exito");

const nombreDe = (slug: string) => lineas.find((l) => l.slug === slug)!.nombre.text;

const items: FilterItem[] = proyectos.filter(mostrar).map((p, i) => ({
  id: `${p.linea}-${i}`,
  group: p.linea,
  title: p.titulo.text,
  description: p.descripcion.pending ? undefined : p.descripcion.text,
  image: { src: p.imagen.src },
  meta: [
    { label: microcopy.meta.linea, value: nombreDe(p.linea) },
    ...(p.cliente ? [{ label: microcopy.meta.cliente, value: p.cliente.text }] : []),
  ],
}));

const tabs = [
  { id: FILTER_ALL, label: microcopy.listado.todas },
  ...lineas.filter((l) => items.some((i) => i.group === l.slug)).map((l) => ({ id: l.slug, label: l.nombre.text })),
];

const campos = [dettol.proyecto, dettol.reto, dettol.accion, dettol.resultados];

export default function Casos() {
  const [abierto, setAbierto] = useState(false);
  const disparador = useRef<HTMLButtonElement>(null);

  return (
    <>
      <InnerHero
        title={pagina.titulo.text}
        lead={pagina.intro.pending ? undefined : pagina.intro.text}
        image={{ src: pagina.imagen.src }}
      />
      <Pendiente motivo={pagina.intro.pending} />

      <SplitHeader eyebrow={pagina.titulo.text} title={dettol.proyecto.texto.text} lead={dettol.reto.texto.text} />
      <div className="caso" data-surface="light">
        <button ref={disparador} type="button" className="caso__btn" data-drawer-trigger onClick={() => setAbierto(true)}>
          <span className="caso__media">
            <Picture img={{ src: dettol.imagenes[0].src, alt: "" }} sizes="(min-width: 75rem) 66vw, 100vw" />
          </span>
          <span className="caso__text">
            <span className="caso__title t-h3">{dettol.cliente.text}</span>
            <span className="caso__more t-label">{microcopy.panel.abrir}</span>
          </span>
        </button>
        {/* La acción y el resultado son la prueba del caso: visibles en la página, no solo en el panel. */}
        <dl className="caso__datos">
          {[dettol.accion, dettol.resultados].map((c) => (
            <div key={c.etiqueta.text}>
              <dt className="t-label">{c.etiqueta.text}</dt>
              <dd className="t-body">{c.texto.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <SideDrawer
        open={abierto}
        onClose={() => setAbierto(false)}
        title={dettol.cliente.text}
        subtitle={pagina.titulo.text}
        image={{ src: dettol.imagenes[0].src }}
        returnFocusTo={disparador}
      >
        <dl className="caso-detalle">
          {campos.map((c) => (
            <div key={c.etiqueta.text}>
              <dt className="t-label">{c.etiqueta.text}</dt>
              <dd>{c.texto.text}</dd>
            </div>
          ))}
        </dl>
        <Pendiente motivo={dettol.anio.pending} />
      </SideDrawer>

      <FilterGrid tabs={tabs} items={items} pageSize={9} />
      <Pendiente motivo={masCasos.pending} />

      <CtaBand title={ctaFinal.titulo} image={ctaFinal.imagen} cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }} />
    </>
  );
}
