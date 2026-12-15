import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("nosotros", "routes/nosotros.tsx"),
  route("soluciones", "routes/soluciones._index.tsx"),
  route("soluciones/:linea", "routes/soluciones.$linea.tsx"),
  route("casos-de-exito", "routes/casos-de-exito.tsx"),
  route("blog", "routes/blog._index.tsx"),
  route("blog/:slug", "routes/blog.$slug.tsx"),
  route("contacto", "routes/contacto.tsx"),
  route("politica-de-datos", "routes/politica-de-datos.tsx"),
  // Laboratorio de secciones (solo dev; en producción responde 404 y no se prerenderiza).
  route("_lab/:section", "routes/_lab.$section.tsx"),
] satisfies RouteConfig;
