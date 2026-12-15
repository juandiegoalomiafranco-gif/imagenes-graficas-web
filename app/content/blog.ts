/**
 * /blog y /blog/:slug (spec §7.5). Las 4 entradas del blog actual con su cuerpo
 * literal (aud:1697-1816) y el extracto de la retícula (aud:1426-1443).
 *
 * Se publican tal cual, con estas observaciones para IG en `revision`:
 * - "Stands y ferias" trata de endomarketing y "El lenguaje del marketing" de punto de
 *   venta: títulos y cuerpos parecen cruzados (aud:101, aud:200).
 * - "Packaging" solo tiene un párrafo (aud:1814).
 * - Ninguna entrada muestra fecha (aud:100).
 * El slug de prueba `texto-prueba-noticia` pasa a `el-btl-en-los-mercados-publicitarios-actuales`.
 */
import type { CategoriaBlog, Img, Lit, Post } from "./types";
import { lit, up } from "./types";

export const pagina = {
  titulo: lit("Blog", "aud:1427"),
  imagen: { src: "/heroes/img/exhibicion-supermercado-duo.jpg", alt: "" } satisfies Img,
};

/** Pestañas: las categorías actuales (aud:1706-1707). "Artículos" es subcategoría de "Noticias". */
export const categorias: { id: CategoriaBlog; etiqueta: Lit }[] = [
  { id: "noticias", etiqueta: lit("Noticias", "aud:1707") },
  { id: "articulos", etiqueta: lit("Artículos", "aud:1706") },
];

const cruzados = {
  pending:
    "El título no corresponde al cuerpo: títulos y cuerpos de «Stands y ferias» y «El lenguaje del marketing» parecen cruzados (aud:101, aud:200). Se publica tal cual hasta que IG lo revise.",
};

export const posts: Post[] = [
  {
    slug: "el-btl-en-los-mercados-publicitarios-actuales",
    titulo: lit("El BTL en los mercados publicitarios actuales", "aud:1699"),
    extracto: lit(
      "En los últimos años en Colombia, el BTL ha logrado ocupar el primer lugar en cuanto a inversión publicitaria alcanzando los $1.29 billones de pesos.",
      "aud:1431",
    ),
    cuerpo: [
      lit("Below the line para los académicos y puristas publicitarios, es la manera de dinamizar los atributos de la marca en una relación de cercanía con las personas de su público objetivo; aquí las marcas cobran vida y comparten vivencias con las personas. Este proceso mantiene activa la marca en la mente de los asistentes por medio de distintas acciones para que éstos, a su vez, la difundan voluntariamente ya sea por “voz a oído” o en sus redes sociales. Siendo este su principal objetivo. Entre las estrategias de BTL más comunes y eficaces se encuentran la contratación de impulsadores en los supermercados, el mercadeo directo y productos de merchandising.", "aud:1700"),
      lit("En Colombia este tipo de estrategias han venido creciendo a un ritmo de 6% promedio a tal punto que según el estudio piloto de Asomedios hoy es el medio de mayor inversión publicitaria con un billón doscientos noventa y cuatro mil millones. Esta por encima de la televisión, radio y demás medios tradicionales. Con cifras de los miembros de la Asociación de BTL que señalan que al año más de 1500 personas directamente y más de 11.000 indirectos. Su participación dentro de la torta del BTL es del 40% lo cual es sin duda una agremiación representativa del BTL en nuestro país. De igual manera el BTL es hoy líder en la región latinoamericana no solamente en premios sino en exportación de estrategias y colonización.", "aud:1701"),
      lit("En los últimos años en Colombia, el BTL ha logrado ocupar el primer lugar en cuanto a inversión publicitaria alcanzando los $1.29 billones de pesos. Esto representa también un crecimiento económico en las empresas que buscan una buena promoción de su marca y sus productos, mientras entregan experiencias que permiten generar mayor recordación entre sus audiencias.", "aud:1702"),
      lit("Y es que acorde con la revista P&M, la inversión publicitaria en el país en cuanto a publicidad exterior pasó de $181.973 millones en 2017 a $184.168 millones en 2018.", "aud:1703"),
    ],
    imagen: { src: up("2020/08/btl-3.jpg"), alt: "" },
    categorias: ["noticias", "articulos"],
  },
  {
    slug: "stands-y-ferias-un-negocio-en-potencia",
    titulo: lit("Stands y ferias: un negocio en potencia", "aud:1737"),
    extracto: lit(
      "El sector del marketing ferial está en boom, no solo en Colombia, si no en el mundo entero. ¿Cuál es su potencial como negocio?",
      "aud:1435",
    ),
    cuerpo: [
      lit("El sector del marketing ferial está en boom, no solo en Colombia, si no en el mundo entero. ¿Cuál es su potencial como negocio?", "aud:1738"),
      lit("¿Te has preguntado qué piensan tus colaboradores sobre los productos que vendes o el último slogan corporativo? ¿Sabes si están satisfechos con su trabajo y la compañía que representan? ¿Crees que entienden las ventajas del nuevo software que implementó la empresa? Todas estas respuestas encuentran un espacio muy importante en el endomarketing, una forma de hacer mercadeo en donde tus clientes son tus colaboradores.", "aud:1739"),
      lit("El significado de este término surge al conocer su composición: el prefijo endo, que proviene del griego y significa “dentro” y la palabra marketing. Cuando se hace endomarketing, se está vendiendo una idea, una filosofía, un cambio al interior de la empresa. La importancia que ha cobrado la experiencia de los clientes (Customer Experience) y su fascinación por escuchar historias (storytelling) en vez de simples argumentos de venta, junto con todos los estudios que correlacionan la motivación de los empleados y la sinergía como impulsores de las organizaciones desde el interior, han hecho que el endomarketing haya pasado de ser una simple moda a una constante de las compañías más innovadoras. En la actualidad, hay que transformarse constantemente para sobrevivir, y ese proceso de renovación constante requiere que las ideas se vendan con éxito en la mente y el corazón de cada uno de los miembros de la organización.", "aud:1740"),
      lit("Resulta increíble y a la vez lamentable, que una idea magnífica o un proyecto genial no lleguen a cobrar vida e impacten positivamente a los clientes, y se queden en medio de las barreras dentro de la propia organización. El hecho es que son muchas ideas que fracasan sin siquiera haber salido de la caja, quizás sólo por no haber empoderado a algunos colegas en la empresa. No podría ser más actual la famosa frase de Benjamin Franklin: “Dime y lo olvidaré. Enséñame y lo recordaré. Involúcrame y lo aprenderé.”", "aud:1741"),
      lit("Por supuesto, el propio departamento de mercadeo también puede beneficiarse y mucho con las estrategias de endomarketing. Ya sea el lanzamiento de una nueva línea de negocio, una nueva campaña publicitaria, una evolución de la imagen corporativa, o el proyecto de transformación que se desee emprender, es necesario empoderar a toda la compañía en paralelo a lo que se quiere proyectar hacia afuera. De esta manera, todos los departamentos podrán trabajar de manera sinérgica, alineados para lograr un objetivo global.", "aud:1742"),
    ],
    imagen: { src: up("2019/08/entrada3.jpg"), alt: "" },
    categorias: ["noticias"],
    revision: cruzados,
  },
  {
    slug: "el-lenguaje-del-marketing",
    titulo: lit("El lenguaje del marketing", "aud:1774"),
    extracto: lit(
      "La comunicación y persuasión detrás de los negocios: el endomarketing es el arte y la ciencia del análisis focalizado en un público objetivo.",
      "aud:1439",
    ),
    cuerpo: [
      lit("La comunicación y persuasión detrás de los negocios: el endomarketing es el arte y la ciencia del análisis focalizado en un público objetivo.", "aud:1775"),
      lit("El marketing debe poder hablar varios lenguajes, dependiendo de la ubicación y el perfil de su público objetivo. No podemos hablarle igual al target de nuestro producto o servicio cuando va en el carro escuchando su emisora favorita, que cuando va a la tienda de la esquina esa misma noche a buscar algo para el desayuno del día siguiente. En el primer caso hablamos al consumidor, pero en el segundo caso conversamos con un comprador, y claramente no los podemos abordar igual desde la estrategia de comunicación.", "aud:1776"),
      lit("Según el estudio Homescan Canasta Nielsen y datos del Path To Purchase Institute, alrededor del 70% de las decisiones de compra se toman en el punto de venta. Es decir, no importa que hayamos realizado inversiones monumentales en el comercial de TV y en el plan de marketing online, pero si no contamos con una presencia sólida en esos puntos en donde el comprador puede adquirir nuestro producto, todo ese esfuerzo económico se puede derribar en el acertadamente llamado “Momento de la Verdad” (ó MOT, por sus siglas en inglés) simplemente porque el packaging de nuestra competencia es más bonito, por ejemplo. Ya lo dice en términos muy sencillos Fernando Anzures, experto mexicano en Shopper Marketing y ex Director de Coca-Cola Company en Colombia: “En el PDV, lo que no se ve, no se vende”.", "aud:1777"),
      lit("Es por este motivo que desde hace algunos años las empresas han volcado su interés hacia la publicidad diseñada para el punto de venta y el cómo hacer más visibles sus marcas. En esta nueva era del marketing, la atención es la nueva moneda, y en el punto de venta (el centro comercial, el supermercado, la panadería, etc.) esta afirmación cobra más sentido que nunca. Cientos de formas, piezas, avisos, colores, logos y productos forman un cocktail de estímulos sensoriales en donde sobreviven solo unas pocas marcas que destacan por su creatividad al saber captar la atención de esa pareja de millenials recién casados, que acaban de entrar para hacer la compra del mes. Afortunadamente, en este recorrido son varios los puntos y diversas las opciones para seducir al shopper con mensajes que deben ser cortos, directos y que inviten a la compra (call to action). El abanico de posibilidades va desde exhibidores atractivos, pasando por los famosos y efectivos rompetráficos, hasta piezas de alto impacto en las cajas registradoras, un punto caliente y de paso obligado para el comprador.", "aud:1778"),
      lit("Las grandes batallas del mercadeo se juegan en el lineal de las categorías, más en un país en el que se lanzan en promedio 33 productos cada día (Kantar Worldpanel, 2014). Directores de marketing, gerentes de marca, no descuiden sus estrategias de P.O.P., nunca estarán más cerca de activar el botón de compra de sus consumidores.", "aud:1781"),
    ],
    imagen: { src: up("2019/08/entrada-2.jpg"), alt: "" },
    categorias: ["noticias"],
    revision: cruzados,
  },
  {
    slug: "packaging-la-cara-vendedora-del-producto",
    titulo: lit("Packaging: la cara vendedora del producto", "aud:1813"),
    extracto: lit(
      "Según el portal thepaperworker.com, una tercera parte de las decisiones de compra se toman con base en el packaging del producto.",
      "aud:1443",
    ),
    cuerpo: [
      lit("Según el portal thepaperworker.com, una tercera parte de las decisiones de compra se toman con base en el packaging del producto.", "aud:1814"),
    ],
    imagen: { src: up("2019/08/entrada2.jpg"), alt: "" },
    categorias: ["noticias"],
    revision: { pending: "La entrada solo tiene un párrafo (aud:1814): falta el cuerpo completo." },
  },
];
