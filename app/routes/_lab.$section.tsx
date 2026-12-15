import { lazy, Suspense, useMemo, type ComponentType } from "react";
import { data, type ClientLoaderFunctionArgs } from "react-router";

type Loader = () => Promise<{ default: ComponentType }>;

// Laboratorio de desarrollo: monta `*.lab.tsx` por nombre de archivo (Hero.lab.tsx → /_lab/hero).
// En producción la rama se elimina (DEV es constante) y la ruta responde 404.
const loaders: Record<string, Loader> = {};
if (import.meta.env.DEV) {
  const found = {
    ...import.meta.glob("../sections/**/*.lab.tsx"),
    ...import.meta.glob("../components/**/*.lab.tsx"),
  } as Record<string, Loader>;
  for (const [path, load] of Object.entries(found)) {
    const name = path.split("/").pop()!.replace(/\.lab\.tsx$/, "").toLowerCase();
    loaders[name] = load;
  }
}

export const meta = () => [{ title: "Laboratorio" }, { name: "robots", content: "noindex" }];

export function clientLoader({ params }: ClientLoaderFunctionArgs) {
  if (!import.meta.env.DEV || !params.section || !(params.section.toLowerCase() in loaders)) {
    throw data("No encontrado", { status: 404 });
  }
  return null;
}

export function HydrateFallback() {
  return null;
}

export default function Lab({ params }: { params: { section: string } }) {
  const load = loaders[params.section.toLowerCase()];
  const Cmp = useMemo(() => (load ? lazy(load) : null), [load]);
  if (!Cmp) return <p>No encontrado</p>;
  return (
    <Suspense fallback={null}>
      <Cmp />
    </Suspense>
  );
}
