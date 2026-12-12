/**
 * /casos-de-exito (spec §7.4): el único caso documentado (Dettol, aud:1411-1422) y la
 * retícula con los proyectos de las galerías de las 8 líneas.
 */
import { lineas } from "./lineas";
import type { Caso, Img, Pendiente, Proyecto } from "./types";
import { lit, up } from "./types";

export const pagina = {
  titulo: lit("Casos de éxito", "aud:1409"),
  /** "3º años" es ambiguo (¿30?) y la auditoría lo marca como errata: no se publica. */
  intro: lit(
    "Compartimos algunos casos exitosos, producidas a empresas que por mas de 3º años han confiado en nosotros. Estos son reflejo del trabajo de nuestro gran equipo de trabajo y la confianza de nuestros clientes.",
    "aud:1410",
    "Cifra «3º años» ambigua y redacción con erratas (aud:88, aud:199): IG debe confirmar el texto.",
  ),
  /** Fondo actual de la página: foto del equipo en la oficina (man:5841). */
  // exito-1 es una foto de banco de imágenes; se usa un proyecto real de IG.
  imagen: { src: "/heroes/img/stand-arco-carton.jpg", alt: "" } satisfies Img,
};

const fotosDettol: Img[] = [1, 2, 3, 4, 5, 6].map((n) => ({ src: up(`2020/08/detto-${n}.jpg`), alt: "" }));

export const dettol: Caso = {
  cliente: lit("Dettol", "aud:1416"),
  logo: { src: up("2020/08/dettol.png"), alt: lit("dettol", "aud:1411") },
  proyecto: { etiqueta: lit("PROYECTO", "aud:1412"), texto: lit("Estuches para gel antibacterial", "aud:1413") },
  reto: {
    etiqueta: lit("EL RETO", "aud:1414"),
    texto: lit(
      "Desarrollar un porta gel adaptable al empaque del producto que logre impulsar e incrementar las ventas del producto.",
      "aud:1414",
    ),
  },
  accion: {
    etiqueta: lit("LA ACCIÓN", "aud:1415"),
    texto: lit(
      "Desarrollamos los modelos, moldes y realizamos producción de más de 100 mil unidades de estuches para Colombia, Chile y Argentina.",
      "aud:1415",
    ),
  },
  resultados: {
    etiqueta: lit("RESULTADOS", "aud:1416"),
    texto: lit(
      "Se incrementaron las ventas de Dettol en más del 300% y se convirtió en el proyecto más exitoso de la región en el año de ejecución.",
      "aud:1416",
    ),
  },
  imagenes: fotosDettol,
  anio: { pending: "Año del proyecto Dettol: no aparece en la fuente (inventario §6)." },
};

/** Que solo exista un caso documentado queda visible en vista previa (spec §7.4, §9.5). */
export const masCasos: Pendiente = {
  pending: "Solo hay 1 caso documentado (Dettol). Faltan casos con reto, acción, resultado, año, fotos y permiso del cliente.",
};

/** P08: todos los proyectos de las galerías, filtrables por línea. */
export const proyectos: Proyecto[] = lineas.flatMap((l) => l.proyectos);
