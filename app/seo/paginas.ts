/**
 * Lit visibles de cada página (spec §6–7) para `prerender-html.test`.
 * `listo:false` hasta que Task 12 construya la página; Task 13 exigirá todos en true.
 */
import * as blog from "../content/blog";
import * as casos from "../content/casos";
import * as home from "../content/home";
import { lineas, paginaSoluciones } from "../content/lineas";
import * as nosotros from "../content/nosotros";
import { contacto, sedes } from "../content/site";
import type { Item, Lit } from "../content/types";

const items = (xs: Item[]): Lit[] => xs.flatMap((x) => (x.body ? [x.title, x.body] : [x.title]));
const publicos = (xs: Lit[]) => xs.filter((l) => !l.pending);

export const paginas: Record<string, { lits: () => Lit[]; listo: boolean }> = {
  "/": {
    listo: false,
    lits: () =>
      publicos([
        home.hero.prefijo,
        home.hero.subtitulo,
        home.declaracion,
        ...items(home.valores),
        home.clientes.titulo,
        home.nosotros.titulo,
        home.nosotros.texto,
        home.cifras.titulo,
        home.cifras.texto,
        home.sostenibilidad.titulo,
        home.sostenibilidad.texto,
        home.servicios.titulo,
        home.casos.titulo,
        ...home.ctaFinal.titulo,
      ]),
  },
  "/nosotros": {
    listo: false,
    lits: () => publicos([nosotros.hero.titulo, nosotros.hero.texto, nosotros.equidad.titulo]),
  },
  "/soluciones": {
    listo: false,
    lits: () => publicos([paginaSoluciones.titulo, paginaSoluciones.texto, ...lineas.flatMap((l) => [l.nombre, l.claim])]),
  },
  ...Object.fromEntries(
    lineas.map((l) => [
      `/soluciones/${l.slug}`,
      {
        listo: false,
        lits: () => publicos([l.nombre, l.claim, ...items(l.queHacemos), ...items(l.comoLoHacemos)]),
      },
    ]),
  ),
  "/casos-de-exito": {
    listo: false,
    lits: () => publicos([casos.pagina.titulo, casos.dettol.cliente, casos.dettol.reto.texto, casos.dettol.accion.texto]),
  },
  "/blog": { listo: false, lits: () => publicos([blog.pagina.titulo, ...blog.posts.flatMap((p) => [p.titulo, p.extracto])]) },
  ...Object.fromEntries(
    blog.posts.map((p) => [`/blog/${p.slug}`, { listo: false, lits: () => publicos([p.titulo, ...p.cuerpo]) }]),
  ),
  "/contacto": {
    listo: false,
    lits: () => publicos([contacto.titulo, contacto.texto, ...sedes.flatMap((s) => [s.direccion, s.telefono])]),
  },
  "/politica-de-datos": { listo: false, lits: () => [] },
};
