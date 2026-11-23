# Inventario de contenido — Imágenes Gráficas BIC S.A.S.

Inventario literal del contenido existente (sitio actual imagenesgraficas.com) según las fuentes locales del repo. **No se inventa nada**: cada dato lleva su cita. Lo que falta, es ambiguo o contradictorio se marca **PENDIENTE** / **CONFLICTO**. Lo que la propia fuente marca como no verificado se indica **NO VERIFICADO (fuente)**. Las observaciones propias del analista (no documentales) se marcan **[Nota analista]**.

**Claves de cita**
- `aud:N` = `docs/research/auditoria-sitio-actual.md`, línea N (fuente principal; fecha de auditoría 2026-11-14, aud:3).
- `tok:N` = `docs/research/tokens-sitio-actual.md`, línea N.
- `man:N` = `docs/research/manifest-imagenes-sitio-actual.json`, línea N (línea del campo `sourceUrl`/`file`/`description` de la entrada).
- `nic:N` = `docs/research/nicho-y-competencia.md`, línea N.
- `UP/` = `https://www.imagenesgraficas.com/wp-content/uploads/` (aud:5). `SITE` = `https://www.imagenesgraficas.com` (aud:214).
- Los literales conservan erratas y ligaduras Unicode del original ("ﬁ", "ﬂ"), como indica la fuente (aud:3). Al reutilizar copy hay que normalizar ligaduras (ver problema 9, aud:187).

---

## 1. Identidad

| Campo | Valor literal | Cita | Estado |
|---|---|---|---|
| Razón social | "Imágenes Gráficas BIC S.A.S." (dentro del testimonio de Postobón y del texto del premio PNEIG) | aud:285, aud:399 | OK |
| Razón social (variante en política de cookies) | "IMAGENES GRAFICAS BIC S.A.S" (sin tildes ni punto final) | aud:1687 | Variante |
| Razón social (en nombre de archivo PDF) | `6.2-FO-GH-035-CODIGO-DE-ETICA-IMAGENES-GRAFICAS-BIC-S.A.S.-.docx.pdf` | aud:309 | OK |
| Texto del logo principal | "Logo "Imágenes Gráficas BIC S.A.S. Grupo Empresarial" con isotipo, texto oscuro sobre fondo transparente (para fondos claros)" (descripción del manifest del logo del header `UP/2020/06/Imagenes-graficas-1.png`, 305x80) | man:238, aud:18 | OK |
| Nombre comercial | "Imágenes Gráﬁcas" (aud:305) (hero de Nosotros) | aud:305 | OK |
| Nombre en `<title>` | "Imagenes Gráficas" (home; "Imagenes" sin tilde en todos los titles) | aud:54, aud:179 | Errata de origen |
| Autodenominación | "En la Fábrica de las Grandes Ideas contribuimos a formar mejores seres humanos. Por ello, le apostamos a planes sociales y educativos que le permiten a nuestro equipo crecer holísticamente. Estos son algunos de los proyectos que realizamos continuamente:" (aud:386) | aud:386, aud:139 | OK |
| Slogan en imagen | "Slogan "La Fábrica de las Grandes Ideas" en tipografía manuscrita multicolor sobre fondo blanco" (`UP/2020/06/fabrica.jpg`, foto del hero de Nosotros) | man:810, aud:307 | Solo en imagen (no es texto) |
| Slogan en inglés (logo Imagraphic) | "Logo Imagraphic / Imágenes Graficas "The factory of great ideas since 1989", versión clara con fondo transparente, para fondos oscuros" | man:17 | Solo en imagen |
| Gerente citado | "Fernando Alomía Gerente Imágenes Gráficas" (firma de dos citas en Nosotros) | aud:383, aud:395 | OK (sin fecha ni foto) |
| Dominio | `imagenesgraficas.com` / `https://www.imagenesgraficas.com` | aud:1, aud:214 | OK |
| Sitio/filial EE. UU. | "Visita también:" logo Imagraphic -> http://imagraphicusa.com/ ; "imagraphicusa.com (filial EE. UU.)" | aud:124, aud:43 | Relación societaria NO VERIFICADO (fuente); host no visitado (aud:43, aud:192) |
| Año de fundación | "desde 1989" | aud:333 | **CONFLICTO** (ver §3) |
| NIT / matrícula mercantil | No aparece en ninguna fuente | — | **PENDIENTE** |
| Condición BIC explicada en el sitio | "el sitio NO la explica ni usa el término \"Sociedad BIC\" en copy visible" | aud:161 | **PENDIENTE** (copy a crear) |

### 1.1 Claims y titulares literales

| Claim literal | Página | Cita |
|---|---|---|
| "Soluciones impactantes" | Home (hero contiguo) | aud:220 |
| "para ideas inteligentes" | Home | aud:221 |
| "¡Todo lo que su marca requiere bajo un mismo techo!" | Home | aud:222 |
| "Nuestro principal aliado:" | Home (bloque sostenibilidad) | aud:241 |
| "El Planeta Tierra" | Home | aud:242 |
| "Estamos comprometidos con nuestros clientes y con el medio ambiente." | Home | aud:243 |
| "Contamos con procesos de producción e inﬁnidad de productos amigables con el ecosistema." | Home | aud:244 |
| "Cobertura en toda" | Home (cobertura) | aud:252 |
| "América" | Home | aud:253 |
| "Hoy entregamos nuestros productos en los principales países de América con atención comercial personalizada. Contamos con presencia en las principales ciudades de Colombia y oficina propia en Miami, Estados Unidos." | Home | aud:254 |
| "Creamos experiencias originales y generamos resultados memorables" | Home (frase entre comillas) | aud:274 |
| "Somos la compañía de comunicación gráﬁca que soluciona de manera integral todas las necesidades para promocionar una marca, campaña o cualquier idea." | Nosotros (hero) | aud:306 |
| "Nuestro equipo altamente caliﬁcado propone soluciones ajustadas a sus necesidades." | Nosotros (pilar 1) | aud:331 |
| "Hemos transformado ideas brillantes en productos impactantes desde 1989." | Nosotros (pilar 2) | aud:333 |
| "Respondemos solicitudes en tiempo récord de marcas nacionales e internacionales." | Nosotros (pilar 3) | aud:335 |
| "Nuestra planta de producción funciona 24/7." | Nosotros (pilar 4) | aud:337 |
| "No conocemos los límites" | Nosotros | aud:347 |
| "Entregas en cualquier lugar del MUNDO." | Nosotros | aud:349 |
| "Todo bajo un mismo techo. Procesos y equipo a su SERVICIO." | Nosotros | aud:352 |
| "Absoluta CONFIDENCIALIDAD." | Nosotros | aud:354 |
| "Traducimos las necesidades de mercadeo de nuestros clientes en experiencias de marca dirigidas a conectar emocionalmente con el shopper." | Nosotros y Visibilidad (aud:677) | aud:355 |
| "Le apostamos a la equidad e inclusión social" | Nosotros | aud:356 |
| "Nuestro aliado principal es el medio ambiente" | Nosotros | aud:365 |
| "Somos una empresa socialmente responsable" | Nosotros | aud:378 |
| "Creemos en la igualdad de oportunidades" | Nosotros | aud:379 |
| "Apoyamos a la comunidad" | Nosotros | aud:385 |
| "Agencia full service" | Agencia Creativa | aud:421 |
| "Somos su único punto de contacto para el desarrollo del marketing organizacional." | Agencia Creativa | aud:424 |
| "CON SERVICIOS INTEGRALES TODOS EN CASA, SOMOS UN ÚNICO PUNTO DE CONTACTO PARA TODAS SUS NECESIDADES DE MARCA." | Agencia Creativa | aud:502 |
| "Encuentre con nosotros un proveedor que se convierte en su único punto de contacto para las necesidades de marketing y comunicación." | Soluciones impresas | aud:545 |
| "Entendemos la necesidad de revolucionar la experiencia del consumidor." | Visibilidad de marca | aud:668 |
| "Nuestra gran ventaja: contar con capacidad propia de producción. Efectividad con ahorro en costos y tiempo." | Agencia BTL | aud:834 |
| "Traemos el mundo hasta su puerta con productos de primera calidad." | Promos + Gifts Importados | aud:963 |
| "Convertimos sus ideas en productos rentables y creativos." | Promos + Gifts en stock | aud:1081 |
| "Visita nuestros catálogos online con un solo clic" | Promos + Gifts en stock | aud:1083 |
| "Creamos soluciones a la medida de sus necesidades." | Promos + Gifts a la medida | aud:1204 |
| "Si puede imaginarlo, ¡podemos crearlo!." | Promos + Gifts a la medida | aud:1208 |
| "Visuales y muestras en 24 horas." | Promos + Gifts a la medida | aud:1211 |
| "Productos en materiales ecofriendly" | Soluciones sostenibles | aud:1314 |
| "Logramos impactar con grandes productos garantizando la vida de generaciones futuras." | Soluciones sostenibles | aud:1323 |

Nota: el titular del hero de la home NO es texto: el hero es un slider de 2 slides idénticos solo con imagen (`UP/2020/06/slider.jpg`; móvil `UP/2020/08/slider-movil.png`), y "el texto del hero está horneado en JPG" (aud:57, aud:185). El banco de claims de la auditoría está en aud:132-145.

### 1.2 Logos disponibles en `public/heroes/img/`

Ninguno de estos 5 archivos aparece citado por nombre en `docs/research/` (búsqueda por nombre de archivo sin resultados). Su origen se infiere por dimensiones frente al manifest. No hay versiones vectoriales (SVG/AI/PDF) en el repo: **PENDIENTE**.

| Archivo local | Dimensiones | Variante | Qué dice la fuente | Estado |
|---|---|---|---|---|
| `logo-ig-oscuro.png` | 915x240 RGBA | Texto oscuro → para fondos claros [Nota analista: luminancia media de píxeles opacos ≈41/255; se lee "IMAGENES GRAFICAS BIC S.A.S.® GRUPO EMPRESARIAL"] | El logo del sitio es `UP/2020/06/Imagenes-graficas-1.png` (aud:18); manifest: "Logo "Imágenes Gráficas BIC S.A.S. Grupo Empresarial" con isotipo, texto oscuro sobre fondo transparente (para fondos claros)", 305x80 (man:238). Misma proporción 3,81:1 | Origen inferido (re-trazado/ampliado); confirmar que es el arte oficial |
| `logo-ig-blanco.png` | 915x240 RGBA | Blanco → para fondos oscuros [Nota analista: ≈89 % de píxeles opacos blancos] | La fuente no documenta una versión blanca del logo principal | **PENDIENTE** confirmar que es versión oficial |
| `isotipo-ig.png` | 512x512 RGBA | Color (pinceladas) → fondos claros | Manifest del favicon `UP/2019/08/cropped-favicon-imagenes_graficas_.png`: "Favicon / isotipo: pirámide de pinceladas multicolor, 512px", 512x512 (man:56) | Origen inferido por dimensiones |
| `isotipo-ig-blanco.png` | 512x512 RGBA | Variante con trazo blanco → fondos oscuros [Nota analista: ≈39 % de píxeles blancos] | No documentado en la fuente | **PENDIENTE** |
| `logo-imagraphic-blanco.png` | 493x167 RGBA | Clara (blanca) → fondos oscuros | Es el logo de **Imagraphic** que el footer global muestra bajo "Visita también:" enlazando a http://imagraphicusa.com/ (`UP/2019/06/imagenes_graficas_logo_imagraphic.png`), descrito por la auditoría como "Filial/sitio en EE. UU." (aud:124; también aud:43). Manifest: "Logo Imagraphic / Imágenes Graficas "The factory of great ideas since 1989", versión clara con fondo transparente, para fondos oscuros", 493x167 (man:17) | Mismas dimensiones que el original (493x167); bytes distintos (18654 vs 17992) → probable re-exportación. Relación societaria con IG: NO VERIFICADO (fuente) |

**CONFLICTO de ruta**: tok:25 cita el logo claro en `public/ig/brand/logo-imagenes-graficas-imagraphic-claro.png`, pero esa carpeta no existe en el repo (en `public/` solo hay `assets/` y `heroes/`). Las rutas `file` del manifest (`brand/...`, `clients/...`, `photos/...`, `misc/...`) tampoco existen localmente: el banco de 656 imágenes descargadas **no está en el repo** → **PENDIENTE** recuperarlo.

Otros activos de marca listados en el manifest pero ausentes del repo: `brand/logo-slogan-fabrica-de-las-grandes-ideas.jpg` (man:810), logo "Ingreso" de la IntraNet `UP/2020/12/Recurso-1-300x123.png` (aud:110, aud:1464).

---

## 2. Las 8 líneas de negocio

**Confirmado: son exactamente 8** en el menú desplegable "Soluciones" (aud:18), en los 8 iconos de la home (aud:58, aud:223-239) y en el sitemap (aud:23-30). Discrepancias de nombre (solo capitalización/orden/etiquetas):

| # | Nombre en menú (aud:18) | Nombre en home (literal) | Etiqueta en mapa del sitio | URL actual | Últ. mod. (sitemap) |
|---|---|---|---|---|---|
| 1 | Agencia Creativa | "Agencia creativa" (aud:223) | Soluciones: Agencia Creativa (aud:23) | `https://www.imagenesgraficas.com/index.php/agencia-creativa/` | 2025-04-28 |
| 2 | Soluciones impresas | "Soluciones impresas" (aud:225) | Soluciones: Impresas (aud:24) | `https://www.imagenesgraficas.com/index.php/soluciones-impresas/` | 2024-01-12 |
| 3 | Visibilidad de marca | "Visibilidad de marca" (aud:227) | Soluciones: Visibilidad (aud:25) | `https://www.imagenesgraficas.com/index.php/visibilidad-de-marca/` | 2020-08-21 |
| 4 | Agencia BTL | "Agencia BTL" (aud:229) | Soluciones: BTL (aud:26) | `https://www.imagenesgraficas.com/index.php/agencia-btl/` | 2020-08-21 |
| 5 | Promos + Gifts Importados | "Promos + Gifts Importados" (aud:234) | Soluciones: Gifts Importados (aud:27) | `https://www.imagenesgraficas.com/index.php/promos-gifts-importados/` | 2024-01-15 |
| 6 | Promos + Gifts en stock | "Promos + Gifts en stock" (aud:236) | Soluciones: Gifts en Stock (aud:28) | `https://www.imagenesgraficas.com/index.php/promos-gifts-en-stock/` | 2024-05-20 |
| 7 | Promos + Gifts a la medida | "Promos + Gifts a la medida" (aud:232) | Soluciones: Gifts a la Medida (aud:29) | `https://www.imagenesgraficas.com/index.php/promos-gifts-a-la-medida/` | 2020-08-21 |
| 8 | Soluciones sostenibles | "Soluciones sostenibles" (aud:238) | Soluciones: Sostenibles (aud:30) | `https://www.imagenesgraficas.com/index.php/soluciones-sostenibles/` | 2020-08-21 |

- Orden distinto: el menú pone Importados → en stock → a la medida (aud:18); la home pone a la medida → Importados → en stock (aud:232-237).
- Capitalización inconsistente: "Agencia Creativa" (menú, aud:18) vs "Agencia creativa" (home, aud:223); "en stock"/"a la medida" (home/menú) vs "en Stock"/"a la Medida" (resumen de auditoría aud:82-83).
- En la home el texto "Agencia BTL" está partido en dos enlaces: "Agencia" -> `/index.php/agencia-btl/` y "BTL" -> `/agencia-btl/` (404) (aud:230-231, aud:190).
- Titles de página: patrón "{Nombre} – Imagenes Gráficas"; ninguna tiene H1 ni meta description ni "CTA de cotización propio" (aud:76).
- Patrón común de cada página: hero slider (imagen sin texto) -> claims -> "¿Qué hacemos?" -> "¿Cómo lo hacemos?" -> diferenciales -> "Proyectos" (galería con lightbox) -> footer (aud:76).

### 2.1 Agencia Creativa

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Agencia creativa" | aud:223 |
| URL actual | `https://www.imagenesgraficas.com/index.php/agencia-creativa/` | aud:23, aud:224 |
| Icono en home | `UP/2020/01/icon-agencia-vacio.jpg` | aud:58 |
| Resumen de la auditoría | **Agencia Creativa** (`/index.php/agencia-creativa/`): "Agencia full service"; 3 beneficios (único punto de contacto; Eﬁciencia tiempo y costo; Know how); cita Steve Jobs; 17 servicios; proceso en 3 pasos (Planear y organizar / Conceptualizar y crear / Producimos y entregamos); 11 proyectos. | aud:77 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/agencia-creativa-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Agencia full service" (aud:421)
- "Somos su único punto de contacto para el desarrollo del marketing organizacional." (aud:424)
- "Eﬁciencia tiempo y costo" (aud:425)
- "Tiempo de respuesta insuperable y costos competitivos." (aud:428)
- "Know how" (aud:429)
- "Sabemos lo que hacemos. Conocemos lo que realmente es posible fabricar y funciona." (aud:432)
- "Somos un equipo de creativos profesionales dedicados a diseñar las mejores formas de acercar las marcas y sus productos a sus clientes de una manera particular, estratégica, diferente, divertida e impactante para incrementar sus utilidades y posicionamiento en el mercado." (aud:434)
- "El diseño no es solo como se ve y se siente, el diseño es cómo funciona." (aud:436)
- "- Steve Jobs -" (aud:437)

Imágenes de cabecera / bloque inicial:
- `UP/2020/07/Agencia-Creativa-slider.jpg` (fondo CSS .fl-slide-bg-photo) (aud:419)
- `UP/2020/08/agencia-creativa-banner-movil.jpg` alt="" (aud:420)
- `UP/2020/07/agencia-creativa-icon.jpg` alt="agencia-creativa-icon" (aud:422)
- `UP/2020/06/Soluciones-Impresas-linea-1.jpg` alt="Soluciones-Impresas-linea" (aud:423)
- `UP/2020/07/agencia-creativa-icon2.jpg` alt="agencia-creativa-icon2" (aud:426)
- `UP/2020/06/Soluciones-Impresas-linea2.jpg` alt="Soluciones-Impresas-linea2" (aud:427)
- `UP/2020/07/agencia-creativa-icon3.jpg` alt="agencia-creativa-icon3" (aud:430)
- `UP/2020/06/Soluciones-Impresas-linea-3-1.jpg` alt="Soluciones-Impresas-linea-3" (aud:431)
- `UP/2020/07/agencia-creativa-banner.jpg` (fondo CSS .fl-col-content.fl-node-content) (aud:433)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:435)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:438)
- `UP/2020/07/agencia-creativa-icon4-768x198.jpg` alt="agencia-creativa-icon4" (aud:439)
- `UP/2020/07/agencia-creativa-icon6-768x198.jpg` alt="agencia-creativa-icon6" (aud:440)
- `UP/2020/07/agencia-creativa-icon5-768x198.jpg` alt="agencia-creativa-icon5" (aud:441)
- `UP/2020/07/agencia-creativa-icon7-768x198.jpg` alt="agencia-creativa-icon7" (aud:442)
- `UP/2020/07/agencia-creativa-icon8-768x198.jpg` alt="agencia-creativa-icon8" (aud:443)
- `UP/2020/07/agencia-creativa-icon9-768x198.jpg` alt="agencia-creativa-icon9" (aud:444)
- `UP/2020/07/agencia-creativa-icon10-768x198.jpg` alt="agencia-creativa-icon10" (aud:445)

**¿Qué hacemos?** (3 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Diseño de marca y publicidad | Tenemos la capacidad de construir marcas valiosas, desarrollarlas, cuidarlas, crear con ellas experiencias inolvidables y, sobre todo, llegar a establecer una relación emocional con el público en diferentes contextos y formatos. | `UP/2020/07/agencia-creativa-banner-1.jpg` alt="Diseño de marca y publicidad" | aud:447, 448, 449 |
| 2 | Marketing digital | Creamos, implementamos y gestionamos estrategias digitales acertadas para mejorar el posicionamiento digital y crear relaciones sólidas entre el consumidor y la marca. | `UP/2020/07/agencia-creativa-banner-2-1.jpg` alt="Marketing digital" | aud:450, 451, 452 |
| 3 | Experiencia de compra en punto de venta | Diseñamos soluciones de trade marketing que logran incrementar las ventas desarrollando productos para ejecuciones perfectas. | `UP/2020/07/agencia-creativa-banner-3.jpg` alt="Experiencia de compra en punto de venta" | aud:453, 454, 455 |

**¿Cómo lo hacemos?** (15 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Diseño gráﬁco | Proyectamos comunicaciones visuales destinadas a transmitir mensajes especíﬁcos a grupos sociales con objetivos determinados. | `UP/2020/07/agencia-creativa-banner-4.jpg` alt="Diseño gráﬁco" | aud:457, 458, 459 |
| 2 | Diseño industrial y experiencia de compra | Diseño de POP (point of purchase) con instrumentos de promoción para el lugar de la venta con elementos que refuerzan la estrategia de venta de un producto o servicio. | `UP/2020/07/agencia-creativa-banner-5.jpg` alt="Diseño industrial y experiencia de compra" | aud:460, 461, 462 |
| 3 | Prototipado | Modelamos el producto ﬁnal para permitir efectuar test sobre determinados atributos antes de su producción ﬁnal. | `UP/2020/07/agencia-creativa-banner-6.jpg` alt="Prototipado" | aud:463, 464, 465 |
| 4 | Copywriting y diseño de mensajes | Creamos el texto perfecto que logra conectar usuarios con marcas y conseguir la acción que buscamos del cliente. | `UP/2020/07/agencia-creativa-banner-7.jpg` alt="Copywriting y diseño de mensajes" | aud:466, 467, 468 |
| 5 | Diseño de impresos y empaques | Los puntos de contacto de impresión y el embalaje del producto son extensiones inconfundibles de su marca. Diseñamos material publicitario atractivo que respalda aún más la historia de su marca y las iniciativas de marketing. | `UP/2020/07/agencia-creativa-banner-9.jpg` alt="Diseño de impresos y empaques" | aud:469, 470, 471 |
| 6 | Diseño de ambientes y señalización | Creamos espacios que conectan con el usuario, generando su atención, logrando comunicar el mensaje y dar una clara orientación con conexión directa de las marcas. | `UP/2020/07/Visibilidad-de-Marca-9.jpg` alt="Diseño de ambientes y señalización" | aud:472, 473, 474 |
| 7 | Ilustración y fotografía | Desarrollo de imágenes que logran llamar la atención sobre el mensaje y producto, para transmitir un mensaje con la mayor claridad posible, dentro de un estilo particular. | `UP/2020/07/agencia-creativa-banner-8.jpg` alt="Ilustración y fotografía" | aud:475, 476, 477 |
| 8 | Diseño web y desarrollo | Desarrollamos sitios web que son un claro reﬂejo de su marca y llevan a los usuarios a la acción. Un sitio web intuitivo, atractivo e informativo y que se puede administrar y actualizar con facilidad. | `UP/2020/07/agencia-creativa-banner-10.jpg` alt="Diseño web y desarrollo" | aud:478, 479, 480 |
| 9 | E commerce y tiendas virtuales | Creamos plataformas online que generan crecimiento de negocios. Catálogos con conexiones a medios de pago, conexión con redes sociales para potencializar los objetivos de ventas. | `UP/2020/07/agencia-creativa-banner-11.jpg` alt="E commerce y tiendas virtuales" | aud:481, 482, 483 |
| 10 | Search Engine Optimization (SEO) | Optimización en motores de búsqueda o SEO, para mejorar el posicionamiento de un sitio web en la lista de resultados de Google, Bing, u otros buscadores de internet. | `UP/2020/07/agencia-creativa-banner-12.jpg` alt="Search Engine Optimization (SEO)" | aud:484, 485, 486 |
| 11 | Estratégias en redes sociales (social media) | Creamos y administramos perﬁles de redes sociales con el objetivo de generar engagement, conectar con sus clientes, aumentar los clientes potenciales, proporcionar asistencia al cliente y ayudar a transmitir noticias y mensajes importantes de su compañía. | `UP/2020/07/agencia-creativa-banner-13.jpg` alt="Estratégias en redes sociales (social media)" | aud:487, 488, 489 |
| 12 | Email marketing | Alcance sus objetivos de marketing con correo electrónico escalable y personalizado, apuntando a las personas adecuadas con mensajes relevantes. | `UP/2020/07/agencia-creativa-banner-14.jpg` alt="Email marketing" | aud:490, 491, 492 |
| 13 | Diseño de aplicaciones - Apps | Convertimos sus ideas de aplicaciones a la realidad. Desarrollo de aplicaciones web y móviles, somos un verdadero socio comercial estratégico. | `UP/2020/07/agencia-creativa-banner-16.jpg` alt="Diseño de aplicaciones - Apps" | aud:493, 494, 495 |
| 14 | Event marketing | Realización de experiencias que captan todos los sentidos de los asistentes para lograr una conexión total entre ellos y las marcas. | `UP/2020/07/agencia-creativa-banner-15.jpg` alt="Event marketing" | aud:496, 497, 498 |
| 15 | Producciones audiovisuales | Nuestros servicios de vídeo y fotografía le dicen quién, qué, cómo y por qué de su negocio de una manera dinámica y transparente. Si una imagen vale más que mil palabras, entonces un vídeo vale un millón. Contamos su historia con medios visuales de alto impacto que inspiren, motiven y conmuevan al público. | `UP/2020/07/agencia-creativa-banner-17.jpg` alt="Producciones audiovisuales" | aud:499, 500, 501 |

**Otros bloques (proceso, fórmula, momentos, diferenciales)**

- "CON SERVICIOS INTEGRALES TODOS EN CASA, SOMOS UN ÚNICO PUNTO DE CONTACTO PARA TODAS SUS NECESIDADES DE MARCA." (aud:502)
- "PLANEAR Y ORGANIZAR" (aud:503)
- [imagen] `UP/2020/07/agencia-creativa-icon12.jpg` alt="agencia-creativa-icon12" (aud:504)
- [imagen] `UP/2020/08/Agencia-Creativa-icon-movil.jpg` alt="Agencia-Creativa-icon-movil" (aud:505)
- "Intencionalmente investigamos, planiﬁcamos, probamos y desarrollamos ideas para avanzar con claridad y conﬁanza en las metas y oportunidades." (aud:506)
- "CONCEPTUALIZAR Y CREAR" (aud:507)
- [imagen] `UP/2020/07/agencia-creativa-icon11.jpg` alt="agencia-creativa-icon11" (aud:508)
- [imagen] `UP/2020/08/Agencia-Creativa-icon-movil-2.jpg` alt="Agencia-Creativa-icon-movil-2" (aud:509)
- "Nada sucede por accidente. Desarrollamos a través de un proceso reﬂexivo con el cliente como socio crucial en el proceso de diseño, trabajamos para lograr que se produzca una hermosa magia de marca." (aud:510)
- "PRODUCIMOS Y ENTREGAMOS" (aud:511)
- [imagen] `UP/2020/07/agencia-creativa-icon13.jpg` alt="agencia-creativa-icon13" (aud:512)
- [imagen] `UP/2020/08/Agencia-Creativa-icon-movil-3.jpg` alt="Agencia-Creativa-icon-movil-3" (aud:513)
- "Juntos, nos aseguramos de que el producto terminado se vea bien, funcione bien, sea convincente y consistente en cada punto de contacto." (aud:514)

**Proyectos (galería)** (11 imágenes; 11 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Diseño de exhibidores | Conceptualización de mueble para lanzamiento de marca con lineamientos del concepto del lanzamiento | `UP/2020/07/diseno-de-exhibidores-conceptualizacion-de-mueble-para-lanzamiento-de-marca-con-lineamientos-del-concepto-del-lanzamiento.jpg` | aud:516, 517 |
| 2 | Diseño exhibición especial | Conceptualización y diseño funcional de muebles en cartón | `UP/2020/07/diseno-exhibidores-conceptualizacion-y-dise%C3%B1o-funcional-de-muebles-en-carton.jpg` | aud:518, 519 |
| 3 | Diseño experiencias sensoriales | Aplicación mapping sobre cuerpo para visualizar el efecto del medicamento | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-para-visualizar-el-efecto-del-medicamento.jpg` | aud:520, 521 |
| 4 | Branding | Aplicación de concepto de campaña a multiples piezas como Display | `UP/2020/07/branding-Aplicacion-de-concepto-de-campana-a-multiples-piezas-como-Display.jpg` | aud:522, 523 |
| 5 | Diseño de campaña | Adaptación de key visual a diferentes piezas gráficas | `UP/2020/07/diseno-de-campana-adaptacion-de-key-visual-a-diferentes-piezas-graficas.jpg` | aud:524, 525 |
| 6 | Diseño de experiencias | Desarrollo de juego conceptual adaptado a la cultura organizacional para generar conexión con empleados | `UP/2020/07/diseno-de-experiencias-desarrollo-de-juego-conceptual-adaptado-a-la-cultura-organizacional-para-generar-conexion-con-empleados.jpg` | aud:526, 527 |
| 7 | Diseño material POP | Diseño de chispas o saltarines | `UP/2020/07/diseno-material-pop-Dise%C3%B1o-de-chispas-o-saltarines.jpg` | aud:528, 529 |
| 8 | Diseño ambiente comercial | Diseño de puntos de atención al cliente | `UP/2020/07/diseno-ambiente-comercial-diseno-de-puntos-de-atencion-al-cliente.jpg` | aud:530, 531 |
| 9 | Diseño de empaques | Desarrollo de concepto y funcionalidad de empaques | `UP/2020/07/diseno-de-empaques-desarrollo-de-concepto-y-funcionalidad-de-empaques.jpg` | aud:532, 533 |
| 10 | Diseño de impresos | Generación de experiencias de usuario a traves del diseño de elementos funcionales como cuadernos personalizados | `UP/2020/07/diseno-de-impresos-generacion-de-experiencias-de-usuario-a-traves-del-dise%C3%B1o-de-elementos-funcionales-como-cuadernos-personalizados.jpg` | aud:534, 535 |
| 11 | Diseño event marketing | Páginas corporativas | `UP/2020/07/diseno-paginas-web-paginas-corporativas.jpg` | aud:536, 537 |

**Imágenes disponibles**

- Apéndice B de la auditoría: 53 URLs asociadas a la página (10 fotos, 20 hero/banner, 23 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 41 entradas con `sourcePage: "agencia-creativa"` (9 de calidad "alta"; 3 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - heroCandidate: `UP/2020/07/diseno-de-exhibidores-conceptualizacion-de-producto-de-acuerdo-con-el-presupuesto-del-cliente-y-expectativas-de-duracion-del-elemento.jpg` 3226x2494 — "Tres exhibidores de piso para farmacia, fondo blanco" (man:5672)
  - heroCandidate: `UP/2020/07/diseno-exhibicion-especial-Dise%C3%B1o-de-mueble-con-concetpo-de-marca.jpg` 2048x1536 — "Exhibidor Kinder de cartón blanco, estudio" (man:5763)
  - heroCandidate: `UP/2020/07/diseno-exhibicion-especial-diseno-de-punta-de-gondola-experiencial-con-iluminacion-y-publicidad-intercambiable.jpg` 2048x1536 — "Punta de góndola experiencial Neutrogena con iluminación" (man:5776)
  - Marcas de terceros visibles según el manifest (`clientBrand`): Coca-Cola, Coomeva, Hidraplus, Johnson's, Kinder, Neutrogena, Woolite, Yodora — NO son clientes confirmados (ver §4).
- En `public/heroes/img/` (correspondencia **inferida** por nombre, dimensiones/proporción y revisión visual [Nota analista]; NO documentada en la fuente):

| Archivo local | Original probable | Descripción en manifest | Aparece en Apéndice A |
|---|---|---|---|
| `activacion-btl.jpg (+ -duo)` | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-para-visualizar-el-efecto-del-medicamento.jpg` (1000x1000, calidad media) | "Activación: proyección mapping sobre cuerpo para visualizar efecto de medicamento" (man:4099) | aud:520 (también en BTL aud:949) |
| `producto-exhibidores-piso-trio.jpg` | `UP/2020/07/diseno-de-exhibidores-conceptualizacion-de-producto-de-acuerdo-con-el-presupuesto-del-cliente-y-expectativas-de-duracion-del-elemento.jpg` (3226x2494, calidad alta) | "Tres exhibidores de piso para farmacia, fondo blanco" (man:5672) | — (solo en manifest; no listada en el Apéndice A) |
| `producto-exhibidor-carton-k.jpg` | `UP/2020/07/diseno-exhibicion-especial-Dise%C3%B1o-de-mueble-con-concetpo-de-marca.jpg` (2048x1536, calidad alta) | "Exhibidor Kinder de cartón blanco, estudio" (man:5763) | — (solo en manifest; no listada en el Apéndice A) |
| `producto-punta-gondola.jpg` | `UP/2020/07/diseno-exhibicion-especial-diseno-de-punta-de-gondola-experiencial-con-iluminacion-y-publicidad-intercambiable.jpg` (2048x1536, calidad alta) | "Punta de góndola experiencial Neutrogena con iluminación" (man:5776) | — (solo en manifest; no listada en el Apéndice A) |

### 2.2 Soluciones impresas

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Soluciones impresas" | aud:225 |
| URL actual | `https://www.imagenesgraficas.com/index.php/soluciones-impresas/` | aud:24, aud:226 |
| Icono en home | `icon-impresos-vacio-1.png` | aud:58 |
| Resumen de la auditoría | **Soluciones Impresas**: maquinaria (28 cuerpos Heidelberg, +100 mil pliegos/hora, impresión sensitiva, láser, 3D, UV hasta 10 cm); 8 "qué hacemos" + 12 "cómo lo hacemos"; 3 diferenciales; 15 proyectos. | aud:78 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/soluciones-impresas-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Encuentre con nosotros un proveedor que se convierte en su único punto de contacto para las necesidades de marketing y comunicación." (aud:545)
- "Sus impresos logran un gran impacto gracias a nuestra maquinaria de última tecnología." (aud:549)
- "Capacidad de producir altos volúmenes en cualquier formato con la mejor calidad en tiempos récord." (aud:552)
- "Mejoramos la experiencia de compra del shopper aumentando la visibilidad del producto en el punto de venta." (aud:555)

Imágenes de cabecera / bloque inicial:
- `UP/2020/06/Soluciones-Impresas-1.jpg` (fondo CSS .fl-slide-bg-photo) (aud:542)
- `UP/2020/08/Soluciones-Impresas-slider-movil.jpg` alt="" (aud:543)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:544)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:546)
- `UP/2020/06/Soluciones-Impresas-2.jpg` alt="Soluciones-Impresas-2" (aud:547)
- `UP/2020/06/Soluciones-Impresas-linea-1.jpg` alt="Soluciones-Impresas-linea" (aud:548)
- `UP/2020/06/Soluciones-Impresas-3.jpg` alt="Soluciones-Impresas-3" (aud:550)
- `UP/2020/06/Soluciones-Impresas-linea2.jpg` alt="Soluciones-Impresas-linea2" (aud:551)
- `UP/2020/06/Soluciones-Impresas-4.jpg` alt="Soluciones-Impresas-4" (aud:553)
- `UP/2020/06/Soluciones-Impresas-linea-3-1.jpg` alt="Soluciones-Impresas-linea-3" (aud:554)

**¿Qué hacemos?** (8 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Impresión campañas POP | Maximizamos el presupuesto de marketing para producir elementos realmente impactantes para el punto de venta. | `UP/2020/06/Soluciones-Impresas-5-1.jpg` alt="Impresión campañas POP" | aud:557, 558, 559 |
| 2 | Comunicación gráﬁca | Materializamos el concepto para comunicar ideas en materiales publicomerciales. | `UP/2020/06/Soluciones-Impresas-6.jpg` alt="Comunicación gráﬁca" | aud:560, 561, 562 |
| 3 | Impresión editorial | Catálogos, libros y folletos producidos con tecnología avanzada. | `UP/2020/06/Soluciones-Impresas-7.jpg` alt="Impresión editorial" | aud:563, 564, 565 |
| 4 | Impresión textil | Damos vida al color en telas para la producción de aplicaciones especiales. | `UP/2020/06/Soluciones-Impresas-8.jpg` alt="Impresión textil" | aud:566, 567, 568 |
| 5 | Impresión gran formato | Proyectos a gran escala de publicidad out of home (OOH). | `UP/2020/06/Soluciones-Impresas-9.jpg` alt="Impresión gran formato" | aud:569, 570, 571 |
| 6 | Decoración espacios comerciales | Decoración de oﬁcinas, señalización y adecuación de espacios comerciales. | `UP/2020/06/Soluciones-Impresas-10.jpg` alt="Decoración espacios comerciales" | aud:572, 573, 574 |
| 7 | Packaging | Material de empaque y accesorios para resaltar marcas exitosas. | `UP/2020/06/Soluciones-Impresas-11.jpg` alt="Packaging" | aud:575, 576, 577 |
| 8 | Estampación de artículos | Imprimimos sobre cualquier material. | `UP/2020/06/Soluciones-Impresas-12.jpg` alt="Estampación de artículos" | aud:578, 579, 580 |

**¿Cómo lo hacemos?** (12 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Equipos de alta tecnología | Más de 28 cuerpos de impresión Alemanes Heilderberg respaldan nuestra capacidad. | `UP/2020/06/Soluciones-Impresas-13.jpg` alt="Equipos de alta tecnología" | aud:582, 583, 584 |
| 2 | Impresión litográfica | Con alta tecnología imprimimos más de 100 mil pliegos por hora, con impresión más amigable con el planeta. | `UP/2020/06/Soluciones-Impresas-14.jpg` alt="Impresión litográfica" | aud:585, 586, 587 |
| 3 | Estampados | Imprimir baldosas, platos, mugs y muchas cosas más a full color ahora es posible con nuestra tecnología. | `UP/2020/03/soluciones-graficas.jpg` alt="Estampados" | aud:588, 589, 590 |
| 4 | Impresión a gran formato | Alta velocidad, colores vibrantes y la mejor resolución en nuestra amplia gama de sutratos destinados a la producción de piezas de gran tamaño. | `UP/2020/06/Soluciones-Impresas-16.jpg` alt="Impresión a gran formato " | aud:591, 592, 593 |
| 5 | Impresión textil a gran escala | Impresión de telas en rollo o piezas independientes. Desde 1 unidad hasta producciones masivas de más de 1000 unidades. | `UP/2020/06/Soluciones-Impresas-17.jpg` alt="Impresión textil a gran escala" | aud:594, 595, 596 |
| 6 | Impresión digital offset | Con alta calidad litográfica, reproducimos cualquier pieza gráfica con tecnología de punta y, lo más importante, personalizamos sin que le cueste más. | `UP/2020/03/soluciones-graficas-4.jpg` alt="Impresión digital offset" | aud:597, 598, 599 |
| 7 | Equipos láser para grabado y corte | Grabado y corte de ﬁno detalle de la más alta calidad para diversos materiales como madera, acrílicos, plásticos, piedra, vidrio, cartón y mucho más. | `UP/2020/03/soluciones-graficas-5.jpg` alt="Equipos láser para grabado y corte" | aud:600, 601, 602 |
| 8 | Impresión y recorte en vinilo | Usados para decoración de espacios, números de camisetas, decoración en el hogar y más; tanto en interiores como exteriores. | `UP/2020/03/soluciones-graficas-6.jpg` alt="Impresión y recorte en vinilo" | aud:603, 604, 605 |
| 9 | Impresión directa sobre materiales rígidos | Tecnología UV para imprimir materiales de hasta 10 cm. De espesor con calidad fotográﬁca. | `UP/2020/06/Soluciones-Impresas-19.jpg` alt="Impresión directa sobre materiales rígidos" | aud:606, 607, 608 |
| 10 | Impresión 3D | Desarrollo de réplicas de diseños en 3D, creando piezas o maquetas volumétricas a partir de un diseño. | `UP/2020/03/soluciones-graficas-9.jpg` alt="Impresión 3D" | aud:609, 610, 611 |
| 11 | Acabados especiales | Todo bajo un mismo techo: plastificados, UV, troquelados, ensambles, maquilas, UV y mucho más. | `UP/2020/06/Soluciones-Impresas-20.jpg` alt="Acabados especiales" | aud:612, 613, 614 |
| 12 | Impresión sensitiva | Activamos los sentidos del tacto (relieves y texturas especiales), el olor (aplicación de aromas), oído (por medio de sonido), y visual (realidad aumentada y 3D). | `UP/2020/06/Soluciones-Impresas-21.jpg` alt="Impresión sensitiva" | aud:615, 616, 617 |

**Otros bloques (proceso, fórmula, momentos, diferenciales)**

- [imagen] `UP/2020/06/Soluciones-Impresas-22-297x300.jpg` alt="Soluciones-Impresas-22" (aud:618)
- "Calidad y eﬁciencia" (aud:619)
- [imagen] `UP/2020/06/Soluciones-Impresas-23-297x300.jpg` alt="Soluciones-Impresas-23" (aud:621)
- "Producción en tiempo record" (aud:622)
- [imagen] `UP/2020/06/Soluciones-Impresas-24-297x300.jpg` alt="Soluciones-Impresas-24" (aud:623)
- "Soluciones Eco-ambientales" (aud:624)

**Proyectos (galería)** (15 imágenes; 15 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Cuadernos y agendas | Agenda con tapa y resorte | `UP/2020/07/5-3.jpg` | aud:626, 627 |
| 2 | Packaging | Plegadizas con ventana | `UP/2020/07/12c.jpg` | aud:628, 629 |
| 3 | Stickers | Set de divertidos stickers | `UP/2020/07/15-2.jpg` | aud:630, 631 |
| 4 | Portafolios | Carpeta corporativa con bolsillos | `UP/2020/07/13-3.jpg` | aud:632, 633 |
| 5 | Abanicos | Abanico para ferias impreso a color 2 caras | `UP/2020/07/1-3.jpg` | aud:634, 635 |
| 6 | Calendarios | Calendario escritorio | `UP/2020/07/3-4.jpg` | aud:636, 637 |
| 7 | Etiquetas | Etiquetas adhesivas | `UP/2020/07/6-4.jpg` | aud:638, 639 |
| 8 | Juegos didácticos en papel | Set rompecabezas | `UP/2020/07/8A-2.jpg` | aud:640, 641 |
| 9 | Marca maletas | Marca maletas en papel plástico a prueba de agua | `UP/2020/07/10-3.jpg` | aud:642, 643 |
| 10 | Set especiales | Agenda corporativa con empaque especial | `UP/2020/07/14-2.jpg` | aud:644, 645 |
| 11 | Bolsa de mercado | Bolsas en cambre laminado impresa a full color | `UP/2020/07/2-3.jpg` | aud:646, 647 |
| 12 | Carta menú | Carta menú durable en plástico con impresión directa | `UP/2020/07/4-3.jpg` | aud:648, 649 |
| 13 | Imantados | Promocionales para la nevera | `UP/2020/07/7A-3.jpg` | aud:650, 651 |
| 14 | Libretas | Libreta argollada con estampado foil dorado | `UP/2020/07/9-3.jpg` | aud:652, 653 |
| 15 | Móviles | Móvil para tiendas y supermercados | `UP/2020/07/11-2.jpg` | aud:654, 655 |

**Imágenes disponibles**

- Apéndice B de la auditoría: 49 URLs asociadas a la página (42 fotos, 2 hero/banner, 5 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 52 entradas con `sourcePage: "soluciones-impresas"` (12 de calidad "alta"; 0 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - Marcas de terceros visibles según el manifest (`clientBrand`): Coca-Cola, Oreo — NO son clientes confirmados (ver §4).
- En `public/heroes/img/`: ninguna imagen de esta línea → **PENDIENTE** fotos en buena resolución.

### 2.3 Visibilidad de marca

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Visibilidad de marca" | aud:227 |
| URL actual | `https://www.imagenesgraficas.com/index.php/visibilidad-de-marca/` | aud:25, aud:228 |
| Icono en home | `icon-visibilidad-vacio.png` | aud:58 |
| Resumen de la auditoría | **Visibilidad de Marca**: cadena Estrategia > Diseño > Ingeniería > Manufactura (6500 m2) > Logística; 12 "qué hacemos"; 12 "cómo lo hacemos"; 4 momentos del shopper (Transición, Impulso, Destino, Punto de pago); 12 proyectos. | aud:79 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/visibilidad-de-marca-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Entendemos la necesidad de revolucionar la experiencia del consumidor." (aud:668)
- "Mejoramos la experiencia de compra del shopper a través del diseño, fabricación, distribución e implementación." (aud:671)
- "Gran capacidad integrando diferentes tecnologías de producción." (aud:674)
- "Traducimos las necesidades de mercadeo de nuestros clientes en experiencias de marca dirigidas a conectar emocionalmente con el shopper." (aud:677)
- "ESTRATEGIA" (aud:679)
- "Identiﬁcamos Insights." (aud:681)
- "DISEÑO" (aud:682)
- "Taller creativo propio y prototipado en línea." (aud:684)
- "INGENIERÍA" (aud:685)
- "Ingeniería de costos y planeación." (aud:687)
- "MANUFACTURA" (aud:688)
- "6500 m2 de planta de producción." (aud:690)
- "LOGÍSTICA" (aud:691)
- "Logística y transporte al punto de venta." (aud:693)

Imágenes de cabecera / bloque inicial:
- `UP/2020/07/Visibilidad-de-Marca-Banner-05.jpg` (fondo CSS .fl-slide-bg-photo) (aud:660)
- `UP/2020/07/Visibilidad-de-Marca-slider-1.jpg` (fondo CSS .fl-slide-bg-photo) (aud:661)
- `UP/2020/07/Visibilidad-de-Marca-slider2.jpg` (fondo CSS .fl-slide-bg-photo) (aud:662)
- `UP/2020/08/Banners-Visibilidad-movil.jpg` alt="" (aud:663)
- `UP/2020/08/Banners-Visibilidad-movil-2.jpg` alt="" (aud:664)
- `UP/2020/08/Soluciones-Impresas-slider-movil-2.jpg` alt="" (aud:665)
- `UP/2020/07/Visibilidad-de-Marca-iconos.jpg` alt="Visibilidad-de-Marca-iconos" (aud:666)
- `UP/2020/06/Soluciones-Impresas-linea-1.jpg` alt="Soluciones-Impresas-linea" (aud:667)
- `UP/2020/07/Visibilidad-de-Marca-iconos-2.jpg` alt="Visibilidad-de-Marca-iconos-2" (aud:669)
- `UP/2020/06/Soluciones-Impresas-linea2.jpg` alt="Soluciones-Impresas-linea2" (aud:670)
- `UP/2020/07/Visibilidad-de-Marca-iconos-3.jpg` alt="Visibilidad-de-Marca-iconos-3" (aud:672)
- `UP/2020/06/Soluciones-Impresas-linea-3-1.jpg` alt="Soluciones-Impresas-linea-3" (aud:673)
- `UP/2020/07/Visibilidad-de-Marca-fondo.jpg` (fondo CSS .fl-row-content-wrap) (aud:675)
- `UP/2020/07/Visibilidad-de-Marca-fondo-barras.png` alt="Visibilidad-de-Marca-fondo-barras" (aud:676)
- `UP/2020/07/Visibilidad-de-Marca-fondo-barras-3.png` alt="Visibilidad-de-Marca-fondo-barras-3" (aud:678)
- `UP/2020/07/Visibilidad-de-Marca-iconos-8.jpg` alt="Visibilidad-de-Marca-iconos-8" (aud:680)
- `UP/2020/07/Visibilidad-de-Marca-iconos-7.jpg` alt="Visibilidad-de-Marca-iconos-7" (aud:683)
- `UP/2020/07/Visibilidad-de-Marca-iconos-4.jpg` alt="Visibilidad-de-Marca-iconos-4" (aud:686)
- `UP/2020/07/Visibilidad-de-Marca-iconos-6.jpg` alt="Visibilidad-de-Marca-iconos-6" (aud:689)
- `UP/2020/07/Visibilidad-de-Marca-iconos-5.jpg` alt="Visibilidad-de-Marca-iconos-5" (aud:692)

**¿Qué hacemos?** (12 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Publicidad eco amigable | Nuevas soluciones verdes de publicidad y marketing que le ayudarán a impulsar su negocio. | `UP/2020/07/Visibilidad-de-Marca-1.jpg` alt="Publicidad eco amigable" | aud:695, 696, 697 |
| 2 | Exhibidores para punto de venta In-store branding | Mejoramos la experiencia de compra del shopper a través del diseño, fabricación, distribución e implementación de su idea. | `UP/2020/07/Visibilidad-de-Marca-2.jpg` alt="Exhibidores para punto de venta In-store branding" | aud:698, 699, 700 |
| 3 | Sistemas portátiles de publicidad | Displays, stands y sistemas de exhibición fácil de transportar y de un alto impacto. | `UP/2020/07/Visibilidad-de-Marca-3.jpg` alt="Sistemas portátiles de publicidad" | aud:701, 702, 703 |
| 4 | Publicidad interactiva y digital | Desarrollamos sistemas interactivos que permiten que una marca se relacione de manera directa con un cliente potencial. | `UP/2020/07/Visibilidad-de-Marca-4.jpg` alt="Publicidad interactiva y digital" | aud:704, 705, 706 |
| 5 | Stands | Prácticos, fáciles de armar, durables y de alta calidad para una presencia efectiva de las marcas en ferias y eventos. | `UP/2020/07/Visibilidad-de-Marca-5.jpg` alt="Stands" | aud:707, 708, 709 |
| 6 | Implementación de visibilidad | Contamos con presencia en las principales ciudades de Colombia, logrando el mejor impacto de sus ideas con una ejecución impecable. | `UP/2020/07/Visibilidad-de-Marca-6.jpg` alt="Implementación de visibilidad" | aud:710, 711, 712 |
| 7 | Impactraﬁc | Nueva plataforma publicitaria para pautar en espacios no convencionales. Publicidad en las bandas de puntos de pago (en Jumbo, Metro, La 14 y Olímpica) y barandas de escaleras eléctricas (en los principales centros comerciales de Colombia, aeropuertos y más). | `UP/2020/07/Visibilidad-de-Marca-7.jpg` alt="Impactraﬁc" | aud:713, 714, 715 |
| 8 | Maquila promocional | Prestamos un servicio de paquete completo: bodegaje, ensamble de ofertas, impresión de stickers y lo que su oferta requiera. | `UP/2020/07/Visibilidad-de-Marca-8.jpg` alt="Maquila promocional" | aud:716, 717, 718 |
| 9 | Ambientación comercial | El impacto visual de su marca lo hacemos realidad en cada uno de sus espacios comerciales, tanto externos como internos. Somos expertos en la demarcación de espacios físicos. | `UP/2020/07/Visibilidad-de-Marca-9.jpg` alt="Ambientación comercial" | aud:719, 720, 721 |
| 10 | Publicidad exterior OOH | Elementos que permiten a las marcas o compañías identiﬁcar, señalizar y transmitir su propuesta de comunicación e identidad fuera de casa. | `UP/2020/07/Visibilidad-de-Marca-10.jpg` alt="Publicidad exterior OOH" | aud:722, 723, 724 |
| 11 | Decoración vehicular | Su marca en movimiento. Aplicaciones con la más alta tecnología para aprovechar su ﬂota haciendo publicidad 100% efectiva. | `UP/2020/07/Visibilidad-de-Marca-11.jpg` alt="Decoración vehicular" | aud:725, 726, 727 |
| 12 | Inﬂables | Diseño y fabricación de réplicas inﬂables, carpas, caminantes y mucho más. | `UP/2020/07/Visibilidad-de-Marca-12.jpg` alt="Inﬂables" | aud:728, 729, 730 |

**¿Cómo lo hacemos?** (15 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Producción integrada | Tenemos la capacidad de producir altos volúmenes gracias al soporte de una gran planta de 6500 m2 de producción. | `UP/2020/07/Visibilidad-de-Marca-14.jpg` alt="Producción integrada" | aud:732, 733, 734 |
| 2 | Soluciones sustentables | Soluciones amigables con el medio ambiente a través de stands, exhibidores, mobiliarios y mucho más. | `UP/2020/07/Visibilidad-de-Marca-29.jpg` alt="Soluciones sustentables" | aud:735, 736, 737 |
| 3 | Eco cartón | 100% reciclado, hecho de materia prima de papel no tóxico, no contaminante, reciclable y ecológico. | `UP/2020/07/Visibilidad-de-Marca-15.jpg` alt="Eco cartón" | aud:738, 739, 740 |
| 4 | Gran equipo humano | Más de 280 personas expertas en shopper marketing. | `UP/2020/07/Visibilidad-de-Marca-16.jpg` alt="Gran equipo humano" | aud:741, 742, 743 |
| 5 | Investigación y conocimiento del shopper | Conocemos los insights y tendencias que hoy logran que las marcas vendan más, encontrando oportunidades para las marcas. | `UP/2020/07/Visibilidad-de-Marca-17.jpg` alt="Investigación y conocimiento del shopper" | aud:744, 745, 746 |
| 6 | Exhibición canal moderno | Mejoramos la experiencia de compra en supermercados y grandes superﬁcies con POP disruptivo. | `UP/2020/07/Visibilidad-de-Marca-18.jpg` alt="Exhibición canal moderno" | aud:747, 748, 749 |
| 7 | Exhibición canal tradicional y tiendas de barrio | Creamos una tienda más atractiva mejorando la exposición de productos con soluciones especiales para el canal. | `UP/2020/07/Visibilidad-de-Marca-19.jpg` alt="Exhibición canal tradicional y tiendas de barrio" | aud:750, 751, 752 |
| 8 | Combinación de técnicas de impresión | Imprimimos sobre cualquier sustrato combinado: litografía, digital, estampados, vinilos, laser, impresión directa en rígidos e impresión textil. | `UP/2020/07/Visibilidad-de-Marca-20.jpg` alt="Combinación de técnicas de impresión" | aud:753, 754, 755 |
| 9 | Impresión 3D gran formato | Creación de piezas volumétricas de gran impacto. | `UP/2020/07/Visibilidad-de-Marca-21.jpg` alt="Impresión 3D gran formato" | aud:756, 757, 758 |
| 10 | Múltimateriales | Fabricamos con diversidad de materiales como poliestireno, PVC, PET, polipropileno, acrílico, papel, cartulina, cartón, lámina cold rolled, aluminio, madera y vidrio. | `UP/2020/07/Visibilidad-de-Marca-22.jpg` alt="Múltimateriales" | aud:759, 760, 761 |
| 11 | Activación e impulso | Confíe sus eventos, lanzamientos y actividades BTL a un proveedor integral. Creamos experiencias emocionales que fortalecen la relación con las marcas. | `UP/2020/07/Visibilidad-de-Marca-23.jpg` alt="Activación e impulso" | aud:762, 763, 764, 765 |
| 12 | Activación de los sentidos | Experiencias multisensoriales que despiertan los sentidos y llaman la atención del shopper integrando nuevas tecnologías. | `UP/2020/07/Visibilidad-de-Marca-24.jpg` alt="Activación de los sentidos" | aud:766, 767, 768 |
| 13 | Taller creativo | Diseñadores gráﬁcos, industriales, publicistas y mercadólogos desarrollan proyectos funcionales que impactan conectando con las marcas. | `UP/2020/07/Visibilidad-de-Marca-25.jpg` alt="Taller creativo" | aud:769, 770, 771 |
| 14 | Montaje en punto de venta | Posicionamos las marcas implementando elementos claves de publicidad y comunicación. | `UP/2020/07/Visibilidad-de-Marca-26.jpg` alt="Montaje en punto de venta" | aud:772, 773, 774 |
| 15 | Logística | Préstamos a nuestros clientes un servicio 360° que incluye toda la logística de transporte, ensamble e instalación de los muebles y exhibiciones en el punto de venta a nivel nacional. Experiencia exportadora de mas de 15 años. | `UP/2020/07/Visibilidad-de-Marca-27.jpg` alt="Logística" | aud:775, 776, 777 |

**Otros bloques (proceso, fórmula, momentos, diferenciales)**

- "Impactando en cada paso al comprador." (aud:778)
- "TRANSICIÓN" (aud:779)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-iconos-12.jpg` alt="Visibilidad-de-Marca-iconos-12" (aud:780)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-linea-2-300x43.jpg` alt="Visibilidad-de-Marca-linea-2" (aud:781)
- "Durante el desplazamiento del shopper y antes de ingresar a la tienda." (aud:782)
- "IMPULSO" (aud:783)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-iconos-11.jpg` alt="Visibilidad-de-Marca-iconos-11" (aud:784)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-linea-300x43.jpg` alt="Visibilidad-de-Marca-linea" (aud:785)
- "Donde se detonan las compras no programadas." (aud:786)
- "DESTINO" (aud:787)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-iconos-10.jpg` alt="Visibilidad-de-Marca-iconos-10" (aud:788)
- "Cuando el cliente está en la sección que busca para seleccionar su marca." (aud:789)
- "PUNTO DE PAGO" (aud:790)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-iconos-9.jpg` alt="Visibilidad-de-Marca-iconos-9" (aud:791)
- [imagen] `UP/2020/07/Visibilidad-de-Marca-linea-3-300x43.jpg` alt="Visibilidad-de-Marca-linea-3" (aud:792)
- "Donde se incluyen compras de último minuto." (aud:793)

**Proyectos (galería)** (13 imágenes; 13 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Canal mayorista | Mueble multimarca con gran capacidad de carga con sistemas de cambio de publicidad | `UP/2020/07/2-5.jpg` | aud:795, 796 |
| 2 | Displays exhibidores eco | Display exhibición 2 caras | `UP/2020/07/2A-3.jpg` | aud:797, 798 |
| 3 | Exhibidores - Floorstands | Mueble combinación de materiales, Cartón, plástico y metal | `UP/2020/07/10-4.jpg` | aud:799, 800 |
| 4 | Bandejas | Bandeja para exhibir producto | `UP/2020/07/1-6.jpg` | aud:801, 802 |
| 5 | Counter | Counter exhibidor con sistema de seguridad | `UP/2020/07/4-6.jpg` | aud:803, 804 |
| 6 | Display | Bandeja para disposición de productos | `UP/2020/07/6-6.jpg` | aud:805, 806 |
| 7 | Exhibiciones especiales | Punta de gondola empotrable con sistema de iluminación Neutrogena | `UP/2020/07/9-6.jpg` | aud:807, 808 |
| 8 | Interactivos | Juego ruleta para premios instantáneos en puntos de venta | `UP/2020/07/12-3.jpg` | aud:809, 810 |
| 9 | Cinta marcación espacios | Cinta en rollo sin fin impreso a full color | `UP/2020/07/3-7.jpg` | aud:811, 812 |
| 10 | Decoración vehicular | Decoración vehicular con impresión a full color y vinilos de alta calidad | `UP/2020/07/5-6.jpg` | aud:813, 814 |
| 11 | Displays | Exhibidor trident para puntos de pago | `UP/2020/07/7-2.png` | aud:815, 816 |
| 12 | Exhibidores eco cartón | 11b | `UP/2020/07/11b-1.jpg` | aud:817, 818 |
| 13 | Packaging | Empaques para kit de productos | `UP/2020/07/13-4.jpg` | aud:819, 820 |

**Imágenes disponibles**

- Apéndice B de la auditoría: 67 URLs asociadas a la página (42 fotos, 7 hero/banner, 18 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 48 entradas con `sourcePage: "visibilidad-de-marca"` (8 de calidad "alta"; 4 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - heroCandidate: `UP/2020/07/10A.png` 2048x1536 — "Exhibidor de piso azul con productos, fondo transparente" (man:1213)
  - heroCandidate: `UP/2020/07/10B.png` 2048x1536 — "Exhibidor torre giratorio morado, fondo transparente" (man:1252)
  - heroCandidate: `UP/2020/07/11A-1.png` 2048x1536 — "Exhibidor torre navideño verde y rojo, fondo transparente" (man:1369)
  - heroCandidate: `UP/2020/07/9B-3.jpg` 1280x960 — "Exhibición especial Oreo en supermercado con displays y gráfica" (man:3969)
  - Marcas de terceros visibles según el manifest (`clientBrand`): Kinder, Neutrogena, Oreo, Trident/Halls — NO son clientes confirmados (ver §4).
- En `public/heroes/img/` (correspondencia **inferida** por nombre, dimensiones/proporción y revisión visual [Nota analista]; NO documentada en la fuente):

| Archivo local | Original probable | Descripción en manifest | Aparece en Apéndice A |
|---|---|---|---|
| `cutout-exhibidor-piso.webp` | `UP/2020/07/10A.png` (2048x1536, calidad alta) | "Exhibidor de piso azul con productos, fondo transparente" (man:1213) | — (solo en manifest; no listada en el Apéndice A) |
| `cutout-exhibidor-torre.webp` | `UP/2020/07/10B.png` (2048x1536, calidad alta) | "Exhibidor torre giratorio morado, fondo transparente" (man:1252) | — (solo en manifest; no listada en el Apéndice A) |
| `cutout-exhibidor-isla.webp` | `UP/2020/07/10D.png` (1024x2114, calidad media) | "Exhibidor tipo isla/pallet de Kinder, fondo transparente" (man:1291) | — (solo en manifest; no listada en el Apéndice A) |
| `cutout-exhibidor-temporada.webp` | `UP/2020/07/11A-1.png` (2048x1536, calidad alta) | "Exhibidor torre navideño verde y rojo, fondo transparente" (man:1369) | AMBIGUO: la imagen local muestra un exhibidor de Halloween; también podría ser `UP/2020/07/10E.png` "Exhibidor de piso con golosinas y bajante" (man:1304). NO VERIFICADO |
| `exhibicion-supermercado.jpg (+ -duo)` | `UP/2020/07/9B-3.jpg` (1280x960, calidad alta) | "Exhibición especial Oreo en supermercado con displays y gráfica" (man:3969) | — (solo en manifest; no listada en el Apéndice A) |

### 2.4 Agencia BTL

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Agencia BTL" | aud:229 |
| URL actual | `https://www.imagenesgraficas.com/index.php/agencia-btl/` | aud:26, aud:230 |
| Icono en home | `icon-btl-vacio.png` | aud:58 |
| Resumen de la auditoría | **Agencia BTL**: "Equipo BTL con más de 20 años de experiencias"; 6 "qué hacemos"; 20 "cómo lo hacemos"; "Nuestra fórmula" (4 pilares); 10 proyectos. | aud:80 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/agencia-btl-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Equipo BTL con más de 20 años de experiencias apoyados de una agencia creativa estratégica." (aud:829)
- "Conectamos personas con presencia en las principales ciudades de Colombia para el desarrollo de experiencias 360°." (aud:832)
- "Nuestra gran ventaja: contar con capacidad propia de producción. Efectividad con ahorro en costos y tiempo." (aud:834)
- "Desarrollo de experiencias 360° que conectan personas a través de nuestro equipo logístico, creativo y de producción." (aud:837)
- "Diseñamos, planeamos, producimos y ejecutamos eventos impactantes presenciales y virtuales. Nos especializamos en el shopper y en cómo conducirlo a la compra." (aud:839)

Imágenes de cabecera / bloque inicial:
- `UP/2020/07/btl-slider-1.jpg` (fondo CSS .fl-slide-bg-photo) (aud:825)
- `UP/2020/08/btl-slider-movil.jpg` alt="" (aud:826)
- `UP/2020/07/btl-icon-2.jpg` alt="btl-icon-2" (aud:827)
- `UP/2020/06/Soluciones-Impresas-linea-1.jpg` alt="Soluciones-Impresas-linea" (aud:828)
- `UP/2020/07/btl-icon-3.jpg` alt="btl-icon-3" (aud:830)
- `UP/2020/06/Soluciones-Impresas-linea2.jpg` alt="Soluciones-Impresas-linea2" (aud:831)
- `UP/2020/07/btl-icon-4.jpg` alt="btl-icon-4" (aud:833)
- `UP/2020/07/btl-icon-5.jpg` alt="btl-icon-5" (aud:835)
- `UP/2020/06/Soluciones-Impresas-linea-3-1.jpg` alt="Soluciones-Impresas-linea-3" (aud:836)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:838)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:840)

**¿Qué hacemos?** (6 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Eventos corporativos | Desarrollo de principio a ﬁn de actividades de las marcas para ﬁdelizar, motivar, posicionarse, vender y mejorar la experiencia corporativa. | `UP/2020/07/btl-1.jpg` alt="Eventos corporativos" | aud:842, 843, 844 |
| 2 | Marketing BTL | Creamos impacto en los escenarios que su marca necesita mediante actividades que generan valor y publicidad natural, enfocándonos siempre en una base estratégica. | `UP/2020/07/btl-2-1.jpg` alt="Marketing BTL" | aud:845, 846, 847 |
| 3 | Endomarketing | Creamos estrategias que generen vínculos emocionales, trabajo en equipo, motivación y mayor eficiencia en los colaboradores de una organización. | `UP/2020/07/btl-3-1.jpg` alt="Endomarketing" | aud:848, 849, 850 |
| 4 | Experiencias interactivas y sensoriales | Potenciamos al máximo los sentidos para comunicar de manera efectiva una marca o producto mediante el uso de nuevas tecnologías. | `UP/2020/07/btl-4-1.jpg` alt="Experiencias interactivas y sensoriales" | aud:851, 852, 853 |
| 5 | Experiencias virtuales | Situamos al consumidor en el centro de la estrategia y promovemos acciones utilizando nuevas tecnologías como redes sociales, apps, videojuegos, websites y más. | `UP/2020/06/Soluciones-Impresas-9.jpg` alt="Experiencias virtuales" | aud:854, 855, 856 |
| 6 | Logística y ejecución | Somos un gran equipo humano con respaldo empresarial para el desarrollo impecable de eventos y actividades. | `UP/2020/07/btl-6-1.jpg` alt="Logística y ejecución" | aud:857, 858, 859 |

**¿Cómo lo hacemos?** (21 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Eventos académicos, congresos, cumbres, foros, meetings y convenciones | Desarrollamos cualquier tipo de evento académico: desde simposios y congresos hasta talleres y foros. | `UP/2020/07/btl-7.jpg` alt="Eventos académicos, congresos, cumbres, foros, meetings y convenciones" | aud:861, 862, 863 |
| 2 | Lanzamiento de nuevos productos | Nuestro equipo creativo y logístico creará la mejor estrategia para introducir al mercado sus nuevos productos. | `UP/2020/07/btl-8.jpg` alt="Lanzamiento de nuevos productos" | aud:864, 865, 866 |
| 3 | Ferias y exposiciones | Desarrollamos de manera integral todo tipo de ferias y exposiciones, suministrando todos los elementos necesarios para que su evento se lleve a cabo efectivamente. | `UP/2020/07/btl-9.jpg` alt="Ferias y exposiciones" | aud:867, 868, 869 |
| 4 | Fiestas corporativas | Producimos eventos empresariales que garantizan una excelente atención para sus clientes y empleados, generando bienestar en su personal y fortaleciendo sus relaciones. | `UP/2020/07/btl-10.jpg` alt="Fiestas corporativas" | aud:870, 871, 872 |
| 5 | Activación de marca | Logramos una interacción positiva con el consumidor, creando experiencias únicas que lo llevarán a recordar y familiarizarse con su marca. | `UP/2020/07/btl-11.jpg` alt="Activación de marca" | aud:873, 874, 875 |
| 6 | Street marketing | Creamos estrategias publicitarias que toman lugar en el espacio público, rompiendo con la cotidianidad y generando mayor interacción entra su marca y los clientes potenciales. | `UP/2020/07/btl-12.jpg` alt="Street marketing" | aud:876, 877, 878 |
| 7 | Decoración, iluminación y sonido | Tenemos a nuestra disposición los mejores equipos para ambientar su espacio y exponenciar la visibilidad de su marca de manera creativa y memorable. | `UP/2020/07/btl-13.jpg` alt="Decoración, iluminación y sonido" | aud:879, 880, 881 |
| 8 | Comunicación organizacional | Creamos campañas interactivas que harán de su empresa el mejor ambiente para laborar, generando un vínculo emocional fuerte entre los colaboradores y su compañía. | `UP/2020/07/btl-14.jpg` alt="Comunicación organizacional" | aud:882, 883, 884 |
| 9 | Shows y artistas | Contamos con una amplia base de datos de profesionales que garantizarán un espectáculo a otro nivel. | `UP/2020/07/btl-15.jpg` alt="Shows y artistas" | aud:885, 886, 887 |
| 10 | Logística y protocolo | Realizamos la planeación, ejecución y monitoreo de resultados de sus eventos para asegurar un proceso de alta calidad profesional. | `UP/2020/07/btl-16.jpg` alt="Logística y protocolo " | aud:888, 889, 890 |
| 11 | Capacitaciones | Contamos con una amplia red de contacto especializados en realizar actividades lúdicas con fines educativos. | `UP/2020/07/btl-17.jpg` alt="Capacitaciones" | aud:891, 892, 893 |
| 12 | Experiencias interactivas y sensoriales | Exploramos la sensorialidad y la convertimos en una actividad efectiva para generar una alta recordación de su marca. | `UP/2020/07/btl-18.jpg` alt="Experiencias interactivas y sensoriales" | aud:894, 895, 896 |
| 13 | Catering | Garantizamos una experiencia gastronómica de alta calidad, generando una experiencia inolvidable. | `UP/2020/07/btl-19.jpg` alt="Catering" | aud:897, 898, 899 |
| 14 | Seguridad | Garantizamos la efectiva realización de sus eventos en un ambiente seguro. | `UP/2020/07/btl-20.jpg` alt="Seguridad" | aud:900, 901, 902 |
| 15 | Escenografía | Ponemos a su disposición los elementos visuales necesarios para construir un ambiente agradable, original y de alta recordación. | `UP/2020/07/btl-21.jpg` alt="Escenografía" | aud:903, 904, 905 |
| 16 | Modelos, actores y promotores | A través de nuestra base de datos, usted podrá encontrar a los profesionales y artistas con más experiencia en el mercado. | `UP/2020/07/btl-22.jpg` alt="Modelos, actores y promotores " | aud:906, 907, 908 |
| 17 | Transporte | Ofrecemos servicio de trasporte para sus clientes, colaboradores, equipos de trabajo y productos antes, durante y después del evento. | `UP/2020/07/btl-23.jpg` alt="Transporte" | aud:909, 910, 911 |
| 18 | Material publicitario | Creamos todo tipo de material publicitario para exponenciar su marca durante la ejecución del evento: desde lapiceros, gorras, botones y accesorios personales; hasta artículos a gran escala. | `UP/2020/07/btl-24.jpg` alt="Material publicitario" | aud:912, 913, 914 |
| 19 | Diseño estrategia de campaña | Desarrollamos de principio a fin sus acciones estratégicas, partiendo del análisis y los retos de las marcas. | `UP/2020/07/btl-25.jpg` alt="Diseño estrategia de campaña " | aud:915, 916, 917 |
| 20 | Experiencias online | Proponemos nuevos escenarios que acercan las marcas a sus audiencias para conducirlas al call to action. | `UP/2020/07/btl-26.jpg` alt="Experiencias online " | aud:918, 919, 920 |
| 21 | Venta y renta de moviliario para eventos | Planteamos las mejores alternativas para destacar las marcas con los elementos de acuerdo a diferentes espacios. | `UP/2020/07/btl-27.jpg` alt="Venta y renta de moviliario para eventos" | aud:921, 922, 923 |

**Otros bloques (proceso, fórmula, momentos, diferenciales)**

- "Nuestra fórmula" (aud:924)
- [imagen] `UP/2020/07/btl-icon-6-300x300.jpg` alt="btl-icon-6" (aud:925)
- "Creatividad e impacto" (aud:926)
- [imagen] `UP/2020/06/mas.jpg` alt="mas" (aud:927)
- [imagen] `UP/2020/07/btl-icon-7-300x300.jpg` alt="btl-icon-7" (aud:928)
- "Cuidado al detalle" (aud:929)
- [imagen] `UP/2020/07/btl-icon-8-300x300.jpg` alt="btl-icon-8" (aud:930)
- "360 grados" (aud:931)
- [imagen] `UP/2020/07/btl-icon-9-300x300.jpg` alt="btl-icon-9" (aud:932)
- "Orientación al resultado" (aud:933)

**Proyectos (galería)** (11 imágenes; 10 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Activación de marca | Toma de puntos de venta con actividades interactiva | `UP/2020/07/ACTIVACION-DE-MARCA-Toma-de-puntos-de-venta-con-actividades-interactivas-min-2.jpg` | aud:935, 936 |
| 2 | Catering | Selección de los mejores platos y apoyo de Chef reconocidos | `UP/2020/07/CATERING-Selecci%C3%B3n-de-los-mejores-platos-y-apoyo-de-Chef-reconocidos-min.jpg` | aud:937, 938 |
| 3 | Eventos académicos | Presentación de eventos en Bogotá con iluminación y multimedia | `UP/2020/07/EVENTOS-ACADEMICOS-Presentaci%C3%B3n-de-eventos-en-Bogota-con-iluminaci%C3%B3n-y-multimedia-min.jpg` | aud:939, 940 |
| 4 | Material impreso eventos | Porta tarjeta hotel | `UP/2020/07/MATERIAL-IMPRESO-EVENTOS-Porta-tarjeta-hotel-min-1.jpg` | aud:941, 942 |
| 5 | Decoración iluminación y sonido | Decoración salones lanzamientos | `UP/2020/07/DECORACION-ILUMINACION-Y-SONIDO-Decoracion-salones-lanzamientos-min.jpg` | aud:943, 944 |
| 6 | Endomarketing | Actividades outdoor | `UP/2020/07/ENDOMARKETING-Actividades-outdoor-min.jpg` | aud:945, 946 |
| 7 | Experiencias interactivas | Experiencias interactivas Actividad experiencial con música, teatro y personajes especiales | `UP/2020/07/EXPERIENCIAS-INTERACTIVAS-Actividad-experiencial-con-m%C3%BAsica-teatro-y-personajes-especiales-min.jpg` | aud:947, 948 |
| 8 | (sin título T: en la fuente) | Aplicación mapping sobre cuerpo para visualizar el efecto del medicamento | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-para-visualizar-el-efecto-del-medicamento.jpg` | aud:949 |
| 9 | Ferias y exposiciones | Adecuación de espacios en centros de convenciones | `UP/2020/07/FERIAS-Y-EXPOSICIONES-Adecuaci%C3%B3n-de-espacios-en-centros-de-convenciones-min-2.jpg` | aud:950, 951 |
| 10 | Fiestas corporativas | Fiestas temáticas inolvidables | `UP/2020/07/FIESTAS-CORPORATIVAS-Fiestas-tematicas-innolvidables-min.jpg` | aud:952, 953 |
| 11 | Lanzamiento de nuevos productos | Decoración lanzamiento vehículos | `UP/2020/07/LANZAMIENTO-DE-NUEVOS-PRODUCTOS-Decoracion-lanzamiento-vehiculos-min.jpg` | aud:954, 955 |

**Imágenes disponibles**

- Apéndice B de la auditoría: 54 URLs asociadas a la página (38 fotos, 2 hero/banner, 14 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 2 entradas con `sourcePage: "agencia-btl"` (0 de calidad "alta"; 0 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
- En `public/heroes/img/` (correspondencia **inferida** por nombre, dimensiones/proporción y revisión visual [Nota analista]; NO documentada en la fuente):

| Archivo local | Original probable | Descripción en manifest | Aparece en Apéndice A |
|---|---|---|---|
| `activacion-btl.jpg (+ -duo)` | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-para-visualizar-el-efecto-del-medicamento.jpg` (1000x1000, calidad media) | "Activación: proyección mapping sobre cuerpo para visualizar efecto de medicamento" (man:4099) | aud:949 |

### 2.5 Promos + Gifts Importados

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Promos + Gifts Importados" | aud:234 |
| URL actual | `https://www.imagenesgraficas.com/index.php/promos-gifts-importados/` | aud:27, aud:235 |
| Icono en home | `icon-promo-vacio-1.png` | aud:58 |
| Resumen de la auditoría | **Promos + Gifts Importados**: proceso de 6 pasos; ~30 categorías; proyectos; 5 catálogos virtuales. | aud:81 |
| CTAs | Ninguno de cotización (aud:76). Botones de catálogo (ver "Catálogos"). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/promos-gifts-importados-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Traemos el mundo hasta su puerta con productos de primera calidad." (aud:963)
- "Nuestro proceso" (aud:965)
- "Lluvia de ideas." (aud:968)
- "Propuesta digital." (aud:971)
- "Conceptualización de producto." (aud:973)
- "Fabricación directa." (aud:975)
- "Empaque e inspección." (aud:977)
- "Logística y entrega." (aud:980)

Imágenes de cabecera / bloque inicial:
- `UP/2020/06/slider-promos.jpg` alt="" (aud:960)
- `UP/2020/06/slider-promos.jpg` (fondo CSS .fl-slide-bg-photo) (aud:961)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:962)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:964)
- `UP/2020/06/importados-1.png` alt="importados-1" (aud:966)
- `UP/2020/06/linea-2-300x29.png` alt="linea-2" (aud:967)
- `UP/2020/06/importados-2.png` alt="importados-2" (aud:969)
- `UP/2020/06/linea-300x29.png` alt="linea" (aud:970)
- `UP/2020/06/importados-3.png` alt="importados-3" (aud:972)
- `UP/2020/06/importados-4.png` alt="importados-4" (aud:974)
- `UP/2020/06/importados-5.png` alt="importados-5" (aud:976)
- `UP/2020/06/importados-6.png` alt="importados-6" (aud:978)
- `UP/2020/06/linea-3-300x29.png` alt="linea-3" (aud:979)

**¿Qué hacemos?** (29 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Accesorios para oﬁcina | — | `UP/2020/06/accesorios.png` alt="accesorios" | aud:982, 983 |
| 2 | Viajes, recreación y deportes | — | `UP/2020/06/viajes.jpg` alt="viajes" | aud:984, 985 |
| 3 | Artículos en cristal | — | `UP/2020/06/cristal.jpg` alt="cristal" | aud:986, 987 |
| 4 | Cosmetiqueras, bolso y estuches | — | `UP/2020/06/bolsos.jpg` alt="bolsos" | aud:988, 989 |
| 5 | Cerámica | — | `UP/2020/06/ceramica.jpg` alt="ceramica" | aud:990, 991 |
| 6 | Ecológicos | — | `UP/2020/06/ecologicos.jpg` alt="ecologicos" | aud:992, 993 |
| 7 | Escritura | — | `UP/2020/06/escritura.jpg` alt="escritura" | aud:994, 995 |
| 8 | Gadgets | — | `UP/2020/06/Gadgets.jpg` alt="Gadgets" | aud:996, 997 |
| 9 | Infantiles y didácticos | — | `UP/2020/06/infantiles.jpg` alt="infantiles" | aud:998, 999 |
| 10 | Lanyards y correas | — | `UP/2024/01/lanyard-titulo-2.jpg` alt="lanyard titulo" | aud:1000, 1001 |
| 11 | Productos de hidratación y almacenamiento de alimentos | — | `UP/2020/06/hidratacion.jpg` alt="hidratacion" | aud:1002, 1003 |
| 12 | Regalos corporativos | — | `UP/2020/06/regalos.jpg` alt="regalos" | aud:1004, 1005 |
| 13 | Relojería | — | `UP/2020/06/reloj.jpg` alt="reloj" | aud:1006, 1007 |
| 14 | Sombrillas | — | `UP/2020/06/sombrillas.jpg` alt="sombrillas" | aud:1008, 1009 |
| 15 | Regreso a clases | — | `UP/2020/06/regrego.jpg` alt="regrego" | aud:1010, 1011 |
| 16 | Textiles | — | `UP/2020/06/textiles.jpg` alt="textiles" | aud:1012, 1013 |
| 17 | Trofeos y reconocimientos | — | `UP/2020/06/trofeo.jpg` alt="trofeo" | aud:1014, 1015 |
| 18 | Gadgets, música y tecnología | — | `UP/2020/06/musica.jpg` alt="musica" | aud:1016, 1017 |
| 19 | Cosmetiqueras, bolsos y estuches | — | `UP/2020/06/cosmeti.jpg` alt="cosmeti" | aud:1018, 1019 |
| 20 | Productos en madera | — | `UP/2020/06/madera.jpg` alt="madera" | aud:1020, 1021 |
| 21 | Hogar, cocina y decoración | — | `UP/2020/06/hogar.jpg` alt="hogar" | aud:1022, 1023 |
| 22 | Temporadas especiales | — | `UP/2020/06/temporales.jpg` alt="temporales" | aud:1024, 1025 |
| 23 | Empaques especiales, cajas metálicas | — | `UP/2020/06/caja-metal.jpg` alt="caja-metal" | aud:1026, 1027 |
| 24 | Masivos económicos, merchandising, coleccionables | — | `UP/2020/06/coleccion.jpg` alt="coleccion" | aud:1028, 1029 |
| 25 | Productos para bar y licores | — | `UP/2020/06/barra.jpg` alt="barra" | aud:1030, 1031 |
| 26 | Productos licenciados | — | `UP/2020/06/licenciados.jpg` alt="licenciados" | aud:1032, 1033 |
| 27 | Peluches, Inflables y replicas | — | `UP/2020/06/inflables.jpg` alt="inflables" | aud:1034, 1035 |
| 28 | Belleza y cuidado personal | — | `UP/2020/06/belleza.jpg` alt="belleza" | aud:1036, 1037 |
| 29 | Productos para mascotas | — | `UP/2020/06/mascotas.jpg` alt="mascotas" | aud:1038, 1039 |

**Proyectos (galería)** (10 imágenes; 10 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Bolsas | Plegable de gran capacidad | `UP/2020/07/4-2.jpg` | aud:1041, 1042 |
| 2 | Bar & vino | Mixer especial | `UP/2020/07/7B-2.jpg` | aud:1043, 1044 |
| 3 | Accesorios | Pinzas para el pelo | `UP/2020/07/1B-1.jpg` | aud:1045, 1046 |
| 4 | Back to school | Borradores con formas | `UP/2020/07/3a-1.jpg` | aud:1047, 1048 |
| 5 | Bebe | Plato marcianos | `UP/2020/07/8-2.jpg` | aud:1049, 1050 |
| 6 | Bolígrafos | LAPICEROS + RESALTADOR | `UP/2020/07/9B-1.jpg` | aud:1051, 1052 |
| 7 | Amor y amistad | 2 | `UP/2020/07/2-2.jpg` | aud:1053, 1054 |
| 8 | Balones | Balón con impresión a full color | `UP/2020/07/5-2.jpg` | aud:1055, 1056 |
| 9 | Baño | Kit porta vasos cepillar los dientes | `UP/2020/07/6A-2.jpg` | aud:1057, 1058 |
| 10 | Bolsas ecológicas reutilizables | Bolsa en tela no tejida con impresión a full color con fuelle | `UP/2020/07/10-1.jpg` | aud:1059, 1060 |

**Catálogos virtuales**

- **Catálogo borradores** (aud:1062)
  - imagen: `UP/2020/06/catalogo.jpg` alt="catalogo" (aud:1063)
  - texto: "Ver catálogo virtual" (aud:1064)
  - texto: "Descargar catálogo PDF" (aud:1065)
- **Catálogo productos bamboo** (aud:1066)
  - imagen: `UP/2020/06/catalogo2.jpg` alt="catalogo2" (aud:1067)
- **Catálogo productos silicona** (aud:1068)
  - imagen: `UP/2020/06/catalogo3.jpg` alt="catalogo3" (aud:1069)
- **Catálogo inﬂables** (aud:1070)
  - imagen: `UP/2020/06/catalogo4.jpg` alt="catalogo4" (aud:1071)
- **Catálogo pets** (aud:1072)
  - imagen: `UP/2020/06/catalogo5.jpg` alt="catalogo5" (aud:1073)

Nota: solo el primer catálogo muestra los textos "Ver catálogo virtual" / "Descargar catálogo PDF"; "los botones … no mostraron href en el DOM renderizado (NO VERIFICADO si funcionan)" (aud:193). Destinos de los 5 catálogos: **PENDIENTE**.

**Imágenes disponibles**

- Apéndice B de la auditoría: 56 URLs asociadas a la página (45 fotos, 1 hero/banner, 10 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 135 entradas con `sourcePage: "promos-gifts-importados"` (11 de calidad "alta"; 0 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - Marcas de terceros visibles según el manifest (`clientBrand`): Absolut, Bacardi, Baileys, Coca-Cola, Jameson — NO son clientes confirmados (ver §4).
- En `public/heroes/img/`: ninguna imagen de esta línea → **PENDIENTE** fotos en buena resolución.

### 2.6 Promos + Gifts en stock

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Promos + Gifts en stock" | aud:236 |
| URL actual | `https://www.imagenesgraficas.com/index.php/promos-gifts-en-stock/` | aud:28, aud:237 |
| Icono en home | `icon-stock-vacio.png` | aud:58 |
| Resumen de la auditoría | **Promos + Gifts en Stock**: 4 catálogos online (Gifts, Premiums, Regalos, Promos); ~25 categorías; ~30 proyectos. | aud:82 |
| CTAs | Ninguno de cotización (aud:76). Botones de catálogo (ver "Catálogos"). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/promos-gifts-en-stock-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Convertimos sus ideas en productos rentables y creativos." (aud:1081)
- "Visita nuestros catálogos online con un solo clic" (aud:1083)
- "Catálogo gifts" (aud:1084)
- "Catálogo premiums" (aud:1085)
- "Catálogo regalos" (aud:1086)
- "Catálogo promos" (aud:1087)

Imágenes de cabecera / bloque inicial:
- `UP/2020/06/Promocionales-en-stock-1.jpg` (fondo CSS .fl-slide-bg-photo) (aud:1078)
- `UP/2020/08/Promocionales-en-stock-slider-movil.jpg` alt="" (aud:1079)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:1080)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:1082)

**¿Qué hacemos?** (24 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Hogar | — | `UP/2020/07/Promocionales-en-stock-12.jpg` alt="Promocionales-en-stock-12" | aud:1089, 1090 |
| 2 | Cuidado personal | — | `UP/2020/07/Promocionales-en-stock-13.jpg` alt="Promocionales-en-stock-13" | aud:1091, 1092 |
| 3 | Golf | — | `UP/2020/07/Promocionales-en-stock-14.jpg` alt="Promocionales-en-stock-14" | aud:1093, 1094 |
| 4 | Confecciones | — | `UP/2020/07/Promocionales-en-stock-15.jpg` alt="Promocionales-en-stock-15" | aud:1095, 1096 |
| 5 | Accesorios para viaje | — | `UP/2020/06/viajes.jpg` alt="viajes" | aud:1097, 1098 |
| 6 | Memorias USB | — | `UP/2020/07/Promocionales-en-stock-17.jpg` alt="Promocionales-en-stock-17" | aud:1099, 1100 |
| 7 | Accesorios para oficina | — | `UP/2020/07/Promocionales-en-stock-18.jpg` alt="Promocionales-en-stock-18" | aud:1101, 1102 |
| 8 | Iluminación | — | `UP/2020/07/Promocionales-en-stock-16.jpg` alt="Promocionales-en-stock-16" | aud:1103, 1104 |
| 9 | Artículos en cristal | — | `UP/2020/06/cristal.jpg` alt="cristal" | aud:1105, 1106 |
| 10 | Bolsas | — | `UP/2020/06/bolsos.jpg` alt="bolsos" | aud:1107, 1108 |
| 11 | Cerámica | — | `UP/2020/06/ceramica.jpg` alt="ceramica" | aud:1109, 1110 |
| 12 | Ecológicos | — | `UP/2020/06/ecologicos.jpg` alt="ecologicos" | aud:1111, 1112 |
| 13 | Escritura | — | `UP/2020/06/escritura.jpg` alt="escritura" | aud:1113, 1114 |
| 14 | Gadgets | — | `UP/2020/06/Gadgets.jpg` alt="Gadgets" | aud:1115, 1116 |
| 15 | Juegos de mesa | — | `UP/2020/06/infantiles.jpg` alt="infantiles" | aud:1117, 1118 |
| 16 | Magnéticos | — | `UP/2020/06/magneticos.jpg` alt="magneticos" | aud:1119, 1120 |
| 17 | Termos | — | `UP/2020/06/hidratacion.jpg` alt="hidratacion" | aud:1121, 1122 |
| 18 | Regalos corporativos | — | `UP/2020/06/regalos.jpg` alt="regalos" | aud:1123, 1124 |
| 19 | Relojería | — | `UP/2020/06/reloj.jpg` alt="reloj" | aud:1125, 1126 |
| 20 | Sombrillas | — | `UP/2020/06/sombrillas.jpg` alt="sombrillas" | aud:1127, 1128 |
| 21 | Stickers | — | `UP/2020/06/regrego.jpg` alt="regrego" | aud:1129, 1130 |
| 22 | Textiles | — | `UP/2020/06/textiles.jpg` alt="textiles" | aud:1131, 1132 |
| 23 | Trofeos y reconocimientos | — | `UP/2020/06/trofeo.jpg` alt="trofeo" | aud:1133, 1134 |
| 24 | Wearables | — | `UP/2020/06/musica.jpg` alt="musica" | aud:1135, 1136 |

**Proyectos (galería)** (22 imágenes; 22 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Bolígrafos | Bolígrafo para médicos | `UP/2020/07/6-1.jpg` | aud:1138, 1139 |
| 2 | Cristalería | Copa de vino | `UP/2020/07/11.jpg` | aud:1140, 1141 |
| 3 | Gorras | Gorra Golf | `UP/2020/07/15-1.jpg` | aud:1142, 1143 |
| 4 | Home office | Set de Escritorio Office | `UP/2020/07/17B-1.jpg` | aud:1144, 1145 |
| 5 | Resaltador | Resaltador de Cera Fiona | `UP/2020/07/29B-1.jpg` | aud:1146, 1147 |
| 6 | Tecnología | Speaker Bluetooth Waterproof | `UP/2020/07/30C.jpg` | aud:1148, 1149 |
| 7 | Automóvil | Cargador con luz | `UP/2020/07/1.jpg` | aud:1150, 1151 |
| 8 | BBQ | Asador | `UP/2020/07/3-1.jpg` | aud:1152, 1153 |
| 9 | Bicicleta | Canguro Loop | `UP/2020/07/5.jpg` | aud:1154, 1155 |
| 10 | Botilito | Botilito Sport Laguna - 800 ml | `UP/2020/07/8B.jpg` | aud:1156, 1157 |
| 11 | Camiseta | T-shirt Dama | `UP/2020/07/10C-1.jpg` | aud:1158, 1159 |
| 12 | Deporte | Banda Elástica Doble | `UP/2020/07/13.jpg` | aud:1160, 1161 |
| 13 | Maletas | Morral Backpack Plegable Molly | `UP/2020/07/22.jpg` | aud:1162, 1163 |
| 14 | Médicos | Pastillero Giratorio | `UP/2020/07/23B.jpg` | aud:1164, 1165 |
| 15 | Bar | Mezclador Plástico Martini | `UP/2020/07/2A.jpg` | aud:1166, 1167 |
| 16 | Bebidas | Botella Sport 450ml | `UP/2020/07/4B-1.jpg` | aud:1168, 1169 |
| 17 | Bolsa de mercado | Bolsa en Cambrel Arcadia | `UP/2020/07/7-1.jpg` | aud:1170, 1171 |
| 18 | Calculadoras | Calculadora Clipboard | `UP/2020/07/9.jpg` | aud:1172, 1173 |
| 19 | Ecofriendly | Portacomidas con Cubiertos Eco Nature | `UP/2020/07/14D.jpg` | aud:1174, 1175 |
| 20 | Infantil | Alcancía Mini Piggy | `UP/2020/07/19.jpg` | aud:1176, 1177 |
| 21 | Llaveros | Llavero Destapador Orbis | `UP/2020/07/21C.jpg` | aud:1178, 1179 |
| 22 | Variedades | Mini Monedero en Silicona | `UP/2020/07/31B.jpg` | aud:1180, 1181 |

**Catálogos virtuales**

- **Catálogo gift** (aud:1183)
  - enlace: `https://www.imagenesgraficas.com/promocionales/` (aud:1184)
  - texto: "Ver catálogo virtual" (aud:1185)
  - enlace: `https://www.imagenesgraficas.com/wp-content/uploads/2020/07/cat%C3%A1logo-marpico-2019-20.pdf` (aud:1186)
  - texto: "Descargar catálogo PDF" (aud:1187)
- **Catálogo premiums** (aud:1188)
  - enlace: `http://imagenesgraficas.cataprom.com/seccion/inicio.html` (aud:1189)
  - enlace: `https://www.imagenesgraficas.com/wp-content/uploads/2020/07/Cat%C3%A1logo_Promocionales_Final.pdf` (aud:1190)
- **Catálogo regalos** (aud:1191)
  - enlace: `https://www.imagenesgraficas.com/regalos/` (aud:1192)
  - enlace: `https://www.imagenesgraficas.com/wp-content/uploads/2020/07/Caratula_PROMOOPTION.pdf` (aud:1193)
- **Catálogo promos** (aud:1194)
  - enlace: `http://imagenesgraficasbic.muy.promo/` (aud:1195)
  - enlace: `https://www.imagenesgraficas.com/wp-content/uploads/2020/07/catalogo-cdo.pdf` (aud:1196)

Nota: `/promocionales/` y `/regalos/` dan 404 (aud:190); `cataprom.com` y `muy.promo` son HTTP sin TLS, estado NO VERIFICADO (aud:192). Los títulos de la cabecera ("Catálogo gifts", "Catálogo premiums", "Catálogo regalos", "Catálogo promos", aud:1084-1087) difieren levemente del bloque final ("Catálogo gift", aud:1183).

**Imágenes disponibles**

- Apéndice B de la auditoría: 50 URLs asociadas a la página (46 fotos, 2 hero/banner, 2 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 216 entradas con `sourcePage: "promos-gifts-en-stock"` (1 de calidad "alta"; 0 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - Marcas de terceros visibles según el manifest (`clientBrand`): Coca-Cola — NO son clientes confirmados (ver §4).
- En `public/heroes/img/`: ninguna imagen de esta línea → **PENDIENTE** fotos en buena resolución.

### 2.7 Promos + Gifts a la medida

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Promos + Gifts a la medida" | aud:232 |
| URL actual | `https://www.imagenesgraficas.com/index.php/promos-gifts-a-la-medida/` | aud:29, aud:233 |
| Icono en home | `icon-regalables-vacio.png` | aud:58 |
| Resumen de la auditoría | **Promos + Gifts a la Medida**: proceso (diseño, mockup en 24 h, costura, control de calidad); 20 categorías; 16 proyectos. | aud:83 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/promos-gifts-a-la-medida-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Creamos soluciones a la medida de sus necesidades." (aud:1204)
- "Somos especialistas en producir artículos de consumo para venta por catálogo, promociones y productos de línea. Integramos todos los procesos de nuestra planta de producción para crear productos únicos." (aud:1206)
- "Proceso de diseño" (aud:1207)
- "Si puede imaginarlo, ¡podemos crearlo!." (aud:1208)
- "Mockup & muestras" (aud:1210)
- "Visuales y muestras en 24 horas." (aud:1211)
- "Costura & producción" (aud:1213)
- "Procesos integrados bajo un mismo techo." (aud:1214)
- "Control de calidad & envío" (aud:1216)
- "Controlamos cada detalle y entregamos justo a tiempo." (aud:1217)
- "Recibimos su solicitud." (aud:1221)
- "¡Nuestros diseñadores se ponen manos a la obra!." (aud:1224)
- "Entregamos los mejores promocionales totalmente personalizados." (aud:1227)

Imágenes de cabecera / bloque inicial:
- `UP/2020/07/Promocionales-a-la-medida-slider.jpg` (fondo CSS .fl-slide-bg-photo) (aud:1201)
- `UP/2020/08/Promocionales-a-la-medida-slider-movil.jpg` alt="" (aud:1202)
- `UP/2020/06/comillas-gris.png` alt="comillas-gris" (aud:1203)
- `UP/2020/06/comillas-gris2.png` alt="comillas-gris2" (aud:1205)
- `UP/2020/07/IMG_0043-300x300.jpg` alt="IMG_0043" (aud:1209)
- `UP/2020/07/imac-3-300x300.jpg` alt="imac-3" (aud:1212)
- `UP/2020/07/imac-6-300x300.jpg` alt="imac-6" (aud:1215)
- `UP/2020/07/imac-7-300x300.jpg` alt="imac-7" (aud:1218)
- `UP/2020/07/Promocionales-a-la-medida-icon.jpg` alt="Promocionales-a-la-medida-icon" (aud:1219)
- `UP/2020/06/Soluciones-Impresas-linea-1.jpg` alt="Soluciones-Impresas-linea" (aud:1220)
- `UP/2020/07/Promocionales-a-la-medida-icon2.jpg` alt="Promocionales-a-la-medida-icon2" (aud:1222)
- `UP/2020/06/Soluciones-Impresas-linea2.jpg` alt="Soluciones-Impresas-linea2" (aud:1223)
- `UP/2020/07/Promocionales-a-la-medida-icon3.jpg` alt="Promocionales-a-la-medida-icon3" (aud:1225)
- `UP/2020/06/Soluciones-Impresas-linea-3-1.jpg` alt="Soluciones-Impresas-linea-3" (aud:1226)

**¿Qué hacemos?** (20 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | Textiles ecológicos | — | `UP/2020/07/Promocionales-a-la-medida-1.jpg` alt="Promocionales-a-la-medida-1" | aud:1229, 1230 |
| 2 | Didácticos | — | `UP/2020/07/Promocionales-a-la-medida-2.jpg` alt="Promocionales-a-la-medida-2" | aud:1231, 1232 |
| 3 | Productos de madera | — | `UP/2020/07/Promocionales-a-la-medida-3.jpg` alt="Promocionales-a-la-medida-3" | aud:1233, 1234 |
| 4 | Textiles impresos a full color | — | `UP/2020/07/Promocionales-a-la-medida-4.jpg` alt="Promocionales-a-la-medida-4" | aud:1235, 1236 |
| 5 | Promocionales en tela no tejida (cambre) | — | `UP/2020/07/Promocionales-a-la-medida-5.jpg` alt="Promocionales-a-la-medida-5" | aud:1237, 1238 |
| 6 | Hechos en papel y agendas | — | `UP/2020/07/Promocionales-a-la-medida-6.jpg` alt="Promocionales-a-la-medida-6" | aud:1239, 1240 |
| 7 | Maletas, morrales y accesorios | — | `UP/2020/07/Promocionales-a-la-medida-7.jpg` alt="Promocionales-a-la-medida-7" | aud:1241, 1242 |
| 8 | Imantados | — | `UP/2020/07/Promocionales-a-la-medida-8.jpg` alt="Promocionales-a-la-medida-8" | aud:1243, 1244 |
| 9 | Empaques especiales | — | `UP/2020/07/Promocionales-a-la-medida-9.jpg` alt="Promocionales-a-la-medida-9" | aud:1245, 1246 |
| 10 | Cuero y manofaturados | — | `UP/2020/07/Promocionales-a-la-medida-10.jpg` alt="Promocionales-a-la-medida-10" | aud:1247, 1248 |
| 11 | Textiles y moda | — | `UP/2020/07/Promocionales-a-la-medida-11.jpg` alt="Promocionales-a-la-medida-11" | aud:1249, 1250 |
| 12 | Anchetas | — | `UP/2020/07/Promocionales-a-la-medida-12.jpg` alt="Promocionales-a-la-medida-12" | aud:1251, 1252 |
| 13 | Agendas | — | `UP/2020/07/Promocionales-a-la-medida-13.jpg` alt="Promocionales-a-la-medida-13" | aud:1253, 1254 |
| 14 | Cosmetiqueras, bolsos y estuches | — | `UP/2020/06/cosmeti.jpg` alt="cosmeti" | aud:1255, 1256 |
| 15 | Gift sets | — | `UP/2020/07/Promocionales-a-la-medida-14.jpg` alt="Promocionales-a-la-medida-14" | aud:1257, 1258 |
| 16 | Hogar y decoración | — | `UP/2020/07/Promocionales-a-la-medida-15.jpg` alt="Promocionales-a-la-medida-15" | aud:1259, 1260 |
| 17 | Ecológicos | — | `UP/2020/07/Promocionales-a-la-medida-16.jpg` alt="Promocionales-a-la-medida-16" | aud:1261, 1262 |
| 18 | Línea escolar | — | `UP/2020/07/Promocionales-a-la-medida-17.jpg` alt="Promocionales-a-la-medida-17" | aud:1263, 1264 |
| 19 | Bisutería | — | `UP/2020/07/Promocionales-a-la-medida-18.jpg` alt="Promocionales-a-la-medida-18" | aud:1265, 1266 |
| 20 | Temporadas | — | `UP/2020/07/Promocionales-a-la-medida-19.jpg` alt="Promocionales-a-la-medida-19" | aud:1267, 1268 |

**Proyectos (galería)** (19 imágenes; 18 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Bolsas | Delantal impreso a full color | `UP/2020/07/delantales-delantal-impreso-a-full-color-min.jpg` | aud:1270, 1271 |
| 2 | (sin título T: en la fuente) | EMPAQUES-ESPECIALES-empaque-madera-min | `UP/2020/07/EMPAQUES-ESPECIALES-empaque-madera-min-1.jpg` | aud:1272 |
| 3 | Tulas | Elaborada en lona con impresión a full color | `UP/2020/07/TULAS-Elaborada-en-lona-con-impresion-a-full-color-min.jpg` | aud:1273, 1274 |
| 4 | Portaretratos | Elaborado en acrílico | `UP/2020/07/PORTARETRATOS-Elaborado-en-acrilico.jpg` | aud:1275, 1276 |
| 5 | Portavasos | portavasos en acero con marcacion laser coca cola | `UP/2020/07/portavasos-en-acero-con-marcacion-laser-coca-cola.jpg` | aud:1277, 1278 |
| 6 | Alcancías eco | Alcancía madera | `UP/2020/07/alcancias-eco-alcancia-madera.jpg` | aud:1279, 1280 |
| 7 | Billeteras | Elaborada en cuero ecológico | `UP/2020/07/billeteras-Elaborada-en-cuero-ecologico-min.jpg` | aud:1281, 1282 |
| 8 | Cojines | COJINES-Cojín-viajero-relleno-de-microperlas-min | `UP/2020/07/COJINES-Coj%C3%ADn-viajero-relleno-de-microperlas-min.jpg` | aud:1283, 1284 |
| 9 | Cuadros decorativos | cuadro madera con mensajes | `UP/2020/07/Cuadros-decorativos-cuadro-madera-con-mensajes-min.jpg` | aud:1285, 1286 |
| 10 | Juegos en papel eco | Set barajas Poker | `UP/2020/07/JUEGOS-EN-PAPEL-ECO-set-barajas-Poker-min.jpg` | aud:1287, 1288 |
| 11 | Marca maletas | Full color 1 cara | `UP/2020/07/marca-maletasl-color-1-cara.jpg` | aud:1289, 1290 |
| 12 | Organizadores | Tula para cosméticos | `UP/2020/07/organizadores-Tula-para-cosmeticos-min.jpg` | aud:1291, 1292 |
| 13 | Bolsa de mercado | bolsas en cambre laminado impresa a full color | `UP/2020/07/Bolsa-de-mercado-bolsas-en-cambre-laminado-impresa-a-full-color-min.jpg` | aud:1293, 1294 |
| 14 | Cartucheras | Elaborada en Clear para set de viaje | `UP/2020/07/CARTUCHERAS-Elaborada-en-Clear-para-set-de-viaje-min.jpg` | aud:1295, 1296 |
| 15 | Cosmetiqueras | Elaborada en clear con impresión en tela | `UP/2020/07/cosmetiqueras-elaborada-en-clear-con-impresion-en-tela-min.jpg` | aud:1297, 1298 |
| 16 | Individuales de mesa | Set individuales plásticos x2 o x4 | `UP/2020/07/Individuales-de-mesa-set-individuales-plasticos-x2-o-x4-min.jpg` | aud:1299, 1300 |
| 17 | Loncheras | loncheras rectangle-lunch bag-min | `UP/2020/07/loncheras-rectangle-lunch-bag-min.jpg` | aud:1301, 1302 |
| 18 | Neceser | neceser ideal para llevar cosmeticos | `UP/2020/07/neceser-ideal-para-llevar-cosmeticos.jpg` | aud:1303, 1304 |
| 19 | Peluches | Replica de vaca | `UP/2020/07/peluches-replica-de-Vaca.jpg` | aud:1305, 1306 |

**Imágenes disponibles**

- Apéndice B de la auditoría: 53 URLs asociadas a la página (43 fotos, 2 hero/banner, 8 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 94 entradas con `sourcePage: "promos-gifts-a-la-medida"` (7 de calidad "alta"; 0 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - Marcas de terceros visibles según el manifest (`clientBrand`): Avianca, Buchanan's, Centrum, Coca-Cola, Johnnie Walker — NO son clientes confirmados (ver §4).
- En `public/heroes/img/`: ninguna imagen de esta línea → **PENDIENTE** fotos en buena resolución.

### 2.8 Soluciones sostenibles

| Campo | Valor | Cita |
|---|---|---|
| Nombre exacto (home) | "Soluciones sostenibles" | aud:238 |
| URL actual | `https://www.imagenesgraficas.com/index.php/soluciones-sostenibles/` | aud:30, aud:239 |
| Icono en home | `icon-sostenibles-vacio.png` (hover "lleno": `icon-sostenibles-lleno.png`) | aud:58 |
| Resumen de la auditoría | **Soluciones Sostenibles**: 4 definiciones (Orgánico, Sostenible renovable y rápido, Reciclable, Sostenible); 12 "qué hacemos"; 12 proyectos; cifra de bolsas reutilizables. | aud:84 |
| CTAs | Ninguno de cotización (aud:76). | aud:76 |
| Captura del sitio actual | `docs/research/screenshots-sitio-actual/soluciones-sostenibles-desktop-1440.jpg` | — |

**Claims / diferenciales de cabecera**

Textos (orden de aparición, literal):
- "Productos en materiales ecofriendly" (aud:1314)
- "Logramos impactar con grandes productos garantizando la vida de generaciones futuras." (aud:1323)
- "Orgánico" (aud:1327)
- "Tips" (aud:1328)
- "Productos hechos de tal manera que reponen y mantienen la fertilidad del suelo, construyendo una agricultura biológicamente diversa, sin tóxicos, fertilizantes químicos o pesticidas." (aud:1329)
- "Sostenible, renovable y rápido" (aud:1331)
- "Materiales que son fáciles y económicos de reemplazar con el fin de mantener una cadena de suministro estable y evitar el agotamiento de los recursos naturales." (aud:1332)
- "Reciclable" (aud:1334)
- "Cualquier material que haya tenido un uso y se reutilice en lugar de desecharse." (aud:1335)
- "Sostenible" (aud:1337)
- "Los recursos sostenibles se reponen naturalmente al mismo ritmo que se consumen, incluidos productos hechos de bambú, algodón o maíz." (aud:1338)

Imágenes de cabecera / bloque inicial:
- `UP/2020/06/Soluciones-Sostenibles-slider-1.jpg` (fondo CSS .fl-slide-bg-photo) (aud:1311)
- `UP/2020/08/Soluciones-Sostenibles-slider-movil.jpg` alt="" (aud:1312)
- `UP/2020/06/fondo-arriba-1.jpg` (fondo CSS .fl-row-content-wrap) (aud:1313)
- `UP/2020/06/Soluciones-Sostenibles-bambu-150x150.png` alt="Soluciones-Sostenibles-bambu" (aud:1315)
- `UP/2020/06/Soluciones-Sostenibles-madera-150x150.png` alt="Soluciones-Sostenibles-madera" (aud:1316)
- `UP/2020/06/Soluciones-Sostenibles-plasticos-150x150.png` alt="Soluciones-Sostenibles-plasticos" (aud:1317)
- `UP/2020/06/botellas-150x150.png` alt="botellas" (aud:1318)
- `UP/2020/06/Soluciones-Sostenibles-bolsas-150x150.png` alt="Soluciones-Sostenibles-bolsas" (aud:1319)
- `UP/2020/06/Soluciones-Sostenibles-carton-150x150.png` alt="Soluciones-Sostenibles-carton" (aud:1320)
- `UP/2020/06/Soluciones-Sostenibles-papel-150x150.png` alt="Soluciones-Sostenibles-papel" (aud:1321)
- `UP/2020/01/comillas-blancas.png` alt="comillas-blancas" (aud:1322)
- `UP/2020/01/comillas-blancas-2.png` alt="comillas-blancas-2" (aud:1324)
- `UP/2020/06/fondo-abajo.jpg` (fondo CSS .fl-row-content-wrap) (aud:1325)
- `UP/2020/06/Soluciones-Sostenibles-1-150x150.jpg` alt="Soluciones-Sostenibles-1" (aud:1326)
- `UP/2020/06/Soluciones-Sostenibles-2-150x150.jpg` alt="Soluciones-Sostenibles-2" (aud:1330)
- `UP/2020/06/Soluciones-Sostenibles-3-150x150.jpg` alt="Soluciones-Sostenibles-3" (aud:1333)
- `UP/2020/06/Soluciones-Sostenibles-4.jpg` alt="Soluciones-Sostenibles-4" (aud:1336)

**¿Qué hacemos?** (12 elementos)

| # | Título literal | Descripción literal | Imagen (archivo + alt) | Cita |
|---|---|---|---|---|
| 1 | POP ambientalmente | Publicidad con sentido, promoviendo una mayor duración a través de la reutilización. | `UP/2020/07/Soluciones-Sostenibles-5.jpg` alt="POP ambientalmente" | aud:1340, 1341, 1342 |
| 2 | Eco cartón | Por ser un material reciclado y reciclable, nos brinda la posibilidad de generar productos de muy bajo impacto ambiental. | `UP/2020/07/Soluciones-Sostenibles-7.jpg` alt="Eco cartón" | aud:1343, 1344, 1345 |
| 3 | Reutilizables | Elementos que a través del uso diario evitan el consumo de productos desechables. | `UP/2020/07/Soluciones-Sostenibles-8.jpg` alt="Reutilizables" | aud:1346, 1347, 1348 |
| 4 | Germinables | Productos que germinan y se convierten en plantas, reemplazando elementos que se convierten en basura por árboles y plantas vivas. | `UP/2020/06/Soluciones-Sostenibles-6.jpg` alt="Germinables" | aud:1349, 1350, 1351 |
| 5 | Reciclables | Papel, plástico, metales y vidrios disminuyen en más del 50% el gasto de energía en su producción. | `UP/2020/06/Soluciones-Sostenibles-9.jpg` alt="Reciclables" | aud:1352, 1353, 1354 |
| 6 | Bambú | Hacemos uso del bambú, una planta de rápido crecimiento que genera más oxígeno que los árboles, convirtiéndola en uno de los más importantes recursos versátiles. | `UP/2020/06/Soluciones-Sostenibles-10.jpg` alt="Bambú" | aud:1355, 1356, 1357 |
| 7 | Maíz plástico | Utilizamos plástico hecho de resina de maíz (ácido poliláctico), el cual reduce las dependencias en petróleo mientras disminuye la contaminación durante la fabricación. | `UP/2020/06/Soluciones-Sostenibles-11.jpg` alt="Maíz plástico" | aud:1358, 1359, 1360 |
| 8 | Productos en papel eco | Elaborados con papeles ambientalmente amigables con sellos ambientales. | `UP/2020/07/Soluciones-Sostenibles-12.jpg` alt="Productos en papel eco" | aud:1361, 1362, 1363 |
| 9 | Empaques ecológicos | Bolsas, cajas, etiquetas y mucho más. | `UP/2020/07/Soluciones-Sostenibles-13.jpg` alt="Empaques ecológicos" | aud:1364, 1365, 1366 |
| 10 | Textiles ecológicos | Productos elaborados con telas ambientalmente amigables como yute, telas y lonas orgánicas. | `UP/2020/06/Soluciones-Sostenibles-14.jpg` alt="Textiles ecológicos" | aud:1367, 1368, 1369 |
| 11 | Bolsas reutilizables | Con nosotros puedes evitar 6 bolsas plásticas por semana, 24 al mes, 288 al año Y 22.776 bolsas plásticas durante una vida promedio. | `UP/2020/07/Soluciones-Sostenibles-15.jpg` alt="Bolsas reutilizables" | aud:1370, 1371, 1372 |
| 12 | Promocionales eco friendly | Su marca en productos con conciencia ambiental. | `UP/2020/07/Soluciones-Sostenibles-16.jpg` alt="Promocionales eco friendly" | aud:1373, 1374, 1375 |

**Proyectos (galería)** (12 imágenes; 12 con título)

| # | Título del proyecto (T:) | Alt de la imagen | Archivo | Cita |
|---|---|---|---|---|
| 1 | Displays exhibidores eco | Display exhibición 2 caras | `UP/2020/07/2A-2.jpg` | aud:1377, 1378 |
| 2 | Stands gran formato eco | Arcos especiales | `UP/2020/07/9-5.jpg` | aud:1379, 1380 |
| 3 | Termos y botellas eco | Mug en fibra de maiz | `UP/2020/07/10A-2.jpg` | aud:1381, 1382 |
| 4 | Vajillas eco | Vajillas en material ecológico | `UP/2020/07/12B-1.jpg` | aud:1383, 1384 |
| 5 | Decoración de vitrinas eco | Vitrinas decoradas con la resistencia del cartón panal de abeja | `UP/2020/07/1-4.jpg` | aud:1385, 1386 |
| 6 | Mobiliario eco | Juego de mesa y sillas en Eco cartón | `UP/2020/07/4-5.jpg` | aud:1387, 1388 |
| 7 | Productos impresos eco | Impresos con tintas eco a base de soya | `UP/2020/07/6-5.jpg` | aud:1389, 1390 |
| 8 | Regalos plantables | 8A | `UP/2020/07/8A-4.jpg` | aud:1391, 1392 |
| 9 | Loncheras eco | Lonchera elaborada en fibra de bamboo 1 | `UP/2020/07/3B-1.jpg` | aud:1393, 1394 |
| 10 | Portavasos | Portavasos en madera | `UP/2020/07/5-4.jpg` | aud:1395, 1396 |
| 11 | Productos reutilizables | Set de pitillos | `UP/2020/07/7-3.jpg` | aud:1397, 1398 |
| 12 | Tropezones eco | Elaborados en cartón panal de abeja | `UP/2020/07/11-4.jpg` | aud:1399, 1400 |

**Texto de cierre**

- [imagen] `UP/2020/06/eco.png` alt="eco" (aud:1401)
- "Pequeñas y grandes empresas, todos podemos tomar medidas para minimizar nuestro impacto en el medio ambiente." (aud:1402)
- "La compra de productos ecológicos le proporciona a su organización una forma tangible de disminuir los impactos negativos en la calidad del aire, la pureza del agua, y ayudar con la preservación de la tierra." (aud:1403)

**Imágenes disponibles**

- Apéndice B de la auditoría: 42 URLs asociadas a la página (36 fotos, 4 hero/banner, 2 iconos/decorativos) (aud:1839 y ss.).
- Manifest: 41 entradas con `sourcePage: "soluciones-sostenibles"` (4 de calidad "alta"; 3 `heroCandidate`). El manifest asigna cada imagen a una sola página, por eso los conteos no cuadran con el Apéndice B.
  - heroCandidate: `UP/2020/07/2F.jpg` 1600x1200 — "Mobiliario y estantería de exhibición en librería/tienda" (man:2786)
  - heroCandidate: `UP/2020/07/9B-2.jpg` 4000x3000 — "Stand de feria con torre vertical en pabellón de exposiciones" (man:3956)
  - heroCandidate: `UP/2020/07/9C.jpg` 2048x1536 — "Stand en feria con arco de entrada y mobiliario" (man:3995)
  - Marcas de terceros visibles según el manifest (`clientBrand`): Coca-Cola — NO son clientes confirmados (ver §4).
- En `public/heroes/img/` (correspondencia **inferida** por nombre, dimensiones/proporción y revisión visual [Nota analista]; NO documentada en la fuente):

| Archivo local | Original probable | Descripción en manifest | Aparece en Apéndice A |
|---|---|---|---|
| `mobiliario-tienda.jpg (+ -duo)` | `UP/2020/07/2F.jpg` (1600x1200, calidad alta) | "Mobiliario y estantería de exhibición en librería/tienda" (man:2786) | — (solo en manifest; no listada en el Apéndice A) |
| `stand-torre.jpg (+ -duo)` | `UP/2020/07/9B-2.jpg` (4000x3000, calidad alta) | "Stand de feria con torre vertical en pabellón de exposiciones" (man:3956) | — (solo en manifest; no listada en el Apéndice A) |
| `stand-arco-carton.jpg (+ -duo)` | `UP/2020/07/9C.jpg` (2048x1536, calidad alta) | "Stand en feria con arco de entrada y mobiliario" (man:3995) | — (solo en manifest; no listada en el Apéndice A) |
| `arco-punto-de-venta.jpg (+ -duo)` | `UP/2020/07/9-5.jpg` (1000x1388, calidad media) | "Arco de entrada Coca-Cola en punto de venta" (man:3852) | aud:1379-1380 |
| `exhibidor-carton-supermercado.jpg (+ -duo)` | `UP/2020/07/2A-2.jpg` (1000x1388, calidad media) | "Exhibidor de cartón para plantas en supermercado" (man:2682) | aud:1377-1378 |

**Discrepancias de conteo (resumen aud:77-84 vs. Apéndice A)** [Nota analista: conteo de encabezados `##`/`T:` del Apéndice A]:

| Línea | Resumen dice | Apéndice A contiene |
|---|---|---|
| Agencia Creativa | "17 servicios" (aud:77) | 18 H2 (3 en "¿Qué hacemos?" + 15 en "¿Cómo lo hacemos?") |
| Visibilidad de Marca | "12 \"cómo lo hacemos\"; ... 12 proyectos" (aud:79) | 15 H2 en "¿Cómo lo hacemos?"; 13 proyectos |
| Agencia BTL | "20 \"cómo lo hacemos\"" (aud:80) | 21 H2; "Experiencias interactivas y sensoriales" aparece en ambas listas con textos distintos (aud:852, aud:895) |
| Promos + Gifts Importados | "~30 categorías" (aud:81) | 29 categorías, con casi-duplicados: "Cosmetiqueras, bolso y estuches" / "Cosmetiqueras, bolsos y estuches" (aud:989, aud:1019) y "Gadgets" / "Gadgets, música y tecnología" (aud:997, aud:1017) |
| Promos + Gifts en Stock | "~25 categorías; ~30 proyectos" (aud:82) | 24 categorías; 22 proyectos |
| Promos + Gifts a la Medida | "16 proyectos" (aud:83) | 19 imágenes (18 con título) |

Otros defectos de contenido por línea: en Agencia Creativa el proyecto "Diseño event marketing" usa la imagen `diseno-paginas-web-paginas-corporativas.jpg` con alt "Páginas corporativas" (aud:536-537); en Gifts en Stock varias categorías reutilizan imágenes de otra categoría (p. ej. "Stickers" con `regrego.jpg`, "Wearables" con `musica.jpg`, "Juegos de mesa" con `infantiles.jpg`) (aud:1117-1136); en Agencia BTL la imagen de "Experiencias virtuales" es `Soluciones-Impresas-9.jpg` (aud:854).

---

## 3. Trayectoria y cifras

| # | Cifra literal | Página | Cita | Estado / nota |
|---|---|---|---|---|
| 1 | "Hemos transformado ideas brillantes en productos impactantes desde 1989." | Nosotros | aud:333 | **CONFLICTO**: "fundación 1989 según el sitio; otros directorios dan 1990/1999" (aud:148); EMIS "constituida 24-11-1999", techbehemoths "1990" (aud:207). El logo Imagraphic dice "since 1989" (man:17). |
| 2 | "Compartimos algunos casos exitosos, producidas a empresas que por mas de 3º años han confiado en nosotros. Estos son reflejo del trabajo de nuestro gran equipo de trabajo y la confianza de nuestros clientes." | Casos de éxito | aud:1410 | **Ambiguo**: "3º años" (¿30?) marcado como errata (aud:88, aud:199). |
| 3 | "Somos más de 280 colaboradores comprometidos" | Nosotros | aud:338 | **CONFLICTO** con aud:358 (200) y con EMIS "187 empleados (2023)" (aud:207). Ver aud:149, aud:198. |
| 4 | "Más de 280 personas expertas en shopper marketing." | Visibilidad de marca | aud:743 | Igual que la anterior (280). |
| 5 | "Generamos empleo para más de 200 personas." | Nosotros | aud:358 | **CONFLICTO** 200 vs 280. |
| 6 | "460,000 PLIEGOS DIARIOS DE IMPRESIÓN" | Nosotros | aud:342 | [Nota analista] posible inconsistencia con "100 mil pliegos por hora" (aud:587): 100.000/h no cuadra con 460.000/día. Validar. |
| 7 | "60 IMPRESIONES X MINUTO" | Nosotros | aud:344 | Sin unidad de máquina/proceso. Validar. |
| 8 | "1,500 CLIENTES FELICES" | Nosotros | aud:346 | Sin fuente ni fecha. |
| 9 | "Nuestra planta de producción funciona 24/7." | Nosotros | aud:337 |  |
| 10 | "6500 m2 de planta de producción." | Visibilidad de marca | aud:690 | También "gran planta de 6500 m2 de producción" (aud:734). |
| 11 | "Más de 28 cuerpos de impresión Alemanes Heilderberg respaldan nuestra capacidad." | Soluciones impresas | aud:584 | "Heilderberg" es errata de Heidelberg (aud:151, aud:199). En el resumen: "28 cuerpos Heidelberg" (aud:78). |
| 12 | "Con alta tecnología imprimimos más de 100 mil pliegos por hora, con impresión más amigable con el planeta." | Soluciones impresas | aud:587 | Ver nota de 460.000 diarios. |
| 13 | "Impresión de telas en rollo o piezas independientes. Desde 1 unidad hasta producciones masivas de más de 1000 unidades." | Soluciones impresas | aud:596 |  |
| 14 | "Tecnología UV para imprimir materiales de hasta 10 cm. De espesor con calidad fotográﬁca." | Soluciones impresas | aud:608 |  |
| 15 | "El 67% de nuestros colaboradores son mujeres." | Nosotros | aud:360 | Sin fecha. |
| 16 | "Trabajamos con 43 madres cabeza de hogar." | Nosotros | aud:362 | Sin fecha. |
| 17 | "Integramos a nuestro equipo a personas sordas." | Nosotros | aud:364 |  |
| 18 | "En Imágenes Gráficas vemos a las personas a través de las diferencias para reconocer sus habilidades. Por ello, desde hace diez años trabajamos de la mano con Comfandi, quienes a través del «Pacto de Productividad» nos conectan con personas sordas que cuentan con el perfil que buscamos para nuestro equipo laboral." | Nosotros | aud:380 | "desde hace diez años" sin año base → **PENDIENTE** año de inicio con Comfandi. |
| 19 | "Ofrecemos créditos educativos con 0% de interés para nuestros colaboradores." | Nosotros | aud:392 |  |
| 20 | "Equipo BTL con más de 20 años de experiencias apoyados de una agencia creativa estratégica." | Agencia BTL | aud:829 | Sin año base. |
| 21 | "Préstamos a nuestros clientes un servicio 360° que incluye toda la logística de transporte, ensamble e instalación de los muebles y exhibiciones en el punto de venta a nivel nacional. Experiencia exportadora de mas de 15 años." | Visibilidad de marca | aud:777 | Contiene erratas "Préstamos" (por "Prestamos") y "mas" (aud:199). |
| 22 | "Visuales y muestras en 24 horas." | Promos + Gifts a la medida | aud:1211 |  |
| 23 | "LA ACCIÓN: Desarrollamos los modelos, moldes y realizamos producción de mas de 100 mil unidades de estuches para Colombia, Chile y Argentina." | Casos de éxito (Dettol) | aud:1415 | Año del proyecto no indicado → **PENDIENTE**. |
| 24 | "RESULTADOS: Se incrementaron las ventas de Dettol en mas del 300% y se convirtió en el proyecto mas exitoso de la región en el año de ejecución." | Casos de éxito (Dettol) | aud:1416 | "en el año de ejecución" sin año. |
| 25 | "Con nosotros puedes evitar 6 bolsas plásticas por semana, 24 al mes, 288 al año Y 22.776 bolsas plásticas durante una vida promedio." | Soluciones sostenibles | aud:1372 | Sin fuente del cálculo. |
| 26 | "Papel, plástico, metales y vidrios disminuyen en más del 50% el gasto de energía en su producción." | Soluciones sostenibles | aud:1354 | Dato genérico sin fuente. |
| 27 | "Hoy entregamos nuestros productos en los principales países de América con atención comercial personalizada. Contamos con presencia en las principales ciudades de Colombia y oficina propia en Miami, Estados Unidos." | Home | aud:254 | No lista países → **PENDIENTE**. Único listado de países: Colombia, Chile y Argentina en el caso Dettol (aud:1415). |
| 28 | "La Corporación Calidad otorgó en diciembre del 2018 el «Premio Nacional a la Excelencia y la Innovación» (PNEIG) a Imágenes Gráficas BIC S.A.S. en la categoría «Organización Manufacturera o Industrial Mediana». El reconocimiento destacó la alta calidad de gestión e innovación, fortalecimiento de la productividad, calidad y competitividad que se ha logrado construir en los últimos años. Además, fuimos premiados por demostrar prácticas ejemplares en todas las áreas, demostrando excelentes resultados y niveles superiores de competitividad que se equiparan al nivel de organizaciones de clase mundial." | Nosotros (Reconocimientos) | aud:399 | Premio de diciembre de 2018. Encabezado dice "Premio NEIG versión 2018" (aud:398) vs "PNEIG" en el texto: inconsistencia de sigla. |
| 29 | "En diciembre de 2018 La Gobernación del Valle del Cauca, la Secretaría de Desarrollo Social y Participación y la Fundación Carvajal; reconocieron a Imágenes Gráficas por su aporte a la inclusión laboral de personas en situación de discapacidad. Este reconocimiento fue entregado por la Gobernadora del Valle del Cauca, Dilian Francisca Toro, durante la conmemoración del día internacional de los derechos de las personas con discapacidad." | Nosotros (Reconocimientos) | aud:401 | Diciembre de 2018. |

Cifras de terceros dentro del blog (datos de mercado antiguos, no de IG):

- "En los últimos años en Colombia, el BTL ha logrado ocupar el primer lugar en cuanto a inversión publicitaria alcanzando los $1.29 billones de pesos." (aud:261)
- "En Colombia este tipo de estrategias han venido creciendo a un ritmo de 6% promedio a tal punto que según el estudio piloto de Asomedios hoy es el medio de mayor inversión publicitaria con un billón doscientos noventa y cuatro mil millones. Esta por encima de la televisión, radio y demás medios tradicionales. Con cifras de los miembros de la Asociación de BTL que señalan que al año mas de 1500 personas directamente y mas de 11.000 indirectos. Su participación dentro de la torta del BTL es del 40% lo cual es sin duda una agremiación representativa del BTL en nuestro país. De igual manera el BTL es hoy líder en la región latinoamericana no solamente en premios sino en exportación de estrategias y colonización." (aud:1701)
- "Y es que acorde con la revista P&M, la inversión publicitaria en el país en cuanto a publicidad exterior pasó de $181.973 millones en 2017 a $184.168 millones en 2018." (aud:1703)
- "Según el estudio Homescan Canasta Nielsen y datos del Path To Purchase Institute, alrededor del 70% de las decisiones de compra se toman en el punto de venta. Es decir, no importa que hayamos realizado inversiones monumentales en el comercial de TV y en el plan de marketing online, pero si no contamos con una presencia sólida en esos puntos en donde el comprador puede adquirir nuestro producto, todo ese esfuerzo económico se puede derribar en el acertadamente llamado “Momento de la Verdad” (ó MOT, por sus siglas en inglés) simplemente porque el packaging de nuestra competencia es más bonito, por ejemplo. Ya lo dice en términos muy sencillos Fernando Anzures, experto mexicano en Shopper Marketing y ex Director de Coca-Cola Company en Colombia: “En el PDV, lo que no se ve, no se vende”." (aud:1777)
- "Las grandes batallas del mercadeo se juegan en el lineal de las categorías, más en un país en el que se lanzan en promedio 33 productos cada día (Kantar Worldpanel, 2014). Directores de marketing, gerentes de marca, no descuiden sus estrategias de P.O.P., nunca estarán más cerca de activar el botón de compra de sus consumidores." (aud:1781)
- "Según el portal thepaperworker.com, una tercera parte de las decisiones de compra se toman con base en el packaging del producto." (aud:1814)

Otras cifras/fechas: Copyright "2019" desactualizado (aud:125); testimonios de 2015 (Expoartesano) y estadísticas BTL 2018 (aud:197). La home no tiene sección de cifras (aud:67). Fuente externa (no del sitio): "EMIS indica constituida 24-11-1999 con 187 empleados (2023); techbehemoths indica 1990" (aud:207).

---

## 4. Clientes

No existe sección de logos de clientes; el shortcode `[logoshowcase]` de `/index.php/prueba/` no se renderiza (aud:41, aud:67, aud:173, aud:205). Aviso del footer: "Las marcas mostradas solo tienen fines ilustrativos." (aud:119).

| Nombre | Evidencia en el sitio | Imagen | Cita | Estado |
|---|---|---|---|---|
| Fundación Valle del Lili | Logo + testimonio en home | `UP/2020/03/logo-fundacion-valle-del-lili.jpg` (135x135, calidad baja, man:95) | aud:277-279, aud:67 | Cliente con testimonio |
| Future | Logo + testimonio ("Jefe de compras") | `UP/2024/01/futupro.jpg` | aud:280-283, aud:67 | **CONFLICTO**: el manifest describe `futupro.jpg` como "Producto promocional de catálogo: futupro (fondo blanco)" (man:8389), no como logo; nombre "Future" vs archivo "futupro" → **PENDIENTE** nombre exacto |
| Postobón (Postobón S.A.) | Logo + testimonio ("Director Postobon S.A."), Expoartesano 2015 | `UP/2019/06/imagenes_graficas_postobon.jpg` (193x185, baja, man:30) | aud:284-286 | Cliente con testimonio (2015) |
| Coomeva | Logo + testimonio; además fotos de proyecto con marca Coomeva en el manifest ("Diseño de ambiente comercial: punto de atención al cliente Coomeva"; "Piezas gráficas Coomeva con fotografías") | `UP/2019/06/imagenes_graficas_coomeva.jpg` (193x185, baja, man:4) | aud:287-289, man:5619, man:5827 | Cliente con testimonio |
| Dettol | Único caso de éxito | `UP/2020/08/dettol.png` (186x237, baja, man:6335) | aud:1411-1416 | Cliente con caso |
| Honda | Solo alt de galería: "Lanzamiento honda", "Lanzamiento honda actividad", "Lanzamiento honda decoración" | No localizada en Apéndice A/B | aud:173 | NO VERIFICADO |
| Jumbo, Metro, La 14, Olímpica | Lugares de pauta de Impactrafic, "no clientes" | — | aud:715, aud:173 | No son clientes |
| Comfandi | Aliado del programa de inclusión ("Pacto de Productividad") | — | aud:380-382 | Aliado, no cliente |
| Corporación Calidad; Gobernación del Valle del Cauca; Secretaría de Desarrollo Social y Participación; Fundación Carvajal | Otorgantes de reconocimientos | — | aud:399, aud:401 | No son clientes |

Marcas de terceros visibles en fotos o alts (NO confirmadas como clientes; el sitio dice que son ilustrativas, aud:119):

- **Absolut**: 1 foto(s) en promos-gifts-importados — man:3604
- **Avianca**: 1 foto(s) en promos-gifts-a-la-medida — man:5905
- **Bacardi**: 1 foto(s) en promos-gifts-importados — man:3682
- **Baileys**: 1 foto(s) en promos-gifts-importados — man:3552
- **Buchanan's**: 1 foto(s) en promos-gifts-a-la-medida — man:4124
- **Centrum**: 1 foto(s) en promos-gifts-a-la-medida — man:4033
- **Coca-Cola**: 15 foto(s) en agencia-creativa, promos-gifts-a-la-medida, promos-gifts-en-stock, promos-gifts-importados, soluciones-impresas, soluciones-sostenibles — man:2798, man:3279, man:3344, man:3513 (+11 más)
- **Coomeva**: 2 foto(s) en agencia-creativa — man:5619, man:5827
- **Dettol**: 3 foto(s) en casos-de-exito — man:6256, man:6269, man:6282
- **Hidraplus**: 1 foto(s) en agencia-creativa — man:5658
- **Jameson**: 1 foto(s) en promos-gifts-importados — man:3669
- **Johnnie Walker**: 1 foto(s) en promos-gifts-a-la-medida — man:4085
- **Johnson's**: 1 foto(s) en agencia-creativa — man:5645
- **Kinder**: 4 foto(s) en agencia-creativa, visibilidad-de-marca — man:1290, man:3903, man:5762, man:5788
- **Neutrogena**: 2 foto(s) en agencia-creativa, visibilidad-de-marca — man:3864, man:5775
- **Oreo**: 2 foto(s) en soluciones-impresas, visibilidad-de-marca — man:3578, man:3968
- **Trident/Halls**: 1 foto(s) en visibilidad-de-marca — man:3526
- **Woolite**: 1 foto(s) en agencia-creativa — man:5801
- **Yodora**: 2 foto(s) en agencia-creativa — man:5723, man:5814
- En alts del Apéndice A: "Punta de gondola empotrable con sistema de iluminación Neutrogena" (aud:807), "Exhibidor trident para puntos de pago" (aud:815), "portavasos en acero con marcacion laser coca cola" (aud:1277).
- [Nota analista, revisión visual] En `public/heroes/img/` se ven marcas de terceros: Coca-Cola (`arco-punto-de-venta*.jpg`), Kinder (`cutout-exhibidor-isla.webp`, `producto-exhibidor-carton-k.jpg`), Johnson & Johnson / Carefree / Johnson's (`cutout-exhibidor-madera.webp`, `cutout-exhibidor-piso.webp`), Colombina (`cutout-exhibidor-temporada.webp`), Oreo (`exhibicion-supermercado*.jpg`), Colgate (`producto-exhibidores-piso-trio.jpg`), Neutrogena (`producto-punta-gondola.jpg`). Usarlas como "clientes" requiere autorización → **PENDIENTE**.

---

## 5. Testimonios

Carrusel "Lo que dicen" / "nuestros Clientes" en la home (aud:275-276), módulo `pp-testimonials`, 4 slides (aud:65). Ningún testimonio tiene nombre propio de la persona (aud:170).

| # | Texto literal completo | Autor / cargo (literal) | Empresa | Logo | Cita |
|---|---|---|---|---|---|
| 1 | "Imágenes Gráficas, realizaron un trabajo impecable, quedó espectacular. Increíble cómo quedó todo, mil gracias de verdad." | Sin nombre ni cargo (aud:166) | "Fundación Valle del Lili" | `UP/2020/03/logo-fundacion-valle-del-lili.jpg` | aud:277-279 |
| 2 | "Quiero que le des mi más sincero agradecimiento a todo el equipo de Imágenes Gráficas por el apoyo que nos dieron con nuestras producciones, se hizo en tiempo record y realmente estamos muy satisfechos con los productos, en especial las cajas de presentación que han sido un éxito." | "Jefe de compras" (sin nombre) | "Future" | `UP/2024/01/futupro.jpg` (ver CONFLICTO §4) | aud:280-283 |
| 3 | "En nombre de Postobón S.A, escribo para expresar mi agradecimiento por el compromiso y esfuerzo de Imágenes Gráficas BIC S.A.S. Logramos cumplir el compromiso adquirido con Expoartesano 2015 y alcanzar nuestros objetivos de marca. Para nosotros es muy importante saber que contamos con un proveedor que también es un socio estratégico." | "Director Postobon S.A." (sin nombre; "Postobon" sin tilde) | Postobón S.A. | `UP/2019/06/imagenes_graficas_postobon.jpg` | aud:284-286 |
| 4 | "Desde la unidad de Gestión del Cambio, queremos agradecer a Imágenes Gráficas por todo el apoyo brindado en las últimas semanas. El tiempo de respuesta ha sido oportuno y han cumplido con la calidad que los caracteriza. Esperamos seguir contando con ustedes como nuestro aliado, gracias." | "Director corporativo de desarrollo organizacional Coomeva." (sin nombre) | Coomeva | `UP/2019/06/imagenes_graficas_coomeva.jpg` | aud:287-289 |

**Duplicados**: los 4 encabezados de autor se repiten en el DOM (aud:290-293) y luego aparecen "Testimonial Slide 1" a "Testimonial Slide 4" (aud:294-297): es la duplicación del carrusel, no testimonios adicionales. Los mismos 4 textos están replicados en el banco de copy (aud:166-169), con texto idéntico. Total de testimonios distintos: **4**.

Antigüedad: el de Postobón menciona "Expoartesano 2015" (aud:285); el resto no tiene fecha → **PENDIENTE** fechas y permisos de uso.

Citas que NO son testimonios de clientes:
- Gerente: "«Para nosotros es muy importante brindarles calidad de vida y una estabilidad laboral, hacerles sentir que son esenciales no solo para Imágenes Gráficas sino también para nuestra ciudad y el mundo entero.»Fernando Alomía Gerente Imágenes Gráficas" (aud:383)
- Gerente: "«Imágenes Gráficas no solo es responsable por lo que pasa entre sus cuatro paredes, sino también por lo que pasa en la ciudad, Colombia y el mundo entero.»Fernando Alomía Gerente Imágenes Gráficas" (aud:395)
- Steve Jobs (Agencia Creativa): "El diseño no es solo como se ve y se siente, el diseño es cómo funciona." (aud:436) / "- Steve Jobs -" (aud:437)
- En posts del blog: frase de Benjamin Franklin (aud:1741) y de Fernando Anzures (aud:1777).

---

## 6. Casos de éxito

Página `/index.php/casos-de-exito/` (mod 2020-08-03, aud:31). "No hay casos individuales con URL propia" (aud:90).

- Título de sección: "Casos de éxito" (aud:1409); fondo `UP/2020/07/exito-1.jpg` (aud:1408), que el manifest describe como "Foto grupal del equipo de Imágenes Gráficas en oficina" (heroCandidate, man:5841).
- Intro: "Compartimos algunos casos exitosos, producidas a empresas que por mas de 3º años han confiado en nosotros. Estos son reflejo del trabajo de nuestro gran equipo de trabajo y la confianza de nuestros clientes." (aud:1410)

| Campo | Literal | Cita |
|---|---|---|
| Cliente | Dettol (logo `UP/2020/08/dettol.png`, alt "dettol") | aud:1411 |
| PROYECTO | "Estuches para gel antibacterial" | aud:1412-1413 |
| EL RETO | "EL RETO: Desarrollar un porta gel adaptable al empaque del producto que logre impulsar e incrementar las ventas del producto." | aud:1414 |
| LA ACCIÓN | "LA ACCIÓN: Desarrollamos los modelos, moldes y realizamos producción de mas de 100 mil unidades de estuches para Colombia, Chile y Argentina." | aud:1415 |
| RESULTADOS | "RESULTADOS: Se incrementaron las ventas de Dettol en mas del 300% y se convirtió en el proyecto mas exitoso de la región en el año de ejecución." | aud:1416 |
| Imágenes | `UP/2020/08/detto-1.jpg` … `detto-6.jpg`, todas con alt vacío (558x558, calidad media según manifest; detto-1/2/3 con "marca visible: Dettol") | aud:1417-1422, man:6257 |
| Año / duración / equipo / testimonio del cliente | No aparecen | **PENDIENTE** |

En la home hay un banner de casos de éxito sin texto ni enlace visible: `UP/2020/07/banner-casos-de-exito.jpg` (móvil `UP/2020/08/slider-4-movil.jpg`) (aud:60, aud:246-247). Las galerías "Proyectos" de cada línea (§2) son fotos con título, **no** casos documentados (sin reto/acción/resultado).

**Total de casos de éxito documentados: 1 (Dettol).**

---

## 7. Sostenibilidad y BIC

### 7.1 Documentos descargables (página Nosotros)

| Rótulo literal | Enlace (UP/ = …/wp-content/uploads/) | Cita | Estado |
|---|---|---|---|
| "CODIGO DE ETICA" | `UP/2024/05/6.2-FO-GH-035-CODIGO-DE-ETICA-IMAGENES-GRAFICAS-BIC-S.A.S.-.docx.pdf` | aud:308-309 | OK (contenido del PDF no leído) |
| "Reporte de Gestión BIC 2020" | `UP/2024/01/Informe-Sostenibilidad-2020.pdf` | aud:311-312 | OK (contenido no leído) |
| "Reporte de Gestión BIC 2021" | `SITE/REPORTE2021.pdf` | aud:314-315 | **404** (aud:190) → PENDIENTE archivo |
| "Reporte de Gestión BIC 2022" | `UP/2023/05/Informe-2023_IG.pdf` | aud:317-318 | **CONFLICTO**: el rótulo dice 2022 y el archivo se llama "Informe-2023_IG.pdf" (subido 2023/05) |
| "Reporte de Gestión BIC 2023" | `UP/2024/05/Informe-Gestion-BIC-2023.pdf` | aud:320-321 | OK (contenido no leído) |
| "Reporte de Gestión BIC 2024" | `UP/2025/06/informe-de-sostenibilidad-2024.pdf` | aud:323-324 | Rótulo "Reporte de Gestión BIC" pero archivo "informe-de-sostenibilidad" |
| "INFORME DE GESTIÓN 2025" | `UP/Informe-Gestion-BIC-2025.pdf` | aud:326-327 | Rótulo sin "BIC"; ruta sin carpeta año/mes; estado no verificado |
| "POLITICA DE TRATAMIENTO DE DATOS" | `UP/2025/06/MANUAL-DE-POLITICAS-PARA-EL-TRATAMIENTO-DE-DATOS-PERSONALES.pdf` | aud:328-329 | OK (contenido no leído) |

Resumen de la fuente: "Documentos PDF (Nosotros): código de ética, informes de gestión BIC 2020-2025, política de tratamiento de datos" (aud:42). El contenido de los PDF no fue leído por la auditoría → **PENDIENTE** extraer cifras/compromisos BIC de esos reportes.

### 7.2 Condición BIC y Ley 1901

- La fuente: Reportes "Reporte de Gestión BIC 2020 ... 2024" + "INFORME DE GESTIÓN 2025" (PDF). **"BIC" = Beneficio e Interés Colectivo** (denominación legal; el sitio NO la explica ni usa el término "Sociedad BIC" en copy visible: NO VERIFICADO el significado según el sitio). (aud:161).
- Ley 1901 de 2018: **la fuente de IG no la menciona**. Solo aparece como contexto general (no dato de IG) en nic:121-123 ("La Ley 1901 de 2018 crea las Sociedades de Beneficio e Interés Colectivo…"; "Reglamento: Decreto 2046 de 2019"). nic:125 indica que no se encontraron ejemplos verificados de cómo otras BIC lo muestran; nic:126 es una recomendación de diseño, no un dato.

### 7.3 Certificaciones y reconocimientos

- "Nuestra fábrica está acreditada con estas certiﬁcaciones" (aud:402): logos `UP/2020/06/7bureau.png` (aud:403), `UP/2020/06/Sedex-member.png` (aud:404), `UP/2020/06/ink.jpg` (aud:405).
  - Interpretación de la auditoría: Bureau Veritas "inferido del nombre"; `ink.jpg` "logo no identificado: NO VERIFICADO"; "Sin texto de norma (ISO etc.)" (aud:162).
  - El manifest describe `ink.jpg` como "Sello 100% soy ink Green Friendly" (man:875) → sería un sello de tinta de soya, no una certificación de la fábrica. **CONFLICTO/PENDIENTE**: confirmar qué certificaciones vigentes existen (norma, alcance, vigencia). `7bureau.png` y `Sedex-member.png` no están en el manifest.
- "sellos FSC" se menciona en "Empleamos papel fabricado 100% a base de caña de azúcar, sin químicos blanqueadores, con sellos FSC y libres de cloro." (aud:369) sin certificado mostrado → **PENDIENTE** soporte.
- Reconocimiento 1: "Premio NEIG versión 2018" (aud:398) — "La Corporación Calidad otorgó en diciembre del 2018 el «Premio Nacional a la Excelencia y la Innovación» (PNEIG) a Imágenes Gráficas BIC S.A.S. en la categoría «Organización Manufacturera o Industrial Mediana». El reconocimiento destacó la alta calidad de gestión e innovación, fortalecimiento de la productividad, calidad y competitividad que se ha logrado construir en los últimos años. Además, fuimos premiados por demostrar prácticas ejemplares en todas las áreas, demostrando excelentes resultados y niveles superiores de competitividad que se equiparan al nivel de organizaciones de clase mundial." (aud:399)
- Reconocimiento 2: "Reconocimiento de La Gobernación del Valle por ser una empresa incluyente" (aud:400) — "En diciembre de 2018 La Gobernación del Valle del Cauca, la Secretaría de Desarrollo Social y Participación y la Fundación Carvajal; reconocieron a Imágenes Gráficas por su aporte a la inclusión laboral de personas en situación de discapacidad. Este reconocimiento fue entregado por la Gobernadora del Valle del Cauca, Dilian Francisca Toro, durante la conmemoración del día internacional de los derechos de las personas con discapacidad." (aud:401)

### 7.4 Ambiente, inclusión y comunidad (Nosotros)

- "Le apostamos a la equidad e inclusión social" (aud:356)
- "Generamos empleo para más de 200 personas." (aud:358)
- "El 67% de nuestros colaboradores son mujeres." (aud:360)
- "Trabajamos con 43 madres cabeza de hogar." (aud:362)
- "Integramos a nuestro equipo a personas sordas." (aud:364)
- "Nuestro aliado principal es el medio ambiente" (aud:365)
- "Utilizamos tintas ecológicas a base de soya y libres de plomo." (aud:367)
- "Empleamos papel fabricado 100% a base de caña de azúcar, sin químicos blanqueadores, con sellos FSC y libres de cloro." (aud:369)
- "Poseemos un sistema de generación de energía mediante paneles solares fotovoltaicos." (aud:371)
- "Implementamos programas de ahorro de agua y energía." (aud:373)
- "Contamos con mecanismos eficientes para la reducción de huella de carbono." (aud:375)
- "Capacitamos a nuestro equipo en temas de sensibilización ambiental." (aud:377)
- "Somos una empresa socialmente responsable" (aud:378)
- "Creemos en la igualdad de oportunidades" (aud:379)
- "En Imágenes Gráficas vemos a las personas a través de las diferencias para reconocer sus habilidades. Por ello, desde hace diez años trabajamos de la mano con Comfandi, quienes a través del «Pacto de Productividad» nos conectan con personas sordas que cuentan con el perfil que buscamos para nuestro equipo laboral." (aud:380)
- "Apoyamos a la comunidad" (aud:385)
- "En la Fábrica de las Grandes Ideas contribuimos a formar mejores seres humanos. Por ello, le apostamos a planes sociales y educativos que le permiten a nuestro equipo crecer holísticamente. Estos son algunos de los proyectos que realizamos continuamente:" (aud:386)
- "Hacemos jornadas de sensibilización ambiental con los colaboradores de nuestro equipo." (aud:388)
- "Realizamos donaciones de kits escolares y regalos de navidad a niños en estado de vulnerabilidad." (aud:390)
- "Ofrecemos créditos educativos con 0% de interés para nuestros colaboradores." (aud:392)
- "Recibimos estudiantes de colegios y universidades de Cali, enseñando nuestros procesos de producción y compartiendo todo nuestro conocimiento." (aud:394)
- Enlace Comfandi / Pacto de Productividad: `https://www.comfandi.com.co/persona/cali/responsabilidad-social/cooperacion/pacto-de-productividad-modelo-de-inclusion-laboral-para-personas-con-discapacidad` (aud:381-382)

### 7.5 Sostenibilidad en otras páginas

- "Nuestro principal aliado:" (aud:241)
- "El Planeta Tierra" (aud:242)
- "Estamos comprometidos con nuestros clientes y con el medio ambiente." (aud:243)
- "Contamos con procesos de producción e inﬁnidad de productos amigables con el ecosistema." (aud:244)
- "Con alta tecnología imprimimos más de 100 mil pliegos por hora, con impresión más amigable con el planeta." (aud:587)
- "Soluciones Eco-ambientales" (aud:624)
- "Nuevas soluciones verdes de publicidad y marketing que le ayudarán a impulsar su negocio." (aud:697)
- "Soluciones amigables con el medio ambiente a través de stands, exhibidores, mobiliarios y mucho más." (aud:737)
- "100% reciclado, hecho de materia prima de papel no tóxico, no contaminante, reciclable y ecológico." (aud:740)
- Línea completa "Soluciones sostenibles": ver §2.8. Sello `UP/2020/06/eco.png` (aud:1401) descrito en el manifest como "Sello Eco Friendly" (man:771).
- Video "Nuestra Planta": "Este es nuestro espacio de trabajo" -> https://youtu.be/iQHSHdX0yMc y 6 GIFs 300x300 sin alt (aud:406-414).

---

## 8. Sedes

| Dato | Cali | Bogotá | Miami |
|---|---|---|---|
| Dirección literal | "Calle 24 No. 4-31" (aud:117, aud:1454); variante "CALLE 24 # 4 -31 caLI Colombia" (aud:1687) | "Calle 127c 4-51" (aud:117, aud:1456) | "390 NW 86th Ct #8 33126" (aud:117, aud:1458) |
| Teléfono literal | "(+57-2)441 6153" (aud:117, aud:1454); "(+57-2) 441 6153" (aud:121); header "(+57 2) 441 61 53" con `tel:0324416153` (aud:18); "441 6153" (aud:1687) | "(+57) 318 363 7106" (aud:117, aud:1456) | "(305) 264 3417" (aud:117, aud:1458), sin prefijo +1 |
| Email | No hay email por sede. Generales: "mercadeo@imagenesgraﬁcas.com" (con ligadura ﬁ) (aud:118), "talentohumano@imagenesgraﬁcas.com" (aud:120); en cookies "sistemas@ex.comwww.imagenesgraficas.com" (defectuoso) (aud:1687) | **PENDIENTE** | **PENDIENTE** |
| WhatsApp | "(+57) 317 6364326" en el footer, sin enlace y sin sede asignada; "WhatsApp/celular… NO VERIFICADO" (aud:118, aud:201). No hay WhatsApp flotante (aud:69) | **PENDIENTE** | **PENDIENTE** |
| Horario | No aparece | No aparece | No aparece |
| Mapa | Google Maps Embed, q="Calle 24 No. 4-31" (aud:1453) | Google Maps Embed, q="Calle 127c 4-51" (aud:1455) | Google Maps Embed, q="390 NW 86th Ct #8 33126" (aud:1457) |
| Función de la sede | No se dice explícitamente. [Nota analista: aud:394 habla de recibir estudiantes "de Cali" para enseñar procesos de producción, lo que sugiere que la planta está en Cali — inferencia, validar] | No se dice | "oficina propia en Miami, Estados Unidos" (aud:254) |
| Sitio relacionado | — | — | Logo Imagraphic -> http://imagraphicusa.com/ (aud:124); "filial EE. UU." NO VERIFICADO (aud:43) |
| Fotos de la sede | Fotos de planta: panorámica `UP/2019/08/agencia-imagenes-graficas.jpg` (aud:384; heroCandidate, man:43) y 6 GIFs (aud:409-414); ciudad no indicada | **PENDIENTE** | **PENDIENTE** |
| PQRS | "CALI (+57-2) 441 6153 Calle 24 No. 4-31" (aud:121) | — | — |

**Completitud**: ninguna sede tiene datos completos. Cali es la más completa (dirección, teléfono en 4 formatos distintos, mapa, contacto de PQRS); faltan horario, email propio, código postal y barrio. Bogotá: solo dirección, celular y mapa. Miami: solo dirección, teléfono y mapa (falta ciudad/estado en la línea de dirección, email, horario y contenido en inglés).

[Nota analista] Formatos de teléfono a normalizar con IG: el fijo de Cali aparece como "(+57-2)…", "(+57 2)…", "441 6153" y `tel:0324416153` (aud:18, aud:117, aud:1687, aud:201); conviene confirmar con la empresa el número vigente en formato internacional antes de publicarlo.

Presencia declarada: "presencia en las principales ciudades de Colombia" (aud:254, aud:712; "Conectamos personas con presencia en las principales ciudades de Colombia" aud:832) sin listar ciudades → **PENDIENTE**.

---

## 9. Redes, blog, formularios, footer, menú, legales e IntraNet

### 9.1 Redes sociales

| Red | URL exacta | Dónde | Cita |
|---|---|---|---|
| Instagram | `https://instagram.com/imagenes_graficas?igshid=di1ufcnwhc4f` | Footer "Síganos:" e icono en barra superior | aud:122, aud:18 |
| Facebook | `https://www.facebook.com/imagenesgraficasbicsas/` | Footer e icono en barra superior | aud:122, aud:18 |
| Pinterest | `https://pin.it/oanijfeol2ru5c` (enlace corto) | Footer e icono en barra superior | aud:122, aud:18 |
| YouTube (solo un video) | `https://youtu.be/iQHSHdX0yMc` | Nosotros, "Nuestra Planta" | aud:408 |

Iconos: `UP/2019/06/imagenes_graficas_ig.png|fb.png|pt.png` (aud:122). "No hay LinkedIn, YouTube (solo un enlace youtu.be en Nosotros), WhatsApp ni TikTok." (aud:122). El parámetro `igshid` es de tracking → limpiar. **PENDIENTE**: confirmar si existen LinkedIn/canal de YouTube oficiales.

### 9.2 Blog

Página `/index.php/blog/`, grid de 4 artículos; categorías "Noticias" y "Artículos" (subcategoría); widgets búsqueda, "Entradas recientes", "Categorías" (aud:93). "Fecha de publicación visible: NO se muestra fecha… Las fechas… son `lastmod` del sitemap" y "Los posts tienen formulario de comentarios abierto" (aud:100).

| # | Título literal | URL | lastmod | Imagen | Extracto literal (grid) | Categoría | Cita |
|---|---|---|---|---|---|---|---|
| 1 | "El BTL en los mercados publicitarios actuales" | `/index.php/texto-prueba-noticia/` (slug de prueba) | 2022-02-07 | `UP/2020/08/btl-3.jpg` (alt grid "Prueba2") | "En los últimos años en Colombia, el BTL ha logrado ocupar el primer lugar en cuanto a inversión publicitaria alcanzando los $1.29 billones de pesos." | Artículos + Noticias | aud:96, aud:1428-1431, aud:1695-1707 |
| 2 | "Stands y ferias: un negocio en potencia" | `/index.php/stands-y-ferias-un-negocio-en-potencia/` | 2020-07-16 | `UP/2019/08/entrada3.jpg` | "El sector del marketing ferial está en boom, no solo en Colombia, si no en el mundo entero. ¿Cuál es su potencial como negocio?" | Noticias | aud:97, aud:1432-1435, aud:1733-1744 |
| 3 | "El lenguaje del marketing" | `/index.php/el-lenguaje-del-marketing/` | 2020-07-16 | `UP/2019/08/entrada-2.jpg` | "La comunicación y persuasión detrás de los negocios: el endomarketing es el arte y la ciencia del análisis focalizado en un público objetivo." | Noticias | aud:98, aud:1436-1439, aud:1770-1783 |
| 4 | "Packaging: la cara vendedora del producto" | `/index.php/packaging-y-producto/` (no enlazado en home) | 2020-07-16 | `UP/2019/08/entrada2.jpg` | "Según el portal thepaperworker.com, una tercera parte de las decisiones de compra se toman con base en el packaging del producto." | Noticias | aud:99, aud:36, aud:1440-1443, aud:1809-1816 |

Notas de contenido: "Stands y ferias" trata de endomarketing y "El lenguaje del marketing" de POP/punto de venta: "Títulos y cuerpos parecen cruzados" (aud:101, aud:200). El post de Packaging solo tiene un párrafo en el Apéndice A (aud:1814). Imagen adicional en el post 1: `UP/2022/02/IMG_653611-1-1024x768.jpg` alt vacío (aud:1704). La home muestra solo 3 de los 4 posts (aud:63). Textos completos de los cuerpos: aud:1700-1703, aud:1738-1742, aud:1775-1781, aud:1814.

### 9.3 Formulario de contacto (`/index.php/contacto/`)

- Intro: "Contáctenos" (aud:1448) / "Para solicitar mayor información o cotizar algún producto, contactenos." (aud:1449) (sin tilde en "contactenos").
- Plugin: Contact Form 7, form id 217, página id 214 (aud:9).

| Orden | Etiqueta literal | Tipo | name | Cita |
|---|---|---|---|---|
| 1 | Nombre* | text | your-name | aud:106, aud:1450-1451 |
| 2 | Correo* | email | your-email | aud:106, aud:1450-1451 |
| 3 | Teléfono* | tel | celular | aud:106, aud:1450-1451 |
| 4 | Mensaje | textarea | your-message | aud:106, aud:1450-1451 |
| — | Botón "Enviar" | submit | — | aud:106 |
| — | Honeypot "Por favor, deja este campo vacío." | text | email | aud:106, aud:202 |

- Consentimiento / política de datos: **no existe** ("Sin casilla de aceptación de tratamiento de datos, sin campo empresa/asunto", aud:106; problema 20, aud:202). La política de datos solo existe como PDF (aud:328-329, aud:203).
- [Nota analista] En el DOM todos los campos tienen `required=false` aunque las etiquetas lleven "*" (aud:1450).
- Fondo de la sección: `UP/2019/06/imagenes_graficas_gris.jpg` (aud:107, aud:1452).

Otros formularios:
- Newsletter (footer): "Reciba noticias de interes." campo "Correo Electrónico", botón "Ingresar", mensajes "Introduce una dirección de email válida, por favor." / "¡Gracias por suscribirte! Por favor revisa tu correo electrónico para obtener más instrucciones." / "Algo ha salido mal. Por favor, revisa lo que has introducido e inténtalo de nuevo." (aud:123). Proveedor NO VERIFICADO (aud:9, aud:194).
- Comentarios en posts: "Comentar Nombre (obligatorio) Email (no será publicado) (obligatorio) Sitio Web Guarda mi nombre, correo electrónico y web en este navegador para la próxima vez que comente." (aud:1710).
- PQRS y "Trabaje con nosotros": sin formulario, solo texto/correo (aud:47, aud:202).

### 9.4 Footer global (todas las páginas)

- "Contacto": CALI (+57-2)441 6153 Calle 24 No. 4-31 · BOGOTÁ (+57) 318 363 7106 Calle 127c 4-51 · MIAMI (305) 264 3417 390 NW 86th Ct #8 33126. (aud:117)
- "Contáctenos": "Para solicitar mayor información o cotizar algún producto, contáctenos a: mercadeo@imagenesgraﬁcas.com" · "(+57) 317 6364326" (WhatsApp/celular, sin enlace; NO VERIFICADO). Nota: el correo usa ligadura "ﬁ" (U+FB01) en el texto: copiar/pegar o mailto puede fallar. (aud:118)
- Aviso: "Todo lo que se muestra en esta página web tiene como fin mostrar nuestra capacidad de desarrollo y producción. Las marcas mostradas solo tienen fines ilustrativos." (aud:119)
- "Trabaje con nosotros": "Si se considera una persona talentosa y quiere ser parte de nuestro equipo, envíenos su hoja de vida a: talentohumano@imagenesgraﬁcas.com" (aud:120)
- "Servicio al cliente": "Presente sus peticiones, quejas, reclamos y sugerencias (PQRS) que surjan respecto a la calidad de los servicios ofrecidos y las actuaciones de nuestros funcionarios." + "CALI (+57-2) 441 6153 Calle 24 No. 4-31". (aud:121)
- "Síganos:" Instagram https://instagram.com/imagenes_graficas?igshid=di1ufcnwhc4f · Facebook https://www.facebook.com/imagenesgraficasbicsas/ · Pinterest https://pin.it/oanijfeol2ru5c (iconos `UP/2019/06/imagenes_graficas_ig.png|fb.png|pt.png`). No hay LinkedIn, YouTube (solo un enlace youtu.be en Nosotros), WhatsApp ni TikTok. (aud:122)
- "Reciba noticias de interes." Newsletter: campo "Correo Electrónico", botón "Ingresar", mensajes "Introduce una dirección de email válida, por favor." / "¡Gracias por suscribirte! Por favor revisa tu correo electrónico para obtener más instrucciones." / "Algo ha salido mal. Por favor, revisa lo que has introducido e inténtalo de nuevo." (aud:123)
- "Visita también:" logo Imagraphic -> http://imagraphicusa.com/ (`UP/2019/06/imagenes_graficas_logo_imagraphic.png`). Filial/sitio en EE. UU. (aud:124)
- Copyright literal: "Copyright 2019 © | Todos los derechos reservados" (desactualizado). Botón "Scroll To Top". (aud:125)

### 9.5 Menú / navegación actual

- Menú principal (idéntico en todas las páginas): Inicio · Nosotros · Soluciones (desplegable: Agencia Creativa, Soluciones impresas, Visibilidad de marca, Agencia BTL, Promos + Gifts Importados, Promos + Gifts en stock, Promos + Gifts a la medida, Soluciones sostenibles) · Casos de éxito · Blog · Contacto · IntraNet · Política de cookies (UE). Barra superior: teléfono `(+57 2) 441 61 53` (tel:0324416153) + iconos Facebook, Pinterest, Instagram. Logo: `UP/2020/06/Imagenes-graficas-1.png`. (aud:18)
- Defectos: placeholder "{title}" en ítems de menú ocultos (aud:55, aud:191); permalinks con `/index.php/` y versiones sin él dan 404 (aud:13, aud:182).
- Mapa del sitio completo (rutas y fechas de modificación): aud:20-45. "Sitemap (wp-sitemap): 4 posts + 16 páginas + 2 categorías." (aud:44). Página de prueba indexable `/index.php/prueba/` (aud:41).
- No existen: casos individuales, PQRS (formulario), "Trabaje con nosotros" (página), términos y condiciones, /tienda ni carrito (aud:47).

### 9.6 Páginas legales

- **Política de cookies (UE)** `/index.php/politica-de-cookies-ue/`, generada por Complianz: "Esta política de cookies fue actualizada por última vez el 6 mayo, 2024 y se aplica a los ciudadanos y residentes legales permanentes del Espacio Económico Europeo y Suiza." (aud:1473). Secciones 1-10 (aud:1474-1687). "Esta política de cookies se ha sincronizado con cookiedatabase.org el 20 julio, 2024." (aud:1688).
  - Servicios listados: WordPress, Google Fonts, Complianz y "Varios" con "Propósito pendiente de investigación" (aud:1494-1658). Incluye cookies `_ga` (aud:1616) y de WooCommerce `wc_cart_hash_…`/`wc_fragments_…` (aud:1596, aud:1600), aunque la auditoría no detectó Google Analytics (aud:12) y el sitio no tiene tienda (aud:47) [Nota analista: inconsistencia].
  - Datos de contacto de la política: "IMAGENES GRAFICAS BIC S.A.S CALLE 24 # 4 -31 caLI Colombia Web: SITE Correo electrónico: sistemas@ex.comwww.imagenesgraficas.com Número de teléfono: 441 6153" (aud:1687) → email malformado.
  - Banner Complianz: "Gestionar consentimiento"; botones Aceptar / Denegar / Ver preferencias / Guardar preferencias; categorías Funcional, Preferencias, Estadísticas, Marketing; placeholder "Gestionar {vendor_count} proveedores" sin renderizar (aud:55, aud:191).
  - Problema: "Página de cookies orientada a la UE (GDPR) en sitio colombiano: corresponde Ley 1581/2012 (la política de datos está solo como PDF)." (aud:203).
- **Política de tratamiento de datos**: PDF `UP/2025/06/MANUAL-DE-POLITICAS-PARA-EL-TRATAMIENTO-DE-DATOS-PERSONALES.pdf` (aud:328-329).
- **Código de ética**: PDF (aud:308-310).
- "NO hay página de términos, ni aviso de privacidad HTML, ni formulario PQRS." (aud:114).

### 9.7 IntraNet

- `/index.php/intranet/` y `/intranet/`; titles "IntraNet – Imagenes Gráficas" / "Intranet | Ingreso" (aud:39, aud:110).
- Formulario de login (action `wp-login.php`): "Número de identidad" (placeholder "Documento de identificación"), "Contraseña" (con mostrar/ocultar), botón "Ingresar" (aud:110, aud:1465-1466).
- Fondo `UP/2020/12/portrait.jpg`, logo "Ingreso" `UP/2020/12/Recurso-1-300x123.png` (aud:1463-1464). "Contenido tras login: NO VERIFICADO." (aud:110).

---

## 10. Tokens de marca (literal de `tokens-sitio-actual.md`)

Fuente: "Fuente: CSS de WordPress + Beaver Builder (13 hojas de estilo) y HTML del home, extraídos con curl." (tok:3)

#### Colores (tok:5)
| Rol | Hex | Evidencia |
|---|---|---|
| Navy (acento principal, enlaces, botones, hover del menú) | `#0a1538` | `--wp--preset--color--fl-accent`, `a{color}`, `a.fl-button{background}` |
| Amarillo de marca | `#ffd602` | 4 usos en el CSS (acentos/íconos); coincide con los íconos amarillos de las imágenes |
| Texto del cuerpo | `#000000` (`--fl-body-text`) | |
| Fondos / bordes | `#ffffff`, `#e6e6e6`, `#ddd`, `#eee`, `#f5f5f5` | |
| Grises de texto secundario | `#5e5e5e`, `#4c4c4c`, `#3f3f3f`, `#333`, `#777` | |
| Heredados de Bootstrap (sin relevancia de marca) | `#337ab7`, `#428bca` | enlaces por defecto |

Paleta secundaria vista en íconos/ilustraciones del sitio (no en CSS): verde lima, azul petróleo, guinda y naranja.  (tok:15)

#### Tipografía (tok:17)
- Familia cargada: **Montserrat** (Google Fonts, pesos 300, 400, 600, 700, 800). Usada para todo el sitio (`font-family: montserrat, sans-serif`, 23 usos).  (tok:18)
- Secundaria: Open Sans (solo 2 usos, residual).  (tok:19)
- Font Awesome 5 Free / Brands para iconografía.  (tok:20)
- Tamaños observados: texto de enlaces 12 a 16 px; botones 16 px.  (tok:21)

Citas por fila: Navy `#0a1538` tok:8; Amarillo `#ffd602` tok:9; texto `#000000` tok:10; fondos/bordes tok:11; grises tok:12; Bootstrap tok:13. La auditoría confirma "Google Fonts Montserrat (300/400/600/700/800). Iconos: Font Awesome 5.15.4." (aud:10).

Notas del archivo de tokens: "- Navy + amarillo + Montserrat se pueden conservar como base de marca." (tok:24); "- El logo claro (`public/ig/brand/logo-imagenes-graficas-imagraphic-claro.png`) sirve sobre navy." (tok:25) → **CONFLICTO**: esa ruta no existe en el repo (ver §1.2).

**PENDIENTE**: valores hex de la "Paleta secundaria vista en íconos/ilustraciones del sitio (no en CSS)" (verde lima, azul petróleo, guinda y naranja) (tok:15); colores del isotipo multicolor; manual de marca oficial.

---

## 11. Problemas detectados relevantes para el rediseño (resumen de aud:177-209)

| # | Problema (resumen) | Cita |
|---|---|---|
| 1 | Sin meta description en ninguna página; titles genéricos ("Imagenes" sin tilde) | aud:179 |
| 2 | Sin H1 en home y la mayoría de páginas; titulares como `<p>` | aud:180 |
| 3 | Sin Open Graph/Twitter cards | aud:181 |
| 4 | URLs con `/index.php/`; sin él dan 404 (`/agencia-btl/`, `/agencia-creativa/`, `/promocionales/`, `/regalos/`) | aud:182 |
| 5 | `/index.php/prueba/` y slug "texto-prueba-noticia" indexables | aud:183 |
| 6 | Imágenes sin alt (sliders, galería Dettol, GIFs de planta, posts) | aud:184 |
| 7 | Hero 100 % imagen con texto horneado; slider con 2 slides duplicados | aud:185 |
| 8 | **API key de Google Maps expuesta en el HTML**; REST API abierta | aud:186 |
| 9 | Ligaduras Unicode (ﬁ, ﬂ) en textos y correos: dañan búsqueda, copiar/pegar y mailto | aud:187 |
| 10 | Enlaces rotos: `/agencia-btl/`, `/agencia-creativa/`, `/promocionales/`, `/regalos/`, `/REPORTE2021.pdf` | aud:190 |
| 11 | Placeholders sin renderizar: "{title}" y "Gestionar {vendor_count} proveedores" | aud:191 |
| 12 | Catálogos externos HTTP sin TLS (cataprom.com, muy.promo, imagraphicusa.com); NO VERIFICADO | aud:192 |
| 13 | Botones de catálogo de Gifts Importados sin href | aud:193 |
| 14 | Newsletter con botón "Ingresar" y proveedor NO VERIFICADO | aud:194 |
| 15 | Contenido viejo: copyright 2019, blog 2020, 1 caso (2020), testimonios 2015, estadísticas BTL 2018 | aud:197 |
| 16 | Cifras contradictorias: 280 vs 200 colaboradores; 1989 vs 1990/1999 | aud:198 |
| 17 | Erratas: "Heilderberg", "Múltimateriales", "Impactraﬁc", "Estratégias", "moviliario", "sutratos", "Préstamos…", "mas", "3º años", "contactenos", "producidas a empresas", "manofaturados" | aud:199 |
| 18 | Títulos de posts no corresponden al cuerpo | aud:200 |
| 19 | Teléfono de footer sin `tel:`/`wa.me`; header con `tel:0324416153` sin +57 | aud:201 |
| 20 | Sin formularios de PQRS ni empleo; contacto sin consentimiento de datos; honeypot visible a lectores de pantalla | aud:202 |
| 21 | Política de cookies UE en sitio colombiano (Ley 1581/2012) | aud:203 |
| 22 | Carruseles sin controles accesibles evidentes; contraste NO VERIFICADO | aud:204 |
| 23 | Sin logos de clientes, certificaciones con texto ni casos con resultados (salvo Dettol) | aud:205 |

**API key de Google Maps (no se copia el valor):**
- aud:11 la describe: "Google Maps Embed API (contacto) con API key incrustada en el HTML público (AIzaSy... visible en el iframe; riesgo de seguridad/cuota; no se reproduce aquí)".
- aud:186 la lista como problema 8: "API key de Google Maps expuesta en el HTML; REST API abierta."
- **CONFLICTO / riesgo**: a pesar de que aud:11 dice "no se reproduce aquí", la clave **sí aparece completa** dentro de las 3 URLs de iframe del Apéndice A, en **aud:1453, aud:1455 y aud:1457** (página Contacto). El documento de auditoría versionado en el repo expone la clave → recomendación: redactarla en el doc, rotarla/restringirla por referrer en Google Cloud y no reutilizarla en el sitio nuevo. En este inventario se muestra como `[REDACTADA]`.

Inconsistencias adicionales detectadas al construir este inventario [Nota analista]:
- Reporte BIC "2022" enlaza a `Informe-2023_IG.pdf` (aud:317-319).
- "Premio NEIG" (aud:398) vs "PNEIG" (aud:399).
- 460.000 pliegos diarios (aud:342) vs más de 100 mil pliegos por hora (aud:587).
- Conteos del resumen por línea (aud:77-84) no coinciden con el Apéndice A (ver tabla al final de §2).
- `futupro.jpg`: logo de "Future" según la auditoría (aud:67, aud:280) vs "Producto promocional de catálogo: futupro (fondo blanco)" según el manifest (man:8389).
- Algunas descripciones automáticas del manifest no corresponden a la imagen: `mapa-cobertura.jpg` y `banner-casos-de-exito.jpg` descritas como "Producto promocional de catálogo (fondo blanco)" (man:6023, man:5295) → no usar el manifest como fuente de copy.
- La política de cookies lista `_ga` y cookies de WooCommerce sin que haya GA detectado ni tienda (aud:1596-1616, aud:12, aud:47).
- Ruta de logo en tok:25 inexistente; banco de imágenes del manifest no presente en el repo.

NO VERIFICADO en general según la fuente: IntraNet tras login, catálogos externos, hovers/animaciones, clic del banner de casos, plugin de newsletter, analítica, contenido visual real de las fotos, versión móvil (aud:209).

---

## 12. PENDIENTES (contenido faltante o insuficiente para un sitio corporativo completo)

| Prioridad | Pendiente | Referencia |
|---|---|---|
| Alta | Cifras oficiales validadas por IG: año de fundación (1989 vs 1990/1999), nº de colaboradores (280 vs 200 vs 187), clientes (1.500), capacidad (460.000/día vs 100 mil/hora), "3º años", países atendidos | aud:148-149, aud:198, aud:207, aud:342, aud:587, aud:1410, aud:254 |
| Alta | Datos completos por sede: horario, email, teléfono vigente en formato internacional, código postal/barrio, tipo de sede (planta/oficina comercial), fotos reales de cada sede (Cali, Bogotá, Miami) | §8 |
| Alta | Logos de clientes en buena calidad y autorización de uso (hoy 4 logos de 135-193 px, calidad "baja"); confirmar nombre de "Future"/"futupro"; lista real de clientes (Honda, Coca-Cola, Kinder, etc. solo aparecen en fotos/alts) | aud:67, aud:173, aud:119, man:4-100 |
| Alta | Casos de éxito: solo 1 (Dettol, sin año). Se necesitan más casos con reto/acción/resultado, año, fotos y permiso del cliente | aud:86-90, aud:205 |
| Alta | Testimonios con nombre, cargo, empresa, fecha y permiso; los 4 actuales no tienen nombre y uno es de 2015 | aud:166-170, aud:197 |
| Alta | Explicación de la condición BIC (el sitio no la explica) y contenido de los reportes BIC (PDF no leídos); archivo del reporte 2021 (404); aclarar reporte 2022 vs archivo 2023 | aud:161, aud:190, aud:317-319 |
| Alta | Certificaciones vigentes con nombre de norma, alcance y vigencia (Bureau Veritas inferido, Sedex, "ink" ambiguo; FSC sin soporte) | aud:162, aud:369, man:875 |
| Alta | Política de tratamiento de datos en HTML + casilla de consentimiento en formularios (Ley 1581/2012); aviso de privacidad; términos; PQRS con formulario | aud:106, aud:114, aud:202-203 |
| Alta | Contenido en inglés para Miami/Imagraphic (no existe); confirmar relación IG–Imagraphic y estado de imagraphicusa.com | aud:51, aud:43, aud:124, §13 |
| Media | Fotos en alta resolución por línea: en `public/heroes/img/` no hay imágenes para Soluciones impresas ni para las 3 líneas de Promos + Gifts; el banco de 656 imágenes del manifest no está en el repo | §2, §1.2 |
| Media | Logos vectoriales oficiales (SVG) y confirmación de las variantes blanca/oscura; manual de marca; hex de la paleta secundaria | §1.2, tok:15 |
| Media | Copy del hero de la home como texto (hoy horneado en imagen) y descripción para SEO de cada página (no existe ninguna meta description) | aud:57, aud:179, aud:185 |
| Media | Blog: artículos con fecha, autor y cuerpo coherente con el título; el de Packaging tiene un solo párrafo | aud:100-101, aud:1814 |
| Media | Catálogos virtuales: destinos externos sin verificar y PDFs de 2019-2020 (`catálogo-marpico-2019-20.pdf`, etc.) | aud:1183-1196, aud:192-193 |
| Media | Redes: confirmar existencia de LinkedIn/YouTube oficiales; URL de Instagram sin parámetro de tracking; número de WhatsApp verificado | aud:122, aud:118 |
| Media | Lista de ciudades con "presencia en las principales ciudades de Colombia" | aud:254, aud:712, aud:832 |
| Baja | Nombre y cargo completos del gerente (hoy "Fernando Alomía Gerente") y foto/equipo directivo | aud:383, aud:395 |
| Baja | NIT y datos legales de la sociedad para el footer | §1 |
| Baja | Contenido de la IntraNet y si debe migrarse | aud:110 |

---

## 13. Idiomas

- **El sitio actual NO es bilingüe.** Idioma declarado `es` en todas las páginas (aud:51). El menú no tiene selector de idioma (aud:18) y la auditoría no registra versiones en otro idioma, `hreflang` ni plugins de traducción.
- Contenido en inglés existente (fragmentos, no páginas):
  - Slogan del logo Imagraphic: "The factory of great ideas since 1989" (solo en imagen, man:17).
  - Anglicismos en nombres de servicios: "Know how" (aud:429), "Email marketing" (aud:491), "Event marketing" (aud:497), "Street marketing" (aud:877), "Gift sets" (aud:1258), "Wearables" (aud:1136), "Home office" (aud:1145).
  - Restos en inglés de la política de cookies generada por Complianz: "Consent to service wordpress" (aud:1496), "Usamos WordPress para website development" (aud:1498), "Store browser details" (aud:1508).
  - Alts de productos: "Speaker Bluetooth Waterproof" (aud:1148), "T-shirt Dama" (aud:1158).
- La sede de Miami se presenta en español ("MIAMI (305) 264 3417 390 NW 86th Ct #8 33126", aud:1458; "oficina propia en Miami, Estados Unidos", aud:254). El sitio de EE. UU. es externo (http://imagraphicusa.com/, aud:124) y su idioma/contenido es NO VERIFICADO (aud:43, aud:192).
- **Conclusión para hreflang**: no hay contenido en inglés reutilizable; una versión `en` requeriría traducir/crear todo el copy (**PENDIENTE** decisión de negocio y textos aprobados por IG). Si se lanza solo en español, basta `lang="es"` (o `es-CO`) sin `hreflang` alternos.

---

## Anexo A. Archivos en `public/heroes/img/` (29)

Ninguno está citado por nombre en `docs/research/`. Dimensiones medidas localmente [Nota analista]. Los archivos `*-duo.jpg` tienen las mismas dimensiones que su par sin sufijo (variante de tratamiento de color, inferido por el nombre).

| Archivo | Dimensiones | Tipo | Original probable (inferido) | Marca de tercero visible [revisión visual] |
|---|---|---|---|---|
| `activacion-btl-duo.jpg` | 1300x1300 | RGB | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-…jpg` (aud:520, aud:949) | No |
| `activacion-btl.jpg` | 1300x1300 | RGB | `UP/2020/07/EXPERIENCIAS-SENSORIALES-Aplicacion-mapping-sobre-cuerpo-…jpg` (aud:520, aud:949) | No |
| `arco-punto-de-venta-duo.jpg` | 1300x1804 | RGB | `UP/2020/07/9-5.jpg` (aud:1379; man:3852) | Coca-Cola |
| `arco-punto-de-venta.jpg` | 1300x1804 | RGB | `UP/2020/07/9-5.jpg` (aud:1379; man:3852) | Coca-Cola |
| `cutout-exhibidor-isla.webp` | 525x1300 | RGBA | `UP/2020/07/10D.png` (man:1291) | Kinder |
| `cutout-exhibidor-madera.webp` | 522x1287 | RGBA | No identificado | Johnson & Johnson / Carefree |
| `cutout-exhibidor-piso.webp` | 532x1300 | RGBA | `UP/2020/07/10A.png`? (man:1213) — NO VERIFICADO | Johnson's |
| `cutout-exhibidor-temporada.webp` | 687x1300 | RGBA | `UP/2020/07/11A-1.png` o `UP/2020/07/10E.png` (man:1369, man:1304) — AMBIGUO, NO VERIFICADO | Colombina (Halloween) |
| `cutout-exhibidor-torre.webp` | 513x1300 | RGBA | `UP/2020/07/10B.png`? (man:1252) — NO VERIFICADO | Marca no legible |
| `exhibicion-supermercado-duo.jpg` | 1792x1344 | RGB | `UP/2020/07/9B-3.jpg` (man:3969) | Oreo |
| `exhibicion-supermercado.jpg` | 1792x1344 | RGB | `UP/2020/07/9B-3.jpg` (man:3969) | Oreo |
| `exhibidor-carton-supermercado-duo.jpg` | 1300x1804 | RGB | `UP/2020/07/2A-2.jpg` (aud:1377; man:2682) | Logo de marca en el exhibidor (no legible con certeza) |
| `exhibidor-carton-supermercado.jpg` | 1300x1804 | RGB | `UP/2020/07/2A-2.jpg` (aud:1377; man:2682) | Logo de marca en el exhibidor (no legible con certeza) |
| `isotipo-ig-blanco.png` | 512x512 | RGBA | Variante del favicon (no documentada) | — |
| `isotipo-ig.png` | 512x512 | RGBA | `UP/2019/08/cropped-favicon-imagenes_graficas_.png` (man:56) | — |
| `logo-ig-blanco.png` | 915x240 | RGBA | Variante del logo del header (no documentada) | — |
| `logo-ig-oscuro.png` | 915x240 | RGBA | `UP/2020/06/Imagenes-graficas-1.png` (aud:18; man:238) | — |
| `logo-imagraphic-blanco.png` | 493x167 | RGBA | `UP/2019/06/imagenes_graficas_logo_imagraphic.png` (aud:124; man:17) | — (logo Imagraphic) |
| `mobiliario-tienda-duo.jpg` | 1600x1200 | RGB | `UP/2020/07/2F.jpg` (man:2786) | No |
| `mobiliario-tienda.jpg` | 1600x1200 | RGB | `UP/2020/07/2F.jpg` (man:2786) | No |
| `planta-duo.jpg` | 2000x431 | RGB | `UP/2019/08/agencia-imagenes-graficas.jpg` (aud:384; man:43) | No |
| `planta.jpg` | 2000x431 | RGB | `UP/2019/08/agencia-imagenes-graficas.jpg` (aud:384; man:43) | No |
| `producto-exhibidor-carton-k.jpg` | 1400x1050 | RGB | Exhibidor Kinder blanco (man:5763) | Kinder |
| `producto-exhibidores-piso-trio.jpg` | 1400x1082 | RGB | Tres exhibidores de piso (man:5672) | Colgate |
| `producto-punta-gondola.jpg` | 1400x1050 | RGB | Punta de góndola Neutrogena (man:5776) | Neutrogena |
| `stand-arco-carton-duo.jpg` | 2000x1500 | RGB | `UP/2020/07/9C.jpg` (man:3995) | Marca "Re-board"/eco en el stand |
| `stand-arco-carton.jpg` | 2000x1500 | RGB | `UP/2020/07/9C.jpg` (man:3995) | Marca "Re-board"/eco en el stand |
| `stand-torre-duo.jpg` | 2000x1500 | RGB | `UP/2020/07/9B-2.jpg` (man:3956) | No legible |
| `stand-torre.jpg` | 2000x1500 | RGB | `UP/2020/07/9B-2.jpg` (man:3956) | No legible |

Capturas del sitio actual disponibles (referencia visual): `docs/research/screenshots-sitio-actual/` con 18 archivos (home desktop/móvil/above-the-fold, Nosotros en 3 partes, las 8 líneas, casos de éxito, blog, contacto, post "stands-y-ferias").

