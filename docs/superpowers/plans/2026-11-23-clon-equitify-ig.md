# Plan de implementación: sitio de Imágenes Gráficas con la estructura de equitifyasset.com

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir el sitio de Imágenes Gráficas BIC S.A.S. con la estructura, la tipografía, el layout y las 35 animaciones medidas de equitifyasset.com, usando solo contenido literal de IG, y desplegarlo en vistas previas de Vercel desde `claude/exciting-allen-3jyvqo`.

**Architecture:** Vite + React 19 + React Router v7 en modo framework con `ssr:false` y `prerender` de todas las rutas (HTML estático por URL). Tailwind 4 con tokens de paleta conmutables (`data-palette`). El movimiento usa `motion/react` (springs y scroll), Lenis enganchado al `frame` de motion y CSS para el marquee y los hovers. El contenido vive en módulos tipados con cita a la fuente. El formulario y el newsletter van por funciones serverless de Vercel (`/api`).

**Tech Stack:** Vite 6, React 19, React Router 7, Tailwind CSS 4, motion 12, lenis 1.3, Vitest, Playwright (preinstalado), @axe-core/playwright, craft-anything 0.6.1 (comparación visual), Vercel.

**Spec:** `docs/superpowers/specs/2026-11-23-clon-equitify-ig-design.md` (léelo con `docs/clon/analisis/*.md`, `docs/clon/sistema-diseno.md` y `docs/research/inventario-contenido-ig.md`).

## Global Constraints

- Las cifras, nombres, clientes, testimonios, casos, direcciones y teléfonos solo pueden ser textos literales de `docs/research/inventario-contenido-ig.md`, con su cita (`aud:N`, `man:N`, `tok:N`). Lo que falte se muestra como ausencia, nunca se rellena.
- Prohibido copiar de equitifyasset.com textos, imágenes, logos, vídeos, código o fuentes servidas desde framerusercontent.com.
- Fuente única: Aspekta Variable a `font-weight: 400`, autoalojada desde su fuente oficial (SIL OFL). Sin negritas.
- Breakpoints: `phone ≤719`, `tablet 720–1199`, `desktop ≥1200`. Valores fijos por breakpoint, sin `clamp`.
- Escala tipográfica y espaciados: la de `docs/clon/analisis/home-secciones.md` → "Tokens globales". Por ejemplo, H1 78.88/59.04/47.04, H2 64/56/42.08 y cuerpo 17.6/17.6/18.08 px.
- Retícula: márgenes de 16 px (8 en phone), sin contenedor estrecho (máximo 1920), rieles de 1 px. Esquinas rectas salvo controles (radio 40 en píldoras, 99 en el campo de email, círculos de 40–42 px).
- Alturas: hero 100vh; S02 y S10 80vh; footer fijo revelado de 100vh en tablet y desktop y en el flujo normal en phone.
- Valores de movimiento: los de `docs/clon/analisis/animaciones.md` (tabla §1 y fichas §2). Todo el movimiento respeta `prefers-reduced-motion` según D13: solo fundidos de opacidad y color, Lenis activo y el contenido en su estado final.
- El HTML prerenderizado debe contener todo el texto visible. Ningún contenido puede depender de JS para existir.
- Sin claves en el bundle del cliente. Los mapas son enlaces `https://www.google.com/maps/search/?api=1&query=…` sin API key.
- `lang="es-CO"`, sin `hreflang`.
- Commits pequeños en `claude/exciting-allen-3jyvqo`. Nada de merge a `main` ni promoción a producción sin aprobación del usuario.

## Review Focus

1. **Movimiento reducido (D13):** con `prefers-reduced-motion: reduce`, todo el texto se ve (a opacidad 1 al entrar en pantalla), sin desplazamientos ni escalas y con Lenis activo. Las letras de S02 siguen el scroll solo con opacidad, los contadores con su valor final, la palabra rotatoria fija y el footer accesible. Prueba en la Tarea 13, `reduced-motion.spec`.
2. **Sin JS o antes de hidratar:** el HTML prerenderizado contiene el texto de cada sección. Los estados `initial` de motion no pueden dejar `opacity:0` en el HTML del servidor. Prueba en la Tarea 3, `prerender-html.test`.
3. **Teclado dentro del footer fijo y del nav que se oculta:** al tabular hasta un enlace del footer, este se vuelve visible, y el nav oculto reaparece cuando recibe el foco. Prueba en la Tarea 13, `a11y.spec`.
4. **Formulario en malas condiciones:** doble envío, red caída, campo trampa lleno, casilla Ley 1581 sin marcar y teléfono con formato internacional. Prueba en la Tarea 11.
5. **Marquee con pocos logos en pantallas anchas:** con 5 elementos a 1920 px el bucle no deja huecos. Prueba en la Tarea 7, `marquee-loop.spec`.

---

## Decisiones (una sola lista para el usuario)

| ID | Decisión | Opciones | Recomendación |
|---|---|---|---|
| D1 | **Paleta** | A: la de la referencia (#c83e07 / #fbfbfb / #000 / #534f4d). B: marca IG (navy #0a1538 + amarillo #ffd602) sobre los mismos roles. | Ver `docs/clon/sistema-diseno.md`, contrastes medidos |
| D2 | **Stack** | A: Vite + React Router 7 con prerender, reutilizando la plantilla. B: Next.js. C: Astro + islas. | A |
| D3 | **Tipografía** | Aspekta, idéntica a la referencia y libre, o Montserrat, la de marca IG. | Aspekta |
| D4 | **Fondo del hero** | Foto de planta con zoom lento hasta tener un MP4, o esperar el vídeo. | Foto ahora y vídeo después |
| D5 | **Destino del formulario y del newsletter** | (a) Función de Vercel + proveedor de email con API key en variables de entorno, que pide credenciales. (b) Solo `mailto:` mientras tanto. | (a) |
| D6 | **Cifras de los contadores** | Confirmar 1.500 clientes, 6.500 m² y 460.000 pliegos diarios, y cuál año de fundación se publica (1989). | Usar las 3 y no publicar el año hasta que se confirme |
| D7 | **Marquee de clientes** | Nombres en texto hasta tener logos HD con permiso, u ocultar la sección hasta tenerlos. | Nombres en texto |
| D8 | **Clave de Google Maps publicada** en `docs/research/auditoria-sitio-actual.md:1453-1457` | Tacharla ya en un commit (el historial la conserva) e IG la rota o la restringe. | Tacharla ya y rotarla |
| D9 | **Alcance** | Home, Nosotros, Soluciones, 8 líneas, Casos, Blog (4 artículos), Contacto y legales (datos; cookies según D12). Inglés fuera de alcance. | Aprobar así |
| D10 | **Prototipos anteriores** en `public/heroes/*.html` | Mantenerlos accesibles en `/heroes/` o quitarlos (las imágenes de `public/heroes/img/` se reutilizan). | Mantenerlos hasta el cierre |
| D11 | **Dominio y WordPress** | (a) Por ahora solo vistas previas: la IntraNet (`/index.php/intranet/`, login de WordPress) y los PDF siguen enlazados con URL absoluta a www.imagenesgraficas.com. (b) Planear ya la migración: decidir adónde va WordPress (p. ej. un subdominio para la IntraNet), copiar los PDF, definir quién controla el DNS y excluir la IntraNet de las 301. | (a) en este proyecto y (b) como paso aparte |
| D12 | **Analítica y cookies** | Sin analítica al lanzar, sin banner y con política de cookies breve que redacta y aprueba IG. O con analítica, banner de consentimiento (Ley 1581) y política acorde. | Sin analítica al lanzar |
| D13 | **Movimiento reducido** | (a) Quitar todo movimiento y apagar Lenis (plan original). (b) Término medio: con la preferencia se mantienen Lenis, los fundidos de opacidad y los cambios de color, y se quitan desplazamientos, zoom, escalas, rotaciones, parallax, marquee y palabra rotatoria (contadores con valor final). | (b), política `gentle` en `app/motion/policy.ts` |

Si se elige D2-B o D2-C, cambian las Tareas 1 y 3. El resto del plan sigue igual.

**Resueltas el 2026-11-29.** El usuario delegó las decisiones y se aplicaron todas las recomendaciones:
- D1 = B (`data-palette="b"` por defecto). D2 = A. D3 = Aspekta. D4 = foto ahora.
- D5 = función de Vercel. Si faltan `MAIL_API_KEY` o `MAIL_TO`, `POST /api/contacto` responde 503 `{ok:false, reason:"not_configured"}` y la interfaz ofrece un enlace `mailto:` con los datos.
- D6 = 1.500 / 6.500 m² / 460.000, sin año de fundación. D7 = nombres en texto.
- D8 = clave tachada (el 2026-11-29). La rotación queda pendiente en manos de IG.
- D9 = aprobado. D10 = mantener. D11 = solo vistas previas. D12 = sin analítica y sin `/politica-de-cookies` hasta tener el texto de IG.
- D13 (2026-12-13) = (b) término medio: con «Reducir movimiento» Lenis sigue activo; solo fundidos de opacidad y color; sin desplazamientos, escalas, zoom, parallax ni bucles.

**Reglas del chequeo previo** (también en el registro de avance de la ejecución):
- R1. Las Tareas 6 a 11 corren en paralelo, cada una en su propio worktree de git, y el coordinador las integra en orden.
- R2. Cada tarea paralela escribe su propio `tests/e2e/motion-<seccion>.spec.ts`. Ninguna edita un spec compartido.
- R3. La Tarea 4 crea la ruta de laboratorio `/_lab/:section`, que carga `app/sections/**/*.lab.tsx` con `import.meta.glob`. Esa ruta no se prerenderiza, no entra en el sitemap y responde 404 en producción. Las tareas paralelas montan sus secciones ahí y no tocan `routes.ts` ni las rutas reales (eso es de la Tarea 12).
- R4. Todas las dependencias se instalan en la Tarea 1. Las tareas paralelas no tocan `package.json`.
- R5. La superficie se declara con `data-surface="light|dark|media"`, como en `sistema-diseno.md` §1.1, en lugar de `data-nav-tone`.
- R6. La regla de `initial={false}`/HTML visible de la Tarea 3 se decide en `app/motion/primitives.tsx`, que pertenece a la **Tarea 4**.
- R7. `prerender-html.test` se ejecuta sobre las rutas que existan en cada momento y se vuelve a correr en las Tareas 12 y 13.
- R8. Las imágenes usan `/heroes/img/*` hasta que la Tarea 12 genere `public/img/**`.

## Skills por fase

| Fase | Skills |
|---|---|
| 3 · Contenido y SEO | design:ux-copy, humanizer (más su script de verificación), seo, marketing:seo-audit y small-business:seo-ai-visibility |
| 4 · Construcción | subagent-driven-development, dispatching-parallel-agents, executing-plans, test-driven-development (solo Tarea 11), systematic-debugging |
| 5 · Revisión | design:design-critique, design:accessibility-review, code-review, superpowers:requesting-code-review, security-review, verification-before-completion |
| 6 · Entrega | run, MCP de Vercel y GitHub, superpowers:finishing-a-development-branch |

## Estructura de archivos

```
react-router.config.ts            ssr:false, prerender(): todas las rutas (incluye 8 líneas y 4 posts)
vite.config.ts                    reactRouter() + tailwindcss()
vercel.json                       outputDirectory build/client, redirecciones 301 /index.php/*, cabeceras de seguridad
app/root.tsx                      <html lang="es-CO" data-palette>, fuentes, LenisProvider, Navbar, FooterReveal
app/routes.ts                     tabla de rutas
app/routes/*.tsx                  una por página (home, nosotros, soluciones._index, soluciones.$linea, casos-de-exito,
                                  blog._index, blog.$slug, contacto, politica-de-cookies, politica-de-datos)
app/styles/tokens.css             @theme + [data-palette=a|b] (de sistema-diseno.md)
app/styles/app.css                base, rieles, utilidades de tipo por breakpoint, marquee y hovers CSS
app/motion/tokens.ts              springs y easings de animaciones.md §2.0
app/motion/LenisProvider.tsx      Lenis sincronizado con frame de motion
app/motion/primitives.tsx         Reveal, RevealUp, EyebrowReveal (A14, A16, A17, A19, A33)
app/components/layout/            Navbar.tsx, MobileMenu.tsx, FooterReveal.tsx, GridRails.tsx
app/components/ui/                PillButton.tsx, ArrowCircle.tsx, Eyebrow.tsx, CornerMarkers.tsx, Icon.tsx (iconos propios)
app/sections/home/                Hero.tsx, Statement.tsx, ValueCards.tsx, LogoMarquee.tsx, AboutProcess.tsx,
                                  Stats.tsx, GradientBand.tsx, Services.tsx, CaseCarousel.tsx, CtaBand.tsx
app/sections/pages/               InnerHero.tsx (P01), SplitHeader.tsx (P02), StepAccordion.tsx (P03), PhotoBand.tsx (P06),
                                  FaqAccordion.tsx (P07), FilterGrid.tsx (P08), SideDrawer.tsx (P09),
                                  ContactForm.tsx (P10), ContactCards.tsx (P11), LegalLayout.tsx (P12)
app/content/                      types.ts, site.ts, home.ts, lineas.ts, casos.ts, testimonios.ts, nosotros.ts,
                                  blog.ts, legales.ts, microcopy.ts, correcciones.ts
app/seo/                          meta.ts, jsonld.ts
app/lib/                          contact-schema.ts, mailer.ts
api/contacto.ts, api/newsletter.ts
scripts/optimize-images.mjs       descarga de imagenesgraficas.com + AVIF/WebP por tamaño → public/img/
tests/unit/                       content-literal.test.ts, contact-schema.test.ts, api-contacto.test.ts,
                                  api-newsletter.test.ts, seo.test.ts, prerender-html.test.ts
tests/e2e/                        layout.spec.ts, motion.spec.ts, marquee-loop.spec.ts, reduced-motion.spec.ts,
                                  a11y.spec.ts, form.spec.ts
tests/compare/                    compare-reference.mjs (craft-anything) y reference-values.json (valores de animaciones.md)
```

---

## Fase 3: Contenido, copy y SEO

### Task 1: Base del proyecto (prerequisito de todo)

**Files:**
- Modify: `package.json`, `vite.config.ts`, `index.html` (se elimina; la shell pasa a `app/root.tsx`), `tsconfig.json`
- Create: `react-router.config.ts`, `app/root.tsx`, `app/routes.ts`, `app/routes/home.tsx` (vacía), `vercel.json`, `app/styles/tokens.css`, `app/styles/app.css`, `public/fonts/aspekta/*`
- Delete: `src/` (plantilla), deps `@google/genai`, `express`, `dotenv`, `framer-motion`, `@studio-freight/lenis`, `@types/express`, `tsx`

**Interfaces:**
- Produces: `data-palette` en `<html>` con los valores `"a" | "b"` (por defecto según D1); clases CSS `.t-h1 .t-h2 .t-h3 .t-h4 .t-body .t-eyebrow .t-label .t-stat` con valores por breakpoint; variables `--c-accent --c-bg --c-ink --c-muted --c-line --c-line-dark` y el resto de `sistema-diseno.md`.

- [ ] Instalar `react-router@7 @react-router/dev@7 vitest @axe-core/playwright` y quitar las dependencias de arriba. `npm run build` termina con 0 errores.
- [ ] `react-router.config.ts`: `{ ssr: false, prerender: async () => [...rutas] }`. Rutas tomadas de `app/content/lineas.ts` y `blog.ts` (de momento solo `/`).
- [ ] `tokens.css` copiado de `docs/clon/sistema-diseno.md` §4. `app.css` con las clases de tipo y los breakpoints `@media (min-width:720px)` y `(min-width:1200px)`.
- [ ] Aspekta autoalojada con `@font-face { font-display: swap }` y `preload` del woff2 variable.
- [ ] `vercel.json`: `outputDirectory: "build/client"`, redirecciones 301 de las URLs actuales (`/index.php/nosotros/` → `/nosotros`, las 8 líneas, `/index.php/casos-de-exito/`, `/index.php/blog/`, `/index.php/contacto/`, posts) y cabeceras `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`.
- [ ] Verificar: `npm run build && ls build/client/index.html` existe. `npx react-router typegen` sin errores.
- [ ] Commit `chore: base React Router 7 con prerender, tokens y Aspekta`.

### Task 2: Contenido literal con citas (skills: ux-copy y humanizer)

**Files:**
- Create: `app/content/types.ts`, `site.ts`, `home.ts`, `lineas.ts`, `casos.ts`, `testimonios.ts`, `nosotros.ts`, `blog.ts`, `legales.ts`, `microcopy.ts`, `correcciones.ts`
- Test: `tests/unit/content-literal.test.ts`

**Interfaces:**
- Produces: `type Lit = { text: string; src: string }` (`src` como `"aud:352"`); `type Img = { src: string; alt: Lit | "" }`; `type Item = { title: Lit; body?: Lit; image?: Img }`; `type Proyecto = { titulo: Lit; descripcion: Lit; linea: LineaSlug; imagen: Img; cliente?: Lit }`; `type Sede = { ciudad: "Cali" | "Bogotá" | "Miami"; direccion: Lit; telefono: Lit; telHref: string; mapsQuery: string }`; `type Linea = { slug: LineaSlug; nombre: Lit; claim: Lit; queHacemos: Item[]; comoLoHacemos: Item[]; proceso?: Item[]; proyectos: Proyecto[]; imagen: Img }`; `LineaSlug` es la unión de los 8 slugs (`agencia-creativa | soluciones-impresas | visibilidad-de-marca | agencia-btl | promos-gifts-importados | promos-gifts-en-stock | promos-gifts-a-la-medida | soluciones-sostenibles`); `site.sedes: Sede[]` con `ciudad: "Cali" | "Bogotá" | "Miami"`. `microcopy.ts` contiene solo textos de interfaz (botones, etiquetas, errores, éxito, vacío), sin datos. Todo tipo de contenido admite `pending?: string`: el ítem se omite en el build público y se marca "PENDIENTE" si `import.meta.env.VITE_SHOW_PENDING === "1"`.

- [ ] Escribir la prueba `content-literal.test.ts`: recorre todos los `Lit` exportados y espera que `normalize(inventario).includes(normalize(lit.text))`, donde `normalize` = NFKC + espacios colapsados + sin comillas tipográficas. También acepta `lit.text` que coincida tras aplicar a la inversa una corrección de `correcciones.ts` (p. ej. `Heidelberg` ↔ `Heilderberg`, `más` ↔ `mas`, cada una con su cita). Otro caso espera que ningún `Lit` tenga `src` vacío.
- [ ] Ejecutar `npx vitest run tests/unit/content-literal.test.ts`. Debe fallar porque aún no hay contenido.
- [ ] Poblar los módulos siguiendo el mapeo del spec §6–7. El microcopy se redacta con **design:ux-copy**: CTAs, etiquetas y ayudas de campo, errores por campo, éxito, fallo de red, "Cargar más" y estados vacíos.
- [ ] Pasar **humanizer** solo por `microcopy.ts` y por los textos de conexión (nunca por un `Lit`). Ejecutar su script de verificación para confirmar que no se perdió ni se agregó ninguna cifra, nombre o dato, y guardar la salida en `docs/clon/verificacion-humanizer.txt`.
- [ ] Ejecutar la prueba. Debe pasar.
- [ ] Commit `feat(content): contenido literal de IG con citas y microcopy`.

### Task 3: SEO (skills: seo, seo-audit y seo-ai-visibility)

**Files:**
- Create: `app/seo/meta.ts`, `app/seo/jsonld.ts`, `public/robots.txt`, `scripts/sitemap.mjs` (genera `build/client/sitemap.xml` en el postbuild)
- Test: `tests/unit/seo.test.ts`, `tests/unit/prerender-html.test.ts`

**Interfaces:**
- Produces: `pageMeta(route: RouteId): MetaDescriptor[]` (title ≤60, description ≤155, canonical, og:title/description/image/locale `es_CO`, twitter:card); `organizationLd(): object`; `localBusinessLd(sede: Sede): object` (LocalBusiness con `address` y `telephone` literales; sin `openingHours` porque es PENDIENTE).

- [ ] `seo.test.ts`: cada ruta prerenderizada tiene un `<title>` único, `meta[name=description]` única, `link[rel=canonical]` absoluto, `og:image`, 1 `Organization` y, en `/` y `/contacto`, 3 `LocalBusiness` cuyas `address.streetAddress` son exactamente "Calle 24 No. 4-31", "Calle 127c 4-51" y "390 NW 86th Ct #8 33126". El `sitemap.xml` lista todas las rutas de `prerender()`. `robots.txt` apunta al sitemap.
- [ ] `prerender-html.test.ts`: para cada HTML de `build/client/**/index.html`, el texto de cada `Lit` de esa página aparece en el HTML, y ningún elemento con texto lleva `style="opacity:0"` en línea.
- [ ] Ejecutar `npm run build && npx vitest run tests/unit/seo.test.ts tests/unit/prerender-html.test.ts`. Debe fallar.
- [ ] Implementar `meta` en cada ruta (export `meta`) y el `<script type="application/ld+json">` en `root.tsx` y en contacto. Las primeras animaciones deben usar `initial={false}` en SSR o estilos aplicados tras hidratar (decisión en `app/motion/primitives.tsx`, Tarea 5).
- [ ] Ejecutar la prueba. Debe pasar. Revisión con **marketing:seo-audit** y **small-business:seo-ai-visibility**, con los hallazgos en `docs/clon/seo-audit.md`.
- [ ] Commit `feat(seo): meta, Open Graph, JSON-LD, sitemap y robots`.

---

## Fase 4: Construcción

Orden: Tareas 4 y 5 en secuencia. Después las Tareas 6 a 11 **en paralelo** (subagentes con dispatching-parallel-agents, cada uno en su propia carpeta). Por último la Tarea 12.

### Task 4: Primitivas de movimiento y UI

**Files:** `app/motion/tokens.ts`, `LenisProvider.tsx`, `primitives.tsx`, `app/components/ui/*`, `app/components/layout/GridRails.tsx`. Test: `tests/e2e/layout.spec.ts` (parcial).

**Interfaces:**
- Produces:
  - `SPRING = { nav: {stiffness:200, damping:30}, appear: {stiffness:500, damping:80}, button: {stiffness:505, damping:36}, eyebrow: {stiffness:540, damping:64} }`
  - `EASE = { ui: [0.4,0,0.2,1], word: [0.11,0.72,0,1], carousel: [0.32,0.72,0,1] }`
  - `<LenisProvider>` (lerp 0.1; activo también con movimiento reducido, D13)
  - `<Reveal kind="fade"|"up"|"eyebrow" once? delay?>`
  - `<PillButton href arrow?>`, que pasa a `rgb(189,50,0)` en hover o al equivalente de la paleta B (A04, A09)
  - `<Eyebrow label>` (A16)
  - `<CornerMarkers>`
  - `<GridRails tone="light"|"dark">`

- [ ] `layout.spec.ts`: a 1440 los rieles están en x=16 y x=1423, y a 390 en x=8 y x=381. `PillButton` mide 42 px de alto con radio 40. El `font-weight` computado de todo texto es 400.
- [ ] Implementar y ejecutar `npx playwright test tests/e2e/layout.spec.ts --trace off`. Debe pasar.
- [ ] Commit.

### Task 5: Navbar, menú móvil y footer revelado

**Files:** `app/components/layout/Navbar.tsx`, `MobileMenu.tsx`, `FooterReveal.tsx`. Test: `tests/e2e/motion.spec.ts` (bloques `nav` y `footer`).

**Interfaces:**
- Consumes: Tarea 4
- Produces: `<Navbar tone>` (A01 entrada con delay 0.3 s y SPRING.nav; A02 color de enlaces según la sección bajo el nav: cada `<section data-nav-tone="light|dark">` lo declara); `<FooterReveal>` (A34: `position:fixed` en ≥720 con un espaciador de 100vh y el contenido con y 125→0; en el flujo normal en <720).

- [ ] `motion.spec.ts › nav`:
  - a 1440 el nav sigue visible tras bajar 2000 px y los enlaces cambian a `rgb(0,0,0)` sobre una sección clara;
  - a 768 el nav queda oculto (`translateY<0`) al bajar 300 px y visible al subir 100 px;
  - el menú móvil abre a 100vh con fondo negro y se cierra con Esc, devolviendo el foco al botón.
- [ ] `motion.spec.ts › footer`:
  - a 1440 el `position` computado es `fixed` y, al final del documento, el titular del footer está dentro del viewport;
  - a 390 es `static`.
- [ ] Implementar, ejecutar y commit.

### Task 6 (paralela): Home S01 Hero y S02 Declaración

**Files:** `app/sections/home/Hero.tsx`, `Statement.tsx`. Test: `motion.spec.ts › hero, statement`.

**Interfaces:**
- `<Hero words: Lit[] subtitle: Lit media: {poster: string; video?: string}>`: A06 rota por letra cada 2.75 s, con 1.375 s por letra, EASE.word, entrada en y 150%→0 y salida en 0→−150%, y stagger de 0.55/(n−1) s al entrar y 0.4125/(n−1) s al salir. A07, A08 y A10, este último con la foto y zoom lento si no hay vídeo (D4).
- `<Statement text: Lit>`: A11 hace pasar cada letra de opacidad 0.15 a 1 en secuencia con `useScroll({offset:["start 0.9","end 0.6"]})`. A12 pone la letra en `--c-accent` al llegar a 1 y vuelve al color base en 300 ms lineales tras ~0.75 s.

- [ ] Pruebas:
  - la palabra visible cambia 3 veces en 8.25 s ±0.3;
  - el hero mide `window.innerHeight` y S02 mide 0.8 × innerHeight;
  - con S02 a mitad de su rango, la letra en la posición N/2 tiene una opacidad entre 0.4 y 0.8.
- [ ] Implementar, ejecutar y commit.

### Task 7 (paralela): S03 Tarjetas de valor (variante N), S04 Marquee y Testimonios

**Files:** `ValueCards.tsx`, `LogoMarquee.tsx`. Test: `motion.spec.ts › s03`, `marquee-loop.spec.ts`.

**Interfaces:**
- `<ValueCards items: {num: string; title: Lit; body: Lit; icon?: IconName; meta?: Lit[]}[]>`: A13, títulos con opacidad 0.5→1 e y −32→0 ligados al scroll con suavizado. Se reutiliza para los testimonios con `meta = [cargo, empresa]`.
- `<LogoMarquee items: {name: Lit; logo?: string}[]>`: A15 en CSS a 50 px/s hacia la izquierda, sin pausa en hover. Los ítems se duplican las veces necesarias para cubrir 2 × viewport.

- [ ] `marquee-loop.spec.ts`: a 1920 y a 390, en 4 muestreos a lo largo de 10 s, el ancho visible de la pista siempre cubre el viewport (sin hueco) y la velocidad medida es de 50±3 px/s.
- [ ] Implementar, ejecutar y commit.

### Task 8 (paralela): S05 y S06 Nosotros + Proceso

**Files:** `AboutProcess.tsx`. Test: `motion.spec.ts › s06`.

**Interfaces:**
- `<AboutProcess label header body steps: {num; title: Lit; body: Lit; icon}[4]>`:
  - ≥720: retícula de 3 columnas (2 en tablet) con discos centrales. A21 desplaza los discos: el disco 1 va de y 0 a +46; los discos 2, 3 y 4 van de −160, −320 y −480 a 0 en 300 px de scroll, empezando cuando la columna llega al 50% del viewport. A22 pasa el disco activo de grayscale 1 a 0 con SPRING.nav.
  - <720: A23, bloque de 3.2 × vh con panel sticky top 70 y pestañas (PLANEAR, CREAR, PRODUCIR, INSTALAR; el texto final sale de la Tarea 2).

- [ ] Pruebas:
  - a 1440, la `translateY` del disco 4 vale −480±10 antes del rango y 0±10 después;
  - a 390, la pestaña activa pasa de 01 a 04 al recorrer el bloque.
- [ ] Implementar, ejecutar y commit.

### Task 9 (paralela): S07 Cifras, P04 Banda degradada y S10 Banda CTA

**Files:** `Stats.tsx`, `GradientBand.tsx`, `CtaBand.tsx`. Test: `motion.spec.ts › s07, p04, s10`.

**Interfaces:**
- `<Stats header stats: {value: number; prefix?: string; suffix: string; label: Lit}[3]>`: A24 con conteo lineal de 1.5 s que se reinicia al salir del viewport; A25 en el contenedor. Los valores salen de `home.ts` (D6).
- `<GradientBand title: Lit body?: Lit cta?>`: P04, 100vh; el fondo pasa de oscuro con resplandor a `--c-bg` y el titular de claro a oscuro con el scroll.
- `<CtaBand title: Lit image cta>`: A32 con escala 1.1→1 en `["start end","end end"]`; A33 con las líneas en opacidad 0→1 e y 44→0.

- [ ] Pruebas:
  - 1.8 s después de entrar en el viewport, cada contador muestra exactamente el texto final ("1.500", "6.500 m²", "460.000");
  - con la banda P04 centrada, el fondo computado es intermedio entre los dos extremos.
- [ ] Implementar, ejecutar y commit.

### Task 10 (paralela): S08 Servicios (8 líneas) y S09 Carrusel

**Files:** `Services.tsx`, `CaseCarousel.tsx`. Test: `motion.spec.ts › s09`.

**Interfaces:**
- `<Services items: Linea[]>`: 4×2 en desktop, 2 columnas en tablet, 1 en phone; con resplandor solo en desktop y sticky en phone (A27).
- `<CaseCarousel cards: {title: Lit; image: string; meta: {label: string; value: Lit}[]; href?: string}[]>`:
  - A28: entrada con stagger de 60 ms.
  - A29: flechas, puntos y arrastre con snap, sin autoplay.
  - A30: en hover, saturate 0.4→0.9 y las capas de tinte de 1→0 con spring k100 c16.
  - Tratamiento de imagen según `sistema-diseno.md` §5.

- [ ] Pruebas:
  - un clic en la flecha derecha mueve la pista exactamente (ancho de tarjeta + gap) ±2 px;
  - el foco por teclado en la flecha es visible;
  - con hover, el `filter` de la imagen termina en `saturate(0.9)`.
- [ ] Implementar, ejecutar y commit.

### Task 11 (paralela, TDD): Formulario de contacto, newsletter y P10/P11

**Files:** `app/lib/contact-schema.ts`, `app/lib/mailer.ts`, `api/contacto.ts`, `api/newsletter.ts`, `app/sections/pages/ContactForm.tsx`, `ContactCards.tsx`. Tests: `tests/unit/contact-schema.test.ts`, `api-contacto.test.ts`, `api-newsletter.test.ts`, `tests/e2e/form.spec.ts`.

**Interfaces:**
- `type ContactInput = { nombre: string; correo: string; telefono: string; empresa?: string; linea?: LineaSlug; mensaje?: string; autorizaDatos: boolean; website?: string }`
- `validateContact(input: unknown): { ok: true; data: ContactInput } | { ok: false; errors: Partial<Record<keyof ContactInput, string>> }`. Los mensajes salen de `microcopy.ts`.
- `api/contacto.ts`: `export async function POST(req: Request): Promise<Response>`. Devuelve 200 `{ok:true}`; 400 `{errors}`; 202 `{ok:true}` sin enviar nada si `website` llega lleno; 405 para métodos que no sean POST; 502 si falla el proveedor. Las credenciales se leen de `process.env.MAIL_API_KEY` y `MAIL_TO`, nunca del cliente.
- `sendMail(msg: {subject: string; text: string; replyTo: string}, deps?: {fetch: typeof fetch; env: Record<string, string|undefined>}): Promise<void>`

- [ ] Primero las pruebas, que deben fallar:
  - `validateContact` sin `autorizaDatos` da el error `autorizaDatos`;
  - `correo` "ana@" da error;
  - `telefono` "+57 318 363 7106" es válido y "abc" no;
  - `nombre` con solo espacios da error;
  - `linea` fuera de los 8 slugs da error;
  - `mensaje` de más de 5000 caracteres da error;
  - `POST` con `website` lleno da 202 y `sendMail` no se llama;
  - `POST` con un JSON inválido da 400;
  - si el proveedor lanza un error, la respuesta es 502 y no expone detalles;
  - un `GET` da 405.
- [ ] Ejecutar `npx vitest run tests/unit/contact-schema.test.ts tests/unit/api-contacto.test.ts`. Debe fallar.
- [ ] Implementar lo mínimo para que pasen, y repetir el ciclo con `api-newsletter`.
- [ ] `form.spec.ts` contra `/contacto`, con `page.route('/api/contacto')` simulado:
  - con la red caída se muestra el mensaje de fallo y los datos se conservan;
  - un doble clic en "Enviar" dispara una sola petición;
  - los errores quedan asociados por `aria-describedby` y el foco va al primer campo inválido.
- [ ] `ContactCards` (P11): 4 tarjetas: Cali, Bogotá, Miami (dirección, `tel:` y "Cómo llegar" a Google Maps sin API key) y "Escríbanos" (mercadeo@, WhatsApp, PQRS).
- [ ] Ejecutar todo y commit.

### Task 12: Patrones internos y ensamblado de páginas

**Files:** `app/sections/pages/InnerHero.tsx`, `SplitHeader.tsx`, `StepAccordion.tsx`, `PhotoBand.tsx`, `FaqAccordion.tsx`, `FilterGrid.tsx`, `SideDrawer.tsx`, `LegalLayout.tsx`; todas las `app/routes/*.tsx`; `scripts/optimize-images.mjs`, `public/img/**`.

**Interfaces:**
- `<StepAccordion items: Item[4] autoAdvanceMs={8000}>`
- `<FilterGrid tabs: {id; label}[] items pageSize={9}>` (P08)
- `<SideDrawer open onClose title>` (P09: 576 px en desktop, 312 en phone; cierra con Esc, X o clic fuera, y atrapa el foco)
- `<LegalLayout title>` (P12: columna de 620 px)

- [ ] Ensamblar cada ruta con el orden del spec §6–7. La home sigue la secuencia S00 → S01 → S02 → S03 → S04 → S05/S06 → S07 → P04 → S08 → S09 → Testimonios → S10 → S11.
- [ ] `optimize-images.mjs` descarga de `www.imagenesgraficas.com` solo las URLs listadas en el contenido y genera AVIF/WebP a 640, 1280 y 1920. Las 29 imágenes de `public/heroes/img` se procesan igual.
- [ ] Pruebas e2e:
  - `FilterGrid` muestra 9 tarjetas y "Cargar más" suma 9 y se oculta al llegar al final;
  - `SideDrawer` devuelve el foco al disparador al cerrarse;
  - `StepAccordion` avanza solo a los 8 s y se detiene con movimiento reducido.
- [ ] `npm run build`: las 20 rutas prerenderizadas. Además `npx vitest run` y `npx playwright test --trace off` en verde.
- [ ] Commit, push y verificar que Vercel genere la vista previa de la rama.

---

## Fase 5: Revisión

### Task 13: Paridad visual y de movimiento contra la referencia

**Files:** `tests/compare/compare-reference.mjs`, `tests/compare/reference-values.json`, `tests/e2e/reduced-motion.spec.ts`, `tests/e2e/a11y.spec.ts`; resultados en `docs/clon/verificacion/`.

- [ ] `compare-reference.mjs`, con el cliente MCP de craft-anything:
  1. `web_site_open` y `web_site_capture` de la vista previa a 390, 768 y 1440 para cada página;
  2. compara las métricas de `layouts` por sección y ancho contra una captura nueva de la referencia, guardada solo en el scratchpad. Tolerancias: alto ±5 %, paddings y gaps ±4 px, tipografía y breakpoints exactos. Esta comparación **bloquea** si falla;
  3. `web_pixels_compare` con texto e imágenes enmascarados y excluyendo las zonas `noise-*.png`, como señal para la crítica de diseño, **sin** bloquear;
  4. escribe `docs/clon/verificacion/paridad.md` con el resultado por sección y ancho.
- [ ] `reference-values.json`: valores de `animaciones.md`. `motion.spec.ts` los compara con tolerancias: tiempos ±10 %, posiciones ±10 px, velocidades ±6 %.
- [ ] `reduced-motion.spec.ts`: con `reducedMotion:'reduce'`, todo el texto de los `Lit` de la página está visible (opacidad 1 en el elemento y sus ancestros), los contadores muestran su valor final y la palabra del hero no cambia en 6 s.
- [ ] `a11y.spec.ts`: axe sin violaciones serias ni críticas en cada ruta y ancho. Con Tab, el foco es visible (contorno de al menos 2 px con contraste de 3:1). Tabular hasta un enlace del footer lo deja dentro del viewport, y el nav oculto reaparece al recibir el foco.
- [ ] Ciclo con **design:design-critique** (capturas lado a lado por sección) y **design:accessibility-review**. Se corrige y se vuelve a medir hasta que no quede ninguna sección por debajo del umbral acordado en la revisión.

### Task 14: Revisión de código y seguridad

- [ ] **code-review** y **superpowers:requesting-code-review** sobre el diff completo contra `main`.
- [ ] **security-review**:
  - el formulario: validación en servidor, campo trampa, tamaño máximo y sin datos en los logs;
  - `rg 'AIza|sk_|api[_-]?key' build/client` sin resultados;
  - cabeceras de `vercel.json`;
  - dependencias con `npm audit --omit=dev`.
- [ ] Aplicar D8: tachar la clave en `docs/research/auditoria-sitio-actual.md`. La rotación la hace IG en Google Cloud.
- [ ] **verification-before-completion**: en `docs/clon/verificacion/` quedan la salida de `npm run build`, la de `vitest` y `playwright`, las capturas comparativas y la URL de la vista previa respondiendo 200.

## Fase 6: Entrega

### Task 15: Vista previa, PR y cierre de rama

- [ ] **run**: levantar `npm run preview` y tomar las capturas finales a 390, 768 y 1440 de cada página.
- [ ] MCP de Vercel: el despliegue de la rama `claude/exciting-allen-3jyvqo` en estado **Ready** y la URL de vista previa.
- [ ] MCP de GitHub: actualizar la descripción del PR #2 con el resumen (qué quedó idéntico, qué se adaptó, qué está pendiente) y la lista de verificación final (accesibilidad, SEO, seguridad y código).
- [ ] **superpowers:finishing-a-development-branch**: preparar la integración **sin** merge a `main` ni promoción a producción hasta que el usuario lo apruebe.
