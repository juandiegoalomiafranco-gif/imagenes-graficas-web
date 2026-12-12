/**
 * /nosotros (spec §7.1). Textos de la página Nosotros actual (aud:303-414).
 * No se publican el año de fundación ni el número de colaboradores (D6): quedan fuera
 * "desde 1989" (aud:333), "más de 280 colaboradores" (aud:338) y "más de 200 personas"
 * (aud:358).
 */
import { cifras as cifrasHome } from "./home";
import type { Cita, EnlaceRotulado, Img, Item, Lit, Pendiente } from "./types";
import { lit, up } from "./types";

/** S01 sin rotación. La foto es el eslogan manuscrito; su alt es el texto que contiene. */
export const hero = {
  etiqueta: lit("Nosotros", "aud:304"),
  titulo: lit("Imágenes Gráficas", "aud:305"),
  texto: lit(
    "Somos la compañía de comunicación gráfica que soluciona de manera integral todas las necesidades para promocionar una marca, campaña o cualquier idea.",
    "aud:306",
  ),
  // La imagen "fabrica" del sitio actual es el eslogan con texto horneado; se usa una foto real de stand.
  imagen: { src: "/heroes/img/stand-torre.jpg", alt: "" } satisfies Img,
};

/** P02: equidad e inclusión. */
export const equidad = {
  titulo: lit("Le apostamos a la equidad e inclusión social", "aud:356"),
  items: [
    lit("El 67% de nuestros colaboradores son mujeres.", "aud:360"),
    lit("Trabajamos con 43 madres cabeza de hogar.", "aud:362"),
    lit("Integramos a nuestro equipo a personas sordas.", "aud:364"),
  ] satisfies Lit[],
  comfandi: {
    texto: lit(
      "En Imágenes Gráficas vemos a las personas a través de las diferencias para reconocer sus habilidades. Por ello, desde hace diez años trabajamos de la mano con Comfandi, quienes a través del «Pacto de Productividad» nos conectan con personas sordas que cuentan con el perfil que buscamos para nuestro equipo laboral.",
      "aud:380",
    ),
    enlace: {
      etiqueta: lit("Pacto de Productividad", "aud:382"),
      href: "https://www.comfandi.com.co/persona/cali/responsabilidad-social/cooperacion/pacto-de-productividad-modelo-de-inclusion-laboral-para-personas-con-discapacidad",
      src: "aud:382",
    } satisfies EnlaceRotulado,
  },
};

/** P06: foto de la planta y vídeo "Nuestra Planta" (aud:406-408). */
export const planta = {
  titulo: lit("Nuestra Planta", "aud:406"),
  texto: lit("Este es nuestro espacio de trabajo", "aud:407"),
  video: { href: "https://youtu.be/iQHSHdX0yMc", src: "aud:408" },
  imagen: { src: "/heroes/img/planta.jpg", alt: "" } satisfies Img,
};

/** S07: los mismos contadores de la home (D6). */
export const cifras = cifrasHome;

/** S02: cita del gerente, revelada letra a letra. */
export const citaGerente: Cita = {
  texto: lit(
    "Imágenes Gráficas no solo es responsable por lo que pasa entre sus cuatro paredes, sino también por lo que pasa en la ciudad, Colombia y el mundo entero.",
    "aud:395",
  ),
  autor: lit("Fernando Alomía", "aud:395"),
  cargo: lit("Gerente Imágenes Gráficas", "aud:395"),
};

/** P02 + P09 (#bic): reconocimientos, certificaciones y documentos. */
export const reconocimientos = {
  titulo: lit("Reconocimientos", "aud:396"),
  items: [
    {
      title: lit("Premio NEIG versión 2018", "aud:398"),
      body: lit(
        "La Corporación Calidad otorgó en diciembre del 2018 el «Premio Nacional a la Excelencia y la Innovación» (PNEIG) a Imágenes Gráficas BIC S.A.S. en la categoría «Organización Manufacturera o Industrial Mediana». El reconocimiento destacó la alta calidad de gestión e innovación, fortalecimiento de la productividad, calidad y competitividad que se ha logrado construir en los últimos años. Además, fuimos premiados por demostrar prácticas ejemplares en todas las áreas, demostrando excelentes resultados y niveles superiores de competitividad que se equiparan al nivel de organizaciones de clase mundial.",
        "aud:399",
      ),
    },
    {
      title: lit("Reconocimiento de La Gobernación del Valle por ser una empresa incluyente", "aud:400"),
      body: lit(
        "En diciembre de 2018 La Gobernación del Valle del Cauca, la Secretaría de Desarrollo Social y Participación y la Fundación Carvajal; reconocieron a Imágenes Gráficas por su aporte a la inclusión laboral de personas en situación de discapacidad. Este reconocimiento fue entregado por la Gobernadora del Valle del Cauca, Dilian Francisca Toro, durante la conmemoración del día internacional de los derechos de las personas con discapacidad.",
        "aud:401",
      ),
    },
  ] satisfies Item[],
};

/** Los logos no llevan nombre de norma ni vigencia; su identidad es una inferencia (aud:162). */
export const certificaciones = {
  titulo: lit("Nuestra fábrica está acreditada con estas certificaciones", "aud:402"),
  logos: [
    { src: up("2020/06/7bureau.png"), alt: "" },
    { src: up("2020/06/Sedex-member.png"), alt: "" },
    { src: up("2020/06/ink.jpg"), alt: "" },
  ] satisfies Img[],
  pending:
    "Confirmar certificaciones vigentes con norma, alcance y vigencia: Bureau Veritas (inferido), Sedex y el sello «ink», que el manifest describe como sello de tinta de soya (aud:162, man:875; spec §9.6).",
};

/** Qué es una sociedad BIC: el sitio actual no lo explica (aud:161). */
export const bic: Pendiente = {
  pending: "Texto aprobado por IG que explique la condición BIC (aud:161; spec §9.6).",
};

/** PDFs de Nosotros (aud:308-327); siguen en www.imagenesgraficas.com (D11). */
export const documentos: EnlaceRotulado[] = [
  {
    etiqueta: lit("CODIGO DE ETICA", "aud:308"),
    href: up("2024/05/6.2-FO-GH-035-CODIGO-DE-ETICA-IMAGENES-GRAFICAS-BIC-S.A.S.-.docx.pdf"),
    src: "aud:309",
  },
  {
    etiqueta: lit("Reporte de Gestión BIC 2020", "aud:311"),
    href: up("2024/01/Informe-Sostenibilidad-2020.pdf"),
    src: "aud:312",
  },
  {
    etiqueta: lit("Reporte de Gestión BIC 2021", "aud:314"),
    href: "https://www.imagenesgraficas.com/REPORTE2021.pdf",
    src: "aud:315",
    pending: "El PDF del reporte 2021 da 404 (aud:190; comprobado de nuevo el 2026-11-29).",
  },
  {
    etiqueta: lit("Reporte de Gestión BIC 2022", "aud:317"),
    href: up("2023/05/Informe-2023_IG.pdf"),
    src: "aud:318",
    pending: "El rótulo dice 2022 y el archivo se llama Informe-2023_IG.pdf (aud:317-318): confirmar cuál es.",
  },
  {
    etiqueta: lit("Reporte de Gestión BIC 2023", "aud:320"),
    href: up("2024/05/Informe-Gestion-BIC-2023.pdf"),
    src: "aud:321",
  },
  {
    etiqueta: lit("Reporte de Gestión BIC 2024", "aud:323"),
    href: up("2025/06/informe-de-sostenibilidad-2024.pdf"),
    src: "aud:324",
  },
  {
    etiqueta: lit("INFORME DE GESTIÓN 2025", "aud:326"),
    href: up("Informe-Gestion-BIC-2025.pdf"),
    src: "aud:327",
  },
];

/** P07: acordeón Ambiente / Inclusión / Comunidad con sus viñetas literales (aud:365-394). */
export type GrupoAcordeon = { titulo: Lit; intro?: Lit; items: Lit[]; cita?: Cita };

export const compromisos: GrupoAcordeon[] = [
  {
    titulo: lit("Nuestro aliado principal es el medio ambiente", "aud:365"),
    items: [
      lit("Utilizamos tintas ecológicas a base de soya y libres de plomo.", "aud:367"),
      lit(
        "Empleamos papel fabricado 100% a base de caña de azúcar, sin químicos blanqueadores, con sellos FSC y libres de cloro.",
        "aud:369",
      ),
      lit("Poseemos un sistema de generación de energía mediante paneles solares fotovoltaicos.", "aud:371"),
      lit("Implementamos programas de ahorro de agua y energía.", "aud:373"),
      lit("Contamos con mecanismos eficientes para la reducción de huella de carbono.", "aud:375"),
      lit("Capacitamos a nuestro equipo en temas de sensibilización ambiental.", "aud:377"),
    ],
  },
  {
    titulo: lit("Somos una empresa socialmente responsable", "aud:378"),
    items: [lit("Creemos en la igualdad de oportunidades", "aud:379")],
    cita: {
      texto: lit(
        "Para nosotros es muy importante brindarles calidad de vida y una estabilidad laboral, hacerles sentir que son esenciales no solo para Imágenes Gráficas sino también para nuestra ciudad y el mundo entero.",
        "aud:383",
      ),
      autor: lit("Fernando Alomía", "aud:383"),
      cargo: lit("Gerente Imágenes Gráficas", "aud:383"),
    },
  },
  {
    titulo: lit("Apoyamos a la comunidad", "aud:385"),
    intro: lit(
      "En la Fábrica de las Grandes Ideas contribuimos a formar mejores seres humanos. Por ello, le apostamos a planes sociales y educativos que le permiten a nuestro equipo crecer holísticamente. Estos son algunos de los proyectos que realizamos continuamente:",
      "aud:386",
    ),
    items: [
      lit("Hacemos jornadas de sensibilización ambiental con los colaboradores de nuestro equipo.", "aud:388"),
      lit(
        "Realizamos donaciones de kits escolares y regalos de navidad a niños en estado de vulnerabilidad.",
        "aud:390",
      ),
      lit("Ofrecemos créditos educativos con 0% de interés para nuestros colaboradores.", "aud:392"),
      lit(
        "Recibimos estudiantes de colegios y universidades de Cali, enseñando nuestros procesos de producción y compartiendo todo nuestro conocimiento.",
        "aud:394",
      ),
    ],
  },
];
