/**
 * Home (spec §6), en el orden S01 → S10. S00 y S11 salen de `site.ts` y `microcopy.ts`;
 * S08 usa `lineas`; los testimonios, `testimonios.ts`.
 */
import { dettol } from "./casos";
import { lineas } from "./lineas";
import { eslogan } from "./site";
import type { Cifra, Cliente, Img, Item, Lit, Pendiente, Proyecto } from "./types";
import { lit } from "./types";

/** S01: "Soluciones" + palabra que rota (aud:220, línea 2 y línea 8 del menú). */
export const hero = {
  prefijo: lit("Soluciones", "aud:220"),
  palabras: [lit("impactantes", "aud:220"), lit("impresas", "aud:225"), lit("sostenibles", "aud:238")],
  subtitulo: lit("¡Todo lo que su marca requiere bajo un mismo techo!", "aud:222"),
  /** D4: foto de la planta con zoom lento mientras llega el vídeo. */
  imagen: { src: "/heroes/img/planta.jpg", alt: "" } satisfies Img,
  /** A10 provisional: secuencia en bucle (~28 s, como el vídeo de la referencia) con fotos reales de IG. */
  fotos: [
    { src: "/heroes/img/planta.jpg", alt: "" },
    { src: "/heroes/img/stand-torre.jpg", alt: "" },
    { src: "/heroes/img/exhibicion-supermercado.jpg", alt: "" },
    { src: "/heroes/img/stand-arco-carton.jpg", alt: "" },
  ] satisfies Img[],
  video: { pending: "Vídeo corto de la planta para el fondo del hero (spec §9.1, D4)." } satisfies Pendiente,
};

/** S02. */
export const declaracion = eslogan;

/** S03: dos tarjetas de valor (aud:352 y aud:335; título de la 02 en aud:425). */
export const valores: Item[] = [
  {
    title: lit("Todo bajo un mismo techo.", "aud:352"),
    body: lit("Procesos y equipo a su SERVICIO.", "aud:352"),
  },
  {
    title: lit("Eficiencia tiempo y costo", "aud:425"),
    body: lit("Respondemos solicitudes en tiempo récord de marcas nacionales e internacionales.", "aud:335"),
  },
];

/** S04 (D7): nombres en texto hasta tener logos en alta con permiso (spec §9.2). */
export const clientes: { titulo: Lit; items: Cliente[] } = {
  titulo: lit("Clientes", "aud:276"),
  items: [
    { nombre: lit("Fundación Valle del Lili", "aud:279") },
    { nombre: lit("Postobón", "aud:285") },
    { nombre: lit("Coomeva", "aud:289") },
    { nombre: lit("Dettol", "aud:1416") },
    {
      nombre: lit("Future", "aud:283"),
      pending: "Nombre exacto: «Future» en el testimonio y «futupro» en el archivo del logo (aud:280-283, man:8389).",
    },
  ],
};

/** S05. */
export const nosotros = {
  etiqueta: lit("Nosotros", "aud:304"),
  /** Titular corto a escala h2 (proporción de la referencia); la frase sigue literal en `textoInicio`. */
  titulo: lit("Somos la compañía de comunicación gráfica", "aud:306"),
  textoInicio: lit(
    "que soluciona de manera integral todas las necesidades para promocionar una marca, campaña o cualquier idea.",
    "aud:306",
  ),
  texto: lit(
    "Traducimos las necesidades de mercadeo de nuestros clientes en experiencias de marca dirigidas a conectar emocionalmente con el shopper.",
    "aud:355",
  ),
};

/**
 * S06: los 3 pasos de Agencia Creativa (aud:503-514; títulos según aud:77) y el servicio
 * 360° de Visibilidad de marca (título "Logística", aud:776; texto aud:777, sin la última
 * frase). Las pestañas cortas de móvil están en `microcopy.proceso.pestanas`.
 */
export const proceso: Item[] = [
  ...lineas[0].proceso!,
  {
    title: lit("Logística", "aud:776"),
    body: lit(
      "Prestamos a nuestros clientes un servicio 360° que incluye toda la logística de transporte, ensamble e instalación de los muebles y exhibiciones en el punto de venta a nivel nacional.",
      "aud:777",
    ),
  },
];

/**
 * S07 (D6): 1.500 clientes, 6.500 m² y 460.000 pliegos diarios. Sin año de fundación ni
 * número de empleados. `label` conserva las mayúsculas de la fuente.
 */
const cifrasItems: Cifra[] = [
  {
    value: 1500,
    suffix: "",
    label: lit("CLIENTES FELICES", "aud:346"),
    literal: lit("1,500 CLIENTES FELICES", "aud:346"),
  },
  {
    value: 6500,
    suffix: " m²",
    label: lit("de planta de producción", "aud:690"),
    literal: lit("6500 m2 de planta de producción.", "aud:690"),
  },
  {
    value: 460000,
    suffix: "",
    label: lit("PLIEGOS DIARIOS DE IMPRESIÓN", "aud:342"),
    literal: lit("460,000 PLIEGOS DIARIOS DE IMPRESIÓN", "aud:342"),
  },
];

export const cifras = {
  titulo: lit("No conocemos los límites", "aud:347"),
  texto: lit("Nuestra planta de producción funciona 24/7.", "aud:337"),
  items: cifrasItems,
};

/** Banda P04 de sostenibilidad; el botón lleva a /nosotros#bic. */
export const sostenibilidad = {
  titulo: lit("Nuestro principal aliado: El Planeta Tierra", "aud:241-242"),
  texto: lit(
    "Estamos comprometidos con nuestros clientes y con el medio ambiente. Contamos con procesos de producción e infinidad de productos amigables con el ecosistema.",
    "aud:243-244",
  ),
  href: "/nosotros#bic",
};

/** S08: cabecera; los ítems son las 8 `lineas` (nombre, claim y enlace). */
export const servicios = {
  etiqueta: lit("Soluciones", "aud:18"),
  titulo: lit("Soluciones impactantes para ideas inteligentes", "aud:220-221"),
};

/** S09: el caso Dettol y el primer proyecto publicable de cada línea. */
export const casos = {
  titulo: lit("Casos de éxito", "aud:1409"),
  caso: dettol,
  proyectos: lineas.map((l) => l.proyectos.find((p) => !p.pending)!) satisfies Proyecto[],
};

/** S10: las dos frases del bloque actual (aud:271-272) y CTA a /contacto. */
export const ctaFinal = {
  titulo: [lit("Creamos experiencias originales y", "aud:271"), lit("generamos resultados memorables", "aud:272")],
  imagen: { src: "/heroes/img/stand-torre.jpg", alt: "" } satisfies Img,
  href: "/contacto",
};
