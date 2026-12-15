import { data, useLoaderData, type LoaderFunctionArgs } from "react-router";
import { PillButton } from "../components/ui/PillButton";
import { posts } from "../content/blog";
import { microcopy } from "../content/microcopy";
import { LegalLayout } from "../sections/pages/LegalLayout";
import { pageMeta } from "../seo/meta";
import { NoEncontrada } from "./no-encontrada";
import { Pendiente } from "./pendiente";

const buscar = (slug: string | undefined) => posts.find((p) => p.slug === slug);

export function loader({ params }: LoaderFunctionArgs) {
  if (!buscar(params.slug)) throw data(microcopy.noEncontrada.titulo, { status: 404 });
  return { slug: params.slug! };
}

export const meta = ({ params }: { params: { slug?: string } }) =>
  buscar(params.slug) ? pageMeta(`/blog/${params.slug}`) : [{ title: microcopy.noEncontrada.titulo }];

export function ErrorBoundary() {
  return <NoEncontrada />;
}

export default function Articulo() {
  const post = buscar(useLoaderData<typeof loader>().slug)!;
  return (
    <LegalLayout title={post.titulo.text}>
      {post.cuerpo.map((p, i) => (
        <p key={i}>{p.text}</p>
      ))}
      <Pendiente motivo={post.revision?.pending ?? post.pending} />
      <p>
        <PillButton href="/blog">{microcopy.cta.volverAlBlog}</PillButton>
      </p>
    </LegalLayout>
  );
}
