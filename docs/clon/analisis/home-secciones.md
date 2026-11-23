# equitifyasset.com: análisis estático de la HOME por secciones (390 / 768 / 1440)

**Alcance.** Retícula, tipografía, color, espaciado y componentes. Las animaciones solo se señalan con "hay animación aquí"; las analiza otro agente.

**Cómo se midió (clean room).** Solo se usó lo que ve un visitante: `getComputedStyle` (incluido el pseudo-elemento `::after`, porque Framer dibuja ahí los bordes), `getBoundingClientRect`, el recorrido del DOM renderizado para localizar elementos visibles y capturas reales del viewport tras hacer scroll. No se leyeron hojas de estilo, scripts ni HTML fuente.

**Evidencia.**
- **"computed"**: medido con Playwright (Chromium, `deviceScaleFactor` 1, viewport de ancho × 900 de alto, sin barra de scroll). Scripts en `scratchpad/scripts-a/`: `collect.js`, `probe.js`, `shots.js`, `vh.js`.
- **"capture.json layouts" / "capture.json outline"**: craft-anything web_site_capture ev_39994737f7f6… (`ref-capture/`). En esa captura la barra de scroll ocupa 15 px: a "1440" la página mide 1425 px de ancho y a "768", 753 px. Por eso sus coordenadas X pueden diferir unos píxeles de las mías.
- **"recorte X"**: imágenes en `analysis/shots/home-<SID>-<ancho>.jpg`. Cuando dice "(píxel)", el color se muestreó del PNG del viewport.
- **"estimación"**: deducido, sin medida directa.

**Recortes.**
- Cada uno es una captura de viewport tras hacer scroll a la sección y esperar 1,5 s (3 s en S07, por el contador).
- Las secciones más altas que 900 px se cosen con varios tramos.
- El navbar fijo se ocultó durante los recortes S02–S11 para que no tape contenido; sí aparece en S00 y S01.
- Extras: `home-S00-<w>-menu-abierto.jpg` (768 y 390) y `home-S11-<w>-revelado.jpg` (footer a medio revelar, 1440 y 768).

---

## Verificación de los SID

| SID | Nodo real (`data-framer-name`) | Estado |
|---|---|---|
| S00 | Contenedor `position:fixed; z-index:10` con variantes `White` / `Dark` (desktop) y `Mobile - Closed` / `Mobile - Closed⚫` / `Open` (tablet/phone) | Confirmado |
| S01 | `Hero` | **Corrección:** el fondo es un **vídeo** a sangre (`<video>` object-fit: cover) con overlay en degradado, no una foto |
| S02 | `Storytelling` | Confirmado |
| S03 | `Steps` | Confirmado |
| S04 | `Our Tenants` | Confirmado |
| S05 | Cabecera (`Heading`) de la sección `Investment Strategy` | **Corrección:** S05 y S06 son **una sola sección negra**. S05 = etiqueta + titular + párrafo; S06 = bloque `Steps` (desktop/tablet) o `Steps Mobile` (phone) de la misma sección |
| S06 | `Investment Strategy › Steps` / `Steps Mobile` | Corrección: los enlaces SOURCING / SELECTION / EXECUTION / OWNERSHIP **solo existen en phone** (barra de pestañas). En tablet y desktop el proceso es una retícula con los 4 pasos alternados y los discos en la columna central (desktop) o a la derecha (tablet) |
| S07 | `Numbers` | Confirmado |
| S08 | `Divisions` | Confirmado. El resplandor naranja (imagen con blend) **solo existe en desktop** |
| S09 | `Portfolio` (primer hijo: cabecera y carrusel) | Confirmado |
| S10 | Último hijo de `Main` (`display:contents`) → variante `Desktop` / `Tablet` / `Phone` | Confirmado. Es un bloque propio de 80vh justo después de Portfolio |
| S11 | `<footer>` (variantes `Desktop` / `Tablet` / `Phone`) | Confirmado. En **desktop y tablet** es `position:fixed; z-index:1` bajo `Main` (z 3) con un `Footer Placeholder` de 900 px: se revela al hacer scroll. En **phone** es estático, sin revelado |

**Otros hallazgos.**
- Hay un componente `Lenis Smooth Scroll`, así que el scroll es suave en toda la página: hay animación aquí.
- El alto de la página es 8481 px a 1440, 8583 a 768 y 11211 a 390 (computed; coincide con capture.json).

---

## Tokens globales

### Familia tipográfica
| Token | Valor | Evidencia |
|---|---|---|
| Familia | `"Aspekta Variable Variable", "Aspekta Variable Variable Placeholder", sans-serif` (Aspekta, variable) | computed + capture.json design |
| Peso | 400 en **todos** los textos (`font-variation-settings: "wght" 400` en parte de ellos). No hay negritas | computed (168/168 textos a 1440) |
| Cursiva / subrayado | Ninguno (`text-decoration: none`) | computed |
| Excepción | Texto accesible del carrusel ("Slide 1 of 4"), 12px `sans-serif`, 1×1 px, visualmente oculto | computed |

### Escala tipográfica (valores computados, sin escalado fluido)
El tamaño **no cambia dentro de un breakpoint**: es constante de 720 a 1199 y de 1200 a 1920 (probe.js). En la tabla, "lh" es line-height y "ls" es letter-spacing.

| Rol | Desktop (1440) | Tablet (768) | Phone (390) | Notas |
|---|---|---|---|---|
| H1 hero | 78.88px / lh 78.88 (1.0) / ls −2.3664px (−0.03em) | 59.04 / 59.04 / −1.7712 | 47.04 / 47.04 / −1.4112 | #fbfbfb |
| Titular S02 (h3) | 64 / 64 (1.0) / −1.92 (−0.03em) | 56 / ≈56 (estimación por caja) | 42 / ≈42 (estimación por caja) | centrado, #000 |
| H2 de sección (S05, S07, S08, S09, S10, footer desktop) | 64 / 70.4 (1.1) / −2.56 (−0.04em) | 56 / 61.6 (1.1) / −2.24 | 42.08 / 50.496 (1.2) / −1.6832 | |
| Titulares de tarjeta S03 y pasos S06 (h3) | 48 / 57.6 (1.2) / −1.92 (−0.04em) | 40 / 48 / −1.6 | S03: 32 / 38.4 / −1.28 · S06: h4 24 / 28.8 / −0.72 | |
| H4 de servicio S08 y título de tarjeta S09 | 32 / 38.4 (1.2) / −0.96 (−0.03em) | 24 / 28.8 / −0.72 | 24 / 28.8 / −0.72 | #fbfbfb |
| Cifra grande S07 | 96 / 96 / ls normal | 60 / 60 | 96 / 96 | #000; contador (hay animación aquí) |
| Cuerpo / párrafo | 17.6 / 22.88 (1.3) / −0.352 (−0.02em) | 17.6 / 22.88 | **18.08** / 23.504 / −0.3616 | en phone el cuerpo es *mayor* |
| Eyebrow (etiqueta con cuadrado naranja) | 18.08 / 18.08 / normal, uppercase | 18 / 18 | 16 / 16 | |
| Botón, enlace de nav, "01", meta de tarjeta | 16 / 17.6 (1.1) / −0.32 (−0.02em), uppercase | 15 / 16.5 / −0.3 | 15 / 16.5 / −0.3 | |
| Etiqueta de columna en footer | 14.08 / 15.488 / −0.2816, uppercase | 14 / 15.4 / −0.28 | 10 / 11 / −0.2 | #e2e2e2, opacidad del contenedor .7 |
| Enlaces del footer | 16 / 19.68 (1.23) / −0.32 | 16 / 19.68 | 15 / 18.45 / −0.3 | |
| Etiqueta de newsletter | 20 / 20 / −0.6 (−0.03em) | 18 / 18 / −0.54 | 18 / 18 / −0.54 | |
| Titular del footer | h2 64 / 70.4 | h3 40 / 48 / −1.6 | h3 32 / 38.4 / −1.28 | |
| Enlaces del menú abierto | — | 56 / 61.6 / −2.24 | 42.08 / 50.496 / −1.6832 | #ffffff |

Reglas que se repiten: line-height 1.0 en display, 1.1 en H2 y botones, 1.2 en H3/H4 y 1.3 en cuerpo; letter-spacing negativo entre −0.02em y −0.04em; eyebrows con ls normal.

### Paleta
| Token | Valor | Uso | Evidencia |
|---|---|---|---|
| `accent` | **#c83e07** (rgb 200,62,7) | Botones píldora y círculo, cuadrados marcadores 10×10, iconos de línea de S03/S08, punto activo, CTA del nav, discos activos de S06 | computed + recorte (píxel 200,62,7 en iconos) |
| `bg-light` | **#fbfbfb** | Fondo del body y de las secciones claras; texto sobre oscuro | computed |
| `ink` | **#000000** | Fondo de secciones oscuras (S01 base, S05/S06, S08, S11); texto sobre claro | computed |
| `text-muted` | **#534f4d** | Párrafos sobre claro; puntos inactivos (con opacidad .5) | computed |
| `line` | **#e2e2e2** (rgb 226,226,226) | Rieles y bordes de 1px en secciones claras; texto de párrafo sobre oscuro (dentro de contenedor con opacidad .7) | computed + píxel (226,226,226) |
| `line-dark` | rgba(226,226,226,.2), que se ve como **#2d2d2d** sobre negro | Rieles y separadores en S05/S06, S08, S10 y footer | computed + píxel (45,45,45) |
| Píldora del nav | rgba(74,74,74,.15) + `backdrop-filter: blur(10px)` | | computed |
| Campo newsletter | rgba(249,249,249,.3) + blur(10px); borde `::after` 1px rgba(136,136,136,.1) | | computed |
| Separador de pestañas (phone) | rgba(111,110,115,.3), 1px | | computed |
| Overlay del hero | `linear-gradient(rgba(84,84,84,.17) 27%, rgba(0,0,0,.3) 100%)` | | computed |
| Overlays de tarjeta S09 | gris rgba(112,112,112,.16); verde rgba(59,105,0,.1) con `mix-blend: exclusion`; crema rgba(255,233,201,.38) con `overlay`; degradado `linear-gradient(rgba(255,162,0,.02) 36%, rgba(179,113,52,.5) 72%, rgb(69,34,0) 100%)` con opacidad .86; foto con `filter: brightness(1.05) saturate(.4)` | | computed (coincide con #70707029, #3b69001a y #ffe9c961 de capture.json design) |
| Blanco puro | #ffffff | Textos del menú abierto, cuadradito del footer | computed |

### Radios
- **40px** en píldoras de botón y en la píldora del nav.
- **99px** en el campo de email.
- **50px** en las flechas del carrusel (círculo de 40×40).
- **50%** en los puntos del carrusel.
- **20px** en el contenedor de puntos.
- **10px** en el recorte del marquee.
- **0** en tarjetas, secciones e imágenes: todo es de esquinas rectas salvo los controles.

Evidencia: computed.

### Contenedor y retícula
| Token | Desktop | Tablet | Phone | Evidencia |
|---|---|---|---|---|
| `max-width` del contenedor | 1920px. **No hay contenedor estrecho**: a 1920 el contenido sigue a ancho completo | igual | igual (algunos contenedores, sin max) | computed (probe a 1600 y 1920) |
| Padding lateral del contenedor | **16px** | **16px** | **8px** | computed |
| Padding del navbar y del hero | 32px | 32px | 16px | computed |
| Gutter interno de las cabeceras | +16px, así que el texto queda a x = 32 | +16 (x = 32) | +8 (x = 16) | computed |
| Retícula de fondo ("Line space between") | 4 columnas iguales de (ancho − 32)/4 = 352px a 1440. Solo se dibujan dos rieles: borde izquierdo de la columna 1 (x = 16) y derecho de la columna 4 (x = 1423), 1px | 184px por columna; rieles en x = 16 / 751 | 93.5px; rieles en x = 8 / 381 | computed (`::after`) + recorte |
| Retícula de las cabeceras | `grid` de 4 columnas (344px cada una a 1440, dentro de 1376). El titular ocupa las columnas 1–2 y el párrafo + CTA empiezan en la columna 3 (x = 720, mitad exacta) con padding-left 36 | apiladas (flex column) | apiladas | computed |

### Espaciados recurrentes
- Escala observada: **4, 8, 10, 12, 13, 14, 16, 24, 32, 36, 42, 48, 64, 68, 98, 100, 128**.
- Padding vertical de sección: **98px** en desktop/tablet y **64px** en phone (S07, S09). S05/S06 usa 98 arriba y 98 o 48 abajo. S08 usa **128** en desktop/tablet y **98** en phone.
- Separación cabecera → contenido: 98 (desktop), 64 (tablet/phone). En S07 es 128 (desktop).

Evidencia: computed y capture.json design spacing.

### Breakpoints (medidos)
| Nombre (variante Framer) | Rango | Evidencia |
|---|---|---|
| **Phone** | **≤ 719px** (719 da Phone y 720 da Tablet) | probe.js: 701…719 → `Phone` / H1 47.04; 720…766 → `Tablet` / H1 59.04 |
| **Tablet** | **720 – 1199px** | 1199 → `Mobile - Closed` / `Tablet`; 1200 → `White` / `Desktop` |
| **Desktop** | **≥ 1200px** | 1200, 1201, 1300, 1440, 1600 y 1920, todos iguales en tipografía |

No hay breakpoint en 810 (809, 810 y 811 son idénticos).

### Alturas relativas al viewport (vh.js con viewports de 700, 844, 900 y 1100 de alto)
| Bloque | Regla | Evidencia |
|---|---|---|
| S01 Hero | **100vh** | 700 → 700; 1100 → 1100 |
| S02 | **80vh** | 900 → 720; 700 → 560; 1100 → 880 |
| S10 Banda CTA | **80vh** | igual que S02 |
| S11 Footer en desktop | 100vh (el placeholder vale 900 a vh 900 y 950 a vh 1100; no es lineal) | computed |
| S06 en phone (`Steps Mobile`) | **3.2 × vh**, con un panel sticky de 100vh: 2880 a 900; 2240 a 700; 2701 a 844 | computed |
| El resto | Alto según el contenido | |

---

## S00 · Navbar

Recortes: `home-S00-1440.jpg`, `home-S00-768.jpg` y `home-S00-390.jpg`. Arriba aparece el estado inicial sobre el hero y abajo el estado tras hacer scroll. Además: `home-S00-768-menu-abierto.jpg` y `home-S00-390-menu-abierto.jpg`.

### Layout
| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Posición | fixed, top 0, z-index 10, alto **63px**, ancho 100% (max 1920) | igual | igual | computed |
| Padding / alineación | 10px 32px; flex con space-between, centrado vertical | 0 32px (con Content a 10px 0) | 0 16px (con Content a 10px 0) | computed |
| Fondo de la barra | transparente | transparente | transparente | computed |
| Logo | SVG de 267×43 (isotipo circular + "EquitiFy Assets") | 267×43 | 267×43 | computed |
| Navegación | Píldora de 451×42: bg rgba(74,74,74,.15), blur 10, radio 40, padding 12px 24px, gap 24. Contiene 4 enlaces (HOME / HOW WE WORK / PROPERTIES / ABOUT US). A 16px a la derecha, CTA "CONTACT US" | **Hamburguesa**: caja de 37×37 con icono de 25×13 | Hamburguesa de 37×37 (icono de 25×13) | computed |
| CTA "Contact Us" | 131×42, bg #c83e07, radio 40, padding 12px 16px | Solo dentro del menú abierto (125×41) | Solo dentro del menú abierto (125×41) | computed |

### Tipografía
| Elemento | 1440 | 768 / 390 | Evidencia |
|---|---|---|---|
| Enlaces de nav | 16px / 17.6 / −0.32, uppercase. #fbfbfb en la variante `White`; **#000** en `Dark` | Los del menú abierto: 56px (768) / 42.08px (390) en #fff | computed |
| Texto del CTA | 16px / 17.6 / −0.32, uppercase, #fbfbfb | 15px / 16.5, uppercase | computed |

### Estados y comportamiento (hay animación aquí)
- **Desktop.** Siempre visible. Pasa de la variante `White` (logo y enlaces blancos sobre el hero) a `Dark` (logo y enlaces negros) al bajar de la zona del hero. La píldora conserva su fondo translúcido. Evidencia: computed + recorte.
- **Tablet y phone.** Visible arriba del todo (`translateY(0)`). Se **oculta al bajar** (`translateY(-79px)`) y **reaparece al subir** en la variante oscura `Mobile - Closed⚫`. Evidencia: computed con scroll de rueda real.
- **Menú abierto** (`Open`). Overlay a pantalla completa de 100vh, fondo #000, gap 64. Cuatro enlaces grandes (Home / How We Work / Properties / About Us) separados por líneas de 1px #e2e2e2, que ocupan el ancho del contenedor (736 a 768; 374 a 390). Debajo, una píldora "Contact Us". Los enlaces se animan letra a letra (hay animación aquí). Evidencia: computed + recorte menú-abierto.

---

## S01 · Hero

Recortes: `home-S01-1440.jpg`, `home-S01-768.jpg` y `home-S01-390.jpg`. El de 768 se capturó mientras rotaba la palabra.

### Layout
| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto | 900 = **100vh** | 900 | 900 | computed + vh.js |
| Fondo | `<video>` a sangre, object-fit cover, bg #000, con overlay en degradado (ver paleta) | igual | igual | computed |
| Rieles | x = 16 y x = 1423, 1px #e2e2e2, visibles sobre el vídeo | x = 16 / 751 | x = 8 / 381 | computed + recorte |
| Bloque de texto | Abajo a la izquierda. Grid de 2 columnas (656 + 656), padding **0 32px 36px**, gap 10/64. Columna interior con max-width **650**, gap 16 | grid 320 / 320, padding 0 32 36. Columna interior de 650 (desborda la columna) | grid 147 / 147, padding 0 16 36. Columna interior de 358 | computed |
| Posiciones verticales | H1 en y 650–729. Subtítulo en 745–791. Botones en 822–864. Fondo de sección en 900 (36 de padding) | H1 en 670 | H1 en 587–681 (dos líneas) | computed |
| Fila del titular | "100%" y la palabra rotatoria en la **misma línea**, gap 24 | misma línea | **dos líneas**: "100%" y debajo la palabra | computed |

### Tipografía
| Elemento | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| H1 | 78.88 / 78.88 / −2.3664, #fbfbfb | 59.04 / 59.04 / −1.7712 | 47.04 / 47.04 / −1.4112 | computed |
| Subtítulo (2 frases, una por línea) | 17.6 / 22.88 / −0.352, #fbfbfb | 17.6 / 22.88 | 18.08 / 23.504 / −0.3616 | computed |
| Gap del subtítulo a los botones | 32 | 32 | 32 | computed |

### Componentes
| Componente | 1440 | 768 / 390 | Evidencia |
|---|---|---|---|
| Botón píldora "START INVESTING" | 165×42, bg #c83e07, radio 40, padding 12px 16px, texto 16px uppercase #fbfbfb | 156×40, texto 15px | computed |
| Botón círculo con flecha | 41×42 (padding 13), bg #c83e07, radio 40, flecha SVG de 15×15 blanca. Gap **4px** con la píldora | 41×41 | computed + píxel |

### Animación
- Palabra rotatoria letra a letra (Tax Benefits / Cash Flow / Ownership…), con letras que entran y salen en translateY.
- El vídeo de fondo está en reproducción continua.

---

## S02 · Declaración centrada

Recortes: `home-S02-1440.jpg`, `home-S02-768.jpg` y `home-S02-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto y fondo | 720 = **80vh**, #fbfbfb | 720 | 720 | computed + vh.js |
| Titular | h3 centrado (texto y bloque) con max-width **710** (caja 710×128, 2 líneas). 64 / 64 / −1.92, #000 | 500×112, 2 líneas, 56px | 358×126, 3 líneas, 42px. La sección añade padding 0 16 | computed + probe |
| Marcadores | 4 cuadrados de **10×10 #c83e07** centrados sobre los rieles (x = 11 y x = 1419), con su borde superior a **64px** del inicio y su borde inferior a 64px del final de la sección (y = +64 / +646) | x = 11 y x = 747 | x = 3 y x = 377 | computed |
| Rieles | 1px #e2e2e2 en x = 16 / 1423 | 16 / 751 | 8 / 381 | computed |

Animación: el titular aparece letra a letra con desenfoque (`filter: blur`).

---

## S03 · Dos tarjetas de valor

Recortes: `home-S03-1440.jpg`, `home-S03-768.jpg` y `home-S03-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto de la sección | 415 | 485 | 744 | computed |
| Contenedor | flex row, padding 0 16 | flex row, padding 0 16 | **flex column**, padding 0 8 | computed |
| Tarjeta | 704×415 (50% cada una), padding **36**, bg #fbfbfb. Distribución `space-between`: icono arriba, texto abajo | 368×485, padding 36, columna con gap **64** | 374×360 y 374×384, padding **24px 16px**, gap 64 | computed |
| Bordes | `::after` 1px #e2e2e2 arriba, abajo e izquierda. El lado derecho lo cierra el riel o la tarjeta siguiente | igual | igual | computed + píxel |
| Fila superior | Icono a la izquierda y número a la derecha (`space-between`) | igual | igual | computed |
| Icono | **100×100**, icono de línea en #c83e07 (candado abierto / diana) | 100×100 | 100×100 | computed + píxel |
| Número "01" / "02" | 16 / 17.6 uppercase, #000 | 15 / 16.5 | 15 / 16.5 | computed |
| Bloque de texto | max-width **518**, gap 32 | 296 de ancho | 342 de ancho | computed |
| Título (h3) | 48 / 57.6 / −1.92, #000 | 40 / 48 / −1.6 ("Institutional Terms" ocupa 2 líneas) | 32 / 38.4 / −1.28 | computed |
| Párrafo | 17.6 / 22.88, **#534f4d** | 17.6 / 22.88 | 18.08 / 23.504 | computed |

---

## S04 · Franja de inquilinos (marquee)

Recortes: `home-S04-1440.jpg`, `home-S04-768.jpg` y `home-S04-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto de la sección y padding | 251; padding **68px 16px** | 251; 68 16 | 236; 68 8 | computed |
| Fila | 1408×**115**, bordes superior e inferior de 1px #e2e2e2 (`::after`) | 736×115 | 374×**100** | computed + píxel |
| Celda "Our Tenants" | 213 de ancho, borde derecho 1px #e2e2e2, texto centrado 17.6 / 22.88 #000 | 213 | **96** de ancho (padding 0 16), texto **12 / 13.2 / −0.24** | computed |
| Ventana del marquee | Resto del ancho, `overflow: clip`, radio 10 | 523 | 278 | computed |
| Celda de logo | **220×115** (max-width 220), padding 32px 16px, bordes izquierdo y derecho de 1px #e2e2e2, `filter: grayscale(1)` | 220×115 | **200×100** | computed |
| Logo | Alto de **51** (ancho variable: 58–128). `mix-blend-mode: multiply`; algunos con opacidad .8 | 51 | 36 | computed |
| Número de logos | 21 por ciclo (FedEx, McDonald's, Exxon, QT, Sherwin Williams, Cracker Barrel, Outback, Chili's…) | | | computed + capture.json outline |

Animación: ticker horizontal continuo (desplazamiento del `ul` con translateX).

---

## S05 · Cabecera de "Investment Strategy" (fondo negro)

Recortes: `home-S05-1440.jpg`, `home-S05-768.jpg` y `home-S05-390.jpg`. Cada uno va desde el inicio de la sección negra hasta el inicio de los pasos.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Sección completa (S05 + S06) | 1713 de alto, bg #000 | 1695 | 3400 (3.2vh de pasos) | computed |
| Padding y gap del contenedor | **98px 16px**, gap **98** | 98 16, gap **64** | **98px 8px 48px**, gap 64 | computed |
| Cabecera | **grid de 4 columnas (344px)** con padding 0 16. Eyebrow en la columna 1 (x = 32). Bloque de texto en las columnas 3–4: x = 720, padding `0 16 0 36`, texto en x = 756, ancho 636, gap 32 | flex column, padding 0 16, gap 32. Bloque de texto con gap **16** | flex column, padding 0 8, gap 32. Bloque con gap 16 | computed |
| Eyebrow | Cuadrado de 10×10 #c83e07, gap **14**, etiqueta "INVESTMENT STRATEGY" 18.08 / 18.08 ls normal uppercase #fbfbfb | 18 / 18 | 16 / 16 | computed |
| Titular (h2) | 64 / 70.4 / −2.56, #fbfbfb, 2 líneas | 56 / 61.6 / −2.24 | 42.08 / 50.496 / −1.6832, 3 líneas | computed |
| Párrafo | 17.6 / 22.88, #e2e2e2 dentro de un contenedor con **opacidad .7** | igual | 18.08 / 23.504 | computed |
| Rieles | rgba(226,226,226,.2), que se ve como #2d2d2d | igual | igual | píxel |

Animación: la etiqueta del eyebrow se revela dentro de un contenedor con `overflow: hidden`. En la captura de craft aparece cortada ("…TEGY").

---

## S06 · Proceso en 4 pasos (fondo negro)

Recortes: `home-S06-1440.jpg`, `home-S06-768.jpg` y `home-S06-390.jpg`. El de 390 tiene 4 tramos cosidos y muestra 4 estados de la pestaña sticky.

### Desktop (1440)
| Propiedad | Valor | Evidencia |
|---|---|---|
| Bloque | 1408×**1200**. Grid de **3 columnas iguales** (469.33px), bordes superior e inferior de 1px rgba(226,226,226,.2) | computed |
| Filas | 4 filas de **300px**. Separadores horizontales 1px rgba(226,226,226,.2) (se ven como #2d2d2d) | computed + píxel |
| Alternancia | Columna izquierda: pasos 01 y 03 (filas 1 y 3). Columna derecha: 02 y 04 (filas 2 y 4). Las celdas vacías conservan sus bordes | computed + recorte |
| Celda de paso | padding **98px 32px**, flex column centrado verticalmente, gap 16 | computed |
| Número | 16 / 17.6 uppercase, #fbfbfb | computed |
| Título (h3) | 48 / 57.6 / −1.92, #fbfbfb | computed |
| Párrafo | 17.6 / 22.88, #e2e2e2, opacidad .7, ancho 405 | computed |
| Columna central | Bordes izquierdo y derecho de 1px rgba(226,226,226,.2). Contiene 4 **discos apilados** (imágenes de 371×268 en celdas de 529×300 que desbordan la columna, padding 16 32, alineados abajo). Inactivos: `grayscale(1)`, es decir, contorno gris. Activos: color, con contorno **naranja** | computed + recorte |
| Espacio inferior | 98 de padding de sección bajo la retícula | computed |

Animación: los discos se activan y se mueven con el scroll (translateY de unos 46px), y los títulos entran deslizándose en horizontal. En la captura de craft se ven cortados ("Ve Source").

### Tablet (768)
| Propiedad | Valor | Evidencia |
|---|---|---|
| Bloque | 736×1200, flex row | computed |
| Columnas | Izquierda de **357px** con los 4 pasos (01–04, 300px cada uno, padding 98 32). Derecha de 379px con los discos (misma pila) | computed + recorte |
| Título | 40 / 48 / −1.6 | computed |
| Número | 15 / 16.5 | computed |
| Párrafo | 17.6 / 22.88, opacidad .7 | computed |

### Phone (390): `Steps Mobile`
| Propiedad | Valor | Evidencia |
|---|---|---|
| Altura | **3.2 × vh** (2880). Dentro hay un panel **sticky de 100vh** (900) que cambia de variante (`Variant 1`…`4`) con el scroll | computed + vh.js |
| Barra de pestañas | 48 de alto, padding 16px 0, scroll horizontal (`overflow: auto`). Enlaces **SOURCING / SELECTION / EXECUTION / OWNERSHIP** con gap 24, en 15 / 16.5 / −0.3 uppercase | computed |
| Pestaña activa | Cuadrado de 10×10 #c83e07, gap 10, texto #fbfbfb | computed |
| Pestaña inactiva | Opacidad .3 sobre #e2e2e2, sin cuadrado | computed |
| Línea bajo la barra | 1px rgba(111,110,115,.3) | computed |
| Disco | 240×195, centrado en un área de 374×576 (padding 16 32) | computed |
| Texto | Número 15px, título **h4 24 / 28.8 / −0.72**, párrafo 18.08 / 23.504 con opacidad .7. Padding 0 8, gap 16 | computed |
| Padding inferior del panel | 128 | computed |

Animación: cambio de pestaña y paso con el scroll; el título entra desde la izquierda (translateX −80 → 0).

---

## S07 · Cifras ("Markets Move…")

Recortes: `home-S07-1440.jpg`, `home-S07-768.jpg` y `home-S07-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto y fondo | 761, #fbfbfb | 769 | 1147 | computed |
| Padding y gap del contenedor | **98px 16px**, gap **128** | 98 16, gap 64 | **64px 8px**, gap 64 | computed |
| Cabecera | Eyebrow "PROVEN RECORD" en #000, luego gap 32. Grid de 4 columnas: h2 en columnas 1–2 (padding-right 36, ancho 652); en columnas 3–4 un bloque con padding `12 16 0 36` que contiene el párrafo (max-width **560**) y el CTA, gap 32 | apilado: h2 (668 de ancho), párrafo de 560, CTA | apilado, ancho 358 | computed |
| Titular (h2) | 64 / 70.4 / −2.56, #000 | 56 / 61.6 | 42.08 / 50.496 | computed |
| Párrafo | 17.6 / 22.88, #534f4d | igual | 18.08 / 23.504 | computed |
| CTA | Píldora de 165×42 + círculo de 41×42 (igual que en el hero) | 156×40 + 41×41 | 156×40 + 41×41 | computed |
| Fila de cifras | 3 celdas de **469×246** (flex row), padding **48px 24px**, gap 32 | 3 celdas de **245×201**, padding **16**, contenido centrado verticalmente | **apiladas**, 374×216, padding **32px 16px** | computed |
| Bordes de celda | `::after` 1px #e2e2e2: celda 1 arriba, derecha y abajo; celda 2 arriba y abajo; celda 3 arriba, abajo e izquierda. Juntas forman una retícula continua | igual | igual | computed |
| Cifra | 96 / 96, ls normal, #000. El "$" y las letras van en spans separados | **60 / 60** | 96 / 96 | computed |
| Etiqueta de la cifra | 17.6 / 22.88, #534f4d | igual (algunas en 2 líneas) | 18.08 / 23.504 | computed |

Animación: los contadores suben al entrar en pantalla. Valores finales observados a los 3 s: **$1.5B / $750M / $435M**. La captura de craft los muestra a mitad de cuenta ($262M…) y el outline de capture.json, a cero ("$0").

---

## S08 · Servicios ("Divisions"), fondo negro con resplandor

Recortes: `home-S08-1440.jpg`, `home-S08-768.jpg` y `home-S08-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto y fondo | 1085, #000 | 1095 | 1483 | computed |
| Contenedor | padding 0 16 | 0 16 | 0 8, `position: sticky` | computed |
| Padding y gap del contenido | **128px 0**, gap **98** | 128 0, gap **64** | **98px 0**, gap 98 | computed |
| Cabecera | Grid de 2 columnas (688 + 688), padding 0 16. Columna 1: eyebrow "DIVISIONS" + h2, gap 32, padding-right 36 | apilada | apilada, padding 0 8 | computed |
| Titular (h2) | 64 / 70.4 / −2.56, #fbfbfb (2 líneas) | 56 / 61.6 | 42.08 / 50.496 (3 líneas) | computed |
| **Resplandor** | Solo en desktop. Imagen de 1654×931 en position absolute, arriba a la derecha (sobresale unos 610 px por encima del inicio de la sección; la sección la recorta). Lleva `mix-blend-mode: difference` y `transform: rotate(180°)` (matrix −1,0,0,−1). Se ve como un orbe naranja difuso en la esquina superior derecha | No existe | No existe | computed + recorte |
| Retícula de servicios | **3 columnas de 416px, gap 64**, padding 0 16. 2 filas | 3 columnas de 206.67, gap **42** | **lista vertical**, gap 48, padding 0 8 | computed |
| Ítem | flex column, gap **42**: icono, luego un grupo de texto con gap 10 | igual | **flex row**: icono de 65×65, gap 42 y texto de 251 | computed |
| Icono | **79×79**, icono de línea #c83e07 (llave, gráfica, balanza, sello, apretón de manos, edificio) | 79×79 | **65×65** | computed + píxel |
| Título (h4) | 32 / 38.4 / −0.96, #fbfbfb | 24 / 28.8 / −0.72 | 24 / 28.8 | computed |
| Párrafo | 17.6 / 22.88, #e2e2e2 con opacidad .7 | igual | 18.08 / 23.504 | computed |

Animación: posibles entradas de los ítems. Que el resplandor se mueva con el scroll es una estimación.

---

## S09 · Deals Closed (carrusel)

Recortes: `home-S09-1440.jpg`, `home-S09-768.jpg` y `home-S09-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto y fondo | 1017, #fbfbfb | 1048 | 992 | computed |
| Padding y gap | **98px 16px**, gap 98 | 98 16, gap **64** | **64px 8px**, gap 64 | computed |
| Cabecera | Igual que S07: eyebrow "PORTFOLIO"; grid de 4 columnas; h2 de 1 línea en columnas 1–2; párrafo (max 560) y CTA "OUR PORTFOLIO" en columnas 3–4 | apilada | apilada | computed |
| CTA | Píldora de 153×42 + círculo de 41×42 | 145×40 + 41×41 | 145×40 + 41×41 | computed |
| Zona del carrusel | 1408×542: pista de 463 y fila de puntos de 26 al final | 736×542 | 374×542 | computed |
| Tarjeta | **467×463**, **3 visibles** | **366×463**, 2 visibles | **374×463**, 1 visible | computed |
| Gap entre tarjetas | **4px**, radio 0 | 4px | 4px | computed |
| Interior de la tarjeta | flex column, padding **24px 16px**, contenido en `space-between`: título arriba, metadatos abajo | igual | igual | computed |
| Foto y overlays | Foto a sangre (cover) con brightness 1.05 y saturate .4, más 4 capas (gris, verde con exclusion, crema con overlay, degradado cálido hacia abajo con opacidad .86; ver paleta) | igual | igual | computed |
| Título de tarjeta (h4) | 32 / 38.4 / −0.96, #fbfbfb | 24 / 28.8 | 24 / 28.8 | computed |
| Metadatos | 2 filas (LOCATION y TYPE), gap 8, `space-between`. A la izquierda: icono de 17×17 blanco, gap 8 y etiqueta 16px uppercase. A la derecha: valor 17.6 / 22.88 #fbfbfb | etiqueta 15px, valor 17.6 | etiqueta 15px, valor 18.08 | computed |
| Flechas | Botones de **40×40**, bg #c83e07, radio 50px, con una flecha blanca en imagen. En position absolute a 10px dentro del contenedor (x = 26 y x = 1374), centrados en la tarjeta (translateY −45) | x = 26 / 702 | x = 18 / 332 | computed |
| Puntos | Contenedor con padding 10 y radio 20, gap 10. Punto de **6×6**, radio 50%, #534f4d con opacidad .5. Activo: #c83e07 con scale(1.3), es decir, 8×8. Cantidad: **4** | **5** | **6** | computed |

Animación:
- Slide del carrusel.
- **Hover en la tarjeta**, observado sin querer con el puntero encima: la foto recupera el color y desaparecen título y metadatos.

---

## S10 · Banda CTA con foto

Recortes: `home-S10-1440.jpg`, `home-S10-768.jpg` y `home-S10-390.jpg`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Alto | 720 = **80vh** | 720 | 720 | computed + vh.js |
| Padding | **100px 32px 32px**, flex column centrada, gap 32 | 100 32 32 | 100 **16** 32 | computed |
| Fondo | Foto a sangre (dos personas dándose la mano) con `filter: brightness(.95)`. La imagen mide 734 de alto, 14 más que la sección (parallax; hay animación aquí) | igual | igual | computed |
| Rieles y marcadores | Rieles de 1px rgba(226,226,226,.2). Marcadores naranjas de 10×10 en los 4 extremos, a 64px arriba y abajo (igual que S02) | igual | igual | computed + recorte |
| Titular | **2 h2 centrados** (2 frases, una por bloque), max-width **900**, 64 / 70.4 / −2.56, #fbfbfb | 56 / 61.6, ancho 650 (la primera frase ocupa 2 líneas) | **h3 32 / 38.4 / −1.28**, ancho 358 | computed |
| CTA | Solo la píldora "START INVESTING" de 165×42, **sin** círculo | 156×40 | 156×40 | computed |

Animación: el titular entra con translateY de 44 px y fundido de opacidad 0 → 1.

---

## S11 · Footer (fondo negro)

Recortes:
- `home-S11-1440.jpg` y `home-S11-768.jpg`: scroll real hasta el final; el footer fijo ocupa todo el viewport.
- `home-S11-390.jpg`.
- `home-S11-1440-revelado.jpg` y `home-S11-768-revelado.jpg`: footer a medio revelar.

En el screenshot de página completa de craft el footer sale en blanco porque en desktop y tablet es fijo y queda detrás de `Main`.

| Propiedad | 1440 | 768 | 390 | Evidencia |
|---|---|---|---|---|
| Posicionamiento | **fixed** (z 1) bajo `Main` (z 3), con un `Footer Placeholder` de 900. Se revela al hacer scroll | fixed + placeholder | **estático** (relative), alto 870 | computed |
| Alto y fondo | 900 (100vh), #000 | 900 | 870 | computed |
| Contenido | padding **128px 16px 32px**, `space-between`. El contenedor alinea al final (empieza en y +50) | padding **64px 16px 32px** | padding 64 16 32, gap 16 | computed |
| Fila superior | Grid de 4 columnas (270.5), gap 0/98, padding 0 16 16. Newsletter en las columnas 1–2 (max-width 467); enlaces en las columnas 3–4 (639 de ancho, grid de 2×298.5, gap 42) | apilado, gap 64. Enlaces en grid de 2×331, gap 42 | apilado, gap 64. Grid de 2×158, gap 42 | computed |
| Titular | h2 64 / 70.4 / −2.56, #fbfbfb (2 líneas, 507 de ancho) | h3 40 / 48 / −1.6 (1 línea) | h3 32 / 38.4 / −1.28 (2 líneas) | computed |
| Formulario de newsletter | Gap 32 bajo el titular. Etiqueta de 20 / 20 / −0.6; gap 10 hasta la fila. Fila: campo de **369×43** (radio 99, padding 12, bg rgba(249,249,249,.3), blur 10, borde 1px rgba(136,136,136,.1)) con input de 16px #fbfbfb y placeholder "Your email here". Gap 10 hasta el botón SUBMIT (88×42, #c83e07, radio 40, 16px uppercase) | campo de 379×43; botón de 85×40 (15px); etiqueta de 18px | campo de 263×43; botón de 85×40 | computed |
| Columnas de enlaces | 4 bloques (COMPANY, RESOURCES, CONTACT US, FOLLOW US), gap 12 entre etiqueta y lista. Etiquetas 14.08px uppercase #e2e2e2 con opacidad .7. Lista con gap 4 y enlaces de 16 / 19.68 #fbfbfb. Redes: 5 iconos de **20×20** blancos, gap 6 | etiquetas de 14px | etiquetas de **10px**; enlaces de 15 / 18.45 | computed |
| Fila inferior | padding `32 16 0`, `space-between`, alineada abajo. Izquierda: **vídeo** del isotipo 3D naranja de 482×483, que desborda por abajo. Derecha: "Powered by" 16px + logo SVG de 124×30 | Vídeo de 416×417; "Powered by" a la derecha | Vídeo de 298×298 a la izquierda (x −69); "Powered by" de 12px + SVG de 74×18 | computed + recorte |
| Lista de marcas (Assets / Capital → / Holding → / Realty →) | h3 48 / 57.6 con **opacidad 0** en reposo | h4 24 / 28.8, opacidad 0 | h4 24 / 28.8, opacidad 0 | computed |
| Rieles | 1px #e2e2e2, pero sobre negro se ven tenues | | | computed |

Animación:
- Revelado del footer fijo (desktop y tablet).
- Vídeo del logo 3D en bucle.
- La lista de marcas con opacidad 0 probablemente aparece con alguna interacción o secuencia (estimación).

---

## Notas para clonar (lo que más afecta a la fidelidad)

1. **Una sola familia y un solo peso.** Todo va en Aspekta Variable a 400. La jerarquía sale solo del tamaño y del letter-spacing negativo (−0.02em en cuerpo, −0.03/−0.04em en titulares). Si se usa otra fuente o se mete negrita, se pierde el carácter.
2. **Tres breakpoints con valores fijos:** phone ≤719, tablet 720–1199 y desktop ≥1200. No hay `clamp` ni escalado fluido. Tampoco hay contenedor estrecho: el contenido llega hasta 1920 con 16px de margen (8px en phone).
3. **Retícula de 4 columnas como sistema.** Las cabeceras de S05, S07, S09 y del footer alinean el titular en las columnas 1–2 y el texto o CTA desde la mitad exacta (x = 50% + 36px de padding). Los rieles verticales de 1px (#e2e2e2 sobre claro; 20% sobre oscuro) recorren toda la página en x = 16 y x = ancho − 17, también sobre el vídeo del hero.
4. **Bordes de 1px compartidos.** Celdas, tarjetas y filas usan bordes parciales (arriba, abajo, izquierda) para formar una retícula continua sin dobles líneas. Conviene replicarlo con `box-shadow` o pseudo-elementos y no con `border` completo en cada caja.
5. **Esquinas rectas en todo** salvo los controles: píldoras de radio 40/99, círculos de 40–42 y puntos.
6. **Componente de CTA doble:** píldora más círculo con flecha, separados 4px, ambos en #c83e07. En la banda S10 va solo la píldora.
7. **Marcadores de esquina** de 10×10 #c83e07 centrados sobre los rieles, a 64px del borde vertical, en S02 y S10. Las etiquetas eyebrow llevan un cuadrado igual seguido de un gap de 14.
8. **Alturas en vh:** Hero 100vh, S02 y S10 80vh, footer de desktop 100vh, S06 en phone 3.2vh con panel sticky.
9. **Footer fijo que se revela** en tablet y desktop (fixed + placeholder); en phone es estático. El navbar de desktop es siempre visible y cambia de blanco a negro; en tablet y phone se oculta al bajar y aparece al subir.
10. **Tratamiento de imagen de las tarjetas S09.** Lleva desaturación (saturate .4) y 4 overlays con modos de fusión. Sin ellos, las fotos se ven demasiado vivas.
11. **Logos de inquilinos** con `grayscale(1)` + `multiply`, en celdas de 220×115 con separadores de 1px.
12. **El cuerpo en phone es mayor** (18.08px) que en desktop y tablet (17.6px).
13. **Contenidos que dependen del estado:**
    - Las cifras de S07 son contadores con valor final $1.5B / $750M / $435M.
    - En el H1 rota la segunda palabra.
    - Los discos de S06 se activan con el scroll.
    - Los detalles de estas animaciones son del otro agente.
