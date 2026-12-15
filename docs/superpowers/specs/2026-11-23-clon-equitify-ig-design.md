# Diseño: sitio de Imágenes Gráficas con la estructura de equitifyasset.com

Fecha: 2026-11-23 · Rama: `claude/exciting-allen-3jyvqo` (PR borrador #2) · Estado: **borrador, pendiente de aprobación**

## 1. Intención

Construir el sitio nuevo de **Imágenes Gráficas BIC S.A.S.** (comunicación gráfica, POP, BTL, impresión, promocionales; Cali, Bogotá y Miami) con la **misma estructura, tipografía, layout y animaciones** que https://equitifyasset.com/. Debe verse y comportarse igual que la referencia: los mismos elementos, el mismo orden de secciones y los mismos efectos de scroll y de entrada. Cambian el logo, los textos, las fotos y los datos, que salen solo de `docs/research/` y de https://www.imagenesgraficas.com.

### Objetivos
- Fidelidad visual y de movimiento a la referencia en 390, 768 y 1440 px (breakpoints medidos: ≤719 / 720–1199 / ≥1200).
- Que estén todos los elementos clave del sitio actual: las 8 líneas de negocio, la trayectoria y las cifras, los clientes y testimonios, los casos de éxito, la sostenibilidad y el BIC, las sedes de Cali, Bogotá y Miami con sus contactos, las redes, el blog y el formulario de contacto.
- SEO técnico correcto: HTML por ruta, meta y Open Graph por página, schema.org (Organization y LocalBusiness ×3), sitemap y robots.
- Accesibilidad AA: foco visible, teclado y `prefers-reduced-motion`. La referencia no respeta ninguno de los tres.
- Despliegue en vistas previas de Vercel por cada push a la rama.

### No objetivos
- Versión en inglés y `hreflang`: el sitio actual es solo en español y no hay copy en inglés aprobado (inventario §13).
- CMS o panel de edición. La IntraNet sigue siendo un enlace externo.
- Tienda o carrito.

### Antiobjetivos (fracaso aunque "funcione")
- Inventar datos, cifras, clientes, testimonios o casos. Lo que falte queda marcado como **PENDIENTE**, nunca relleno.
- Copiar textos, imágenes, logos, vídeos o código de equitifyasset.com. Solo se reproducen la estructura, la tipografía, el layout y el movimiento, con código propio.
- Exponer claves en el cliente. Los mapas se enlazan a Google Maps sin API key.
- Romper la fidelidad con negritas, otra familia tipográfica, esquinas redondeadas en tarjetas o escalado fluido que la referencia no tiene.

## 2. Evidencia de partida

Análisis con craft-anything 0.6.1 (Clean room: `web_site_capture` en las 6 páginas a 390, 768 y 1440) más Playwright para estilos computados y muestreo de animaciones. Los documentos completos están en `docs/clon/analisis/`:

| Documento | Contenido |
|---|---|
| `home-secciones.md` | Home S00–S11: retícula, tipografía, colores y espaciados por breakpoint, con evidencia. |
| `animaciones.md` | 35 animaciones (A01–A39): disparador, propiedades, duración, easing o spring, delay, stagger, si va ligada al scroll y comportamiento por ancho. Incluye un snippet React propio por animación. |
| `paginas-internas.md` | How we work, Properties, About, Contact y la plantilla legal. Catálogo de patrones P01–P12 y detalle del formulario. |
| `../research/inventario-contenido-ig.md` | Contenido literal de IG con cita `archivo:línea`, conflictos y pendientes. |
| `sistema-diseno.md` | Paleta A/B con contrastes, tokens Tailwind 4, reglas de logo, anti-patrones y checklist. |

Datos clave de la referencia:
- **Tipografía:** Aspekta Variable, siempre a peso 400, con letter-spacing de −0,02 a −0,04em.
- **Escala tipográfica:** H1 78,88/59,04/47,04 px; H2 64/56/42,08 px; cuerpo 17,6 px (18,08 en móvil).
- **Paleta:** #c83e07, #fbfbfb, #000, #534f4d y líneas #e2e2e2.
- **Retícula:** 4 columnas con rieles de 1 px, margen de 16 px (8 en móvil) y sin contenedor estrecho.
- **Alturas:** hero 100vh, S02 y S10 80vh, footer fijo revelado de 100vh en tablet y desktop.
- **Movimiento:** framer-motion con springs (200/30, 500/80…) y Lenis como smooth scroll.

## 3. Enfoques considerados (stack)

| Enfoque | Qué es | A favor | En contra |
|---|---|---|---|
| **A. Vite + React 19 + React Router v7 (modo framework) con prerender estático** ⭐ | Reutiliza la plantilla actual (Vite, React 19, Tailwind 4, motion, Lenis). React Router genera el HTML de cada ruta en el build. | Aprovecha lo instalado. `motion/react` es el motor que mejor reproduce los springs medidos. Da HTML por ruta para SEO y se despliega estático en Vercel sin servidor. | Hay que migrar `main.tsx` al modo framework y limpiar dependencias sobrantes. |
| B. Next.js (App Router, export estático) | Reemplazar la plantilla. | SEO de primera y nativo en Vercel. | Reescribe la base, choca con la plantilla y suma complejidad de servidor que no hace falta. |
| C. Astro + islas de React | HTML estático con islas. | Rendimiento máximo. | La home es casi toda movimiento, así que quedaría hecha de islas. Coordinar Lenis y `useScroll` entre islas complica la fidelidad. |

Recomendación: **A**. Se quitan `@google/genai`, `express`, `dotenv`, `framer-motion` (duplica a `motion`) y `@studio-freight/lenis` (duplica a `lenis`). GSAP solo se mantiene si hace falta *snap* en la tarjeta sticky móvil (A23). Motion se ocupa de los springs y del scroll, Lenis se engancha al `frame` de motion y el marquee y los hovers de color quedan en CSS.

## 4. Paleta (decisión del usuario)

- **Opción A, referencia:** acento #c83e07, claro #fbfbfb, oscuro #000, texto secundario #534f4d, líneas #e2e2e2.
- **Opción B, marca IG:** navy #0a1538 y amarillo #ffd602 sobre los mismos roles. Ver `sistema-diseno.md` para el mapeo por rol y los contrastes WCAG.

Los tokens se escriben conmutables (`data-palette`), así que cambiar de paleta no toca componentes.

## 5. Mapa del sitio

| Ruta IG | Patrón de la referencia | Contenido |
|---|---|---|
| `/` | Home (S00–S11) | Ver §6 |
| `/nosotros` | About | Ver §7.1 |
| `/soluciones` | How we work | Índice de las 8 líneas y diferenciales (§7.2) |
| `/soluciones/:linea` ×8 | Plantilla nueva hecha con patrones existentes | §7.3 |
| `/casos-de-exito` | Properties | §7.4 |
| `/blog` y `/blog/:slug` ×4 | Properties (grid) y plantilla legal (artículo) | §7.5 |
| `/contacto` | Contact | §7.6 |
| `/politica-de-cookies`, `/politica-de-datos` | Plantilla legal (P12) | §7.7 |

Las URLs actuales `/index.php/...` redirigen con 301 a las nuevas mediante `vercel.json`.

## 6. Mapeo de la home: referencia → Imágenes Gráficas

Todos los textos son literales de IG (cita del inventario `aud:N`). Los botones, etiquetas y mensajes de interfaz se redactan en la Fase 3 (ux-copy), sin datos nuevos.

| # | Sección de la referencia | Qué ocupa en IG | Fuente | Estado |
|---|---|---|---|---|
| S00 | Navbar: logo, píldora con 4 enlaces y CTA naranja | Logo IG arriba a la izquierda (blanco sobre fondo oscuro, oscuro sobre claro), enlaces Nosotros · Soluciones · Casos de éxito · Blog y CTA "Contáctenos". En móvil, menú a pantalla completa. | menú actual aud:18 | OK |
| S01 | Hero 100vh con vídeo, H1 con palabra que rota por letras, subtítulo y CTA doble | H1 "Soluciones [impactantes · impresas · sostenibles]". Las tres frases son literales de IG: aud:220, línea 2 y línea 8. Subtítulo "¡Todo lo que su marca requiere bajo un mismo techo!" (aud:222). Fondo: foto de planta con zoom lento mientras llega un vídeo. | aud:220-222 | **Vídeo PENDIENTE** |
| S02 | Frase de 80vh revelada letra a letra con el scroll y destello de color | "La Fábrica de las Grandes Ideas" | man:810 (eslogan) | OK |
| S03 | Dos tarjetas de valor numeradas 01/02 con icono | 01 "Todo bajo un mismo techo. Procesos y equipo a su servicio." · 02 "Respondemos solicitudes en tiempo récord de marcas nacionales e internacionales." | aud:352, aud:335 | OK |
| S04 | Marquee de logos de inquilinos | "Clientes" con Fundación Valle del Lili, Postobón, Coomeva, Dettol y Future/futupro | inventario §4 | **Logos HD y permiso PENDIENTES** |
| S05 | Cabecera negra con etiqueta, H2 y párrafo | Etiqueta "Nosotros". H2 "Somos la compañía de comunicación gráfica que soluciona de manera integral todas las necesidades para promocionar una marca, campaña o cualquier idea." Párrafo de aud:355. | aud:306, aud:355 | OK |
| S06 | Proceso de 4 pasos con discos apilados ligados al scroll (pestañas sticky en móvil) | 01 Planear y organizar · 02 Conceptualizar y crear · 03 Producimos y entregamos · 04 Servicio 360° (transporte, ensamble e instalación) | aud:503-514, aud:777 | OK. Los iconos de los discos son propios. |
| S07 | Cabecera, CTA y 3 contadores | H2 "No conocemos los límites" (aud:347). Contadores: 1.500 clientes felices (aud:346), 6.500 m² de planta (aud:690) y 460.000 pliegos diarios (aud:342) | inventario §3 | **Cifras a confirmar** |
| *nuevo* | Banda P04 (degradado oscuro → claro con el scroll, tomada de How we work) | Sostenibilidad: "Nuestro principal aliado: El Planeta Tierra" con texto de aud:243-244 y CTA a /nosotros#bic | aud:241-244 | OK |
| S08 | Servicios en negro con resplandor: 6 ítems con icono | **Las 8 líneas de negocio** (4×2 en desktop, 2 columnas en tablet, 1 en móvil), cada una con icono propio, nombre, una frase literal y enlace a su página | inventario §2 | OK. Adaptación de 6 a 8 ítems. |
| S09 | Carrusel de tarjetas con foto tratada, meta, flechas y puntos | "Casos de éxito y proyectos": Dettol como caso y proyectos de las galerías de cada línea (título literal + línea). La meta cambia LOCATION/TYPE por LÍNEA/CLIENTE cuando hay dato. | aud:1411-1416, galerías §2 | Solo hay 1 caso documentado |
| *nuevo* | Variante de S03 con N tarjetas numeradas (tomada de How we work) | **Testimonios**: 4 tarjetas 01–04 con la cita, el cargo y la empresa | aud:277-289 | OK, sin nombres de persona |
| S10 | Banda de 80vh con foto, titular centrado y CTA | "Creamos experiencias originales y generamos resultados memorables" con CTA a /contacto | aud:274 | OK |
| S11 | Footer negro fijo que se revela, con titular, newsletter, 4 columnas y logo 3D | Titular "No conocemos los límites" o el eslogan; se decide en la Fase 3. Newsletter "Reciba noticias de interés". Columnas: Empresa · Soluciones · Contacto (**3 sedes** con dirección y teléfono, mercadeo@, WhatsApp, PQRS, Trabaje con nosotros) · Síganos (Instagram, Facebook, Pinterest, YouTube). Además "Visita también: Imagraphic", IntraNet y legales. El logo 3D se cambia por el isotipo IG con el mismo giro. | aud:117-125 | Newsletter: **proveedor PENDIENTE** |

Reglas del mapeo:
- Las secciones nuevas reutilizan patrones que ya existen en la referencia: P04 y la variante N de S03.
- El blog no va en la home, porque la referencia no tiene esa sección. Se llega por la navegación y el footer.

## 7. Páginas internas

### 7.1 `/nosotros` ← About
S00 en modo claro → S01 sin rotación, con zoom al hacer scroll: "Somos la compañía de comunicación gráfica…" y foto *fabrica* → P02 "Le apostamos a la equidad e inclusión social", con 67 % mujeres, 43 madres cabeza de hogar, inclusión de personas sordas y Comfandi (aud:356-382) → P06 foto de planta con enlace al vídeo "Nuestra Planta" en YouTube (aud:408) → S07 cifras (los mismos contadores) → S02 cita del gerente Fernando Alomía con revelado letra a letra (aud:395) → P02 + P09 **Sostenibilidad y BIC**:
- La retícula de P09 cambia el equipo por tarjetas de **reconocimientos y certificaciones**: PNEIG 2018, Gobernación del Valle 2018 y los sellos.
- Cada tarjeta abre el panel lateral con el texto literal (aud:396-405).
- Debajo, una lista de documentos: Código de ética y reportes BIC 2020–2025.

Después siguen P07, un acordeón con Ambiente / Inclusión / Comunidad y sus viñetas literales (aud:365-394), luego S10 y S11. La referencia tiene una retícula de equipo, pero no hay datos del equipo, así que se reutiliza para reconocimientos.

### 7.2 `/soluciones` ← How we work
P01: "Soluciones impactantes para ideas inteligentes" (aud:220-221). Le siguen:
- S08 con las 8 líneas, que es el contenido principal.
- P03, acordeón horizontal de 4 pasos con los 4 diferenciales: "No conocemos los límites", "Entregas en cualquier lugar del MUNDO", "Todo bajo un mismo techo" y "Absoluta CONFIDENCIALIDAD" (aud:347-354).
- P04, sostenibilidad.
- P06, foto.
- S10 y S11.

La tabla P05 y las FAQ P07 de la referencia no se usan: IG no tiene datos comparativos ni FAQ, y crearlos sería inventar.

### 7.3 `/soluciones/:linea` (8 páginas, una plantilla)
1. **P01:** nombre de la línea, claim y foto.
2. **S03 variante N:** "¿Qué hacemos?", los ítems literales numerados.
3. **P03:** proceso de la línea si existe (por ejemplo, los 3 pasos de Agencia Creativa). Si no existe, se omite.
4. **S08:** retícula de "¿Cómo lo hacemos?" con los servicios literales.
5. **P08:** "Proyectos", la galería de la línea con tarjetas S09, sin filtros, con "Cargar más".
6. **S10:** CTA "Cotizar".
7. **S11.**

Las fotos de Soluciones impresas y de las 3 líneas Promos están **PENDIENTES** (inventario §12.9). Mientras tanto se usan las del sitio actual en la mejor calidad disponible.

### 7.4 `/casos-de-exito` ← Properties
P01 → P02 + P08: retícula filtrable por línea (Todas + líneas con proyectos), con tarjeta S09 y "Cargar más". El caso Dettol va destacado y abre el panel lateral de P09 con PROYECTO / EL RETO / LA ACCIÓN / RESULTADOS literales (aud:1411-1416). Cierra con S10 y S11. Que solo haya 1 caso documentado queda visible como **PENDIENTE**.

### 7.5 `/blog` ← Properties y plantilla legal
P01 + P08 con pestañas Noticias / Artículos (las categorías actuales) y tarjetas S09 con imagen, título y extracto. Cada artículo usa P12 (columna de 620 px) con el texto literal de sus 4 entradas. Hay que revisar los títulos y cuerpos cruzados (aud:101, **PENDIENTE** con IG).

### 7.6 `/contacto` ← Contact
**P10:**
- Campos: Nombre*, Correo*, Teléfono*, Empresa, una lista de "Línea de interés" con las 8 líneas (sustituye el campo de inversor acreditado de la referencia) y Mensaje.
- Casilla obligatoria de autorización de tratamiento de datos (Ley 1581) con enlace a la política.
- Campo trampa antispam.
- Validación accesible: mensajes propios, foco visible y estados de envío correcto y de error.

**P11:** 4 tarjetas: Cali, Bogotá, Miami (dirección, teléfono y enlace "Cómo llegar" a Google Maps **sin API key**) y "Escríbanos" (mercadeo@, WhatsApp y PQRS). Después P06 (que se oculta en móvil, como en la referencia) y S11.

### 7.7 Legales ← P12
- **Política de datos:** enlace al PDF actual. La versión HTML está **PENDIENTE** y su texto lo aprueba IG.
- **Política de cookies:** la actual describe cookies de WordPress, Complianz y WooCommerce que el sitio nuevo no usará, así que publicarla tal cual sería falso. La ruta y su texto dependen de D12 (analítica sí o no). Mientras IG no entregue el texto, la ruta no se publica.

## 8. Animaciones

Se implementan las 35 de `animaciones.md` con sus valores, con `motion/react`, Lenis y CSS, en el orden de integración de su §3. Diferencias deliberadas:
- **Movimiento reducido (D13, 2026-12-13, «término medio»).** Con `prefers-reduced-motion: reduce` rige la política `gentle` (`app/motion/policy.ts`): se mantienen el scroll suave (Lenis queda activo), los fundidos de opacidad y los cambios de color; se quitan desplazamientos, zoom, escalas, rotaciones, parallax, marquee y la palabra rotatoria, que quedan en su estado final y visibles. Los contadores muestran su valor final. Los valores ligados al scroll comparten un único suavizado (`SCROLL_SMOOTH`, rigidez 235, amortiguación 70). Sin la preferencia, todo es igual que la referencia.
- A38 (cursor oculto) no se replica.
- A10 y A37 (vídeos) dependen de material de IG.

## 9. Contenido pendiente (no se inventa)

1. **Vídeo para el hero:** MP4 corto de la planta. Mientras llega, foto con zoom.
2. **Logos de clientes en alta calidad con permiso de uso.** Además, aclarar si es "Future" o "futupro".
3. **Cifras en conflicto:** año de fundación (1989 vs 1990/1999), número de colaboradores (280/200/187) y 460.000 pliegos/día frente a "100 mil pliegos por hora".
4. **Sedes:** email por sede, horario, teléfono en formato internacional, fotos y si es planta u oficina. Para Miami falta la ciudad y el estado en la dirección.
5. **Casos de éxito:** solo existe Dettol, sin año. Faltan más casos y testimonios con nombre, fecha y permiso.
6. **BIC:** el reporte 2021 da 404, el de 2022 apunta a un archivo de 2023 y falta un texto que explique qué es una empresa BIC. Hay que confirmar las certificaciones vigentes (Bureau Veritas, Sedex, sello de tinta).
7. **Política de datos** en HTML y texto de autorización Ley 1581 aprobado por IG.
8. **Fotos** de Soluciones impresas y de las 3 líneas Promos. Las fotos actuales muestran marcas de terceros, y se mantiene el aviso "Las marcas mostradas solo tienen fines ilustrativos".
9. **Proveedor del newsletter** y **destino de los envíos** del formulario.
10. **Redes:** confirmar si existen LinkedIn o canal de YouTube oficiales.
11. **Blog:** títulos y cuerpos cruzados, slug de prueba (`texto-prueba-noticia`) y sin fechas.
12. **Isotipo 3D animado** para el footer (opcional). Mientras tanto, versión estática.
13. **Paleta secundaria** de los íconos (verde lima, azul petróleo, guinda, naranja) sin valores hex, y sin manual de marca.

## 10. Restricciones técnicas
- Fuente Aspekta (SIL OFL): se autoaloja desde la fuente oficial que verifique `sistema-diseno.md`, nunca desde framerusercontent.com.
- Imágenes de IG: las 29 curadas en `public/heroes/img/` y las que se descarguen de imagenesgraficas.com (host permitido). Se convierten a AVIF/WebP con tamaños por breakpoint.
- Sin claves en el cliente. Si el formulario necesita un proveedor con API key, va en una variable de entorno de Vercel y una función serverless.
- La clave de Google Maps de la auditoría (`docs/research/auditoria-sitio-actual.md:1453-1457`) está publicada en GitHub. Hay que tacharla y la empresa debe rotarla (decisión D8).

## 11. Decisiones del usuario
Están en el plan (`docs/superpowers/plans/2026-11-23-clon-equitify-ig.md`, sección "Decisiones"), agrupadas en una sola lista.

## 12. Criterios tomados por el coordinador (revisables)

Salen de la revisión del diseño hecha por un subagente.

- **Lo pendiente no se muestra al público.** Un ítem sin dato se omite, o la sección usa la variante que no lo necesita: por ejemplo, marquee con nombres en texto. En las vistas previas, la variable de build `VITE_SHOW_PENDING=1` agrega una etiqueta "PENDIENTE" para revisar. El modelo de datos marca `pending?: string` por ítem.
- **Fidelidad medible.** El texto, la paleta y el número de ítems cambian a propósito, así que el pixel-diff bruto no sirve como criterio. Se mide en tres capas:
  1. Métricas de layout de craft-anything por sección y ancho, con estas tolerancias: alto ±5 %, paddings y gaps ±4 px, tamaños, interlineado y tracking de texto exactos, breakpoints exactos.
  2. Valores de animación contra `animaciones.md`: tiempos ±10 %, posiciones ±10 px.
  3. Pixel-diff con texto e imágenes enmascarados, como señal para la crítica de diseño y no como bloqueo.
- **Capturas de la referencia.** Son de un sitio de terceros, así que no se versionan. Se vuelven a capturar en el momento de verificar, y en el repo solo quedan las métricas y los informes.
- **La plantilla de `src/` se reemplaza.** Es un proyecto ajeno: una página de estrategia en redes sociales, según `metadata.json`. Los prototipos de `public/heroes/*.html` siguen la decisión D10.
- **Vistas previas sin indexar.** Las previews de Vercel llevan `noindex`. Las 301 de `vercel.json` quedan escritas, pero solo actúan si el dominio migra (D11).

## 13. Lo que queda al constructor
- Nombres de componentes, estructura de carpetas, división en archivos y pruebas visuales. El criterio es el pixel-diff de craft-anything (`web_pixels_compare`) por sección y ancho, con las zonas de ruido excluidas.
- Iconografía de línea propia, coherente con el trazo medido en la referencia.
- Tratamiento de imagen (desaturación y capas) ajustado a la paleta elegida.
