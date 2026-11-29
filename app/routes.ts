import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  // Laboratorio de secciones (solo dev; en producción responde 404 y no se prerenderiza).
  route("_lab/:section", "routes/_lab.$section.tsx"),
] satisfies RouteConfig;
