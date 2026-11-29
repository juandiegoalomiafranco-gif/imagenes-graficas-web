/**
 * Meta por ruta. Títulos y descripciones se arman solo con textos literales de `app/content`
 * (claims, nombres de línea, títulos y extractos del blog) más el nombre de la empresa.
 */
import type { MetaDescriptor } from "react-router";

import { posts } from "../content/blog";
import { contacto, nombreCorto } from "../content/site";
import { eslogan } from "../content/site";
import { hero as heroNosotros } from "../content/nosotros";
import { hero as heroHome, servicios } from "../content/home";
import { lineas, paginaSoluciones } from "../content/lineas";
import { absoluta, esProduccion, SITE_URL } from "./site-url";

type Info = { title: string; description: string; image: string };

const MARCA = nombreCorto.text;
const IMG = (n: string) => `/heroes/img/${n}`;
const IMG_DEFECTO = IMG("stand-torre.jpg");

/** "<Título> | Imágenes Gráficas"; si pasa de 60 caracteres, solo el título. */
const titulo = (t: string) => (`${t} | ${MARCA}`.length <= 60 ? `${t} | ${MARCA}` : t);
/** Descripción literal; si pasa de 155, se complementa solo con frases completas ya literales. */
const recorta = (...frases: string[]) => {
  let out = "";
  for (const f of frases) {
    const cand = out ? `${out} ${f}` : f;
    if (cand.length > 155) break;
    out = cand;
  }
  return out;
};
const imagenOk = (img: { src: string; pending?: string }) => (img.pending ? IMG_DEFECTO : img.src);

function construir(): Record<string, Info> {
  const mapa: Record<string, Info> = {
    "/": {
      title: `${MARCA} | ${eslogan.text}`,
      description: recorta(heroHome.subtitulo.text, servicios.titulo.text),
      image: IMG("planta.jpg"),
    },
    "/nosotros": {
      title: titulo("Nosotros"),
      description: recorta(heroNosotros.texto.text),
      image: IMG("planta.jpg"),
    },
    "/soluciones": {
      title: titulo("Soluciones"),
      description: recorta(paginaSoluciones.titulo.text + ".", paginaSoluciones.texto.text),
      image: paginaSoluciones.imagen.src,
    },
    "/casos-de-exito": {
      title: titulo("Casos de éxito"),
      // La intro de la página está marcada pendiente (erratas): no se usa.
      description: `Casos de éxito de ${MARCA}: Dettol y proyectos de nuestras soluciones.`,
      image: IMG("exhibicion-supermercado.jpg"),
    },
    "/blog": {
      title: titulo("Blog"),
      description: recorta(`Artículos y noticias de ${MARCA}.`, ...posts.map((p) => p.titulo.text + ".")),
      image: IMG("exhibicion-supermercado-duo.jpg"),
    },
    "/contacto": {
      title: titulo("Contáctenos"),
      description: recorta(contacto.texto.text, `Sedes en Cali, Bogotá y Miami.`),
      image: contacto.foto.src,
    },
    "/politica-de-datos": {
      title: titulo("Política de tratamiento de datos"),
      description: `Política de tratamiento de datos personales de Imágenes Gráficas BIC S.A.S.`,
      image: IMG_DEFECTO,
    },
  };
  for (const l of lineas) {
    mapa[`/soluciones/${l.slug}`] = {
      title: titulo(l.nombre.text),
      description: recorta(l.claim.text, `${l.nombre.text} en ${MARCA}.`),
      image: imagenOk(l.imagen),
    };
  }
  for (const p of posts) {
    mapa[`/blog/${p.slug}`] = {
      title: titulo(p.titulo.text),
      description: recorta(p.extracto.text),
      image: imagenOk(p.imagen),
    };
  }
  return mapa;
}

const PAGINAS = construir();

export function pageInfo(path: string): Info {
  const info = PAGINAS[path];
  if (!info) throw new Error(`pageMeta: ruta sin meta: ${path}`);
  return info;
}

export function pageMeta(path: string): MetaDescriptor[] {
  const { title, description, image } = pageInfo(path);
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const img = absoluta(image);
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    ...(esProduccion() ? [] : [{ name: "robots", content: "noindex, nofollow" }]),
    { property: "og:type", content: path.startsWith("/blog/") ? "article" : "website" },
    { property: "og:site_name", content: MARCA },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { property: "og:locale", content: "es_CO" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img },
  ];
}

