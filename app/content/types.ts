/**
 * Tipos del contenido de Imágenes Gráficas.
 *
 * Todo texto de la empresa es un `Lit`: literal del sitio actual con su cita
 * (`aud:N` o `aud:N-M` = línea de docs/research/auditoria-sitio-actual.md;
 * `man:N` = línea de docs/research/manifest-imagenes-sitio-actual.json).
 * Cualquier tipo admite `pending`: el ítem se omite en el build público y se marca
 * "PENDIENTE" si `import.meta.env.VITE_SHOW_PENDING === "1"`.
 */

export const LINEA_SLUGS = [
  "agencia-creativa",
  "soluciones-impresas",
  "visibilidad-de-marca",
  "agencia-btl",
  "promos-gifts-importados",
  "promos-gifts-en-stock",
  "promos-gifts-a-la-medida",
  "soluciones-sostenibles",
] as const;
export type LineaSlug = (typeof LINEA_SLUGS)[number];

export const BLOG_SLUGS = [
  "el-btl-en-los-mercados-publicitarios-actuales",
  "stands-y-ferias-un-negocio-en-potencia",
  "el-lenguaje-del-marketing",
  "packaging-la-cara-vendedora-del-producto",
] as const;
export type BlogSlug = (typeof BLOG_SLUGS)[number];

/** Prefijo de los archivos del sitio actual (aud:5). */
export const UP = "https://www.imagenesgraficas.com/wp-content/uploads/";

export type Lit = { text: string; src: string; pending?: string };
export type Img = { src: string; alt: Lit | ""; pending?: string };
export type Item = { title: Lit; body?: Lit; image?: Img; pending?: string };
export type Proyecto = {
  titulo: Lit;
  descripcion: Lit;
  linea: LineaSlug;
  imagen: Img;
  cliente?: Lit;
  pending?: string;
};
export type Sede = {
  ciudad: "Cali" | "Bogotá" | "Miami";
  direccion: Lit;
  telefono: Lit;
  telHref: string;
  mapsQuery: string;
  /** Observación para IG que no oculta la sede (igual que `Post.revision`). */
  revision?: Pendiente;
  pending?: string;
};
export type Linea = {
  slug: LineaSlug;
  nombre: Lit;
  claim: Lit;
  queHacemos: Item[];
  comoLoHacemos: Item[];
  proceso?: Item[];
  proyectos: Proyecto[];
  imagen: Img;
  pending?: string;
};

/** Hueco de contenido que falta: no se publica; en vista previa se ve "PENDIENTE". */
export type Pendiente = { pending: string };
/** Enlace externo tomado de las fuentes; `src` cita la línea donde aparece. */
export type Enlace = { href: string; src: string; pending?: string };
export type EnlaceRotulado = Enlace & { etiqueta: Lit };
export type Cifra = { value: number; prefix?: string; suffix: string; label: Lit; literal: Lit };
export type Cita = { texto: Lit; autor: Lit; cargo: Lit };
export type Testimonio = { cita: Lit; cargo?: Lit; empresa: Lit; pending?: string };
export type Cliente = { nombre: Lit; pending?: string };
export type CampoCaso = { etiqueta: Lit; texto: Lit };
export type Caso = {
  cliente: Lit;
  logo: Img;
  proyecto: CampoCaso;
  reto: CampoCaso;
  accion: CampoCaso;
  resultados: CampoCaso;
  imagenes: Img[];
  anio: Pendiente;
  pending?: string;
};
export type CategoriaBlog = "noticias" | "articulos";
export type Post = {
  slug: BlogSlug;
  titulo: Lit;
  extracto: Lit;
  cuerpo: Lit[];
  imagen: Img;
  categorias: CategoriaBlog[];
  /** Observación de la auditoría que IG debe revisar; el artículo se publica tal cual. */
  revision?: Pendiente;
  pending?: string;
};

export const lit = (text: string, src: string, pending?: string): Lit =>
  pending ? { text, src, pending } : { text, src };
export const up = (ruta: string) => UP + ruta;

/** Texto alternativo de una imagen: el literal o "" si es decorativa. */
export const altTexto = (img: Img): string => (typeof img.alt === "string" ? img.alt : img.alt.text);
