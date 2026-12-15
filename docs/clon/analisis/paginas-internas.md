# Páginas internas de la referencia (equitifyasset.com, Framer)

Análisis de visitante en sala limpia. Solo se usaron capturas, estilos computados, posiciones, scroll, hover y clic. No se leyó HTML, CSS ni scripts. Las cifras sin marca son medidas con `getComputedStyle` y posiciones en px CSS. Las que llevan "(estimación)" salen de capturas o de inferencia.

Fuentes de evidencia:
- craft-anything: capturas de página completa a 390, 768 y 1440 en `$S/ref-capture-{how-we-work,properties,about,contact,privacy}/` (screenshot-*.png, capture.json).
- Playwright: medidas por sección en `$S/pw/*.json`.
- Recortes por sección: `$S/analysis/shots/<pagina>-<n>-<ancho>.jpg`. Se hicieron con scroll real y capturas de viewport cosidas. La navbar fija solo aparece en el recorte n.º 1 de cada página.
- Pruebas de interacción: `$S/view/` (estados del formulario, popover, drawer, filtros, hover).

`$S` = `/tmp/claude-0/-home-user-imagenes-graficas-web/11f1ea67-e89b-5239-a22b-e1b0a9e4d978/scratchpad`

---

## 0. Sistema común a todas las páginas internas

- **Tipografía única:** "Aspekta Variable" (sans geométrica), siempre con peso 400. No hay negritas: los `<strong>` del texto legal también se ven a 400. Los titulares llevan tracking negativo de −4 % (64 px → −2.56 px).
- **Escala tipográfica (1440 / 768 / 390):**

  | Rol | 1440 | 768 | 390 |
  |---|---|---|---|
  | H1 de página (gradiente, legal) | 78.88 / lh 1.0 / −2.37 px | 59.04 / lh 1.0 | 47.04 / lh 1.0 |
  | H2 de sección | 64 / lh 70.4 (1.1) / −2.56 px | 56 / 61.6 / −2.24 | 42.08 / 50.5 / −1.68 |
  | H3 (tarjetas de principios, legal) | 48 / 57.6 / −1.92 | 40 / 48 / −1.6 | 32 / 38.4 / −1.28 |
  | H4 (títulos de tarjeta, números de paso) | 32 / 38.4 / −0.96 | 24 / 28.8 / −0.72 | 24 / 28.8 / −0.72 |
  | H5 (preguntas FAQ) | 24 / 28.8 / −0.72 | 21 / 25.2 | 20 / 24 |
  | Cuerpo / lead | 17.6 / 22.88 / −0.352, color #534f4d | 17.6 | 18.08 / 23.5 |
  | Eyebrow ("■ OUR PROCESS") | 18.08 / lh 1.0 / mayúsculas, #000 | 18 | 16 |
  | Etiquetas en mayúsculas (nav, botones, roles, LOCATION) | 16 / 17.6 / −0.32 px | 15 | 15 |
- **Colores:** fondo #fbfbfb, texto #000, cuerpo gris #534f4d, acento #c83e07 (hover del botón #b03605), líneas de retícula de 1 px #e1e1e1, celdas destacadas #f5f5f5–#f6f6f6, popover #ededed, negro #000 (footer y arranque de la banda degradada).
- **Retícula enmarcada:** el contenido vive en un marco de 1408 px (16 px de margen a cada lado a 1440). Lo delimitan dos líneas verticales de 1 px #e1e1e1 a x = 16 y x = 1424. Las secciones se dividen con líneas horizontales finas. En las intersecciones importantes hay **cuadraditos naranjas de 10×10 px** (sin radio) que marcan las esquinas de los bloques: tablas, grids, la foto de "about" y la columna legal. A 390 el marco queda a 8 px del borde.
- **Columnas a 1440:** columna izquierda de x = 32 a 720 y columna derecha de x = 756 a 1392 (636 px). El eyebrow siempre ocupa la izquierda y el H2 con su lead la derecha, o al revés.
- **Eyebrow:** cuadrado naranja de 10 px + etiqueta en mayúsculas 24 px a la derecha.
  - Animación: la etiqueta está dentro de una máscara (`overflow: hidden`). Parte de `translateX(−155px) scale(0.8)` con opacidad 0.2 y entra hasta su sitio cuando la sección llega al viewport.
  - Se reinicia al salir de la vista, por eso falta en las capturas de página completa.
  - Parece el mismo patrón que la home.
- **Botón primario:** píldora #c83e07, radio 40 px, padding 12 × 16, alto 42, texto 16 px en mayúsculas #fbfbfb.
  - Hover: el fondo pasa a #b03605.
  - Variante con disco de flecha circular naranja pegado ("START INVESTING →"), igual que en la home S07/S09.
- **Navbar (S00):** presente en todas las páginas.
  - Logo a la izquierda. Píldora gris translúcida con HOME, HOW WE WORK, PROPERTIES y ABOUT US. Botón CONTACT US naranja.
  - Sobre fondos oscuros (hero de About, banda degradada, CTA) cambia a modo claro: texto blanco y píldora casi transparente.
  - A 390 se esconde al bajar con el scroll y usa el menú hamburguesa de la home.
- **Footer (S11):** siempre es el mismo footer negro "revelado". Queda fijo detrás del contenido y aparece en los últimos 900 px (100vh) de scroll. Tiene newsletter, columnas COMPANY / RESOURCES / CONTACT US / FOLLOW US y el anillo 3D naranja.
- **Animaciones de aparición:** fade/slide en titulares, tarjetas y fotos al entrar en el viewport. Parecen los mismos ajustes que mide el agente de la home (estimación).
- **Fotos grandes:** tienen un parallax suave.
  - Hero de How We Work: la imagen de 710 px sube unos 14 px en los primeros 400 px de scroll.
  - Separadores: la imagen mide unos 850–958 px dentro de cajas de 675–720 px.
  - Hero de About: zoom-out ligado al scroll (la imagen pasa de 990 a 903 px de alto en 300 px de scroll).

---

## 1. Mapa del sitio

| URL | Título | Propósito | Analizada |
|---|---|---|---|
| `/` | Home | Portada (S00–S11, la analizan otros agentes) | — |
| `/how-we-work` | How We Work | Explica el proceso de adquisición de principio a fin: pasos, principios, comparativa y FAQ | Sí |
| `/properties` | Properties | Portafolio de operaciones cerradas con filtro por tipo | Sí |
| `/about` | About Us | Historia, cifras y equipo (con bios) | Sí |
| `/contact` | Contact Us | Formulario de captación + datos de contacto | Sí |
| `/resources/privacy-policy` | Privacy Policy | Texto legal | Sí (plantilla) |
| `/resources/legal-disclaimer` | Legal Disclaimer | Texto legal | Misma plantilla: H1 78.88 px, columna de 620 px en x = 410, 17 H3 |
| `/resources/disclosures` | Disclosures | Texto legal | Misma plantilla, 16 H3 |

- **Detalle de propiedad: no existe.**
  - Las tarjetas de `/properties` no son enlaces: el cursor es `default`, el clic no cambia la URL y no abre ningún modal.
  - Ninguna URL de detalle está enlazada en el sitio.
  - Por eso no hay página de detalle que analizar.
- Los enlaces de la navbar y del footer apuntan solo a estas URL, a `tel:`, a `mailto:` y a cinco redes sociales (LinkedIn, Facebook, Instagram, YouTube, TikTok). Todos los botones "START INVESTING" llevan a `/contact`.

---

## 2. Fichas por página

### 2.1 `/how-we-work` (alto: 7764 px a 1440, 8183 a 768, 8740 a 390)

Secuencia: **S00 → P01 → P03 → P04 → S03' → P05 → P06 → P07 → S10 → S11**

| n | Sección | Patrón | Recorte |
|---|---|---|---|
| 1 | Hero interno claro | **P01** | how-we-work-1-* |
| 2 | Proceso en 4 pasos (OUR PROCESS) | **P03** | how-we-work-2-* |
| 3 | Declaración sobre degradado ligado al scroll | **P04** | how-we-work-3-* |
| 4 | Principios: 3 tarjetas numeradas (OUR PRINCIPLES) | **S03 reutilizado** (variante de 3 columnas) | how-we-work-4-* |
| 5 | Comparativa (OUR EDGE) | **P02** (cabecera) + **P05** (tabla) | how-we-work-5-* |
| 6 | Foto separadora a sangre | **P06** | how-we-work-6-* |
| 7 | FAQ | **P07** | how-we-work-7-* |
| 8 | Banda CTA con foto | **S10 reutilizado** (idéntico) | how-we-work-8-* |
| 9 | Footer | **S11** | how-we-work-9-* |

**1 · Hero interno claro (P01)**
- 1440: sección de 990 px con padding-top 200.
  - H2 de 64 px, dos líneas, a la izquierda (x = 32, w = 850).
  - Lead de 17.6 px #534f4d arriba a la derecha (x = 1064, w = 344).
  - Debajo, una foto a sangre de 1440 × 617 visibles (imagen de 710, object-fit cover) con parallax suave.
- 768: alto 1126 (estimación).
- 390: H2 de 42 px y el lead debajo, apilados. Foto a sangre de unos 550 px de alto.

**2 · Proceso en 4 pasos (P03)**
- 1440: sección de 743 px.
  - Columna izquierda (x = 16–720): solo el eyebrow.
  - Columna derecha (x = 720–1424): H2 de 64 px con padding-left de unos 70 px. Debajo, una fila de 440 px de alto partida en 4 columnas con divisores de 1 px.
  - La columna activa se expande a 515 px y muestra el número en naranja (32 px, #c83e07), el título del paso (H4 32 px) y el texto (17.6 px, w = 246).
  - Las columnas inactivas se pliegan a 46–49 px y solo muestran el número en negro.
- **Comportamiento:**
  - Avanza solo cada ~8 s.
  - El ancho cambia con una transición de unos 0.8–1 s.
  - Las columnas tienen cursor pointer: al hacer clic en una plegada se activa.
  - En hover el número se desplaza unos 8 px.
- 390: lista vertical de 4 pasos.
  - Cada paso tiene el número (24 px) a la izquierda y el título (24 px) con el texto (18 px) a la derecha.
  - Encima de cada paso hay una línea de progreso naranja de 2 px (estimación) que crece con el temporizador.
  - El paso activo lleva el número naranja.
- 768: como 390 pero más ancho (estimación).

**3 · Banda de declaración con degradado (P04)**
- Sección de 900 px (100vh) con un hijo sticky.
- H1 de 78.88 px centrado, 2 líneas, w = 706.
- Fondo: degradado radial/elíptico **negro → naranja quemado → melocotón → #fbfbfb** hecho con 3 imágenes de degradado superpuestas.
- **Ligado al scroll:**
  - Al entrar desde abajo la banda es negra con un resplandor naranja en la base, y el titular es blanco #fbfbfb.
  - Al llegar arriba, el degradado barre hacia arriba hasta dejar casi todo el fondo blanco, y el titular pasa de blanco a negro (de #fbfbfb a #000 en unos 200 px de scroll).
  - Así enlaza sin corte con la sección clara de debajo.
- Responsive:
  - 390: H1 de 47 px en 3 líneas.
  - 768: H1 de 59 px.

**4 · Principios (S03 reutilizado, variante de 3 columnas)**
- 1440: padding-top 64.
  - Cabecera partida (**P02**): eyebrow a la izquierda; H2 de 64 px y lead de 17.6 a la derecha (x = 756, w = 636).
  - 128 px de separación hasta las tarjetas.
  - Fila de 3 tarjetas de unos 470 × 324 px, unidas por líneas de 1 px #e1e1e1.
  - Cada tarjeta lleva un icono de línea naranja de unos 40 px arriba a la izquierda y el número "01" (16 px) arriba a la derecha.
  - Al pie, el título H3 de 48 px y el texto de 17.6 #534f4d.
  - Es el mismo lenguaje que las dos tarjetas de valor de la home.
- 768 y 390: 1 columna apilada. Las tarjetas miden unos 170 px de alto a 390.

**5 · Comparativa (P02 + P05)**
- Cabecera partida, con los lados invertidos respecto a la sección 4:
  - A la izquierda, eyebrow + H2.
  - A la derecha, lead + botón "START INVESTING" con disco de flecha.
- Tabla P05 de 1408 px con esquinas marcadas por cuadrados naranjas.
- 390: la cabecera se apila y la tabla queda en 2 columnas visibles con scroll horizontal. La columna destacada queda fuera de la vista inicial (estimación).

**6 · Foto separadora a sangre (P06)**
- 1440: banda de 720 px con la foto a sangre (imagen de 850 px, parallax), padding 32.
- 768: 716 px. 390: 337 px.

**7 · FAQ (P07)**
- 1440: dos columnas.
  - Izquierda (x = 32, w = 532): eyebrow, H2 de 64 px y lead.
  - Derecha (x = 720–1424): lista de 6 ítems.
- Ítem cerrado de 78 px.
  - Número de 16 px (#050505) en un hueco de unos 45 px y pregunta H5 de 24 px.
  - Chevron a la derecha. Divisores de 1 px.
- Ítem abierto:
  - La fila de la pregunta toma fondo #f5f5f5 y el chevron gira 180°.
  - Debajo aparece la respuesta en 17.6 #534f4d.
  - El primer ítem viene abierto de inicio (195 px).
- **Comportamiento:**
  - Al hacer clic, la altura se anima en unos 0.6–1 s.
  - **Los ítems son independientes:** abrir uno no cierra los demás.
  - Sin efecto en hover.
- 390: columna única. Preguntas de 20 px; la fila de pregunta es más baja y deja de mostrar el número.

**8 · Banda CTA (S10)**: idéntica a la home. Foto a sangre de unos 720 px, titular blanco centrado en 2 líneas, botón naranja y cuadraditos naranjas en las esquinas del marco. El titular parece animarse letra a letra (estimación: el primer nodo de texto mide 0 px de alto, lo que sugiere texto partido).

**9 · Footer (S11)**: el footer revelado.

### 2.2 `/properties` (alto: 4703 px a 1440 con 9 tarjetas, 5537 a 768, 5267 a 390)

Secuencia: **S00 → P01 → P08 (con tarjeta de S09) → S10 → S11**

| n | Sección | Patrón | Recorte |
|---|---|---|---|
| 1 | Hero interno claro (título de 3 líneas + lead + foto) | **P01** | properties-1-* |
| 2 | Portafolio filtrable (eyebrow "SELECTED PORTFOLIO") | **P02** (cabecera) + **P08** | properties-2-* |
| 3 | Banda CTA | **S10** | properties-3-* |
| 4 | Footer | **S11** | properties-4-* |

**1 · Hero (P01):** igual que en How We Work. Sección de 1035 px; H2 de 64 px en 3 líneas (w = 688); lead a la derecha (w = 328); foto a sangre (imagen de 686 px).

**2 · Portafolio (P08)**
- **Cabecera partida:**
  - Eyebrow + H2 de 64 px a la derecha (x = 756).
  - Lead de 17.6 px debajo.
  - Nota: **a 768 el H2 cambia de texto** (la variante de tablet de Framer tiene otro copy). Es una incoherencia de la referencia que no conviene replicar.
- **Pestañas de filtro:** VIEW ALL / RETAIL / GAS STATION / MEDICAL / LAND.
  - Texto de 16 px en mayúsculas, −0.32 px, separadas unos 24 px, alineadas a x = 32.
  - Activa: texto #000 precedido del cuadrado naranja de 10 px.
  - Inactivas: #534f4d, con hover a #000.
  - El cambio es instantáneo. Las tarjetas se vuelven a ordenar con un fade breve (estimación).
- **Grid:**
  - 1440: 3 columnas de unos 471 px (cuadradas, 471 × 468), sin hueco. La separación es una línea clara de 1–2 px.
  - 768 y 390: **1 columna** a todo el ancho. Tarjetas de unos 330 × 330 a 768 y 358 × 330 a 390 (estimación).
- **Tarjeta (misma que S09 de la home):**
  - Foto con overlay sepia/marrón (degradado más denso abajo).
  - Arriba a la izquierda, el nombre en H4 de 32 px #fbfbfb (padding de unos 32 px).
  - Abajo, dos filas: icono de pin o capas + etiqueta "LOCATION" / "TYPE" (16 px en mayúsculas) y, alineado a la derecha, el valor (17.6 px, p. ej. ciudad o tipo).
  - **Hover:** el overlay y los textos se desvanecen y la foto queda a todo color.
  - No es enlace.
- **Paginación "LOAD MORE":** botón primario centrado (122 × 42) unos 64 px bajo el grid.
  - Al inicio se ven 9 tarjetas. Cada clic añade 9 (9 → 18 → 27 → 30).
  - El botón desaparece cuando ya están todas.
  - El filtro se aplica sobre todas las cargadas. Con todas visibles: Retail 10, Gas station 8, Medical 6, Land 6. Con la carga inicial cada filtro muestra 9 como máximo.

### 2.3 `/about` (alto: 6112 px a 1440, 6106 a 768, 7568 a 390)

Secuencia: **S00 (modo claro) → S01' → P02 → P06 → S07 → P09 → S10 → S11**

| n | Sección | Patrón | Recorte |
|---|---|---|---|
| 1 | Hero de foto a pantalla completa | **S01 reutilizado** (variante sin titular rotatorio) | about-1-* |
| 2 | Bloque narrativo "OUR STORY" | **P02** | about-2-* |
| 3 | Foto enmarcada | **P06** (variante enmarcada) | about-3-* |
| 4 | "OUR JOURNEY" + 3 cifras | **S07 reutilizado** (mismas cifras y contador) | about-4-* |
| 5 | Equipo "OUR TEAM" | **P02** (cabecera) + **P09** | about-5-* |
| 6 | Banda CTA | **S10** | about-6-* |
| 7 | Footer | **S11** | about-7-* |

**1 · Hero:**
- Alto de 100vh: 900 a 1440, 1024 a 768, 844 a 390.
- Fondo #000 con foto a sangre (1584 × 990 escalada) que hace **zoom-out ligado al scroll**. Encima, un velo oscuro suave (estimación).
- H2 de 64 px blanco abajo a la izquierda (y = 723, unos 36 px sobre el borde inferior).
- Lead de 17.6 blanco abajo a la derecha (x = 1083, w = 325).
- La navbar pasa a modo claro (texto blanco, sin píldora visible).
- 390: título de 42 px y lead apilados en la parte inferior.

**2 · Bloque narrativo (P02):**
- 506 px de alto.
- Eyebrow a la izquierda; H2 de 64 px y párrafo de 17.6 #534f4d (w = 636, unas 6 líneas) a la derecha.
- Sin imagen.

**3 · Foto enmarcada (P06):**
- Foto de 1408 × 675 dentro del marco (x = 16), con parallax (imagen de 958 px).
- 390: unos 633 px.

**4 · Cifras (S07):**
- Cabecera partida con eyebrow, H2 y párrafo.
- Fila de 3 celdas iguales con divisores. Cada una lleva una cifra de 96 px (lh 1.0) con el "$" y el sufijo como spans, y una etiqueta de 16 px debajo.
- **Contador:** cuenta de 0 al valor final en unos 1.6 s al entrar en el viewport (B y M con decimal intermedio). Es el mismo valor y la misma animación que S07 de la home.
- 390: las 3 cifras se apilan en una columna (siguen a 96 px).

**5 · Equipo (P09):**
- Cabecera partida: H2 a la izquierda (x = 32) y lead a la derecha (w = 560).
- Grid de 9 tarjetas en 3 columnas a 1440:
  - Foto de 469 × 300 (cover) con nombre en H4 de 32 px y rol de 16 px en mayúsculas debajo.
  - Padding de la tarjeta: unos 32 px.
  - Celdas separadas por líneas de 1 px y esquinas del bloque marcadas con cuadrados naranjas.
- **Hover:** sobre la parte baja de la foto aparece un degradado naranja/melocotón con la etiqueta "READ FULL BIO" (14 px en mayúsculas, blanca). Cursor pointer.
- **Clic → drawer de bio** (detalle en P09).
- 390: grid de **2 columnas**. Nombres de 20 px aprox. con un icono "+" naranja a la derecha del nombre, que indica que se puede abrir. La novena tarjeta queda sola.

### 2.4 `/contact` (alto: 2459 px a 1440, 2769 a 768, 2595 a 390)

Secuencia: **S00 → P10 → P11 → P06 (enmarcada; oculta a 390) → S11**. No tiene banda CTA S10.

| n | Sección | Patrón | Recorte |
|---|---|---|---|
| 1 | Formulario "CONTACT US" | **P10** | contact-1-* |
| 2 | Fila de 4 tarjetas de datos | **P11** | contact-2-* |
| 3 | Foto enmarcada | **P06** (no existe a 390) | contact-3-1440 / -768 |
| 4 | Footer | **S11** | contact-4-* |

**1 · Formulario (P10):**
- 1440: padding-top 200.
  - Izquierda: eyebrow "■ CONTACT US" + H2 de 64 px en 2 líneas (w = 568).
  - Derecha: formulario de 636 px (x = 756).
  - Alto del bloque: unos 820 px. Detalle en la sección 4.
- 768: eyebrow y H2 en una línea a todo el ancho; el formulario debajo, a todo el ancho (736).
- 390: todo en una columna. Nombre y email siguen en 2 columnas de unos 170 px.

**2 · Tarjetas de datos (P11):**
- 1440: fila de 4 celdas de unas 352 × 198, unidas por líneas de 1 px.
  - Cada una: icono de línea naranja de unos 24–28 px, título de 17.6 #000 y valor de 16 #534f4d.
  - Contenido: oficina, teléfono (enlace `tel:`), email (`mailto:`) y horario.
- 768: 2 × 2. 390: 1 columna (4 × 198 px).
- Sin hover propio en la tarjeta. Los enlaces son de texto.

**3 · Foto enmarcada (P06):** 1408 × 540 dentro del marco (imagen de 680, parallax). **Oculta a 390.**

### 2.5 `/resources/privacy-policy`: plantilla de texto legal (alto: 5229 a 1440, 4857 a 768, 6593 a 390)

Secuencia: **S00 → P12 → S11**. No tiene CTA S10.

| n | Sección | Patrón | Recorte |
|---|---|---|---|
| 1 | Espaciador superior + columna de texto | **P12** | privacy-1-* |
| 2 | Footer | **S11** | privacy-2-* |

**P12 · Columna legal:**
- Espaciador superior de 200 px a 1440 (unos 238 a 768 y unos 468 a 390, estimación) cerrado por una línea horizontal a todo el marco con cuadrados naranjas en los extremos.
- Debajo, una columna centrada de 620 px de texto (x = 410).
  - Va dentro de una caja de unos 700 px delimitada por líneas verticales de 1 px (x ≈ 370 y 1070), con unos 40 px de padding interno.
  - Arranca unos 108 px bajo la línea.
- H1 de 78.88 px (lh 1.0, −2.37 px). A 16 px, la introducción de 17.6 #534f4d.
- Secciones numeradas con H3 de 48 px / 57.6 ("1. …" … "12. …").
- Espaciado vertical:
  - 64 px de la intro al primer H3.
  - 40 px antes de cada H3 y 20 px entre el H3 y su párrafo.
  - 20 px entre párrafos.
- Los términos destacados van en `<strong>`, pero a peso 400 (no se ven en negrita). Las URL y el email van entre corchetes como texto.
- La columna se cierra abajo con otra línea con cuadrados naranjas.
- 768: columna de 668 px (H1 de 59 px). 390: columna a todo el ancho (358, x = 16); H1 de 47 px, H3 de 32/38.4 y cuerpo de 18.08/23.5.
- Sin animaciones propias, salvo el fade de aparición general (estimación).

---

## 3. Catálogo de patrones nuevos

| ID | Nombre | Descripción breve | Dónde |
|---|---|---|---|
| **P01** | Hero interno claro | Fondo #fbfbfb y padding-top 200. H2 de 64 px a la izquierda (2–3 líneas) y lead de 17.6 en una columna estrecha (unos 330 px) a la derecha, alineados arriba. Foto a sangre de unos 620–690 px debajo con parallax suave. A 390 se apila. | how-we-work-1, properties-1 |
| **P02** | Cabecera partida / bloque narrativo | Eyebrow (■ + etiqueta animada) en la columna izquierda. H2 de 64 px + lead (y CTA opcional) en la columna derecha (x = 756, w = 636), o invertido (H2 a la izquierda y lead + botón a la derecha). Sola forma un bloque narrativo de unos 500 px. Comparte lenguaje con las cabeceras de S07/S09 de la home. | about-2, about-5, how-we-work-4/5, properties-2 |
| **P03** | Acordeón horizontal de proceso | 4 columnas numeradas de 440 px de alto. La activa se expande a unos 515 px (número naranja + título + texto) y las otras se pliegan a unos 46 px. Avanza sola cada unos 8 s, se activa con un clic y la transición de ancho dura unos 0.8–1 s. A 390 pasa a una lista vertical con barra de progreso naranja por paso. | how-we-work-2 |
| **P04** | Banda de declaración degradada ligada al scroll | 100vh, H1 centrado de 79 px. El fondo pasa de negro con resplandor naranja a #fbfbfb según el scroll, y el titular de blanco a negro. Hace de transición de oscuro a claro. Es la versión escenográfica de una declaración centrada (pariente de S02). | how-we-work-3 |
| **P05** | Tabla comparativa | 3 columnas (468 / 470 / 470) y 6 filas de unos 80–105 px. Primera columna: icono de línea naranja + etiqueta de 20 px. Segunda: texto gris. Tercera ("con nosotros"): fondo #f6f6f6, cabecera con degradado naranja/melocotón y check naranja por fila. Cabeceras H4 de 32 px. Esquinas marcadas con ■. A 390 hace scroll horizontal. | how-we-work-5 |
| **P06** | Banda de foto separadora | Foto sin texto, a sangre (720 px) o enmarcada en 1408 px (540–675 px), con parallax vertical. A 390 baja a unos 340–630 px o se oculta (contact). | how-we-work-6, about-3, contact-3 |
| **P07** | FAQ en acordeón | Cabecera fija de 2 columnas a la izquierda (eyebrow, H2, lead) y lista numerada a la derecha. Ítems de 78 px, chevron que gira 180° y fila abierta con fondo #f5f5f5. La altura se anima en unos 0.6–1 s, varios ítems pueden estar abiertos a la vez y el primero viene abierto. | how-we-work-7 |
| **P08** | Portafolio filtrable con "Load more" | Pestañas de filtro en mayúsculas (activa en negro con ■ naranja). Grid de 3 columnas sin hueco (1 columna a 768 y 390) con la tarjeta de S09 (overlay sepia que se quita en hover). 9 tarjetas por página y botón LOAD MORE que se oculta al final. Las tarjetas no enlazan a ningún detalle. | properties-2 |
| **P09** | Grid de equipo + drawer de bio | 3 columnas (2 a 390). Tarjeta: foto de 300 px + nombre de 32 px + rol en mayúsculas de 16. Hover: degradado naranja sobre la foto con "READ FULL BIO". A 390 lleva un icono "+". Clic: drawer lateral derecho (detalle abajo). | about-5 |
| **P10** | Formulario de contacto a 2 columnas | Título a la izquierda y formulario de campos subrayados a la derecha. Ver sección 4. | contact-1 |
| **P11** | Fila de tarjetas de contacto | 4 celdas con icono de línea naranja, título y valor (enlaces `tel:` y `mailto:`). 4 → 2×2 → 1 columna. | contact-2 |
| **P12** | Plantilla de texto legal | Columna centrada de 620 px enmarcada por líneas verticales y horizontales con ■ en las esquinas. H1 de 79, H3 numerados de 48 y cuerpo de 17.6 gris. Ritmo vertical de 64 / 40 / 20 / 20. | privacy, legal-disclaimer, disclosures |

**Drawer de bio (parte de P09):**
- Overlay a pantalla completa `rgba(0,0,0,.8)` con fundido de entrada de unos 0.5 s.
- Panel de fondo #fbfbfb fijo a la derecha, a toda la altura del viewport, con scroll interno (`overflow-y: auto`).
  - Ancho: 576 px a 1440 y 312 px a 390.
  - Entra deslizando desde fuera de la pantalla por la derecha en unos 0.6–0.9 s, con easing tipo muelle o ease-out.
- Contenido:
  - Botón X arriba a la derecha.
  - Foto del miembro a todo el ancho del panel (unos 400 px de alto).
  - Nombre en H4 de 32 px y rol de 16 px en mayúsculas.
  - Bio en 17.6 / 22.88 #534f4d, unos 32 px de padding.
- Se cierra con la X, con Esc o haciendo clic fuera. Al cerrarse sale hacia la derecha y el overlay se desvanece.

**Patrones de la home que se reutilizan en las páginas internas:**
- S00: navbar en todas, con modo claro sobre fondo oscuro.
- S01: hero de About, sin titular rotatorio.
- S03: principios, en variante de 3 tarjetas.
- S07: cifras con contador en About.
- S09: tarjeta de propiedad en el grid de Properties.
- S10: banda CTA en How We Work, Properties y About.
- S11: footer en todas.

Los patrones S02, S04, S05, S06 y S08 no aparecen en las páginas internas. P04 hace un papel parecido a S02.

---

## 4. Detalle del formulario de contacto (P10), para reutilizar

**Disposición a 1440:**
- Formulario de 636 px de ancho y 461 px de alto.
- Filas separadas unos 20 px. La etiqueta de cada campo va arriba y el control unos 10 px por debajo.

| Orden | Etiqueta visible | Control | Tipo / nombre | Obligatorio | Placeholder | Ancho a 1440 |
|---|---|---|---|---|---|---|
| 1 | "Name*" | input | `text`, name "Name" | sí | "Full Name" | 308 (media fila) |
| 2 | "Email*" | input | `email`, name "Email" | sí | "Email Address" | 308 (media fila, gap de unos 20) |
| 3 | "Phone Number*" | input | `tel`, name "Phone Number" | sí | "Your phone number" | 636 |
| 4 | "Are you an accredited investor?" + icono ⓘ | select nativo con estilo propio | name igual a la etiqueta | sí | opción inicial "Select…" + "Yes" / "No" | 636 |
| 5 | "Message" | textarea | name "Message" | no | "Your Message..." | 636 × 100, `resize: vertical` |
| 6 | — | botón "SUBMIT" | `submit` | — | — | 636 × 42, a todo el ancho |

**Estilo de los campos:**
- Etiquetas: 16 px / 19.68, −0.32 px, #000, peso 400, sin mayúsculas. Los obligatorios llevan "*" pegado al texto. La pregunta del select no lo lleva, aunque el campo es obligatorio.
- Controles:
  - Fondo transparente y sin borde. Un **subrayado inferior de 1 px gris claro** (de #e1e1e1 a #ededed) cierra cada campo.
  - Caja de 40 px de alto con padding de 12 px.
  - Texto de 16 px / 19.2, −0.16 px, #000.
  - Placeholder #999999.
  - El select muestra "Select…" en #999 hasta que se elige un valor; entonces pasa a #000. Tiene un chevron fino a la derecha (unos 12 px de padding-right).
- Botón: píldora #c83e07 a todo el ancho, radio 40 px, texto "SUBMIT" de 16 px en mayúsculas #fbfbfb.
  - Hover: el fondo pasa a #b03605 de forma instantánea o con transición corta (estimación de 0.2 s).
- A 390: etiquetas de 15 px; nombre y email a media fila (unos 170 px cada uno); el resto a todo el ancho; botón a todo el ancho.

**Estados observados:**
- **Foco:** sin anillo ni cambio de color del subrayado (`outline: none`). Solo aparece el cursor de texto. Conviene añadir un foco visible por accesibilidad.
- **Validación:** solo la nativa del navegador, con atributos `required` y `type="email"`. No hay mensajes ni estados de error con estilo propio.
  - Al enviar vacío, el navegador bloquea el envío, enfoca el primer campo inválido y muestra su burbuja nativa ("Please fill out this field.").
  - El select obligatorio da "Please select an item in the list.".
  - Un email sin "@" da el mensaje nativo de formato.
  - Los subrayados no se ponen rojos.
  - No se lanzó ninguna petición POST en estas pruebas.
- **Envío correcto / mensaje de éxito: no se observó.** No se envió el formulario con datos válidos para no mandar un lead real a la empresa. Hay que diseñar ese estado: por ejemplo, el botón cambia de texto y aparece un mensaje en línea (estimación de lo que hace Framer por defecto).
- **Popover del icono ⓘ ("accredited investor"):**
  - Se abre **al hacer clic** (el hover no hace nada); el icono de 20 px tiene cursor pointer.
  - Panel flotante bajo la etiqueta, desplazado unos 54 px a la derecha del inicio de la etiqueta. Mide 355 × 194 a 1440 y 244 × 247 a 390.
  - Fondo #ededed, radio 10 px, padding 16 px y sombra `10px 10px 20px rgba(0,0,0,.05)`. Se superpone al select y al textarea.
  - Contenido a 12 px / 13.2, −0.24 px, #000:
    - Párrafo explicativo.
    - Lista con viñetas de 2 criterios; el término inicial de cada uno va en un tono más marcado.
    - Enlace subrayado "Read the full SEC definition".
  - Se cierra con un clic fuera.
- **Honeypot:** el formulario de newsletter del footer (S11) incluye varios inputs de texto ocultos (website, company, subject…). Es una técnica antispam que conviene replicar en los formularios.

**Responsive del bloque:**
- 1440: título a la izquierda y formulario a la derecha.
- 768: título en una sola línea encima y formulario a todo el ancho (736).
- 390: una columna con el formulario a 358 px.
- La fila de tarjetas P11 queda siempre debajo y la foto enmarcada desaparece a 390.
