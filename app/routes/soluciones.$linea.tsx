import { data, useLoaderData, type LoaderFunctionArgs } from "react-router";
import { ctaFinal } from "../content/home";
import { lineas } from "../content/lineas";
import { microcopy } from "../content/microcopy";
import { CtaBand } from "../sections/home/CtaBand";
import { ValueCards, type ValueCardItem } from "../sections/home/ValueCards";
import { FILTER_ALL, FilterGrid, type FilterItem } from "../sections/pages/FilterGrid";
import { InnerHero } from "../sections/pages/InnerHero";
import { StepAccordion } from "../sections/pages/StepAccordion";
import { pageMeta } from "../seo/meta";
import { NoEncontrada } from "./no-encontrada";
import { mostrar, num } from "./pendiente";
import "./soluciones.$linea.css";

const buscar = (slug: string | undefined) => lineas.find((l) => l.slug === slug);

export function loader({ params }: LoaderFunctionArgs) {
  if (!buscar(params.linea)) throw data(microcopy.noEncontrada.titulo, { status: 404 });
  return { slug: params.linea! };
}

export const meta = ({ params }: { params: { linea?: string } }) =>
  buscar(params.linea) ? pageMeta(`/soluciones/${params.linea}`) : [{ title: microcopy.noEncontrada.titulo }];

export function ErrorBoundary() {
  return <NoEncontrada />;
}

export default function Linea() {
  const { slug } = useLoaderData<typeof loader>();
  const linea = buscar(slug)!;

  const que: ValueCardItem[] = linea.queHacemos.filter(mostrar).map((it, i) => ({ num: num(i), title: it.title, body: it.body }));
  const como = linea.comoLoHacemos.filter(mostrar);
  const proceso = (linea.proceso ?? []).filter(mostrar);
  const proyectos: FilterItem[] = linea.proyectos.filter(mostrar).map((p, i) => ({
    id: `${linea.slug}-${i}`,
    group: FILTER_ALL,
    title: p.titulo.text,
    description: p.descripcion.pending ? undefined : p.descripcion.text,
    image: { src: p.imagen.src },
    meta: [
      { label: microcopy.meta.linea, value: linea.nombre.text },
      ...(p.cliente ? [{ label: microcopy.meta.cliente, value: p.cliente.text }] : []),
    ],
  }));

  return (
    <>
      <InnerHero title={linea.nombre.text} lead={linea.claim.text} image={{ src: linea.imagen.src }} />

      {que.length > 0 ? (
        <div className="lin-block" data-surface="light">
          <h2 className="t-h2">{microcopy.secciones.queHacemos}</h2>
          <ValueCards items={que} label={microcopy.secciones.queHacemos} />
        </div>
      ) : null}

      {proceso.length >= 3 ? (
        <StepAccordion eyebrow={microcopy.secciones.pasos} title={linea.nombre.text} items={proceso} autoAdvanceMs={8000} />
      ) : null}

      {como.length > 0 ? (
        <section className="lin-how" data-surface="dark" aria-labelledby="lin-como">
          <h2 id="lin-como" className="t-h2">
            {microcopy.secciones.comoLoHacemos}
          </h2>
          <ul className="lin-how__grid">
            {como.map((it, i) => (
              <li key={it.title.text} className="lin-how__item">
                <span className="lin-how__num t-label">{num(i)}</span>
                <h3 className="lin-how__name t-h4">{it.title.text}</h3>
                {it.body ? <p className="lin-how__text t-body">{it.body.text}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {proyectos.length > 0 ? (
        <FilterGrid tabs={[{ id: FILTER_ALL, label: microcopy.secciones.proyectos }]} items={proyectos} pageSize={9} />
      ) : null}

      <CtaBand title={ctaFinal.titulo} image={ctaFinal.imagen} cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }} />
    </>
  );
}
