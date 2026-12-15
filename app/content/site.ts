/**
 * Datos globales de la empresa: identidad, sedes, contacto, redes y footer
 * (footer actual en aud:117-125; contacto en aud:1448-1458).
 */
import type { Enlace, EnlaceRotulado, Lit, Sede } from "./types";
import { lit } from "./types";

export const nombre = lit("Imágenes Gráficas BIC S.A.S.", "aud:399");
export const nombreCorto = lit("Imágenes Gráficas", "aud:305");
/** Eslogan; en el sitio actual solo existe dentro de una imagen (fabrica.jpg). */
export const eslogan = lit("La Fábrica de las Grandes Ideas", "man:816");

/**
 * Sedes con dirección y teléfono literales (aud:1454-1458, igual que el footer aud:117).
 * `telHref` en E.164 sale del literal; en Cali, el fijo "(+57-2)441 6153" se pasa al plan de
 * 10 dígitos vigente desde 2021 (+57 602 441 6153). `mapsQuery` es la dirección literal más la ciudad.
 * Pendiente con IG (spec §9.4): email, horario y tipo de cada sede, y ciudad/estado en la
 * dirección de Miami.
 */
export const sedes: Sede[] = [
  {
    ciudad: "Cali",
    direccion: lit("Calle 24 No. 4-31", "aud:1454"),
    telefono: lit("(+57-2)441 6153", "aud:1454"),
    telHref: "+576024416153",
    mapsQuery: "Calle 24 No. 4-31, Cali",
    revision: {
      pending:
        "IG debe confirmar el número vigente de Cali y cómo publicarlo: el sitio actual lo muestra como «(+57-2)441 6153» (formato anterior a 2021) y el enlace usa la conversión +57 602 441 6153.",
    },
  },
  {
    ciudad: "Bogotá",
    direccion: lit("Calle 127c 4-51", "aud:1456"),
    telefono: lit("(+57) 318 363 7106", "aud:1456"),
    telHref: "+573183637106",
    mapsQuery: "Calle 127c 4-51, Bogotá",
  },
  {
    ciudad: "Miami",
    direccion: lit("390 NW 86th Ct #8 33126", "aud:1458"),
    telefono: lit("(305) 264 3417", "aud:1458"),
    telHref: "+13052643417",
    mapsQuery: "390 NW 86th Ct #8 33126, Miami",
  },
];

/** Correos generales; en el sitio actual llevan la ligadura "ﬁ", aquí normalizada. */
export const correos = {
  mercadeo: {
    texto: lit("mercadeo@imagenesgraficas.com", "aud:118"),
    href: "mailto:mercadeo@imagenesgraficas.com",
  },
  talentoHumano: {
    texto: lit("talentohumano@imagenesgraficas.com", "aud:120"),
    href: "mailto:talentohumano@imagenesgraficas.com",
  },
};

/** Número del footer; la auditoría no pudo confirmar que sea WhatsApp. */
export const whatsapp = {
  numero: lit("(+57) 317 6364326", "aud:118"),
  telHref: "+573176364326",
  waHref: "https://wa.me/573176364326",
  pending: "Confirmar con IG que el (+57) 317 6364326 es WhatsApp y a qué sede pertenece (aud:118, aud:201: NO VERIFICADO).",
};

/** Bloques de texto del footer actual. */
export const contactenos = {
  titulo: lit("Contáctenos", "aud:118"),
  texto: lit("Para solicitar mayor información o cotizar algún producto, contáctenos a:", "aud:118"),
};

export const trabajeConNosotros = {
  titulo: lit("Trabaje con nosotros", "aud:120"),
  texto: lit(
    "Si se considera una persona talentosa y quiere ser parte de nuestro equipo, envíenos su hoja de vida a:",
    "aud:120",
  ),
};

/** PQRS: sin formulario; se atiende por el teléfono de Cali (aud:121). */
export const servicioAlCliente = {
  titulo: lit("Servicio al cliente", "aud:121"),
  texto: lit(
    "Presente sus peticiones, quejas, reclamos y sugerencias (PQRS) que surjan respecto a la calidad de los servicios ofrecidos y las actuaciones de nuestros funcionarios.",
    "aud:121",
  ),
  telefono: lit("(+57-2) 441 6153", "aud:121"),
  /** Mismo número de la sede de Cali (ver su `revision`). */
  telHref: "+576024416153",
};

export const aviso = lit(
  "Todo lo que se muestra en esta página web tiene como fin mostrar nuestra capacidad de desarrollo y producción. Las marcas mostradas solo tienen fines ilustrativos.",
  "aud:119",
);

export type RedSocial = Enlace & { red: "Instagram" | "Facebook" | "Pinterest" | "YouTube" };

/**
 * Redes del footer actual (aud:122), Instagram sin el parámetro de rastreo `igshid`.
 * YouTube no tiene canal: es el vídeo "Nuestra Planta" de Nosotros (aud:408).
 */
export const redes: RedSocial[] = [
  { red: "Instagram", href: "https://instagram.com/imagenes_graficas", src: "aud:122" },
  { red: "Facebook", href: "https://www.facebook.com/imagenesgraficasbicsas/", src: "aud:122" },
  { red: "Pinterest", href: "https://pin.it/oanijfeol2ru5c", src: "aud:122" },
  { red: "YouTube", href: "https://youtu.be/iQHSHdX0yMc", src: "aud:408" },
];

/** "Visita también:" con el logo de Imagraphic (aud:124). Relación con IG sin verificar. */
export const visitaTambien = {
  texto: lit("Visita también:", "aud:124"),
  enlace: { href: "http://imagraphicusa.com/", src: "aud:124" } satisfies Enlace,
  logo: { src: "/heroes/img/logo-imagraphic-blanco.png", alt: lit("Imagraphic", "aud:124") },
};

/** Sigue en WordPress (D11): enlace absoluto. */
export const intranet: EnlaceRotulado = {
  etiqueta: lit("IntraNet", "aud:18"),
  href: "https://www.imagenesgraficas.com/index.php/intranet/",
  src: "aud:39",
};

/** El año del copyright se calcula al construir; el literal actual dice 2019 (aud:125). */
export const derechos: Lit = lit("Todos los derechos reservados", "aud:125");

/** Encabezado de /contacto (aud:1448-1449). */
export const contacto = {
  titulo: lit("Contáctenos", "aud:1448"),
  texto: lit("Para solicitar mayor información o cotizar algún producto, contáctenos.", "aud:1449"),
  foto: { src: "/heroes/img/arco-punto-de-venta.jpg", alt: "" as const },
};
