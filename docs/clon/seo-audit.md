# Auditoría SEO y visibilidad en IA (Task 3)

Alcance: revisión local del build (`build/client`: HTML, sitemap.xml, robots.txt). Sin servicios externos y sin publicar. No hay herramientas SEO conectadas (Ahrefs, etc.): no hay datos de volumen ni dificultad de palabras clave, y no se inventan. Skills aplicadas: `anthropic-skills:seo`, `marketing:seo-audit`, `small-business:seo-ai-visibility`.

## Aplicado ahora

| Elemento | Estado |
|---|---|
| Título único (≤60) y descripción única (≤155) por ruta, solo con literales de `app/content` | Hecho en las 19 rutas de `rutasPrerender` (tabla abajo); verificado en `seo.test.ts` |
| Canonical absoluto, `og:*` (con `og:image` absoluta y locale `es_CO`), `twitter:card` | Hecho |
| JSON-LD: Organization en todas las páginas; 3 LocalBusiness (dirección y teléfono literales, sin `openingHours`) en `/` | Hecho. `/contacto` reutiliza `localBusinessLd` en Task 12 |
| `sitemap.xml` desde `rutasPrerender` (19 URL, sin `/_lab`, sin `lastmod` inventado) y `robots.txt` con `Sitemap:` | Hecho (postbuild) |
| Previews con `noindex, nofollow`; solo `VERCEL_ENV=production` indexa | Hecho (D11) |
| HTML prerenderizado sin `opacity:0` en línea; `<html lang="es-CO">` | Verificado |
| Crawlers de IA (GPTBot, ClaudeBot, PerplexityBot) | `robots.txt` los permite (`User-agent: *` / `Allow: /`); sin bloqueos accidentales |
| Contenido legible sin JavaScript | Correcto por prerender; hoy solo existe `/` |

### Título y descripción por ruta (largo entre paréntesis)

| Ruta | Título | Descripción |
|---|---|---|
| `/` | Imágenes Gráficas \| La Fábrica de las Grandes Ideas (51) | ¡Todo lo que su marca requiere bajo un mismo techo! Soluciones impactantes para ideas inteligentes (98) |
| `/nosotros` | Nosotros \| Imágenes Gráficas (28) | Somos la compañía de comunicación gráfica que soluciona de manera integral todas las necesidades para promocionar una marca, campaña o cualquier idea. (150) |
| `/soluciones` | Soluciones \| Imágenes Gráficas (30) | Soluciones impactantes para ideas inteligentes. ¡Todo lo que su marca requiere bajo un mismo techo! (99) |
| `/soluciones/agencia-creativa` | Agencia Creativa \| Imágenes Gráficas (36) | Somos su único punto de contacto para el desarrollo del marketing organizacional. Agencia Creativa en Imágenes Gráficas. (120) |
| `/soluciones/soluciones-impresas` | Soluciones impresas \| Imágenes Gráficas (39) | Encuentre con nosotros un proveedor que se convierte en su único punto de contacto para las necesidades de marketing y comunicación. (132) |
| `/soluciones/visibilidad-de-marca` | Visibilidad de marca \| Imágenes Gráficas (40) | Entendemos la necesidad de revolucionar la experiencia del consumidor. Visibilidad de marca en Imágenes Gráficas. (113) |
| `/soluciones/agencia-btl` | Agencia BTL \| Imágenes Gráficas (31) | Nuestra gran ventaja: contar con capacidad propia de producción. Efectividad con ahorro en costos y tiempo. Agencia BTL en Imágenes Gráficas. (141) |
| `/soluciones/promos-gifts-importados` | Promos + Gifts Importados \| Imágenes Gráficas (45) | Traemos el mundo hasta su puerta con productos de primera calidad. Promos + Gifts Importados en Imágenes Gráficas. (114) |
| `/soluciones/promos-gifts-en-stock` | Promos + Gifts en stock \| Imágenes Gráficas (43) | Convertimos sus ideas en productos rentables y creativos. Promos + Gifts en stock en Imágenes Gráficas. (103) |
| `/soluciones/promos-gifts-a-la-medida` | Promos + Gifts a la medida \| Imágenes Gráficas (46) | Creamos soluciones a la medida de sus necesidades. Promos + Gifts a la medida en Imágenes Gráficas. (99) |
| `/soluciones/soluciones-sostenibles` | Soluciones sostenibles \| Imágenes Gráficas (42) | Logramos impactar con grandes productos garantizando la vida de generaciones futuras. Soluciones sostenibles en Imágenes Gráficas. (130) |
| `/casos-de-exito` | Casos de éxito \| Imágenes Gráficas (34) | Casos de éxito de Imágenes Gráficas: Dettol y proyectos de nuestras soluciones. (79) |
| `/blog` | Blog \| Imágenes Gráficas (24) | Artículos y noticias de Imágenes Gráficas. El BTL en los mercados publicitarios actuales. Stands y ferias: un negocio en potencia. (130) |
| `/blog/el-btl-en-los-mercados-publicitarios-actuales` | El BTL en los mercados publicitarios actuales (45) | En los últimos años en Colombia, el BTL ha logrado ocupar el primer lugar en cuanto a inversión publicitaria alcanzando los $1.29 billones de pesos. (148) |
| `/blog/stands-y-ferias-un-negocio-en-potencia` | Stands y ferias: un negocio en potencia \| Imágenes Gráficas (59) | El sector del marketing ferial está en boom, no solo en Colombia, si no en el mundo entero. ¿Cuál es su potencial como negocio? (127) |
| `/blog/el-lenguaje-del-marketing` | El lenguaje del marketing \| Imágenes Gráficas (45) | La comunicación y persuasión detrás de los negocios: el endomarketing es el arte y la ciencia del análisis focalizado en un público objetivo. (141) |
| `/blog/packaging-la-cara-vendedora-del-producto` | Packaging: la cara vendedora del producto (41) | Según el portal thepaperworker.com, una tercera parte de las decisiones de compra se toman con base en el packaging del producto. (129) |
| `/contacto` | Contáctenos \| Imágenes Gráficas (31) | Para solicitar mayor información o cotizar algún producto, contáctenos. Sedes en Cali, Bogotá y Miami. (102) |
| `/politica-de-datos` | Política de tratamiento de datos \| Imágenes Gráficas (52) | Política de tratamiento de datos personales de Imágenes Gráficas BIC S.A.S. (75) |

## Hallazgos y decisiones de la revisión

- Títulos de línea y secciones usan el formato `<nombre literal> | Imágenes Gráficas`; los 4 posts usan el título literal y añaden la marca solo si cabe en 60 (un solo post la lleva). Ninguna cifra ni dato fuera de `app/content`.
- `/casos-de-exito` no usa la intro de la página: está marcada pendiente por erratas ("3º años"). La descripción es una frase neutra.
- Los extractos de blog contienen cifras ("$1.29 billones", "una tercera parte") que son literales de la fuente; son de IG y no se verifican aquí.
- `og:image`: fotos de `/heroes/img` o de la línea/post; las 3 líneas Promos y Soluciones impresas tienen foto pendiente y caen a `stand-torre.jpg`.
- Sin `lastmod` en el sitemap: no existe una fecha real de contenido (los posts no muestran fecha, aud:100).

## Para Task 12 / IG

| Prioridad | Acción |
|---|---|
| Alta | Task 12: cambiar `prerender()` a `rutasPrerender` y exportar `meta = () => pageMeta(ruta)` en cada ruta; poner `listo:true` en `app/seo/paginas.ts` al construir cada página. |
| Alta | Un solo `<h1>` por página, con el nombre de la línea o título del post; alt descriptivo en fotos de contenido (hoy casi todas las `Img` tienen `alt:""`). |
| Alta | Dominio: confirmar que `www.imagenesgraficas.com` pasa a Vercel y definir `VITE_SITE_URL` si cambia; fijar `VERCEL_ENV=production` solo en el despliegue final. Los redirects de `vercel.json` ya cubren las URL antiguas. |
| Alta | Excluir de producción `public/heroes/*.html` (maquetas de diseño con `<title>` genérico, accesibles en `/heroes/…`) o añadir `Disallow: /heroes/` a `robots.txt`. |
| Media | IG: horario y email por sede (hoy fuera del JSON-LD), confirmar el teléfono de Cali (formato +57 602) y si hay WhatsApp; Google Business Profile por sede (Cali, Bogotá, Miami): es la fuente que más leen los asistentes. |
| Media | `llms.txt` en la raíz con qué hace la empresa, líneas, sedes y contacto, solo con literales de `app/content`; no está en esta tarea. |
| Media | JSON-LD de `Article` para posts (requiere fecha y autor: IG no los tiene) y `BreadcrumbList` en líneas y posts. |
| Media | Enlazado interno: home a las 8 líneas, cada línea a contacto y a líneas relacionadas, posts a /blog. |
| Baja | Imagen OG de 1200x630 propia por sección (hoy se reutilizan las fotos del banco). Verificar Core Web Vitals sobre el sitio publicado (LCP del hero con foto de planta). |
| Baja | Prueba de asistentes ("¿quién hace exhibidores y material POP en Cali?") cuando el sitio esté en producción; resultados variables, repetir mensualmente. Los cambios tardan al menos 30 días en verse. |

Nada de esto promete posicionamiento: son mejoras de lectura y exactitud.
