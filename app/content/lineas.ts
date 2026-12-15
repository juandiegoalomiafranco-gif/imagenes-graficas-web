/**
 * Las 8 líneas de negocio y la página /soluciones (spec §7.2–7.3).
 * Textos literales de las páginas actuales (auditoría, Apéndice A); las tablas se
 * trasladaron desde el inventario §2 y cada cita apunta a su línea de la auditoría.
 *
 * - `nombre`: menú actual (aud:18). `claim`: claim de cabecera (inventario §1.1).
 * - `queHacemos` / `comoLoHacemos`: título (`##` o `T:`) y párrafo literales, sin foto:
 *   la plantilla usa tarjetas numeradas e iconos propios.
 * - `proceso`: solo donde la página tiene pasos (Agencia Creativa, Visibilidad de marca,
 *   Promos + Gifts Importados, Promos + Gifts a la medida).
 * - `proyectos`: galería "Proyectos" (título `T:` y alt de la foto como descripción).
 *   Se omiten las 2 fotos sin título (aud:949, aud:1272).
 * - `imagen`: foto curada de `public/heroes/img/` o, si la línea no tiene, la del primer
 *   proyecto. Las fotos de Soluciones impresas y de las 3 líneas Promos están pendientes
 *   (spec §9.8). Los sliders actuales no sirven: llevan el texto horneado en la imagen.
 * - Omitido por D6: "Gran equipo humano" de Visibilidad de marca (solo dice "Más de 280
 *   personas…", cifra de empleados en conflicto).
 */
import type { Item, Linea, LineaSlug, Proyecto } from "./types";
import { lit, up } from "./types";

const aud = (n: number | string) => `aud:${n}`;

/** Ítem de "¿Qué hacemos?", "¿Cómo lo hacemos?" o proceso: título y, si existe, párrafo. */
function i(title: string, titleLine: number, body?: string, bodyLine?: number | string): Item {
  if (body === undefined || bodyLine === undefined) return { title: lit(title, aud(titleLine)) };
  return { title: lit(title, aud(titleLine)), body: lit(body, aud(bodyLine)) };
}

/** Fila de galería: título `T:`, su línea, alt literal, su línea, archivo bajo `UP/` y pendiente. */
type Fila = [titulo: string, tituloLine: number, alt: string, altLine: number, archivo: string, pending?: string];

function galeria(linea: LineaSlug, filas: Fila[]): Proyecto[] {
  return filas.map(([titulo, tituloLine, alt, altLine, archivo, pending]) => {
    const descripcion = lit(alt, aud(altLine));
    const proyecto: Proyecto = {
      titulo: lit(titulo, aud(tituloLine)),
      descripcion,
      linea,
      // Un alt que es nombre de archivo o código no describe la foto: queda decorativa.
      imagen: { src: up(archivo), alt: pending ? "" : descripcion },
    };
    return pending ? { ...proyecto, pending } : proyecto;
  });
}

/* ---------- 1. Agencia Creativa ---------- */

const agenciaCreativa: Linea = {
  slug: "agencia-creativa",
  nombre: lit("Agencia Creativa", "aud:18"),
  claim: lit("Somos su único punto de contacto para el desarrollo del marketing organizacional.", "aud:424"),
  queHacemos: [
    i("Diseño de marca y publicidad", 448, "Tenemos la capacidad de construir marcas valiosas, desarrollarlas, cuidarlas, crear con ellas experiencias inolvidables y, sobre todo, llegar a establecer una relación emocional con el público en diferentes contextos y formatos.", 449),
    i("Marketing digital", 451, "Creamos, implementamos y gestionamos estrategias digitales acertadas para mejorar el posicionamiento digital y crear relaciones sólidas entre el consumidor y la marca.", 452),
    i("Experiencia de compra en punto de venta", 454, "Diseñamos soluciones de trade marketing que logran incrementar las ventas desarrollando productos para ejecuciones perfectas.", 455),
  ],
  comoLoHacemos: [
    i("Diseño gráfico", 458, "Proyectamos comunicaciones visuales destinadas a transmitir mensajes específicos a grupos sociales con objetivos determinados.", 459),
    i("Diseño industrial y experiencia de compra", 461, "Diseño de POP (point of purchase) con instrumentos de promoción para el lugar de la venta con elementos que refuerzan la estrategia de venta de un producto o servicio.", 462),
    i("Prototipado", 464, "Modelamos el producto final para permitir efectuar test sobre determinados atributos antes de su producción final.", 465),
    i("Copywriting y diseño de mensajes", 467, "Creamos el texto perfecto que logra conectar usuarios con marcas y conseguir la acción que buscamos del cliente.", 468),
    i("Diseño de impresos y empaques", 470, "Los puntos de contacto de impresión y el embalaje del producto son extensiones inconfundibles de su marca. Diseñamos material publicitario atractivo que respalda aún más la historia de su marca y las iniciativas de marketing.", 471),
    i("Diseño de ambientes y señalización", 473, "Creamos espacios que conectan con el usuario, generando su atención, logrando comunicar el mensaje y dar una clara orientación con conexión directa de las marcas.", 474),
    i("Ilustración y fotografía", 476, "Desarrollo de imágenes que logran llamar la atención sobre el mensaje y producto, para transmitir un mensaje con la mayor claridad posible, dentro de un estilo particular.", 477),
    i("Diseño web y desarrollo", 479, "Desarrollamos sitios web que son un claro reflejo de su marca y llevan a los usuarios a la acción. Un sitio web intuitivo, atractivo e informativo y que se puede administrar y actualizar con facilidad.", 480),
    i("E commerce y tiendas virtuales", 482, "Creamos plataformas online que generan crecimiento de negocios. Catálogos con conexiones a medios de pago, conexión con redes sociales para potencializar los objetivos de ventas.", 483),
    i("Search Engine Optimization (SEO)", 485, "Optimización en motores de búsqueda o SEO, para mejorar el posicionamiento de un sitio web en la lista de resultados de Google, Bing, u otros buscadores de internet.", 486),
    i("Estrategias en redes sociales (social media)", 488, "Creamos y administramos perfiles de redes sociales con el objetivo de generar engagement, conectar con sus clientes, aumentar los clientes potenciales, proporcionar asistencia al cliente y ayudar a transmitir noticias y mensajes importantes de su compañía.", 489),
    i("Email marketing", 491, "Alcance sus objetivos de marketing con correo electrónico escalable y personalizado, apuntando a las personas adecuadas con mensajes relevantes.", 492),
    i("Diseño de aplicaciones - Apps", 494, "Convertimos sus ideas de aplicaciones a la realidad. Desarrollo de aplicaciones web y móviles, somos un verdadero socio comercial estratégico.", 495),
    i("Event marketing", 497, "Realización de experiencias que captan todos los sentidos de los asistentes para lograr una conexión total entre ellos y las marcas.", 498),
    i("Producciones audiovisuales", 500, "Nuestros servicios de vídeo y fotografía le dicen quién, qué, cómo y por qué de su negocio de una manera dinámica y transparente. Si una imagen vale más que mil palabras, entonces un vídeo vale un millón. Contamos su historia con medios visuales de alto impacto que inspiren, motiven y conmuevan al público.", 501),
  ],
  // En la página los títulos van en mayúsculas (aud:503, 507, 511); se toman tal como los
  // escribe el resumen de la auditoría (aud:77).
  proceso: [
    i("Planear y organizar", 77, "Intencionalmente investigamos, planificamos, probamos y desarrollamos ideas para avanzar con claridad y confianza en las metas y oportunidades.", 506),
    i("Conceptualizar y crear", 77, "Nada sucede por accidente. Desarrollamos a través de un proceso reflexivo con el cliente como socio crucial en el proceso de diseño, trabajamos para lograr que se produzca una hermosa magia de marca.", 510),
    i("Producimos y entregamos", 77, "Juntos, nos aseguramos de que el producto terminado se vea bien, funcione bien, sea convincente y consistente en cada punto de contacto.", 514),
  ],
  proyectos: galeria("agencia-creativa", [
    ["Diseño de exhibidores", 517, "Conceptualización de mueble para lanzamiento de marca con lineamientos del concepto del lanzamiento", 516, "2020/07/diseno-de-exhibidores-conceptualizacion-de-mueble-para-lanzamiento-de-marca-con-lineamientos-del-concepto-del-lanzamiento.jpg"],
    ["Diseño exhibición especial", 519, "Conceptualización y diseño funcional de muebles en cartón", 518, "2020/07/diseno-exhibidores-conceptualizacion-y-dise%C3%B1o-funcional-de-muebles-en-carton.jpg"],
    ["Diseño experiencias sensoriales", 521, "Aplicación mapping sobre cuerpo para visualizar el efecto del medicamento", 520, "2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-para-visualizar-el-efecto-del-medicamento.jpg"],
    ["Branding", 523, "Aplicación de concepto de campaña a multiples piezas como Display", 522, "2020/07/branding-Aplicacion-de-concepto-de-campana-a-multiples-piezas-como-Display.jpg"],
    ["Diseño de campaña", 525, "Adaptación de key visual a diferentes piezas gráficas", 524, "2020/07/diseno-de-campana-adaptacion-de-key-visual-a-diferentes-piezas-graficas.jpg"],
    ["Diseño de experiencias", 527, "Desarrollo de juego conceptual adaptado a la cultura organizacional para generar conexión con empleados", 526, "2020/07/diseno-de-experiencias-desarrollo-de-juego-conceptual-adaptado-a-la-cultura-organizacional-para-generar-conexion-con-empleados.jpg"],
    ["Diseño material POP", 529, "Diseño de chispas o saltarines", 528, "2020/07/diseno-material-pop-Dise%C3%B1o-de-chispas-o-saltarines.jpg"],
    ["Diseño ambiente comercial", 531, "Diseño de puntos de atención al cliente", 530, "2020/07/diseno-ambiente-comercial-diseno-de-puntos-de-atencion-al-cliente.jpg"],
    ["Diseño de empaques", 533, "Desarrollo de concepto y funcionalidad de empaques", 532, "2020/07/diseno-de-empaques-desarrollo-de-concepto-y-funcionalidad-de-empaques.jpg"],
    ["Diseño de impresos", 535, "Generación de experiencias de usuario a traves del diseño de elementos funcionales como cuadernos personalizados", 534, "2020/07/diseno-de-impresos-generacion-de-experiencias-de-usuario-a-traves-del-dise%C3%B1o-de-elementos-funcionales-como-cuadernos-personalizados.jpg"],
    ["Diseño event marketing", 537, "Páginas corporativas", 536, "2020/07/diseno-paginas-web-paginas-corporativas.jpg"],
  ]),
  imagen: { src: "/heroes/img/producto-exhibidores-piso-trio.jpg", alt: "" },
};

/* ---------- 2. Soluciones impresas ---------- */

const proyectosImpresas = galeria("soluciones-impresas", [
    ["Cuadernos y agendas", 627, "Agenda con tapa y resorte", 626, "2020/07/5-3.jpg"],
    ["Packaging", 629, "Plegadizas con ventana", 628, "2020/07/12c.jpg"],
    ["Stickers", 631, "Set de divertidos stickers", 630, "2020/07/15-2.jpg"],
    ["Portafolios", 633, "Carpeta corporativa con bolsillos", 632, "2020/07/13-3.jpg"],
    ["Abanicos", 635, "Abanico para ferias impreso a color 2 caras", 634, "2020/07/1-3.jpg"],
    ["Calendarios", 637, "Calendario escritorio", 636, "2020/07/3-4.jpg"],
    ["Etiquetas", 639, "Etiquetas adhesivas", 638, "2020/07/6-4.jpg"],
    ["Juegos didácticos en papel", 641, "Set rompecabezas", 640, "2020/07/8A-2.jpg"],
    ["Marca maletas", 643, "Marca maletas en papel plástico a prueba de agua", 642, "2020/07/10-3.jpg"],
    ["Set especiales", 645, "Agenda corporativa con empaque especial", 644, "2020/07/14-2.jpg"],
    ["Bolsa de mercado", 647, "Bolsas en cambre laminado impresa a full color", 646, "2020/07/2-3.jpg"],
    ["Carta menú", 649, "Carta menú durable en plástico con impresión directa", 648, "2020/07/4-3.jpg"],
    ["Imantados", 651, "Promocionales para la nevera", 650, "2020/07/7A-3.jpg"],
    ["Libretas", 653, "Libreta argollada con estampado foil dorado", 652, "2020/07/9-3.jpg"],
    ["Móviles", 655, "Móvil para tiendas y supermercados", 654, "2020/07/11-2.jpg"],
]);

const solucionesImpresas: Linea = {
  slug: "soluciones-impresas",
  nombre: lit("Soluciones impresas", "aud:18"),
  claim: lit("Encuentre con nosotros un proveedor que se convierte en su único punto de contacto para las necesidades de marketing y comunicación.", "aud:545"),
  queHacemos: [
    i("Impresión campañas POP", 558, "Maximizamos el presupuesto de marketing para producir elementos realmente impactantes para el punto de venta.", 559),
    i("Comunicación gráfica", 561, "Materializamos el concepto para comunicar ideas en materiales publicomerciales.", 562),
    i("Impresión editorial", 564, "Catálogos, libros y folletos producidos con tecnología avanzada.", 565),
    i("Impresión textil", 567, "Damos vida al color en telas para la producción de aplicaciones especiales.", 568),
    i("Impresión gran formato", 570, "Proyectos a gran escala de publicidad out of home (OOH).", 571),
    i("Decoración espacios comerciales", 573, "Decoración de oficinas, señalización y adecuación de espacios comerciales.", 574),
    i("Packaging", 576, "Material de empaque y accesorios para resaltar marcas exitosas.", 577),
    i("Estampación de artículos", 579, "Imprimimos sobre cualquier material.", 580),
  ],
  comoLoHacemos: [
    i("Equipos de alta tecnología", 583, "Más de 28 cuerpos de impresión Alemanes Heidelberg respaldan nuestra capacidad.", 584),
    i("Impresión litográfica", 586, "Con alta tecnología imprimimos más de 100 mil pliegos por hora, con impresión más amigable con el planeta.", 587),
    i("Estampados", 589, "Imprimir baldosas, platos, mugs y muchas cosas más a full color ahora es posible con nuestra tecnología.", 590),
    i("Impresión a gran formato", 592, "Alta velocidad, colores vibrantes y la mejor resolución en nuestra amplia gama de sustratos destinados a la producción de piezas de gran tamaño.", 593),
    i("Impresión textil a gran escala", 595, "Impresión de telas en rollo o piezas independientes. Desde 1 unidad hasta producciones masivas de más de 1000 unidades.", 596),
    i("Impresión digital offset", 598, "Con alta calidad litográfica, reproducimos cualquier pieza gráfica con tecnología de punta y, lo más importante, personalizamos sin que le cueste más.", 599),
    i("Equipos láser para grabado y corte", 601, "Grabado y corte de fino detalle de la más alta calidad para diversos materiales como madera, acrílicos, plásticos, piedra, vidrio, cartón y mucho más.", 602),
    i("Impresión y recorte en vinilo", 604, "Usados para decoración de espacios, números de camisetas, decoración en el hogar y más; tanto en interiores como exteriores.", 605),
    i("Impresión directa sobre materiales rígidos", 607, "Tecnología UV para imprimir materiales de hasta 10 cm. De espesor con calidad fotográfica.", 608),
    i("Impresión 3D", 610, "Desarrollo de réplicas de diseños en 3D, creando piezas o maquetas volumétricas a partir de un diseño.", 611),
    i("Acabados especiales", 613, "Todo bajo un mismo techo: plastificados, UV, troquelados, ensambles, maquilas, UV y mucho más.", 614),
    i("Impresión sensitiva", 616, "Activamos los sentidos del tacto (relieves y texturas especiales), el olor (aplicación de aromas), oído (por medio de sonido), y visual (realidad aumentada y 3D).", 617),
  ],
  proyectos: proyectosImpresas,
  imagen: proyectosImpresas[0].imagen,
};

/* ---------- 3. Visibilidad de marca ---------- */

const visibilidadDeMarca: Linea = {
  slug: "visibilidad-de-marca",
  nombre: lit("Visibilidad de marca", "aud:18"),
  claim: lit("Entendemos la necesidad de revolucionar la experiencia del consumidor.", "aud:668"),
  queHacemos: [
    i("Publicidad eco amigable", 696, "Nuevas soluciones verdes de publicidad y marketing que le ayudarán a impulsar su negocio.", 697),
    i("Exhibidores para punto de venta In-store branding", 699, "Mejoramos la experiencia de compra del shopper a través del diseño, fabricación, distribución e implementación de su idea.", 700),
    i("Sistemas portátiles de publicidad", 702, "Displays, stands y sistemas de exhibición fácil de transportar y de un alto impacto.", 703),
    i("Publicidad interactiva y digital", 705, "Desarrollamos sistemas interactivos que permiten que una marca se relacione de manera directa con un cliente potencial.", 706),
    i("Stands", 708, "Prácticos, fáciles de armar, durables y de alta calidad para una presencia efectiva de las marcas en ferias y eventos.", 709),
    i("Implementación de visibilidad", 711, "Contamos con presencia en las principales ciudades de Colombia, logrando el mejor impacto de sus ideas con una ejecución impecable.", 712),
    i("Impactrafic", 714, "Nueva plataforma publicitaria para pautar en espacios no convencionales. Publicidad en las bandas de puntos de pago (en Jumbo, Metro, La 14 y Olímpica) y barandas de escaleras eléctricas (en los principales centros comerciales de Colombia, aeropuertos y más).", 715),
    i("Maquila promocional", 717, "Prestamos un servicio de paquete completo: bodegaje, ensamble de ofertas, impresión de stickers y lo que su oferta requiera.", 718),
    i("Ambientación comercial", 720, "El impacto visual de su marca lo hacemos realidad en cada uno de sus espacios comerciales, tanto externos como internos. Somos expertos en la demarcación de espacios físicos.", 721),
    i("Publicidad exterior OOH", 723, "Elementos que permiten a las marcas o compañías identificar, señalizar y transmitir su propuesta de comunicación e identidad fuera de casa.", 724),
    i("Decoración vehicular", 726, "Su marca en movimiento. Aplicaciones con la más alta tecnología para aprovechar su flota haciendo publicidad 100% efectiva.", 727),
    i("Inflables", 729, "Diseño y fabricación de réplicas inflables, carpas, caminantes y mucho más.", 730),
  ],
  comoLoHacemos: [
    i("Producción integrada", 733, "Tenemos la capacidad de producir altos volúmenes gracias al soporte de una gran planta de 6500 m2 de producción.", 734),
    i("Soluciones sustentables", 736, "Soluciones amigables con el medio ambiente a través de stands, exhibidores, mobiliarios y mucho más.", 737),
    i("Eco cartón", 739, "100% reciclado, hecho de materia prima de papel no tóxico, no contaminante, reciclable y ecológico.", 740),
    i("Investigación y conocimiento del shopper", 745, "Conocemos los insights y tendencias que hoy logran que las marcas vendan más, encontrando oportunidades para las marcas.", 746),
    i("Exhibición canal moderno", 748, "Mejoramos la experiencia de compra en supermercados y grandes superficies con POP disruptivo.", 749),
    i("Exhibición canal tradicional y tiendas de barrio", 751, "Creamos una tienda más atractiva mejorando la exposición de productos con soluciones especiales para el canal.", 752),
    i("Combinación de técnicas de impresión", 754, "Imprimimos sobre cualquier sustrato combinado: litografía, digital, estampados, vinilos, laser, impresión directa en rígidos e impresión textil.", 755),
    i("Impresión 3D gran formato", 757, "Creación de piezas volumétricas de gran impacto.", 758),
    i("Multimateriales", 760, "Fabricamos con diversidad de materiales como poliestireno, PVC, PET, polipropileno, acrílico, papel, cartulina, cartón, lámina cold rolled, aluminio, madera y vidrio.", 761),
    i("Activación e impulso", 763, "Confíe sus eventos, lanzamientos y actividades BTL a un proveedor integral. Creamos experiencias emocionales que fortalecen la relación con las marcas.", "764-765"),
    i("Activación de los sentidos", 767, "Experiencias multisensoriales que despiertan los sentidos y llaman la atención del shopper integrando nuevas tecnologías.", 768),
    i("Taller creativo", 770, "Diseñadores gráficos, industriales, publicistas y mercadólogos desarrollan proyectos funcionales que impactan conectando con las marcas.", 771),
    i("Montaje en punto de venta", 773, "Posicionamos las marcas implementando elementos claves de publicidad y comunicación.", 774),
    i("Logística", 776, "Prestamos a nuestros clientes un servicio 360° que incluye toda la logística de transporte, ensamble e instalación de los muebles y exhibiciones en el punto de venta a nivel nacional. Experiencia exportadora de más de 15 años.", 777),
  ],
  // Cadena de valor; títulos como los resume la auditoría (aud:79); en la página van en
  // mayúsculas (aud:679-691).
  proceso: [
    i("Estrategia", 79, "Identificamos Insights.", 681),
    i("Diseño", 79, "Taller creativo propio y prototipado en línea.", 684),
    i("Ingeniería", 79, "Ingeniería de costos y planeación.", 687),
    i("Manufactura", 79, "6500 m2 de planta de producción.", 690),
    i("Logística", 79, "Logística y transporte al punto de venta.", 693),
  ],
  proyectos: galeria("visibilidad-de-marca", [
    ["Canal mayorista", 796, "Mueble multimarca con gran capacidad de carga con sistemas de cambio de publicidad", 795, "2020/07/2-5.jpg"],
    ["Displays exhibidores eco", 798, "Display exhibición 2 caras", 797, "2020/07/2A-3.jpg"],
    ["Exhibidores - Floorstands", 800, "Mueble combinación de materiales, Cartón, plástico y metal", 799, "2020/07/10-4.jpg"],
    ["Bandejas", 802, "Bandeja para exhibir producto", 801, "2020/07/1-6.jpg"],
    ["Counter", 804, "Counter exhibidor con sistema de seguridad", 803, "2020/07/4-6.jpg"],
    ["Display", 806, "Bandeja para disposición de productos", 805, "2020/07/6-6.jpg"],
    ["Exhibiciones especiales", 808, "Punta de gondola empotrable con sistema de iluminación Neutrogena", 807, "2020/07/9-6.jpg"],
    ["Interactivos", 810, "Juego ruleta para premios instantáneos en puntos de venta", 809, "2020/07/12-3.jpg"],
    ["Cinta marcación espacios", 812, "Cinta en rollo sin fin impreso a full color", 811, "2020/07/3-7.jpg"],
    ["Decoración vehicular", 814, "Decoración vehicular con impresión a full color y vinilos de alta calidad", 813, "2020/07/5-6.jpg"],
    ["Displays", 816, "Exhibidor trident para puntos de pago", 815, "2020/07/7-2.png"],
    ["Exhibidores eco cartón", 818, "11b", 817, "2020/07/11b-1.jpg", "Sin descripción en la fuente: el alt es «11b» (aud:817)."],
    ["Packaging", 820, "Empaques para kit de productos", 819, "2020/07/13-4.jpg"],
  ]),
  imagen: { src: "/heroes/img/exhibicion-supermercado.jpg", alt: "" },
};

/* ---------- 4. Agencia BTL ---------- */

const agenciaBtl: Linea = {
  slug: "agencia-btl",
  nombre: lit("Agencia BTL", "aud:18"),
  claim: lit("Nuestra gran ventaja: contar con capacidad propia de producción. Efectividad con ahorro en costos y tiempo.", "aud:834"),
  queHacemos: [
    i("Eventos corporativos", 843, "Desarrollo de principio a fin de actividades de las marcas para fidelizar, motivar, posicionarse, vender y mejorar la experiencia corporativa.", 844),
    i("Marketing BTL", 846, "Creamos impacto en los escenarios que su marca necesita mediante actividades que generan valor y publicidad natural, enfocándonos siempre en una base estratégica.", 847),
    i("Endomarketing", 849, "Creamos estrategias que generen vínculos emocionales, trabajo en equipo, motivación y mayor eficiencia en los colaboradores de una organización.", 850),
    i("Experiencias interactivas y sensoriales", 852, "Potenciamos al máximo los sentidos para comunicar de manera efectiva una marca o producto mediante el uso de nuevas tecnologías.", 853),
    i("Experiencias virtuales", 855, "Situamos al consumidor en el centro de la estrategia y promovemos acciones utilizando nuevas tecnologías como redes sociales, apps, videojuegos, websites y más.", 856),
    i("Logística y ejecución", 858, "Somos un gran equipo humano con respaldo empresarial para el desarrollo impecable de eventos y actividades.", 859),
  ],
  comoLoHacemos: [
    i("Eventos académicos, congresos, cumbres, foros, meetings y convenciones", 862, "Desarrollamos cualquier tipo de evento académico: desde simposios y congresos hasta talleres y foros.", 863),
    i("Lanzamiento de nuevos productos", 865, "Nuestro equipo creativo y logístico creará la mejor estrategia para introducir al mercado sus nuevos productos.", 866),
    i("Ferias y exposiciones", 868, "Desarrollamos de manera integral todo tipo de ferias y exposiciones, suministrando todos los elementos necesarios para que su evento se lleve a cabo efectivamente.", 869),
    i("Fiestas corporativas", 871, "Producimos eventos empresariales que garantizan una excelente atención para sus clientes y empleados, generando bienestar en su personal y fortaleciendo sus relaciones.", 872),
    i("Activación de marca", 874, "Logramos una interacción positiva con el consumidor, creando experiencias únicas que lo llevarán a recordar y familiarizarse con su marca.", 875),
    i("Street marketing", 877, "Creamos estrategias publicitarias que toman lugar en el espacio público, rompiendo con la cotidianidad y generando mayor interacción entra su marca y los clientes potenciales.", 878),
    i("Decoración, iluminación y sonido", 880, "Tenemos a nuestra disposición los mejores equipos para ambientar su espacio y exponenciar la visibilidad de su marca de manera creativa y memorable.", 881),
    i("Comunicación organizacional", 883, "Creamos campañas interactivas que harán de su empresa el mejor ambiente para laborar, generando un vínculo emocional fuerte entre los colaboradores y su compañía.", 884),
    i("Shows y artistas", 886, "Contamos con una amplia base de datos de profesionales que garantizarán un espectáculo a otro nivel.", 887),
    i("Logística y protocolo", 889, "Realizamos la planeación, ejecución y monitoreo de resultados de sus eventos para asegurar un proceso de alta calidad profesional.", 890),
    i("Capacitaciones", 892, "Contamos con una amplia red de contacto especializados en realizar actividades lúdicas con fines educativos.", 893),
    i("Experiencias interactivas y sensoriales", 895, "Exploramos la sensorialidad y la convertimos en una actividad efectiva para generar una alta recordación de su marca.", 896),
    i("Catering", 898, "Garantizamos una experiencia gastronómica de alta calidad, generando una experiencia inolvidable.", 899),
    i("Seguridad", 901, "Garantizamos la efectiva realización de sus eventos en un ambiente seguro.", 902),
    i("Escenografía", 904, "Ponemos a su disposición los elementos visuales necesarios para construir un ambiente agradable, original y de alta recordación.", 905),
    i("Modelos, actores y promotores", 907, "A través de nuestra base de datos, usted podrá encontrar a los profesionales y artistas con más experiencia en el mercado.", 908),
    i("Transporte", 910, "Ofrecemos servicio de trasporte para sus clientes, colaboradores, equipos de trabajo y productos antes, durante y después del evento.", 911),
    i("Material publicitario", 913, "Creamos todo tipo de material publicitario para exponenciar su marca durante la ejecución del evento: desde lapiceros, gorras, botones y accesorios personales; hasta artículos a gran escala.", 914),
    i("Diseño estrategia de campaña", 916, "Desarrollamos de principio a fin sus acciones estratégicas, partiendo del análisis y los retos de las marcas.", 917),
    i("Experiencias online", 919, "Proponemos nuevos escenarios que acercan las marcas a sus audiencias para conducirlas al call to action.", 920),
    i("Venta y renta de mobiliario para eventos", 922, "Planteamos las mejores alternativas para destacar las marcas con los elementos de acuerdo a diferentes espacios.", 923),
  ],
  proyectos: galeria("agencia-btl", [
    ["Activación de marca", 936, "Toma de puntos de venta con actividades interactiva", 935, "2020/07/ACTIVACION-DE-MARCA-Toma-de-puntos-de-venta-con-actividades-interactivas-min-2.jpg"],
    ["Catering", 938, "Selección de los mejores platos y apoyo de Chef reconocidos", 937, "2020/07/CATERING-Selecci%C3%B3n-de-los-mejores-platos-y-apoyo-de-Chef-reconocidos-min.jpg"],
    ["Eventos académicos", 940, "Presentación de eventos en Bogotá con iluminación y multimedia", 939, "2020/07/EVENTOS-ACADEMICOS-Presentaci%C3%B3n-de-eventos-en-Bogota-con-iluminaci%C3%B3n-y-multimedia-min.jpg"],
    ["Material impreso eventos", 942, "Porta tarjeta hotel", 941, "2020/07/MATERIAL-IMPRESO-EVENTOS-Porta-tarjeta-hotel-min-1.jpg"],
    ["Decoración iluminación y sonido", 944, "Decoración salones lanzamientos", 943, "2020/07/DECORACION-ILUMINACION-Y-SONIDO-Decoracion-salones-lanzamientos-min.jpg"],
    ["Endomarketing", 946, "Actividades outdoor", 945, "2020/07/ENDOMARKETING-Actividades-outdoor-min.jpg"],
    ["Experiencias interactivas", 948, "Experiencias interactivas Actividad experiencial con música, teatro y personajes especiales", 947, "2020/07/EXPERIENCIAS-INTERACTIVAS-Actividad-experiencial-con-m%C3%BAsica-teatro-y-personajes-especiales-min.jpg"],
    ["Ferias y exposiciones", 951, "Adecuación de espacios en centros de convenciones", 950, "2020/07/FERIAS-Y-EXPOSICIONES-Adecuaci%C3%B3n-de-espacios-en-centros-de-convenciones-min-2.jpg"],
    ["Fiestas corporativas", 953, "Fiestas temáticas inolvidables", 952, "2020/07/FIESTAS-CORPORATIVAS-Fiestas-tematicas-innolvidables-min.jpg"],
    ["Lanzamiento de nuevos productos", 955, "Decoración lanzamiento vehículos", 954, "2020/07/LANZAMIENTO-DE-NUEVOS-PRODUCTOS-Decoracion-lanzamiento-vehiculos-min.jpg"],
  ]),
  imagen: { src: "/heroes/img/activacion-btl.jpg", alt: "" },
};

/* ---------- 5. Promos + Gifts Importados ---------- */

const proyectosImportados = galeria("promos-gifts-importados", [
    ["Bolsas", 1042, "Plegable de gran capacidad", 1041, "2020/07/4-2.jpg"],
    ["Bar & vino", 1044, "Mixer especial", 1043, "2020/07/7B-2.jpg"],
    ["Accesorios", 1046, "Pinzas para el pelo", 1045, "2020/07/1B-1.jpg"],
    ["Back to school", 1048, "Borradores con formas", 1047, "2020/07/3a-1.jpg"],
    ["Bebe", 1050, "Plato marcianos", 1049, "2020/07/8-2.jpg"],
    ["Bolígrafos", 1052, "LAPICEROS + RESALTADOR", 1051, "2020/07/9B-1.jpg"],
    ["Amor y amistad", 1054, "2", 1053, "2020/07/2-2.jpg", "Sin descripción en la fuente: el alt es «2» (aud:1053)."],
    ["Balones", 1056, "Balón con impresión a full color", 1055, "2020/07/5-2.jpg"],
    ["Baño", 1058, "Kit porta vasos cepillar los dientes", 1057, "2020/07/6A-2.jpg"],
    ["Bolsas ecológicas reutilizables", 1060, "Bolsa en tela no tejida con impresión a full color con fuelle", 1059, "2020/07/10-1.jpg"],
]);

const promosGiftsImportados: Linea = {
  slug: "promos-gifts-importados",
  nombre: lit("Promos + Gifts Importados", "aud:18"),
  claim: lit("Traemos el mundo hasta su puerta con productos de primera calidad.", "aud:963"),
  // Categorías: la página solo muestra el nombre, sin párrafo.
  queHacemos: [
    i("Accesorios para oficina", 983),
    i("Viajes, recreación y deportes", 985),
    i("Artículos en cristal", 987),
    i("Cosmetiqueras, bolso y estuches", 989),
    i("Cerámica", 991),
    i("Ecológicos", 993),
    i("Escritura", 995),
    i("Gadgets", 997),
    i("Infantiles y didácticos", 999),
    i("Lanyards y correas", 1001),
    i("Productos de hidratación y almacenamiento de alimentos", 1003),
    i("Regalos corporativos", 1005),
    i("Relojería", 1007),
    i("Sombrillas", 1009),
    i("Regreso a clases", 1011),
    i("Textiles", 1013),
    i("Trofeos y reconocimientos", 1015),
    i("Gadgets, música y tecnología", 1017),
    i("Cosmetiqueras, bolsos y estuches", 1019),
    i("Productos en madera", 1021),
    i("Hogar, cocina y decoración", 1023),
    i("Temporadas especiales", 1025),
    i("Empaques especiales, cajas metálicas", 1027),
    i("Masivos económicos, merchandising, coleccionables", 1029),
    i("Productos para bar y licores", 1031),
    i("Productos licenciados", 1033),
    i("Peluches, Inflables y replicas", 1035),
    i("Belleza y cuidado personal", 1037),
    i("Productos para mascotas", 1039),
  ],
  comoLoHacemos: [],
  // "Nuestro proceso" (aud:965): seis pasos sin texto propio.
  proceso: [
    i("Lluvia de ideas.", 968),
    i("Propuesta digital.", 971),
    i("Conceptualización de producto.", 973),
    i("Fabricación directa.", 975),
    i("Empaque e inspección.", 977),
    i("Logística y entrega.", 980),
  ],
  proyectos: proyectosImportados,
  imagen: proyectosImportados[0].imagen,
};

/* ---------- 6. Promos + Gifts en stock ---------- */

const proyectosEnStock = galeria("promos-gifts-en-stock", [
    ["Bolígrafos", 1139, "Bolígrafo para médicos", 1138, "2020/07/6-1.jpg"],
    ["Cristalería", 1141, "Copa de vino", 1140, "2020/07/11.jpg"],
    ["Gorras", 1143, "Gorra Golf", 1142, "2020/07/15-1.jpg"],
    ["Home office", 1145, "Set de Escritorio Office", 1144, "2020/07/17B-1.jpg"],
    ["Resaltador", 1147, "Resaltador de Cera Fiona", 1146, "2020/07/29B-1.jpg"],
    ["Tecnología", 1149, "Speaker Bluetooth Waterproof", 1148, "2020/07/30C.jpg"],
    ["Automóvil", 1151, "Cargador con luz", 1150, "2020/07/1.jpg"],
    ["BBQ", 1153, "Asador", 1152, "2020/07/3-1.jpg"],
    ["Bicicleta", 1155, "Canguro Loop", 1154, "2020/07/5.jpg"],
    ["Botilito", 1157, "Botilito Sport Laguna - 800 ml", 1156, "2020/07/8B.jpg"],
    ["Camiseta", 1159, "T-shirt Dama", 1158, "2020/07/10C-1.jpg"],
    ["Deporte", 1161, "Banda Elástica Doble", 1160, "2020/07/13.jpg"],
    ["Maletas", 1163, "Morral Backpack Plegable Molly", 1162, "2020/07/22.jpg"],
    ["Médicos", 1165, "Pastillero Giratorio", 1164, "2020/07/23B.jpg"],
    ["Bar", 1167, "Mezclador Plástico Martini", 1166, "2020/07/2A.jpg"],
    ["Bebidas", 1169, "Botella Sport 450ml", 1168, "2020/07/4B-1.jpg"],
    ["Bolsa de mercado", 1171, "Bolsa en Cambrel Arcadia", 1170, "2020/07/7-1.jpg"],
    ["Calculadoras", 1173, "Calculadora Clipboard", 1172, "2020/07/9.jpg"],
    ["Ecofriendly", 1175, "Portacomidas con Cubiertos Eco Nature", 1174, "2020/07/14D.jpg"],
    ["Infantil", 1177, "Alcancía Mini Piggy", 1176, "2020/07/19.jpg"],
    ["Llaveros", 1179, "Llavero Destapador Orbis", 1178, "2020/07/21C.jpg"],
    ["Variedades", 1181, "Mini Monedero en Silicona", 1180, "2020/07/31B.jpg"],
]);

const promosGiftsEnStock: Linea = {
  slug: "promos-gifts-en-stock",
  nombre: lit("Promos + Gifts en stock", "aud:18"),
  claim: lit("Convertimos sus ideas en productos rentables y creativos.", "aud:1081"),
  // Categorías: la página solo muestra el nombre, sin párrafo.
  queHacemos: [
    i("Hogar", 1090),
    i("Cuidado personal", 1092),
    i("Golf", 1094),
    i("Confecciones", 1096),
    i("Accesorios para viaje", 1098),
    i("Memorias USB", 1100),
    i("Accesorios para oficina", 1102),
    i("Iluminación", 1104),
    i("Artículos en cristal", 1106),
    i("Bolsas", 1108),
    i("Cerámica", 1110),
    i("Ecológicos", 1112),
    i("Escritura", 1114),
    i("Gadgets", 1116),
    i("Juegos de mesa", 1118),
    i("Magnéticos", 1120),
    i("Termos", 1122),
    i("Regalos corporativos", 1124),
    i("Relojería", 1126),
    i("Sombrillas", 1128),
    i("Stickers", 1130),
    i("Textiles", 1132),
    i("Trofeos y reconocimientos", 1134),
    i("Wearables", 1136),
  ],
  comoLoHacemos: [],
  proyectos: proyectosEnStock,
  imagen: proyectosEnStock[0].imagen,
};

/* ---------- 7. Promos + Gifts a la medida ---------- */

const proyectosALaMedida = galeria("promos-gifts-a-la-medida", [
    ["Bolsas", 1271, "Delantal impreso a full color", 1270, "2020/07/delantales-delantal-impreso-a-full-color-min.jpg"],
    ["Tulas", 1274, "Elaborada en lona con impresión a full color", 1273, "2020/07/TULAS-Elaborada-en-lona-con-impresion-a-full-color-min.jpg"],
    ["Portaretratos", 1276, "Elaborado en acrílico", 1275, "2020/07/PORTARETRATOS-Elaborado-en-acrilico.jpg"],
    ["Portavasos", 1278, "portavasos en acero con marcacion laser coca cola", 1277, "2020/07/portavasos-en-acero-con-marcacion-laser-coca-cola.jpg"],
    ["Alcancías eco", 1280, "Alcancía madera", 1279, "2020/07/alcancias-eco-alcancia-madera.jpg"],
    ["Billeteras", 1282, "Elaborada en cuero ecológico", 1281, "2020/07/billeteras-Elaborada-en-cuero-ecologico-min.jpg"],
    ["Cojines", 1284, "COJINES-Cojín-viajero-relleno-de-microperlas-min", 1283, "2020/07/COJINES-Coj%C3%ADn-viajero-relleno-de-microperlas-min.jpg", "Sin descripción en la fuente: el alt es «COJINES-Cojín-viajero-relleno-de-microperlas-min» (aud:1283)."],
    ["Cuadros decorativos", 1286, "cuadro madera con mensajes", 1285, "2020/07/Cuadros-decorativos-cuadro-madera-con-mensajes-min.jpg"],
    ["Juegos en papel eco", 1288, "Set barajas Poker", 1287, "2020/07/JUEGOS-EN-PAPEL-ECO-set-barajas-Poker-min.jpg"],
    ["Marca maletas", 1290, "Full color 1 cara", 1289, "2020/07/marca-maletasl-color-1-cara.jpg"],
    ["Organizadores", 1292, "Tula para cosméticos", 1291, "2020/07/organizadores-Tula-para-cosmeticos-min.jpg"],
    ["Bolsa de mercado", 1294, "bolsas en cambre laminado impresa a full color", 1293, "2020/07/Bolsa-de-mercado-bolsas-en-cambre-laminado-impresa-a-full-color-min.jpg"],
    ["Cartucheras", 1296, "Elaborada en Clear para set de viaje", 1295, "2020/07/CARTUCHERAS-Elaborada-en-Clear-para-set-de-viaje-min.jpg"],
    ["Cosmetiqueras", 1298, "Elaborada en clear con impresión en tela", 1297, "2020/07/cosmetiqueras-elaborada-en-clear-con-impresion-en-tela-min.jpg"],
    ["Individuales de mesa", 1300, "Set individuales plásticos x2 o x4", 1299, "2020/07/Individuales-de-mesa-set-individuales-plasticos-x2-o-x4-min.jpg"],
    ["Loncheras", 1302, "loncheras rectangle-lunch bag-min", 1301, "2020/07/loncheras-rectangle-lunch-bag-min.jpg", "Sin descripción en la fuente: el alt es «loncheras rectangle-lunch bag-min» (aud:1301)."],
    ["Neceser", 1304, "neceser ideal para llevar cosmeticos", 1303, "2020/07/neceser-ideal-para-llevar-cosmeticos.jpg"],
    ["Peluches", 1306, "Replica de vaca", 1305, "2020/07/peluches-replica-de-Vaca.jpg"],
]);

const promosGiftsALaMedida: Linea = {
  slug: "promos-gifts-a-la-medida",
  nombre: lit("Promos + Gifts a la medida", "aud:18"),
  claim: lit("Creamos soluciones a la medida de sus necesidades.", "aud:1204"),
  // Categorías: la página solo muestra el nombre, sin párrafo.
  queHacemos: [
    i("Textiles ecológicos", 1230),
    i("Didácticos", 1232),
    i("Productos de madera", 1234),
    i("Textiles impresos a full color", 1236),
    i("Promocionales en tela no tejida (cambre)", 1238),
    i("Hechos en papel y agendas", 1240),
    i("Maletas, morrales y accesorios", 1242),
    i("Imantados", 1244),
    i("Empaques especiales", 1246),
    i("Cuero y manufacturados", 1248),
    i("Textiles y moda", 1250),
    i("Anchetas", 1252),
    i("Agendas", 1254),
    i("Cosmetiqueras, bolsos y estuches", 1256),
    i("Gift sets", 1258),
    i("Hogar y decoración", 1260),
    i("Ecológicos", 1262),
    i("Línea escolar", 1264),
    i("Bisutería", 1266),
    i("Temporadas", 1268),
  ],
  comoLoHacemos: [],
  proceso: [
    i("Proceso de diseño", 1207, "Si puede imaginarlo, ¡podemos crearlo!.", 1208),
    i("Mockup & muestras", 1210, "Visuales y muestras en 24 horas.", 1211),
    i("Costura & producción", 1213, "Procesos integrados bajo un mismo techo.", 1214),
    i("Control de calidad & envío", 1216, "Controlamos cada detalle y entregamos justo a tiempo.", 1217),
  ],
  proyectos: proyectosALaMedida,
  imagen: proyectosALaMedida[0].imagen,
};

/* ---------- 8. Soluciones sostenibles ---------- */

const solucionesSostenibles: Linea = {
  slug: "soluciones-sostenibles",
  nombre: lit("Soluciones sostenibles", "aud:18"),
  claim: lit("Logramos impactar con grandes productos garantizando la vida de generaciones futuras.", "aud:1323"),
  queHacemos: [
    i("POP ambientalmente", 1341, "Publicidad con sentido, promoviendo una mayor duración a través de la reutilización.", 1342),
    i("Eco cartón", 1344, "Por ser un material reciclado y reciclable, nos brinda la posibilidad de generar productos de muy bajo impacto ambiental.", 1345),
    i("Reutilizables", 1347, "Elementos que a través del uso diario evitan el consumo de productos desechables.", 1348),
    i("Germinables", 1350, "Productos que germinan y se convierten en plantas, reemplazando elementos que se convierten en basura por árboles y plantas vivas.", 1351),
    i("Reciclables", 1353, "Papel, plástico, metales y vidrios disminuyen en más del 50% el gasto de energía en su producción.", 1354),
    i("Bambú", 1356, "Hacemos uso del bambú, una planta de rápido crecimiento que genera más oxígeno que los árboles, convirtiéndola en uno de los más importantes recursos versátiles.", 1357),
    i("Maíz plástico", 1359, "Utilizamos plástico hecho de resina de maíz (ácido poliláctico), el cual reduce las dependencias en petróleo mientras disminuye la contaminación durante la fabricación.", 1360),
    i("Productos en papel eco", 1362, "Elaborados con papeles ambientalmente amigables con sellos ambientales.", 1363),
    i("Empaques ecológicos", 1365, "Bolsas, cajas, etiquetas y mucho más.", 1366),
    i("Textiles ecológicos", 1368, "Productos elaborados con telas ambientalmente amigables como yute, telas y lonas orgánicas.", 1369),
    i("Bolsas reutilizables", 1371, "Con nosotros puedes evitar 6 bolsas plásticas por semana, 24 al mes, 288 al año Y 22.776 bolsas plásticas durante una vida promedio.", 1372),
    i("Promocionales eco friendly", 1374, "Su marca en productos con conciencia ambiental.", 1375),
  ],
  comoLoHacemos: [],
  proyectos: galeria("soluciones-sostenibles", [
    ["Displays exhibidores eco", 1378, "Display exhibición 2 caras", 1377, "2020/07/2A-2.jpg"],
    ["Stands gran formato eco", 1380, "Arcos especiales", 1379, "2020/07/9-5.jpg"],
    ["Termos y botellas eco", 1382, "Mug en fibra de maiz", 1381, "2020/07/10A-2.jpg"],
    ["Vajillas eco", 1384, "Vajillas en material ecológico", 1383, "2020/07/12B-1.jpg"],
    ["Decoración de vitrinas eco", 1386, "Vitrinas decoradas con la resistencia del cartón panal de abeja", 1385, "2020/07/1-4.jpg"],
    ["Mobiliario eco", 1388, "Juego de mesa y sillas en Eco cartón", 1387, "2020/07/4-5.jpg"],
    ["Productos impresos eco", 1390, "Impresos con tintas eco a base de soya", 1389, "2020/07/6-5.jpg"],
    ["Regalos plantables", 1392, "8A", 1391, "2020/07/8A-4.jpg", "Sin descripción en la fuente: el alt es «8A» (aud:1391)."],
    ["Loncheras eco", 1394, "Lonchera elaborada en fibra de bamboo 1", 1393, "2020/07/3B-1.jpg"],
    ["Portavasos", 1396, "Portavasos en madera", 1395, "2020/07/5-4.jpg"],
    ["Productos reutilizables", 1398, "Set de pitillos", 1397, "2020/07/7-3.jpg"],
    ["Tropezones eco", 1400, "Elaborados en cartón panal de abeja", 1399, "2020/07/11-4.jpg"],
  ]),
  imagen: { src: "/heroes/img/stand-arco-carton.jpg", alt: "" },
};

/** En el orden del menú actual (aud:18) y de `LINEA_SLUGS`. */
export const lineas: Linea[] = [
  agenciaCreativa,
  solucionesImpresas,
  visibilidadDeMarca,
  agenciaBtl,
  promosGiftsImportados,
  promosGiftsEnStock,
  promosGiftsALaMedida,
  solucionesSostenibles,
];


/* ---------- /soluciones (spec §7.2) ---------- */

export const paginaSoluciones = {
  /** P01. */
  titulo: lit("Soluciones impactantes para ideas inteligentes", "aud:220-221"),
  texto: lit("¡Todo lo que su marca requiere bajo un mismo techo!", "aud:222"),
  imagen: { src: "/heroes/img/mobiliario-tienda.jpg", alt: "" as const },
  /** P03: los 4 diferenciales de Nosotros (aud:347-354). */
  diferenciales: [
    { title: lit("No conocemos los límites", "aud:347") },
    { title: lit("Entregas en cualquier lugar del MUNDO.", "aud:349") },
    { title: lit("Todo bajo un mismo techo.", "aud:352"), body: lit("Procesos y equipo a su SERVICIO.", "aud:352") },
    { title: lit("Absoluta CONFIDENCIALIDAD.", "aud:354") },
  ] satisfies Item[],
  /** P06. */
  foto: { src: "/heroes/img/exhibidor-carton-supermercado.jpg", alt: "" as const },
};
