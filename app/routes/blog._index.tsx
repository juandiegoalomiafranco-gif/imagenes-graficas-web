import { categorias, pagina, posts } from "../content/blog";
import { microcopy } from "../content/microcopy";
import { FilterGrid, type FilterItem } from "../sections/pages/FilterGrid";
import { InnerHero } from "../sections/pages/InnerHero";
import { pageMeta } from "../seo/meta";
import { mostrar, Pendiente } from "./pendiente";

export const meta = () => pageMeta("/blog");

const publicados = posts.filter(mostrar);
const tabs = categorias.map((c) => ({ id: c.id, label: c.etiqueta.text }));
/** Un artículo aparece en cada categoría a la que pertenece. */
const items: (FilterItem & { slug: string })[] = categorias.flatMap((c) =>
  publicados
    .filter((p) => p.categorias.includes(c.id))
    .map((p) => ({
      id: `${c.id}-${p.slug}`,
      slug: p.slug,
      group: c.id,
      title: p.titulo.text,
      description: p.extracto.text,
      image: { src: p.imagen.src },
      href: `/blog/${p.slug}`,
    })),
);

export default function Blog() {
  return (
    <>
      <InnerHero title={pagina.titulo.text} image={{ src: pagina.imagen.src }} />
      <FilterGrid
        tabs={tabs}
        items={items}
        pageSize={9}
        allId="todas"
        emptyState={microcopy.listado.sinArticulos}
      />
      {publicados.map((p) => (
        <Pendiente key={p.slug} motivo={p.revision?.pending ?? p.pending} />
      ))}
    </>
  );
}
