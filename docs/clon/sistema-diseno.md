# Sistema de diseño: Imágenes Gráficas BIC S.A.S. (clon estructural de la referencia)

Sitio nuevo de Imágenes Gráficas (Cali; comunicación gráfica, POP, BTL, impresión y promocionales). Clona la **estructura, la tipografía, el layout y el movimiento** de la referencia ya analizada y cambia el contenido y la marca. Este documento fija los tokens, las reglas de color y logo, los efectos y los criterios de calidad. No toma decisiones de contenido ni inventa datos de la empresa.

`$S` = `/tmp/claude-0/-home-user-imagenes-graficas-web/11f1ea67-e89b-5239-a22b-e1b0a9e4d978/scratchpad`

## Fuentes citadas

| Clave | Archivo y sección |
|---|---|
| **HS-Tok** | `$S/analysis/home-secciones.md`, § "Tokens globales" (familia, escala, paleta, radios, retícula, espaciados, breakpoints, alturas vh) |
| **HS-S00…S11** | `$S/analysis/home-secciones.md`, ficha de cada sección |
| **HS-Notas** | `$S/analysis/home-secciones.md`, § "Notas para clonar" |
| **AN-2.0** | `$S/analysis/animaciones.md`, § 2.0 "Tokens compartidos" (springs, curvas, `springEase`) |
| **AN-1 / AN-0** | `$S/analysis/animaciones.md`, § 1 "Tabla resumen" (A01–A39) y § 0 "Hallazgos globales" |
| **PI-0 / PI-3 / PI-4** | `$S/analysis/paginas-internas.md`, § 0 "Sistema común", § 3 "Catálogo de patrones" (P04, P05, P09) y § 4 "Formulario de contacto" |
| **TOK** | `/home/user/imagenes-graficas-web/docs/research/tokens-sitio-actual.md`, § "Colores" y § "Tipografía" (líneas tok:8–21) |
| **INV-1.2 / INV-10 / INV-9.4** | `$S/inventario-contenido-ig.md`, § 1.2 "Logos", § 10 "Tokens de marca" y § 9.4 "Footer global" |
| **Medición propia** | Scripts en `$S/sd/scripts/`: `contrast.py` (WCAG 2.2), `logos.py` y `logolines.py` (PIL), `fontcheck.py`, `fontcmp.py`, `fallback.py` (fontTools), `springlinear.py` (curvas `linear()`) |

Skills aplicadas: `anthropic-skills:ui-ux-pro-max` (bloque de sistema, anti-patrones y checklist) y `anthropic-skills:brand-style` (uso coherente de logo y paleta). Sus choques con las reglas del encargo están en el § 8.

---

## Bloque de sistema (formato de ui-ux-pro-max, PASO 2)

```
+--------------------------------------------------------------------------+
|  TARGET: Imágenes Gráficas BIC S.A.S. - SISTEMA DE DISEÑO                |
+--------------------------------------------------------------------------+
|  PATRÓN DE LAYOUT (heredado de la referencia, HS-S00..S11)               |
|    Tipo: Hero-Centric + Storytelling por secciones con retícula de 4 col |
|    Secciones: S00 nav fija | S01 hero vídeo 100vh | S02 declaración 80vh |
|      | S03 2 tarjetas | S04 marquee de clientes | S05-S06 proceso (oscuro)|
|      | S07 cifras | S08 servicios (oscuro) | S09 carrusel de casos       |
|      | S10 banda CTA 80vh | S11 footer fijo que se revela                 |
|    CTA: píldora + círculo con flecha (hero, S07, S09); píldora sola S10  |
|                                                                          |
|  ESTILO VISUAL: Minimalism & Swiss + Motion-Driven                       |
|    Keywords: retícula enmarcada, esquinas rectas, un solo peso,          |
|              rieles de 1px, marcadores cuadrados, movimiento con springs |
|                                                                          |
|  COLORES (decisión abierta, ver §1)                                      |
|              Opción A "Referencia"      Opción B "Marca IG"              |
|    Accent:   #c83e07                    #ffd602 (texto/icono #0a1538)    |
|    Fondo:    #fbfbfb                    #fbfbfb                          |
|    Oscuro:   #000000                    #0a1538                          |
|    Texto:    #000000 / #534f4d          #0a1538 / #4c4c4c                |
|    Líneas:   #e2e2e2 / blanco 20%       #e6e6e6 / blanco 20%             |
|                                                                          |
|  TIPOGRAFÍA                                                              |
|    Display y cuerpo: Aspekta Variable, peso 400 (OFL 1.1, autohospedada) |
|    Sin Google Fonts. Plan B libre: Figtree. Montserrat: ver §2.4         |
|                                                                          |
|  EFECTOS CLAVE                                                           |
|    Vídeo + overlay en degradado | blur 10px en píldoras | 4 capas con    |
|    modos de fusión en tarjetas | rieles 1px | springs medidos (AN-2.0)   |
|    Duración: hover 400 ms (material / spring 505/36), footer 600 ms      |
|                                                                          |
|  ANTI-PATRONES: negritas o 2.a familia | clamp() fluido | contenedor     |
|    estrecho | esquinas redondeadas en tarjetas | amarillo como texto     |
|    sobre claro | outline:none sin sustituto | autoplay sin pausa (§6)    |
|                                                                          |
|  CHECKLIST PRE-ENTREGA: ver §7 (contraste por script, foco 2px por       |
|    superficie, teclado, reduced-motion, pausa, objetivos táctiles,       |
|    vídeo/imagen, verificación en 390/719/720/768/1024/1199/1200/1440)    |
+--------------------------------------------------------------------------+
```

---

## 1. Paleta: decisión entre dos opciones

### 1.1 Roles y valores

Ambas opciones usan **los mismos roles** que la referencia (HS-Tok § Paleta, PI-0 § Colores, AN-1 para los hovers). La opción A copia los valores medidos. La opción B asigna a esos roles el navy y el amarillo de IG y los neutros del sitio actual (TOK, tok:8–12; INV-10).

| Rol (token) | Dónde lo usa la referencia | **A · Referencia** | **B · Marca IG** | Por qué B asigna ese valor |
|---|---|---|---|---|
| `accent` | Rellenos: píldoras, círculo con flecha, CTA del nav, flechas del carrusel, SUBMIT, cuadrado activo de pestaña (S06 phone), disco activo S06 | `#c83e07` | `#ffd602` | Es el amarillo de marca (tok:9). Coincide con el trazo amarillo del logo (`#fccc0c` medido; ratio entre ambos 1,08, o sea, prácticamente el mismo color) |
| `on-accent` (texto e icono sobre accent) | Texto de botón, flecha | `#fbfbfb` | `#0a1538` | El blanco sobre amarillo da 1,36:1 y no es viable. El navy da 12,63:1 (AAA). Es además la pareja histórica de la marca |
| `accent-hover` | Hover de las píldoras (A04: rgb(189,50,0)) | `#bd3200` | `#ebc502` | Derivado por script con la **misma caída de luminancia** que la referencia (k = 0,922) |
| `accent-press` | Hover de SUBMIT y del botón de páginas internas (A36, PI-0: `#b03605`) | `#b03605` | `#e1bd02` | Mismo método (k = 0,882). Se reutiliza como estado `:active` |
| `accent-on-light` (gráfico o texto con significado sobre claro) | Iconos de línea S03, punto activo del carrusel, número de paso naranja de 32px (PI-3), destello de S02 | `#c83e07` | `#0a1538` | El amarillo sobre `#fbfbfb` da 1,36:1 y falla el 3:1 de los componentes no textuales. Los iconos son de trazo fino, así que el amarillo desaparecería. El navy da 17,24:1 |
| `accent-on-dark` | Iconos S08, cuadrados sobre negro, pestaña activa | `#c83e07` | `#ffd602` | 12,63:1 sobre navy. En A, el naranja sobre negro da 4,15: vale para iconos y texto ≥24px, **no** para texto normal |
| `mark` (cuadrados decorativos de 10×10: esquinas y eyebrow) | S02, S10, eyebrows, intersecciones de páginas internas | `#c83e07` | `#ffd602` (también sobre claro) | Son decorativos y quedan exentos del 1.4.11. Un cuadrado macizo se ve por croma aunque la luminancia sea parecida (1,36:1), y así el amarillo sigue presente en las secciones claras. Si en pantalla real se ven débiles, se pasan a navy |
| `paper` (bg-light) | Body y secciones claras | `#fbfbfb` | `#fbfbfb` | Se mantiene. El sitio actual usa `#ffffff` (tok:11), pero la diferencia es imperceptible y `#fbfbfb` conserva el tono "papel" de la referencia |
| `ink` (texto sobre claro) | Titulares, cifras, eyebrows, labels | `#000000` | `#0a1538` | Como en la referencia, **un solo token** sirve de texto y de fondo oscuro. El navy da 17,24:1 (AAA) |
| `ink-bg` (fondo oscuro) | Base del hero, S05/S06, S08, menú móvil, footer S11 | `#000000` | `#0a1538` | Navy en vez de negro: es el color principal de IG (tok:8) y mantiene el ritmo claro/oscuro de la referencia. Todos los trazos del logo se leen sobre navy (de 2,97 a 11,71:1) |
| `on-ink` | Texto sobre oscuro | `#fbfbfb` (menú: `#ffffff`) | `#fbfbfb` (menú: `#ffffff`) | Igual |
| `muted` (texto secundario sobre claro) | Párrafos y etiquetas de cifras | `#534f4d` | `#4c4c4c` | Es un gris del sitio actual (tok:12) y da 8,30:1, similar al 7,83 de la referencia. Es neutro: el gris cálido de la referencia (marrón) chocaría con el navy |
| `muted-on-ink` | Párrafos y etiquetas del footer sobre oscuro (`#e2e2e2` dentro de un contenedor con opacidad .7) | `rgb(226 226 226 / .7)` → `#9e9e9e` | `rgb(230 230 230 / .7)` → `#a4a7b2` | Misma fórmula con el gris de borde de IG |
| `line` (rieles y bordes sobre claro) | Retícula, tarjetas, filas (`#e1e1e1` en páginas internas) | `#e2e2e2` | `#e6e6e6` | Borde del sitio actual (tok:11) |
| `line-ink` (rieles sobre oscuro) | S05/S06, S08, S10, footer | `rgb(226 226 226 / .2)` → `#2d2d2d` | `rgb(230 230 230 / .2)` → `#363f5b` | Misma fórmula |
| `surface-2` | Celdas destacadas (`#f5f5f5`/`#f6f6f6`) y fila abierta del FAQ | `#f5f5f5` | `#f5f5f5` | Existe en el sitio actual (tok:11) |
| `popover` | Popover ⓘ | `#ededed` | `#eeeeee` | Gris del sitio actual |
| `glass-nav` | Píldora del nav (+ blur 10) | `rgb(74 74 74 / .15)` | `rgb(74 74 74 / .15)` | Neutro: funciona sobre claro, oscuro y vídeo. No se tiñe para mantener la fidelidad |
| `glass-field` | Campo newsletter (+ blur 10) | `rgb(249 249 249 / .3)`; borde `rgb(136 136 136 / .1)` | igual | Ver la corrección del borde en el § 1.3 |
| `overlay-hero` | Vídeo del hero | `linear-gradient(rgba(84,84,84,.17) 27%, rgba(0,0,0,.3) 100%)` | `linear-gradient(rgba(10,21,56,.17) 27%, rgba(10,21,56,.3) 100%)` | Mismo dibujo, teñido de navy. Más los scrims del § 5.1 |
| Tarjetas S09 (4 capas + filtro) | Carrusel de casos | Valores medidos (§ 5.2) | Gris igual; exclusión navy; overlay crema amarillenta; degradado a navy (§ 5.2) | El sepia cálido de la referencia acompaña al naranja. En B, el tinte navy oscurece las sombras y la exclusión con navy calienta las luces hacia su complementario, un amarillo pálido: la imagen "habla" navy y amarillo |
| Resplandor S08 (solo desktop) | Orbe naranja con `difference` | Orbe de `#c83e07` | Orbe de `#ffd602` (sobre navy se ve ámbar, ≈ rgb(245,193,54)) | Mismo modo de fusión |
| Velo de drawer | Bio del equipo (PI-3) | `rgb(0 0 0 / .8)` | `rgb(10 21 56 / .8)` | Tinte de `ink-bg` |
| Hover de enlace sobre oscuro | A03 (400 ms), A35 (600 ms) | `#fbfbfb → #e2e2e2` | igual | Fidelidad. 13,77:1 sobre navy |
| Hover de enlace sobre claro | No medido en la home. Filtros internos: `#534f4d → #000` (PI-3) | `muted → ink` | `muted → ink` | Mismo patrón invertido |
| Anillo de foco **(nuevo: la referencia no tiene)** | — | Claro: `#000`. Oscuro: `#fbfbfb`. Media: doble anillo | Claro: `#0a1538`. Oscuro: `#ffd602`. Media: doble anillo | § 7 |
| `placeholder` **(corrección)** | `#999999` (falla, 2,75) | `#6e6e6e` | `#6e6e6e` | 4,93:1 |
| `field-line` **(corrección)** | `#e1e1e1` (falla, 1,26) | `#8a8a8a` | `rgb(10 21 56 / .5)` → `#82889a` | 3,34 y 3,42:1 |
| `danger` **(nuevo)** | Sin estados de error propios (PI-4) | `#b3261e` sobre claro; `#ffb4ab` sobre oscuro | igual | 6,32:1 y 10,51–12,37:1. En A el rojo se parece al acento (1,29:1 entre ellos): **siempre** con icono y texto, nunca solo color |

**Superficies.** Cada sección declara `data-surface="light|dark|media"` y de ahí salen el color de texto, las reglas, el anillo de foco y el tema del nav (que sustituye al `data-nav` del snippet A02 de AN-1):

- `light`: S02, S03, S04, S07, S09 y las páginas internas claras.
- `dark`: S05/S06, S08, S11 y el menú abierto.
- `media`: S01 (vídeo) y S10 (foto).

### 1.2 Reglas de uso del color (las dos opciones)

1. El acento solo rellena **controles y marcas**: CTA, flechas, cuadrados, iconos y estados activos. Nunca es fondo de sección ni texto corrido. Coincide con brand-style ("accent solo para CTAs") y con la referencia.
2. En B, el amarillo **nunca** va como texto ni como icono de trazo sobre claro. Para eso está `accent-on-light` (navy).
3. En B, el texto sobre amarillo es **siempre navy**. Esto choca con brand-style ("botón: fondo accent, texto light") y se anota en el § 8.
4. En A, el naranja como texto sobre negro solo se usa a ≥24px (4,15:1).
5. Todo texto sobre foto o vídeo debe aprobar con un **píxel de prueba `#c8c8c8` (200)** bajo el texto, con los overlays del § 5 aplicados. El peor caso, blanco puro, se documenta pero no es el criterio: se controla eligiendo el material.

### 1.3 Contraste WCAG 2.2 (resumen)

Calculado con `$S/sd/scripts/contrast.py`, que aplica composición alfa, interpolación premultiplicada de degradados y los modos `overlay`/`exclusion` de W3C. Umbrales: texto normal 4,5 (AAA 7); texto grande (≥24px a peso 400) 3 (AAA 4,5); componentes no textuales 3. La tabla completa está en el **Anexo A**: 80 pares (40 por opción), 48 casos de hero, 12 de S10, 24 de S09 y 23 de verificación de correcciones.

| Par | A | B |
|---|---|---|
| Titulares sobre `paper` | 20,29 AAA | 17,24 AAA |
| Párrafo `muted` sobre `paper` | 7,83 AAA | 8,30 AAA |
| Texto sobre `ink-bg` | 20,29 AAA | 17,24 AAA |
| Párrafo `muted-on-ink` (también la etiqueta de footer de 10–14px) | 7,86 AAA | 7,45 AAA |
| **Texto del botón sobre accent** | **4,89 AA (justo)** | **12,63 AAA** |
| Texto sobre accent-hover / press | 5,61 / 6,01 AA | 10,63 / 9,75 AAA |
| Flecha del círculo (icono sobre accent) | 4,89 pasa | 12,63 pasa |
| Píldora accent vs `paper` (límite del control) | 4,89 pasa | **1,36: exento** porque el texto identifica el control (Understanding 1.4.11) |
| Iconos S03 sobre claro (`accent-on-light`) | 4,89 pasa | 17,24 pasa (en amarillo serían 1,36: falla) |
| Iconos S08 sobre oscuro | 4,15 pasa | 12,63 pasa |
| Acento como texto normal sobre oscuro | **4,15 falla** (solo ≥24px) | 12,63 AAA |
| Acento como texto grande sobre claro (destello S02, nº de paso) | 4,89 AAA | **1,36 falla** → navy (17,24) o marcador (§ 5.6) |
| Enlace del nav sobre la píldora, en sección clara / oscura | 15,98 / 19,01 | 13,57 / 16,02 |
| Anillo de foco (claro / oscuro / sobre accent) | 20,29 / 20,29 / 4,15 | 17,24 / 12,63 / 12,63 |

### 1.4 Dónde falla la referencia (y cómo se corrige en ambas opciones)

| Fallo medido | Valor | Corrección | Resultado A / B |
|---|---|---|---|
| Placeholder del formulario `#999` (PI-4) | 2,75 | `#6e6e6e` | 4,93 / 4,93 |
| Subrayado del campo `#e1e1e1` como único límite (PI-4) | 1,26 | `#8a8a8a` (A) / navy al 50% (B), y 2px `ink` en foco | 3,34 / 3,42 |
| Límite del campo newsletter (relleno vs fondo, HS-S11) | 2,40 (B: 2,58) | Borde 1px `rgb(251 251 251 / .5)` | 5,14 / 5,05 |
| Puntos inactivos del carrusel (`#534f4d` a .5, HS-S09) | 2,37 | `muted` a .8 | 4,65 / 4,86 |
| Punto activo vs inactivo en A (naranja vs gris de luminancia parecida) | 1,05 | El estado lo transmite **el tamaño** (scale 1.3) y `aria-current`. Opcional: activo en píldora de 16×8 | B: 3,55 |
| Pestañas inactivas S06 phone (opacidad .3, HS-S06) | 2,15 (B: 2,32) | Opacidad .7 | 7,86 / 7,21 |
| Hero: texto blanco sobre vídeo con el overlay medido | 1,60–2,88 con fotograma claro (200–255) | Scrim inferior .55 y superior .5 (§ 5.1) | Píxel 200: ≥7,1 (A) / ≥6,2 (B) en H1 y subtítulo |
| Enlaces del nav sobre el vídeo | 2,40 con píxel 200 | Scrim superior .5→0 al 20% | 5,65 / 5,46 (con blanco puro 4,07 / 3,94: depende del material) |
| S10: titular blanco sobre foto **sin overlay** | 1,80 con píxel 200 | Velo de `ink-bg` a .45 | 5,34 / 4,64 (con blanco puro 3,55 / 3,13) |
| S09: título de tarjeta blanco arriba (las capas casi no actúan ahí) | 1,46 con píxel 200 | Scrim superior .6→0 al 40% | 3,98 / 3,59 |
| S09: metadatos 16–17,6px (A) | 4,31 con píxel 200 | Parada media del degradado .5 → .7 | 4,77 (B ya pasa: 6,89) |
| Foco: `outline: none`, sin anillo (PI-4) | — | Anillo de 2px por superficie (§ 7) | — |
| Movimiento: ignora `prefers-reduced-motion` (AN-0); vídeo, marquee y palabra rotatoria sin pausa | WCAG 2.2.2 y 2.3.3 | § 7 | — |

### 1.5 Recomendación (la decisión es del usuario)

**Recomiendo la opción B ("Marca IG")**, con la estructura, la tipografía y el movimiento de la referencia intactos. Motivos:

1. **La marca es de IG.** Navy y amarillo son el capital visual existente de la empresa (tok:8–9, tok:24). El amarillo es el mismo del logo, así que logo, botones y marcadores forman un sistema. Con A, el naranja `#c83e07` competiría con el amarillo y el ocre de los trazos del logo sin pertenecer a la marca.
2. **Distancia sensata con la referencia.** Ya se clonan retícula, tipografía, escala y animaciones. Copiar además su identidad cromática exacta acerca demasiado el resultado a la imagen de otra empresa. La regla (3) del encargo prohíbe copiar textos, imágenes, logos y código; el color no está en la lista, pero el espíritu es el mismo.
3. **Mejor accesibilidad donde más se usa.** El botón principal pasa de 4,89 (AA por los pelos) a 12,63 (AAA). Los fondos oscuros en navy siguen en AAA.

Costes de B que hay que asumir:

- Una regla más: `accent-on-light` = navy para iconos, estados y énfasis sobre claro.
- Rehacer el tinte de las tarjetas S09 (§ 5.2) y el destello de S02 (§ 5.6).
- La píldora amarilla sobre `#fbfbfb` tiene poco contraste de borde (exento, pero "salta" menos que el naranja).
- Riesgo de que navy + amarillo se lean "institucional/deportivo". Se mitiga usando el amarillo **con la misma parquedad** con que la referencia usa el naranja.

**Cuándo convendría A:** si se prioriza la fidelidad absoluta a la referencia (por ejemplo, una maqueta de validación) o si la marca IG va a renovarse y no se quiere atar el sitio al navy y amarillo actuales.

**Cómo decidir sin riesgo:** los tokens del § 4 permiten alternar con `<html data-palette="a|b">`. Se puede revisar el sitio con las dos y decidir sobre pantallas reales.

---

## 2. Tipografía

### 2.1 Familia y verificación de Aspekta

- **Familia:** Aspekta Variable, **peso 400 en todo**: sin negritas ni cursivas. La jerarquía sale del tamaño y del tracking negativo (HS-Tok § Familia; HS-Notas 1; PI-0). La referencia la carga como `"Aspekta Variable Variable"` (nombre que genera Framer).
- **Licencia: SIL Open Font License 1.1, con Reserved Font Name "Aspekta"**, © 2025 Ivo Dolenc. Verificado en el `LICENSE.txt` del repositorio oficial, en `packages/fonts/LICENSE.txt` y en el name ID 13/14 del propio archivo ("SIL Open Font License (OFL), Version 1.1"). Permite el uso comercial, el autohospedaje y la redistribución con la licencia. Por el nombre reservado, una versión **modificada** (subset, conversión o cambio de glifos) no puede llamarse "Aspekta". Por eso se recomienda servir el archivo oficial **sin modificar**: ya es pequeño.
- **Fuente oficial de descarga, verificada desde este entorno:**
  - Repositorio del autor: `https://github.com/ivodolenc/aspekta`.
    - `git clone --depth 1` **funciona** a través del proxy (lectura anónima). Se clonó en `$S/sd/ext/aspekta`, commit `cd08efde1a04` del 2025-05-09 ("feat: add support for danish and norwegian langs"). Etiquetas hasta `v2.000`; el paquete de fuentes declara la versión `2.100`.
    - La web y la API de github.com responden **403** desde aquí, así que la página de *Releases* que enlaza el README no se pudo comprobar. Los archivos de producción están versionados en el propio repo.
  - Archivo a usar: `packages/fonts/variable/AspektaVF.woff2`.
    - 30 292 bytes; sha256 `373dc70ab4a1712327ee294dfbfc1b4dfc1f0afc027df62d9b8b0eb4fec01781`.
    - Eje `wght` de 100 a 900, por defecto 400. El README habla de 20 pesos estáticos (50–1000); el variable cubre 100–900.
    - Junto a él va `LICENSE.txt` (sha256 `16b9f63b…f904`).
  - **npm: no hay paquete oficial.** Probados con 404: `aspekta`, `@fontsource/aspekta`, `@fontsource-variable/aspekta`, `@ivodolenc/aspekta` y `@aspekta/fonts` (este último existe en el repo con `"private": true`). `npm search aspekta` solo devuelve temas de terceros que la incrustan (`@brokenrubik/slidev-theme-brokenrubik` y otros). **No usarlos** como fuente.
  - No se descargó nada de framerusercontent.com.
- **Cobertura (fontTools):** español completo (á é í ó ú ü ñ ¿ ¡ en mayúscula y minúscula, ® © ™ € – — …). **Faltan `«` `»` y `•`**: usar comillas “ ” y viñetas SVG o CSS. Tiene `case` y los juegos estilísticos `ss01–ss14` (la referencia no los usa).

### 2.2 Escala por breakpoint (valores fijos, sin `clamp`)

Tomada de HS-Tok § Escala, con el H5 de PI-0. Formato: tamaño / interlineado / tracking. Base móvil y dos saltos: **≥720** y **≥1200**.

| Token | Rol | Phone ≤719 | Tablet 720–1199 | Desktop ≥1200 |
|---|---|---|---|---|
| `display` | H1 del hero y de páginas | 47.04 / 1.0 / −0.03em | 59.04 / 1.0 | 78.88 / 1.0 |
| `statement` | Titular de S02 | 42 / 1.0 (est.) / −0.03em | 56 / 1.0 (est.) | 64 / 1.0 |
| `h2` | H2 de sección (S05, S07, S08, S09, S10, footer en desktop) | 42.08 / **1.2** / −0.04em | 56 / 1.1 | 64 / 1.1 |
| `h3` | Tarjetas S03, pasos S06, principios | 32 / 1.2 / −0.04em | 40 / 1.2 | 48 / 1.2 |
| `h4` | Servicio S08, tarjeta S09, paso S06 en phone | 24 / 1.2 / −0.03em | 24 / 1.2 | 32 / 1.2 |
| `h5` | Preguntas del FAQ | 20 / 1.2 / −0.03em (est.) | 21 / 1.2 | 24 / 1.2 |
| `stat` | Cifra de S07 | 96 / 1.0 / normal | **60** / 1.0 | 96 / 1.0 |
| `body` | Párrafo y lead | **18.08** / 1.3 / −0.02em | 17.6 / 1.3 | 17.6 / 1.3 |
| `eyebrow` | Etiqueta con cuadrado (mayúsculas) | 16 / 1.0 / normal | 18 / 1.0 | 18.08 / 1.0 |
| `label` | Botón, nav, "01", metadatos (mayúsculas) | 15 / 1.1 / −0.02em | 15 / 1.1 | 16 / 1.1 |
| `foot-label` | Etiqueta de columna del footer (mayúsculas) | **10** / 1.1 / −0.02em | 14 / 1.1 | 14.08 / 1.1 |
| `foot-link` | Enlaces del footer | 15 / 1.23 / −0.02em | 16 / 1.23 | 16 / 1.23 |
| `news` | Etiqueta del newsletter | 18 / 1.0 / −0.03em | 18 / 1.0 | 20 / 1.0 |
| `foot-title` | Titular del footer | 32 / 1.2 / −0.04em | 40 / 1.2 | 64 / 1.1 |
| `menu` | Enlaces del menú abierto | 42.08 / 1.2 / −0.04em | 56 / 1.1 | — |
| `small` | Popover; "Our Tenants" en phone | 12 / 1.1 / −0.02em | 12 / 1.1 | 12 / 1.1 |
| `field-label` / `input` | Formulario (PI-4) | 15 / 1.23 · 16 / 1.2 / −0.01em | 16 / 1.23 · 16 / 1.2 | 16 / 1.23 · 16 / 1.2 |

Reglas:
- Las mayúsculas se aplican con `text-transform: uppercase`; el copy se escribe en tipo frase.
- `-webkit-font-smoothing: antialiased`.
- En el texto legal, `<strong>` se ve a 400 como en la referencia (PI-0). Para no perder el énfasis, se propone pintarlo en `ink` cuando el párrafo va en `muted`.
- El español ocupa más que el inglés. Los titulares que en la referencia caben en 2 líneas (S02 max-width 710; hero 650; S10 900) pueden necesitar 3. **Se ajusta el copy o se acepta la línea extra, nunca el tamaño.** `text-wrap: balance` en titulares es opcional.

### 2.3 Carga de la fuente y fallback métrico

```css
@font-face {
  font-family: "Aspekta Variable";
  src: url("/fonts/aspekta/AspektaVF.woff2") format("woff2-variations"),
       url("/fonts/aspekta/AspektaVF.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
/* Fallback con las métricas de Aspekta: evita el salto de layout (CLS) mientras carga.
   Calculado con fontTools contra Liberation Sans (métricamente igual a Arial). */
@font-face {
  font-family: "Aspekta Fallback";
  src: local("Arial"), local("Liberation Sans"), local("Helvetica");
  size-adjust: 98.2%;
  ascent-override: 112%;
  descent-override: 33.6%;
  line-gap-override: 0%;
}
```

```html
<link rel="preload" href="/fonts/aspekta/AspektaVF.woff2" as="font" type="font/woff2" crossorigin>
```

Para incorporarla:
1. Copiar `AspektaVF.woff2` y `LICENSE.txt` del commit `cd08efde` a `public/fonts/aspekta/`. Comprobar el sha256 de arriba.
2. **Sin subsetting:** 30 KB es asumible, y así no hay "versión modificada" que choque con el nombre reservado.

### 2.4 Alternativas: Montserrat (marca IG) y un plan B libre

Métricas a peso 400 sobre una frase de prueba en español (`fontcmp.py`, archivos de `@fontsource-variable/*` 5.3.x, todos OFL 1.1):

| Fuente | Ancho de la frase (em) | En mayúsculas (em) | Altura de x | Altura de mayúsculas | vs Aspekta |
|---|---|---|---|---|---|
| **Aspekta** | 22,77 | 27,85 | 0,520 | 0,720 | — |
| Figtree | 22,75 | 27,72 | 0,500 | 0,700 | **−0,1 % / −0,5 %** |
| Manrope | 23,10 | 26,51 | 0,540 | 0,720 | +1,4 % / −4,8 % |
| Onest | 23,72 | 28,38 | 0,527 | 0,707 | +4,2 % / +1,9 % |
| Inter Tight | 21,86 | 26,50 | 0,546 | 0,728 | −4,0 % / −4,8 % |
| Montserrat | 25,86 | 30,42 | 0,525 | 0,700 | **+13,6 % / +9,2 %** |

- **Plan B libre (si no se quiere Aspekta): Figtree** (`@fontsource-variable/figtree`, OFL). Tiene prácticamente el mismo ancho y una geometría parecida, así que los saltos de línea medidos se mantienen. **No hace falta**, porque la fuente oficial de Aspekta es accesible.
- **Montserrat como alternativa de marca.** Es la fuente del sitio actual (tok:18), así que da continuidad con el material existente. Se perdería:
  1. **Medida y cortes de línea:** es un 13,6 % más ancha en minúscula y un 9,2 % en mayúscula. Los titulares calibrados a max-width 650/710/900 y las etiquetas en mayúsculas de nav y botones (píldoras de 131–165px) se alargan. Habría que recalibrar anchos o tamaños, y eso rompe la fidelidad.
  2. **Carácter:** Montserrat es geométrica redonda y ancha. Con tracking −0,04em en titulares grandes queda apretada. La referencia funciona porque Aspekta es compacta y neutra.
  3. **Ritmo vertical distinto** (ascendente 0,968 / descendente 0,251 frente a 1,10 / 0,33): el texto se recoloca dentro de las cajas de interlineado 1.0 y 1.1.
  4. **Tentación de usar negritas** (el sitio actual carga 600–800), que es el anti-patrón principal.

  Si se quiere continuidad con Montserrat, mejor usarla en piezas impresas o en el logo, y no en el sitio.

---

## 3. Logo (aplicación con brand-style)

### 3.1 Inventario medido (PIL, `logos.py` y `logolines.py`)

| Archivo (`public/heroes/img/`) | Lienzo | Caja opaca | Relación | Composición |
|---|---|---|---|---|
| `logo-ig-oscuro.png` | 915×240 | 875×215 en (14,5) | 4,07:1 | Pirámide y texto en `#1d1d1b`. Trazos de color: amarillo `#fccc0c`, verde `#54b43c`, ocre `#cc840c`, azul `#0c9ce4`, rojo `#e40c0c`, azul petróleo `#0c6cb4`, magenta `#e40c84` (cuantizados ±12) |
| `logo-ig-blanco.png` | 915×240 | 875×215 (misma geometría) | 4,07:1 | Pirámide y texto blancos (88,5 % de los píxeles opacos) y los mismos trazos |
| `isotipo-ig.png` | 512×512 | 477×446 en (15,26) | 1,07:1 | Pirámide negra + trazos (`#e49c24`, `#0c843c`, `#b48424`, `#0c6c84`, `#0c84b4`, `#cc243c`, `#cc246c`) |
| `isotipo-ig-blanco.png` | 512×512 | 477×446 | 1,07:1 | Pirámide blanca + los mismos trazos |
| `logo-imagraphic-blanco.png` | 493×167 | 476×150 en (12,0) | 3,17:1 | Logo Imagraphic "The factory of great ideas / SINCE 1989", claro |

Líneas de texto del logo IG, dentro de la caja de 215px de alto:

| Línea | Altura | Proporción del logo |
|---|---|---|
| "IMAGENES" | 69px | 0,32 |
| "GRAFICAS BIC S.A.S.®" | 45px | 0,21 |
| "GRUPO EMPRESARIAL" | 34px | 0,16 |

Pendientes que no se inventan (INV-1.2):
- **No hay SVG oficial.**
- Las versiones blancas no constan como oficiales.
- Los trazos del logo y los del isotipo tienen **tonos distintos** (por ejemplo, amarillo `#fccc0c` frente a dorado `#e49c24`): son artes de origen diferente.

Propuesta: recortes sin márgenes transparentes en `$S/sd/logos/trim/*-trim.png`, para que la medida CSS sea la medida visual. Hoja de prueba en `$S/sd/logos/preview/nav-43px.png`.

### 3.2 Qué archivo va sobre qué fondo

| Lugar | Fondo | Archivo | Comportamiento |
|---|---|---|---|
| Nav desktop sobre el hero (S01, vídeo) | `media` | `logo-ig-blanco` | Estado inicial, con enlaces `#fbfbfb` |
| Nav desktop sobre sección clara (S02–S04, S07, S09, internas claras) | `light` | `logo-ig-oscuro` | Fundido cruzado entre dos `<img>` apiladas, **400 ms `cubic-bezier(.4,0,.2,1)`**: el mismo disparador y la misma curva que el cambio de color de los enlaces (A02). La referencia cambia logo y enlaces a la vez (HS-S00 § Estados) |
| Nav desktop sobre sección oscura o de foto (S05/S06, S08, S10, P04, hero de About) | `dark`/`media` | `logo-ig-blanco` | Ídem |
| Nav tablet/phone arriba del todo | `media` | `logo-ig-blanco` + hamburguesa blanca | Se oculta al bajar (translateY −79px) y reaparece al subir (HS-S00) |
| Nav tablet/phone al reaparecer | según la sección | La referencia usa la variante oscura fija ("Mobile - Closed⚫": logo e icono negros; recorte `home-S00-390.jpg`) | **Propuesta:** aplicar la misma lógica por superficie que en desktop. Un logo oscuro sobre S05/S08/footer (negro o navy) desaparecería. No se midió si la referencia se adapta |
| Menú móvil abierto | `ink-bg` (#000 en A, navy en B) | `logo-ig-blanco` + X blanca | — |
| Footer, esquina inferior izquierda (donde la referencia tiene el vídeo del isotipo 3D de 482/416/298px) | `ink-bg` | `isotipo-ig-blanco` estático, con ancho de 482 / 416 / 298px | Decorativo (`alt=""`). **No se inventa un vídeo 3D**: no existe el recurso. **No recortar la base** de la pirámide como la referencia recorta su anillo: es la firma del trazo. Si se busca fidelidad, el recorte máximo es del 15 % |
| Footer, "Visita también:" (en el lugar de "Powered by" + logo de la referencia) | `ink-bg` | `logo-imagraphic-blanco` | Literal y enlace del sitio actual (INV-9.4, aud:124): `http://imagraphicusa.com/`. Pendiente: comprobar HTTPS. Relación societaria NO VERIFICADA: no describirla como "filial" en el copy |
| Favicon / icono de app | pestaña clara u oscura | `isotipo-ig-blanco` sobre **teja navy redondeada** | § 3.5 |
| Fondo claro sin nav (documentos, OG) | `light` | `logo-ig-oscuro` / `isotipo-ig` | — |

**Prohibido:**
- `logo-ig-oscuro` sobre vídeo, foto o fondos oscuros.
- Recolorear el logo (por ejemplo, pasar el texto a navy o naranja).
- Aplicarle `grayscale`, `multiply` u opacidad.
- Rotarlo, deformarlo o ponerle sombra.
- Poner el isotipo en color (pirámide negra) sobre oscuro.

### 3.3 Tamaños

| Uso | Phone ≤719 | Tablet | Desktop | Notas |
|---|---|---|---|---|
| Logo IG en el nav (caja visible) | **43px de alto → 175px de ancho** | 43 → 175 | 43 → 175 | La referencia mide 267×43 en los tres anchos (HS-S00). El alto queda fijado por el nav de 63px con 10px de padding. Con PNG sin recortar: alto CSS de 48px (183px de ancho), porque la caja ocupa el 89,6 % del lienzo |
| Isotipo del footer | ancho 298 | 416 | 482 | Proporción 1,07 |
| Imagraphic en el footer | **40px de alto** (127px) | 48px (152px) | 48px (152px) | La referencia usa 124×30 y 74×18, pero a 30px el "SINCE 1989" del logo Imagraphic mediría 4,4px. Con 48px la línea pequeña mide 7px; con 40px, 5,9px |
| Resolución | — | — | — | El arte de 875×215 da 5× sobre 43px: sirve hasta DPR 3 |

### 3.4 Área de respeto y tamaño mínimo

- **Área de respeto = 0,32 × alto del logo** (la altura de "IMAGENES"), en los cuatro lados. A 43px son **14px**. El área se mide desde la caja visible, no desde el lienzo del PNG.
- En el nav se cumple de sobra (hay 32/16px de padding lateral y nada sobre o bajo el logo). El borde del viewport no cuenta como elemento.
- **Mínimo del logo completo: 40px de alto (163px de ancho).** A ese tamaño, "GRUPO EMPRESARIAL" mide unos 6,3px. Por debajo, se usa **solo el isotipo** (mínimo 24px).
- **Imagraphic: mínimo 40px de alto.**

### 3.5 Favicon (isotipo)

- El isotipo en color sobre fondo transparente **desaparece en pestañas oscuras**, porque la pirámide es negra (prueba en `$S/sd/logos/preview/favicon-sobre-pestana-oscura.png`).
- Propuesta: **`isotipo-ig-blanco` sobre una teja navy `#0a1538`** con radio del 22 % y margen interior del 12 %, en las dos paletas: el favicon es de marca, no de paleta. Se lee sobre pestañas claras y oscuras.
- Tamaños: `favicon-32`, `apple-touch-icon-180` e `icon-512` (muestras en `$S/sd/logos/preview/*-navy.png`).
- A 16px solo se reconoce la pirámide. Es aceptable.

```html
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
```

### 3.6 Logo y las dos paletas

- El logo **no cambia con la paleta**: solo cambia la variante clara u oscura según la superficie.
- **Con B**, el trazo amarillo coincide con el `accent` y el navy enmarca los trazos (todos ≥2,97:1 sobre navy). La marca y el sistema se refuerzan.
- **Con A**, el naranja del sistema convive con el ocre y el amarillo del logo sin relación de marca. Es aceptable, pero es la razón principal para recomendar B.
- En B, el texto del `logo-ig-oscuro` es casi negro (`#1d1d1b`) junto a titulares navy. **No se recolorea**: si llega un SVG oficial con versión navy, se valora entonces (PENDIENTE).
- Accesibilidad: el `<a>` del logo lleva `aria-label="Imágenes Gráficas, inicio"`. La `<img>` visible lleva alt "Imágenes Gráficas BIC S.A.S." y la segunda imagen del fundido, `alt=""` con `aria-hidden`.

---

## 4. Tokens para Tailwind CSS 4

Propuesta de archivo: `src/styles/tokens.css`, importado desde `src/index.css`. **No se ha aplicado al repo.**
- El repo declara `tailwindcss@^4.1.14` y `@tailwindcss/vite`.
- El `src/index.css` actual usa `@theme { --color-x: var(--x) }` con una clase `.dark`. Ese patrón no sirve para conmutar subárboles: con `@theme` normal, `--color-x` se resuelve en `:root`. Se sustituye por lo de abajo.

Decisiones:
- **Paleta:** atributo `data-palette="a|b"` en `<html>`. A va por defecto en `@theme` y B como sobrescritura.
- **Superficie:** `data-surface="light|dark|media"` en cada sección. Los colores semánticos (`fg`, `rule`, `ring`…) van en `@theme inline`, de modo que la utilidad lea la variable **en el propio elemento**.
- **`--spacing: 1px`:** así `p-98`, `gap-42`, `gap-14` o `px-36` dan exactamente los píxeles medidos, sin redondear a la cuadrícula de 4.
- **Breakpoints:** solo `tab` (720) y `desk` (1200). Se eliminan los de Tailwind por defecto.
- Los tamaños que cambian por breakpoint son variables que se sobrescriben en `@media`. Las utilidades (`text-h2`, `py-section`) no llevan prefijos responsive.

```css
/* =============================================================================
   Imágenes Gráficas: tokens (Tailwind CSS 4.1)
   Fuentes: home-secciones.md § Tokens globales · animaciones.md § 2.0 ·
            paginas-internas.md § 0 y § 4 · tokens-sitio-actual.md
   ============================================================================= */
@import "tailwindcss";

/* ---------- 0. Variantes de contexto ---------- */
@custom-variant pal-b (&:where([data-palette="b"], [data-palette="b"] *));
@custom-variant on-dark (&:where([data-surface="dark"], [data-surface="dark"] *, [data-surface="media"], [data-surface="media"] *));

/* ---------- 1. Escalas base (paleta A por defecto) ---------- */
@theme static {
  /* Breakpoints medidos: phone ≤719 · tablet 720–1199 · desktop ≥1200 */
  --breakpoint-*: initial;
  --breakpoint-tab: 45rem;   /* 720px  */
  --breakpoint-desk: 75rem;  /* 1200px */

  /* Tipografía: una familia, un peso */
  --font-*: initial;
  --font-sans: "Aspekta Variable", "Aspekta Fallback", Arial, Helvetica, sans-serif;
  --font-weight-*: initial;
  --font-weight-regular: 400;

  /* Escala (valores phone; tablet y desktop en § 3 de este archivo) */
  --text-*: initial;
  --text-display: 47.04px;    --text-display--line-height: 1;    --text-display--letter-spacing: -0.03em;
  --text-statement: 42px;     --text-statement--line-height: 1;  --text-statement--letter-spacing: -0.03em;
  --text-h2: 42.08px;         --text-h2--line-height: 1.2;       --text-h2--letter-spacing: -0.04em;
  --text-h3: 32px;            --text-h3--line-height: 1.2;       --text-h3--letter-spacing: -0.04em;
  --text-h4: 24px;            --text-h4--line-height: 1.2;       --text-h4--letter-spacing: -0.03em;
  --text-h5: 20px;            --text-h5--line-height: 1.2;       --text-h5--letter-spacing: -0.03em;
  --text-stat: 96px;          --text-stat--line-height: 1;       --text-stat--letter-spacing: 0em;
  --text-body: 18.08px;       --text-body--line-height: 1.3;     --text-body--letter-spacing: -0.02em;
  --text-eyebrow: 16px;       --text-eyebrow--line-height: 1;    --text-eyebrow--letter-spacing: 0em;
  --text-label: 15px;         --text-label--line-height: 1.1;    --text-label--letter-spacing: -0.02em;
  --text-foot-label: 10px;    --text-foot-label--line-height: 1.1; --text-foot-label--letter-spacing: -0.02em;
  --text-foot-link: 15px;     --text-foot-link--line-height: 1.23; --text-foot-link--letter-spacing: -0.02em;
  --text-news: 18px;          --text-news--line-height: 1;       --text-news--letter-spacing: -0.03em;
  --text-foot-title: 32px;    --text-foot-title--line-height: 1.2; --text-foot-title--letter-spacing: -0.04em;
  --text-menu: 42.08px;       --text-menu--line-height: 1.2;     --text-menu--letter-spacing: -0.04em;
  --text-small: 12px;         --text-small--line-height: 1.1;    --text-small--letter-spacing: -0.02em;
  --text-field-label: 15px;   --text-field-label--line-height: 1.23; --text-field-label--letter-spacing: -0.02em;
  --text-input: 16px;         --text-input--line-height: 1.2;    --text-input--letter-spacing: -0.01em;

  /* Espaciado: 1 unidad = 1px, para escribir los valores medidos tal cual
     (4 8 10 12 13 14 16 24 32 36 42 48 64 68 98 100 128) */
  --spacing: 1px;
  --spacing-gutter: 8px;        /* margen lateral = x de los rieles      8 / 16 / 16  */
  --spacing-inset: 16px;        /* padding de nav, hero y texto          16 / 32 / 32 */
  --spacing-section: 64px;      /* padding vertical de sección           64 / 98 / 98 */
  --spacing-section-lg: 98px;   /* S08                                   98 / 128 / 128 */
  --spacing-stack: 64px;        /* cabecera → contenido                  64 / 64 / 98 */
  --spacing-stack-lg: 64px;     /* S07                                   64 / 64 / 128 */
  --spacing-col: 36px;          /* padding-left de la columna derecha (x = 50% + 36) */
  --spacing-marker: 64px;       /* marcadores de esquina al borde de sección */
  --spacing-mark: 10px;         /* lado del cuadrado marcador */
  --spacing-nav: 63px;          /* alto del navbar */
  --spacing-hero: 100svh;       /* referencia 100vh; svh evita tapar el CTA bajo la barra de iOS */
  --spacing-band: 80vh;         /* S02 y S10 */
  --spacing-footer: 100vh;      /* footer fijo (tablet/desktop) */
  --spacing-steps-phone: 320vh; /* S06 en phone (panel sticky de 100vh) */
  --spacing-btn: 40px;          /* alto de botón tablet/phone (42 en desktop) */
  --spacing-btn-circle: 41px;

  /* Contenedor: no hay contenedor estrecho; llega a 1920 */
  --container-*: initial;
  --container-site: 1920px;

  /* Radios: esquinas rectas salvo los controles */
  --radius-*: initial;
  --radius-pill: 40px;   /* botones y píldora del nav */
  --radius-field: 99px;  /* campo de email */
  --radius-round: 50px;  /* flechas del carrusel 40×40 */
  --radius-dots: 20px;   /* contenedor de puntos */
  --radius-clip: 10px;   /* recorte del marquee, popover */

  /* Vidrio y sombra */
  --blur-*: initial;
  --blur-glass: 10px;
  --shadow-*: initial;
  --shadow-popover: 10px 10px 20px rgb(0 0 0 / 0.05);

  /* Movimiento: curvas medidas (animaciones.md § 2.0) */
  --ease-*: initial;
  --ease-material: cubic-bezier(0.4, 0, 0.2, 1);   /* A02 A03 A35: color de enlaces */
  --ease-letter: cubic-bezier(0.11, 0.72, 0, 1);   /* A06: palabra rotatoria */
  --ease-fade: cubic-bezier(0.7, 0, 0.25, 0.8);    /* A07 A14 (estimación) */
  --ease-ios: cubic-bezier(0.32, 0.72, 0, 1);      /* A28 A29: carrusel */
  --ease-framer: cubic-bezier(0.44, 0, 0.56, 1);   /* A36: SUBMIT */
  /* Springs como linear() (generadas con springlinear.py); mismas k/c que SPRING en tokens.ts */
  --ease-spring-button: linear(0, 0.057, 0.187, 0.343, 0.497, 0.634, 0.747, 0.836, 0.902, 0.948, 0.979, 0.998, 1.009, 1.014, 1.015, 1.014, 1.012, 1.01, 1.008, 1.005, 1.004, 1.002, 1.001, 1.001, 1); /* k505 c36 → 400ms */
  --ease-spring-card: linear(0, 0.057, 0.188, 0.344, 0.498, 0.635, 0.749, 0.837, 0.903, 0.949, 0.98, 0.999, 1.009, 1.014, 1.015, 1.014, 1.012, 1.01, 1.008, 1.005, 1.004, 1.002, 1.001, 1.001, 1); /* k100 c16 → 900ms */
  --ease-spring-appear: linear(0, 0.064, 0.195, 0.34, 0.474, 0.589, 0.683, 0.757, 0.815, 0.86, 0.895, 0.921, 0.941, 0.955, 0.967, 0.975, 0.981, 0.986, 0.99, 0.992, 0.994, 0.996, 0.997, 0.998, 1); /* k200 c30 → 700ms */
  --ease-spring-label: linear(0, 0.117, 0.298, 0.458, 0.585, 0.683, 0.758, 0.816, 0.859, 0.893, 0.918, 0.938, 0.952, 0.964, 0.972, 0.979, 0.984, 0.988, 0.991, 0.993, 0.995, 0.996, 0.997, 0.998, 1); /* k540 c64 → 650ms */

  --animate-marquee: marquee var(--marquee-duration, 60s) linear infinite;
  @keyframes marquee { to { transform: translateX(-50%); } }

  /* Colores: paleta A (valores medidos) */
  --color-*: initial;
  --color-accent: #c83e07;
  --color-accent-hover: #bd3200;      /* A04 */
  --color-accent-press: #b03605;      /* A36 / páginas internas; también :active */
  --color-on-accent: #fbfbfb;
  --color-accent-on-light: #c83e07;   /* iconos, punto activo, nº de paso sobre claro */
  --color-accent-on-dark: #c83e07;
  --color-mark: #c83e07;              /* cuadrados decorativos 10×10 */
  --color-paper: #fbfbfb;
  --color-ink: #000000;
  --color-ink-bg: #000000;
  --color-on-ink: #fbfbfb;
  --color-white: #ffffff;
  --color-muted: #534f4d;
  --color-muted-on-ink: rgb(226 226 226 / 0.7);
  --color-line: #e2e2e2;
  --color-line-ink: rgb(226 226 226 / 0.2);
  --color-surface-2: #f5f5f5;
  --color-popover: #ededed;
  --color-placeholder: #6e6e6e;       /* corrige #999 (2,75) */
  --color-field-line: #8a8a8a;        /* corrige #e1e1e1 (1,26) */
  --color-glass-nav: rgb(74 74 74 / 0.15);
  --color-glass-field: rgb(249 249 249 / 0.3);
  --color-glass-field-line: rgb(251 251 251 / 0.5); /* corrige rgba(136,136,136,.1) */
  --color-ring-on-ink: #fbfbfb;
  --color-danger: #b3261e;
  --color-danger-on-ink: #ffb4ab;
  --color-transparent: transparent;
  --color-current: currentColor;
}

/* Colores semánticos por superficie: se leen en el elemento (inline) */
@theme inline {
  --color-fg: var(--fg);
  --color-fg-muted: var(--fg-muted);
  --color-rule: var(--rule);
  --color-icon: var(--icon);
  --color-ring: var(--ring);
}

/* ---------- 2. Paleta B (marca IG) · <html data-palette="b"> ---------- */
[data-palette="b"] {
  --color-accent: #ffd602;
  --color-accent-hover: #ebc502;      /* misma caída de luminancia que A04 */
  --color-accent-press: #e1bd02;      /* ídem A36 */
  --color-on-accent: #0a1538;
  --color-accent-on-light: #0a1538;   /* el amarillo no vale como gráfico o texto sobre claro */
  --color-accent-on-dark: #ffd602;
  --color-mark: #ffd602;              /* decorativo, también sobre claro */
  --color-ink: #0a1538;
  --color-ink-bg: #0a1538;
  --color-muted: #4c4c4c;
  --color-muted-on-ink: rgb(230 230 230 / 0.7);
  --color-line: #e6e6e6;
  --color-line-ink: rgb(230 230 230 / 0.2);
  --color-popover: #eeeeee;
  --color-field-line: rgb(10 21 56 / 0.5);
  --color-ring-on-ink: #ffd602;
}

/* Superficies (en <html> y en cada sección) */
:root, [data-surface="light"] {
  --fg: var(--color-ink);       --fg-muted: var(--color-muted);
  --rule: var(--color-line);    --icon: var(--color-accent-on-light);
  --ring: var(--color-ink);
}
[data-surface="dark"], [data-surface="media"] {
  --fg: var(--color-on-ink);    --fg-muted: var(--color-muted-on-ink);
  --rule: var(--color-line-ink); --icon: var(--color-accent-on-dark);
  --ring: var(--color-ring-on-ink);
}
/* Hero: sus rieles son #e2e2e2 opacos sobre el vídeo (HS-S01) */
[data-section="hero"] { --rule: var(--color-line); }

/* ---------- 3. Valores por breakpoint ---------- */
@media (width >= 45rem) { /* tablet ≥720 */
  :root {
    --spacing-gutter: 16px; --spacing-inset: 32px;
    --spacing-section: 98px; --spacing-section-lg: 128px;
    --text-display: 59.04px; --text-statement: 56px;
    --text-h2: 56px; --text-h2--line-height: 1.1;
    --text-h3: 40px;
    --text-h5: 21px;
    --text-stat: 60px;
    --text-body: 17.6px;
    --text-eyebrow: 18px;
    --text-foot-label: 14px; --text-foot-link: 16px;
    --text-foot-title: 40px;
    --text-menu: 56px; --text-menu--line-height: 1.1;
    --text-field-label: 16px;
  }
}
@media (width >= 75rem) { /* desktop ≥1200 */
  :root {
    --spacing-stack: 98px; --spacing-stack-lg: 128px;
    --spacing-btn: 42px;
    --text-display: 78.88px; --text-statement: 64px;
    --text-h2: 64px;
    --text-h3: 48px;
    --text-h4: 32px;
    --text-h5: 24px;
    --text-stat: 96px;
    --text-eyebrow: 18.08px;
    --text-label: 16px;
    --text-foot-label: 14.08px;
    --text-news: 20px;
    --text-foot-title: 64px; --text-foot-title--line-height: 1.1;
  }
}

/* ---------- 4. Constantes que no son utilidades ---------- */
:root {
  --z-footer: 1; --z-main: 3; --z-nav: 10;
  --dur-link: 400ms;        /* A02 A03 */
  --dur-footer-link: 600ms; /* A35 */
  --dur-submit: 200ms;      /* A36 */
  --dur-button: 400ms;      /* A04 (con --ease-spring-button) */
  --dur-card: 900ms;        /* A30 (con --ease-spring-card) */
  --dur-flash-hold: 750ms;  /* A12 (estimación) */
  --dur-flash-back: 300ms;  /* A12 linear */
  --dur-letter: 1375ms;     /* A06 */
  --interval-word: 2750ms;  /* A06 */
  --dur-counter: 1500ms;    /* A24 linear */
  --marquee-speed: 50;      /* px/s (A15) → --marquee-duration = ancho de la tira / 50 */
  --lenis-lerp: 0.1;        /* A39 */
  --nav-hide-y: -79px;      /* tablet/phone al bajar */
  --overlay-hero: linear-gradient(rgb(84 84 84 / 0.17) 27%, rgb(0 0 0 / 0.3) 100%);
  --scrim-rgb: 0 0 0;
}
[data-palette="b"] {
  --overlay-hero: linear-gradient(rgb(10 21 56 / 0.17) 27%, rgb(10 21 56 / 0.3) 100%);
  --scrim-rgb: 10 21 56;
}

/* ---------- 5. Base ---------- */
@layer base {
  html { scroll-padding-top: calc(var(--spacing-nav) + 8px); }   /* WCAG 2.4.11 */
  body {
    background: var(--color-paper); color: var(--fg);
    font-family: var(--font-sans); font-weight: 400;
    font-size: var(--text-body); line-height: var(--text-body--line-height);
    letter-spacing: var(--text-body--letter-spacing);
    -webkit-font-smoothing: antialiased;
  }
  b, strong, h1, h2, h3, h4, h5, h6, th { font-weight: 400; }
  ::placeholder { color: var(--color-placeholder); opacity: 1; }
  :where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
    outline: 2px solid var(--ring); outline-offset: 2px;
  }
  [data-surface="media"] :where(a, button, [tabindex]):focus-visible {
    outline-color: #fbfbfb;
    box-shadow: 0 0 0 6px rgb(var(--scrim-rgb) / 0.9);  /* doble anillo: oscuro + claro + oscuro */
  }
  /* Red de seguridad para animaciones CSS (marquee, etc.). Los hovers de color se mantienen;
     motion/react se controla con useReducedMotion (AN-2.0, fichas A01–A39). */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important;
      scroll-behavior: auto !important; }
  }
}
```

Excepciones de espaciado que no caben en los tokens genéricos (HS-S05, HS-S08):
- S05 en phone usa un padding de `98px 8px 48px`.
- La separación entre cabecera y contenido de S08 es 98 / 64 / 98 (phone / tablet / desktop).
- Se escriben en la propia sección (`pt-98 pb-48`, o `gap-98 tab:gap-64 desk:gap-98`).

**Uso:**
- `text-h2 text-fg`, `py-section px-gutter`, `gap-14`, `rounded-pill bg-accent text-on-accent hover:bg-accent-hover`, `border-rule`, `backdrop-blur-glass bg-glass-nav`, `max-w-site`, `h-hero`, `ease-material duration-(--dur-link)`.
- Excepciones de B con `pal-b:` (por ejemplo, el destello de S02).

**Constantes de motion en JS:** la fuente única es `src/motion/tokens.ts` de AN-2.0: `SPRING`, `SCROLL_SMOOTH`, `EASE`, `springEase` y `COLOR_TWEEN`. Las `linear()` de arriba son su equivalente en CSS para transiciones sin JS. Si cambia un spring, se regeneran con `$S/sd/scripts/springlinear.py`.

**Conmutar la paleta sin parpadeo:** en `index.html`, antes del CSS, un script en línea lee `?palette=` o `localStorage` dentro de `try/catch` y pone `document.documentElement.dataset.palette`. **Solo para revisión**: en producción, la paleta queda fija.

---

## 5. Efectos

### 5.1 Overlay del hero (S01)

Medido (HS-Tok § Paleta): `linear-gradient(rgba(84,84,84,.17) 27%, rgba(0,0,0,.3) 100%)` sobre `<video>` a sangre con fondo `ink-bg`.

```css
.hero-overlay {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(to bottom, rgb(var(--scrim-rgb) / 0.5) 0%, rgb(var(--scrim-rgb) / 0) 20%),    /* propuesta: nav y logo */
    linear-gradient(to bottom, rgb(var(--scrim-rgb) / 0) 40%, rgb(var(--scrim-rgb) / 0.55) 70%),  /* propuesta: H1, subtítulo */
    var(--overlay-hero);                                                                           /* medido (A) / teñido (B) */
}
```

- **Fiel:** solo `var(--overlay-hero)`. Con fotogramas claros falla (Anexo A, 1,60–2,88).
- **Propuesta:** las dos capas extra. Con píxel 200, H1 y subtítulo dan ≥7,13 (A) y ≥6,19 (B), y el nav 5,65 / 5,46. En vídeos oscuros, el cambio visual es mínimo.
- Además, **regla de material**: elegir o editar el vídeo con el tercio inferior y la franja superior sin cielos ni blancos quemados.

### 5.2 Tarjetas S09: 4 capas, filtro y hover

Medido (HS-Tok § Paleta; AN-1 A30): foto con `filter: brightness(1.05) contrast(1) saturate(.4)` y encima, de abajo a arriba:

| Capa | Modo | A (referencia) | B (marca IG) |
|---|---|---|---|
| 1 · gris | normal | `rgb(112 112 112 / .16)` | igual |
| 2 · tinte | `mix-blend-mode: exclusion` | `rgb(59 105 0 / .10)` (verde) | `rgb(10 21 56 / .25)`: sombras frías y luces hacia el amarillo pálido (complementario del navy) |
| 3 · crema | `mix-blend-mode: overlay` | `rgb(255 233 201 / .38)` | `rgb(255 243 179 / .30)` (amarillo de marca aclarado al 70 %) |
| 4 · degradado | normal, `opacity: .86` | `linear-gradient(rgba(255,162,0,.02) 36%, rgba(179,113,52,.5) 72%, rgb(69,34,0) 100%)` | `linear-gradient(rgba(255,214,2,.02) 36%, rgba(10,21,56,.5) 72%, rgb(10,21,56) 100%)` |
| 5 · scrim superior **(propuesta)** | normal | `linear-gradient(to bottom, rgb(0 0 0 / .6), transparent 40%)` | igual en navy |
| Ajuste **(propuesta)** | — | Parada media .5 → **.7** (metadatos de 4,31 a 4,77 con píxel 200) | No hace falta (6,89) |

- El contenedor de la tarjeta lleva **`isolation: isolate`**: sin eso, los modos de fusión se mezclan con lo que hay detrás de la tarjeta.
- **Hover** (A30, spring k100 c16 ≈ 900 ms): `saturate .4 → .9`, las capas 1–4 pasan a opacidad 0 y se ocultan título y metadatos. Se aplica también a `:focus-visible` del enlace de la tarjeta, cuyo nombre accesible lo da el título (oculto solo visualmente).
- Los valores de B son una propuesta razonada: **se validan con 3–4 fotos reales de casos** antes de fijarlos.

### 5.3 Otros overlays y degradados

- **S10, banda CTA:** foto con `brightness(.95)` y zoom de 1.1 a 1 con el scroll (A32). La referencia no tiene velo. **Propuesta:** velo `rgb(var(--scrim-rgb) / .45)` (píxel 200: 5,34 en A / 4,64 en B).
- **S08, resplandor (solo desktop, HS-S08):**
  - Se recrea con CSS propio, sin la imagen de la referencia: `radial-gradient(closest-side, rgb(200 62 7 / .9), transparent)` en A y `rgb(255 214 2 / .6)` en B.
  - Caja de 1654×931, arriba a la derecha y desplazada −610px; `mix-blend-mode: difference`.
  - Ningún texto puede quedar sobre el núcleo: en B, el blanco sobre el ámbar resultante no llega a 3:1.
- **P04, banda degradada ligada al scroll (PI-3):**
  - A: negro → naranja quemado → melocotón → `#fbfbfb`.
  - B: navy → `#ffd602` → `#fff3b3` → `#fbfbfb`.
  - En B, el titular debe pasar de blanco a navy **antes** de que el amarillo llegue detrás del texto: el blanco sobre amarillo da 1,36.
- **P05 (cabecera de tabla) y P09 (hover de la foto del equipo):**
  - A: degradado naranja/melocotón. Propuesta: la etiqueta "READ FULL BIO" de 14px en `ink`, porque el blanco sobre melocotón casi seguro falla (no medido).
  - B: amarillo → crema con texto navy.
- **Drawer de la bio:** velo `rgb(var(--scrim-rgb) / .8)` con fundido de unos 0,5 s.

### 5.4 Vidrio (blur)

- **Píldora del nav:** `background: var(--color-glass-nav); backdrop-filter: blur(10px)` (con `-webkit-`), radio 40, padding 12×24, gap 24. El fondo no cambia con el scroll (AN-1, nota final).
- **Campo newsletter:** `var(--color-glass-field)` + blur 10 + borde 1px `var(--color-glass-field-line)` (corrección) + radio 99.
- Sin soporte (`@supports not (backdrop-filter: blur(1px))`): subir el alfa del fondo a .35.
- El blur se limita a estas dos piezas pequeñas.

### 5.5 Rieles de 1px, marcadores y bordes compartidos

```css
.rails { position: relative; }
.rails::before, .rails::after {
  content: ""; position: absolute; top: 0; bottom: 0; width: 1px;
  background: var(--rule); pointer-events: none;
}
.rails::before { left: var(--spacing-gutter); }
.rails::after  { right: var(--spacing-gutter); }   /* queda en x = ancho − gutter − 1 */
.marker {                       /* 10×10 centrado sobre el riel, a 64px del borde */
  position: absolute; width: var(--spacing-mark); height: var(--spacing-mark);
  background: var(--color-mark); top: var(--spacing-marker);
  left: calc(var(--spacing-gutter) - 5px);     /* x = 11 con el riel en x = 16 (medido, HS-S02) */
}
```

- Los rieles recorren cada sección en x = gutter y x = ancho − gutter − 1, también sobre el vídeo (HS-Notas 3).
- **Bordes compartidos** (HS-Notas 4): sin `border` completo en cada caja.
  - Opción 1: `::after` con bordes parciales (arriba, abajo e izquierda; el lado derecho lo cierra el riel o la celda siguiente).
  - Opción 2: retícula con `gap: 1px; background: var(--rule)` y celdas con `bg-paper`. Es la más robusta cuando todas las celdas están llenas.

### 5.6 Destello de S02 en la opción B

- En A (A12), cada letra pasa al instante a `#c83e07`, se mantiene unos 750 ms y vuelve en 300 ms lineal.
- En B, un destello amarillo sobre `#fbfbfb` haría **desaparecer** la letra (1,36:1). **Propuesta B:** efecto de **marcador**. La letra sigue en navy y por debajo aparece una franja amarilla:

  ```css
  :where([data-palette="b"]) .flash {
    box-shadow: inset 0 -0.32em 0 var(--color-accent);
  }
  ```

  Mismos tiempos (aparición instantánea, 750 ms, retorno de 300 ms a `transparent`). Cambia la propiedad animada, no el ritmo, y encaja con una empresa de impresión.
- Con `prefers-reduced-motion`, no hay destello.

---

## 6. Anti-patrones

**Fidelidad (no hacer):**
1. Usar negritas, cursivas o una segunda familia, o titulares en Montserrat 700. Todo va a 400 (HS-Notas 1).
2. Escalar con `clamp()` o `vw`: son tres escalones fijos (HS-Notas 2). Tampoco usar los breakpoints por defecto de Tailwind (`sm/md/lg/xl`).
3. Poner un contenedor estrecho (`max-w-7xl`): el contenido va a ancho completo hasta 1920 con un gutter de 16/8px.
4. Redondear tarjetas, imágenes o secciones, o añadirles sombra. Solo los controles llevan radio y solo el popover lleva sombra.
5. Poner `border` completo en cada celda (líneas dobles).
6. Redondear los espaciados a la cuadrícula de 4 (98→96, 42→40, 14→16, 36→32). Se usan los valores medidos (`--spacing: 1px`).
7. Inventar recursos: un vídeo 3D del isotipo, cifras para S07 (son contadores con datos que debe aportar IG) o claims.
8. Copiar de la referencia los SVG, iconos, fotos, discos de S06, la imagen del resplandor, los textos o la fuente alojada en framerusercontent.com.
9. Ajustar el tamaño de un titular para que el español quepa en el ancho del inglés.
10. Cambiar los tiempos de hover a 150–300 ms "por buenas prácticas": la referencia usa 400/600 ms y springs (§ 8).

**Color y marca:**

11. En B, amarillo como texto, icono de trazo o estado activo sobre claro.
12. En B, texto blanco sobre amarillo.
13. En A, naranja como texto normal sobre negro.
14. Usar el acento como fondo de sección.
15. Recolorear o filtrar el logo; `logo-ig-oscuro` sobre oscuro o foto; isotipo transparente como favicon.
16. Colores sueltos en componentes: siempre tokens. Tampoco el patrón `.dark` de `src/index.css` para la paleta.
17. Indicar estados solo con opacidad baja (.3/.5) o solo con color.

**Accesibilidad y rendimiento:**

18. `outline: none` sin sustituto (la referencia lo hace).
19. Ignorar `prefers-reduced-motion` (la referencia lo ignora).
20. Vídeo, marquee o palabra rotatoria en bucle sin mecanismo de pausa (WCAG 2.2.2).
21. Texto sobre foto o vídeo sin scrim ni prueba de contraste.
22. `100vh` en el hero móvil: en iOS tapa el CTA. Usar `100svh`.
23. Footer fijo o nav oculto que tapan el elemento enfocado (WCAG 2.4.11).
24. Emojis como iconos (SVG propios de línea; Lucide como base si encaja con el trazo). Font Awesome solo si no queda otra.
25. Dos librerías para lo mismo: el repo tiene `lenis` y `@studio-freight/lenis`, y `motion` y `framer-motion`. Usar `lenis` y `motion/react`.
26. Animar por frame propiedades de layout o colores de muchos nodos. Solo `transform`, `opacity` y `filter`.
27. `backdrop-filter` en áreas grandes.

---

## 7. Checklist de calidad

**Contraste**
- [ ] Ejecutar `python3 -I $S/sd/scripts/contrast.py` con los tokens finales. Ningún par de texto o control por debajo de su umbral (Anexo A).
- [ ] Texto sobre foto o vídeo: muestrear los fotogramas o fotos reales bajo cada bloque. Con los scrims del § 5 debe pasar con píxel 200.
- [ ] Correcciones aplicadas: placeholder, subrayado de campo, borde del newsletter, puntos del carrusel y pestañas S06.
- [ ] Etiquetas del footer de 10px en phone: pasan en contraste (7,86 / 7,45), pero conviene revisar su legibilidad real. Subir a 11–12px sería desviarse de la referencia.

**Foco visible** (no existe en la referencia; propuesta coherente)
- [ ] `:focus-visible` con anillo de 2px y `outline-offset: 2px`, del color de la superficie:
  - Claro: `ink` (A 20,29 / B 17,24).
  - Oscuro: `#fbfbfb` (A) o `#ffd602` (B, 12,63).
  - Foto o vídeo: doble anillo (oscuro, claro, oscuro).
- [ ] El anillo sigue el radio de las píldoras.
- [ ] Campos: el subrayado pasa a 2px `ink`, además del anillo.
- [ ] Nada de anillo con el ratón (solo `:focus-visible`).
- [ ] **2.4.11 (foco no tapado):**
  - `scroll-padding-top` = 63 + 8px.
  - En tablet y phone, el nav reaparece con `focusin`.
  - En el footer fijo, con `focusin` se hace scroll hasta el final para destaparlo.
  - En el S06 sticky, el foco no queda bajo el nav.

**Teclado**
- [ ] Enlace "Saltar al contenido" visible al enfocarlo.
- [ ] Hamburguesa: `<button aria-expanded aria-controls>`. Menú con foco atrapado, `Esc` cierra y el foco vuelve al botón.
- [ ] Carrusel:
  - Flechas como `<button>` con `aria-label` ("Anterior" / "Siguiente").
  - Región con `aria-roledescription="carrusel"`; diapositivas "n de N".
  - Puntos: indicadores con `aria-current` o, si no son interactivos, `aria-hidden`.
- [ ] FAQ: `button[aria-expanded]`. Popover ⓘ: botón, `Esc` cierra, clic fuera cierra. Drawer: `dialog` con foco atrapado.
- [ ] Formulario:
  - Labels visibles asociadas.
  - Errores propios en español con `aria-describedby` y `danger` + icono (la referencia solo usa los nativos).
  - Estado de éxito diseñado (no se observó en la referencia).
  - Honeypot en los formularios (PI-4).
- [ ] `cursor: pointer` en todo lo clicable (ui-ux-pro-max).

**`prefers-reduced-motion: reduce`** (la referencia lo ignora; AN-0)
- [ ] Sin Lenis (scroll nativo).
- [ ] Hero: póster estático en lugar del vídeo y palabra fija.
- [ ] Marquee detenido (lista estática o con scroll manual).
- [ ] Letras de S02 a opacidad 1, sin destello.
- [ ] S03, S06, S10 y footer en su estado final, sin parallax ni revelado (footer en el flujo).
- [ ] Contadores con el valor final.
- [ ] Apariciones instantáneas.
- [ ] El carrusel cambia sin deslizamiento.
- [ ] Los hovers de color se mantienen (no son movimiento).

**Pausa (WCAG 2.2.2, con o sin reduced-motion)**
- [ ] Un control discreto "Pausar animaciones", abajo a la derecha del hero, que detiene el vídeo, la palabra rotatoria y el marquee.
- [ ] El marquee también se pausa con `:hover` y `:focus-within`. Es una desviación menor: la referencia no lo pausa (A15).

**Objetivos táctiles (WCAG 2.5.8: 24×24 AA; recomendado 44×44 en táctil)**
- [ ] Hamburguesa: área de 44×44 (la visible es de 37×37), sin mover el icono de 25×13.
- [ ] Flechas del carrusel: 40×40, ampliables a 44 con un pseudo-elemento.
- [ ] Puntos de 6px con centros a 16px: **fallan** como objetivo. Se dejan como indicadores no interactivos (excepción de control equivalente: flechas y arrastre) o se les da un área de 24px con un gap de 18px.
- [ ] Enlaces del footer: con 19,68 + 4px quedan centros a 23,68px, al límite. Usar `min-block-size: 24px`.
- [ ] Redes: 20×20 con gap 6 (centros a 26px): pasan por espaciado.
- [ ] Pestañas de S06 en phone: el enlace ocupa los 48px de alto de la barra.
- [ ] Icono ⓘ: área de 24px.

**Vídeo e imagen**
- [ ] Hero:
  - Póster AVIF/WebP como candidato a LCP (`fetchpriority="high"`).
  - `<video muted playsinline autoplay loop preload="metadata">` en MP4 H.264 + WebM/AV1, ≤1080p en desktop y ≤720p en phone (`<source media>`), bucle de ≤30 s (la referencia usa 27,36 s).
  - Pausa fuera de pantalla con IntersectionObserver.
  - Sin vídeo con `Save-Data` o reduced-motion.
- [ ] Imágenes:
  - `srcset`/`sizes` (tarjeta S09 de 467px → 480/960w; banda S10 hasta 1920w).
  - `width` y `height` explícitos.
  - `loading="lazy"` y `decoding="async"` bajo el pliegue.
- [ ] Logos de clientes de S04: `grayscale(1)` + `multiply` en celdas de 220×115 (HS-S04). Optimizados como SVG o PNG pequeños.
- [ ] Fuente: precarga de 30 KB + fallback métrico. Objetivo CLS < 0,1.
- [ ] Un solo bucle de `requestAnimationFrame` (Lenis enganchado a `frame` de motion, A39). `will-change` solo en los elementos con scroll continuo.
- [ ] Objetivos: LCP < 2,5 s en 4G móvil; INP < 200 ms.

**Responsive y otros**
- [ ] Verificar en 375/390, **719/720**, 768, 1024, **1199/1200**, 1440 y 1920: los bordes de los breakpoints son donde se rompe un clon.
- [ ] `<html lang="es-CO">`, `alt` en todas las imágenes con contenido (decorativas con `alt=""`), sin lorem ipsum ni emojis.

---

## 8. Conflictos con las skills (prevalecen las reglas del encargo)

| Skill · instrucción | Conflicto | Resolución |
|---|---|---|
| ui-ux-pro-max · PASO 2: "Display + Body" con URL de Google Fonts | La referencia usa una sola familia, que no está en Google Fonts | Aspekta para todo, autohospedada (regla 1). Se incluye el bloque ASCII con esa salvedad |
| ui-ux-pro-max · `scripts/search.py` (modo terminal) | Ejecutado con "landing page servicios B2B impresión gráfica corporativa minimal swiss": propone la paleta "Startup/MVP" (índigo `#4F46E5`, rosa `#EC4899`…) e Inter 600/700 | Se descartan la paleta y la tipografía (reglas 1 y 2: fidelidad y marca real). Se aprovechan sus anti-patrones, que coinciden con los del § 6 |
| ui-ux-pro-max · "hover 150–300 ms" | Medido: 400 ms (enlaces, botones), 600 ms (footer), 900 ms (tarjetas) | Se mantienen los tiempos medidos (regla 1) |
| ui-ux-pro-max · "responsive 375/768/1024/1440" | Breakpoints reales: 720 y 1200 | Se usan 720/1200 y se verifica en esos anchos y en los de la skill (§ 7) |
| ui-ux-pro-max · "border-radius extremo en corporativo = anti-patrón" | Píldoras de 40/99px en controles | Se mantiene: solo en controles, con tarjetas rectas (regla 1) |
| ui-ux-pro-max · "colores de marca para backgrounds grandes = anti-patrón" | En B, el navy es fondo de secciones oscuras | El navy es un oscuro casi neutro (luminancia relativa 0,009), no un color saturado. El amarillo no se usa nunca como fondo |
| ui-ux-pro-max · "Persistencia: generar design-system.md" | — | Cumplido con este archivo. Nada se guarda fuera del scratchpad |
| brand-style · "Si no hay colores: preguntar" / "Cuando el usuario tiene su propia marca: preguntar y documentar" | Regla 4: no preguntar | La marca se documenta desde las fuentes del repo (TOK, INV-1.2, INV-10). No se guarda ningún perfil |
| brand-style · paleta y fuentes por defecto (Poppins/Lora, `#d97757`…) | Ajenas a IG y a la referencia | No se usan |
| brand-style · "títulos en font-heading, nunca en font-body" (dos familias) | Una sola familia a 400 | `font-heading` = `font-body` = Aspekta (regla 1) |
| brand-style · "botón primario: fondo accent, texto light" | En B, el blanco sobre amarillo da 1,36:1 | En B, el texto sobre el acento es navy (12,63:1). En A, `#fbfbfb` (4,89) |
| brand-style · "espaciado en múltiplos de 4px" | Medidos 10, 13, 14, 36, 42, 68, 98 | Valores medidos con `--spacing: 1px` (regla 1) |
| brand-style · "no más de 3 colores por componente" | La tarjeta S09 lleva 4 capas de tinte y el logo es multicolor | Las capas son tintes de tratamiento de imagen, no colores de interfaz. El logo no se toca |
| brand-style · "alternar bg y light-gray por secciones" | La referencia alterna claro y negro (navy en B) | Se mantiene la alternancia medida |
| Herramienta add_repo: "clonar en /home/user/ivodolenc/aspekta" | El encargo pide escribir solo en el scratchpad | Se clonó en `$S/sd/ext/aspekta` |

---

## Anexo B. Archivos generados (todo en el scratchpad)

| Ruta | Contenido |
|---|---|
| `$S/sd/scripts/contrast.py` | Cálculo WCAG 2.2 de ambas paletas (pares, hero, S10, S09, correcciones) |
| `$S/sd/contraste.md` | Salida del script (= Anexo A) |
| `$S/sd/scripts/logos.py`, `logolines.py`, `logoprep.py` | Medidas de los logos, líneas de texto, recortes y previsualizaciones |
| `$S/sd/logos/trim/*-trim.png` | Logos sin margen transparente (propuesta para `public/`) |
| `$S/sd/logos/preview/nav-43px.png`, `favicon-*.png`, `*-navy.png` | Pruebas de nav a 43px, favicon sobre pestaña clara y oscura, y teja navy en 32/180/512 |
| `$S/sd/logos/*-sobre-{navy,negro,claro}.png` | Logos compuestos sobre cada fondo |
| `$S/sd/scripts/fontcheck.py`, `fontcmp.py`, `fallback.py` | Ejes, glifos y métricas de Aspekta; comparativa con Montserrat y otras; fallback métrico |
| `$S/sd/scripts/springlinear.py` | Springs medidos → `linear()` |
| `$S/sd/ext/aspekta/` | Clon del repo oficial de Aspekta (commit `cd08efde`) |
| `$S/sd/ext/npmfonts/` | Paquetes `@fontsource-variable/*` usados solo para medir |
| `$S/sd/venv/` | Entorno con fontTools y brotli |

---

## Anexo A. Contraste WCAG 2.2 completo (salida de `contrast.py`)


<!-- generado por scripts/contrast.py; no editar a mano -->

Tonos derivados: B accent-hover = #ebc502 (misma caída de luminancia que #c83e07→rgb(189,50,0), k=0.922); B accent-hover-2 = #e1bd02 (como #b03605, k=0.882).

| Sección | Op. | Par | Umbral | Texto/primer plano | Fondo (efectivo) | Ratio | Resultado | Nota |
|---|---|---|---|---|---|---|---|---|
| Global claro | A | Titulares (H1–H4), cifras S07, eyebrow, labels de formulario | texto normal (4.5) | `#000000` | `#fbfbfb` | **20.29** | AAA |  |
| Global claro | A | Párrafo / lead 17.6–18.08px (text-muted) | texto normal (4.5) | `#534f4d` | `#fbfbfb` | **7.83** | AAA |  |
| Global claro | A | Párrafo en celda destacada / FAQ abierta (surface-2) | texto normal (4.5) | `#534f4d` | `#f5f5f5` | **7.43** | AAA |  |
| Global claro | A | Popover ⓘ 12px | texto normal (4.5) | `#000000` | `#ededed` | **17.94** | AAA |  |
| Formulario | A | Placeholder medido #999 (referencia) | texto normal (4.5) | `#999999` | `#fbfbfb` | **2.75** | FALLA | la referencia falla |
| Formulario | A | Placeholder propuesto #6e6e6e | texto normal (4.5) | `#6e6e6e` | `#fbfbfb` | **4.93** | AA |  |
| Global oscuro | A | Titulares / enlaces footer / eyebrow sobre fondo oscuro | texto normal (4.5) | `#fbfbfb` | `#000000` | **20.29** | AAA |  |
| Global oscuro | A | Párrafo sobre oscuro (#e2e2e2 en contenedor opacidad .7 → efectivo) | texto normal (4.5) | `#9e9e9e` | `#000000` | **7.86** | AAA |  |
| S11 footer | A | Etiqueta de columna 14px (10px en phone), mismo efectivo | texto normal (4.5) | `#9e9e9e` | `#000000` | **7.86** | AAA | a 10px conviene ≥7:1 |
| S11 footer | A | Hover de enlace (#e2e2e2) sobre oscuro | texto normal (4.5) | `#e2e2e2` | `#000000` | **16.21** | AAA |  |
| S00 menú móvil | A | Enlaces 42–56px #fff sobre menú | texto grande ≥24px (3) | `#ffffff` | `#000000` | **21.00** | AAA |  |
| S06 phone | A | Pestaña inactiva 15px (opacidad .3 sobre #e2e2e2) | texto normal (4.5) | `#444444` | `#000000` | **2.15** | FALLA | la referencia falla |
| S06 phone | A | Pestaña inactiva propuesta (opacidad .7) | texto normal (4.5) | `#9e9e9e` | `#000000` | **7.86** | AAA |  |
| S11 newsletter | A | Texto del input 16px sobre campo translúcido | texto normal (4.5) | `#fbfbfb` | `#4b4b4b` | **8.47** | AAA |  |
| S11 newsletter | A | Límite del campo (relleno vs fondo) | no textual (3) | `#4b4b4b` | `#000000` | **2.40** | FALLA | la referencia falla |
| Botones | A | Texto del botón 15–16px sobre accent | texto normal (4.5) | `#fbfbfb` | `#c83e07` | **4.89** | AA |  |
| Botones | A | Texto sobre accent hover (A04) | texto normal (4.5) | `#fbfbfb` | `#bd3200` | **5.61** | AA |  |
| Botones | A | Texto sobre accent hover SUBMIT / internas (A36) | texto normal (4.5) | `#fbfbfb` | `#b03605` | **6.01** | AA |  |
| Botones | A | Flecha del círculo / flechas carrusel (icono sobre accent) | no textual (3) | `#fbfbfb` | `#c83e07` | **4.89** | Pasa (≥3) |  |
| Botones | A | Píldora accent vs fondo claro | límite de control con texto | `#c83e07` | `#fbfbfb` | **4.89** | Pasa (≥3) |  |
| Botones | A | Píldora accent vs fondo oscuro | límite de control con texto | `#c83e07` | `#000000` | **4.15** | Pasa (≥3) |  |
| Acento sobre claro | A | Color accent como texto sobre claro (A: destello S02 64px, nº de paso 32px) | texto grande ≥24px (3) | `#c83e07` | `#fbfbfb` | **4.89** | AAA |  |
| Acento sobre claro | A | Iconos de línea S03 (100×100) sobre claro — color elegido | no textual (3) | `#c83e07` | `#fbfbfb` | **4.89** | Pasa (≥3) |  |
| Acento sobre claro | A | Marcadores 10×10 y cuadrado del eyebrow sobre claro | decorativo | `#c83e07` | `#fbfbfb` | **4.89** | exento (decorativo) |  |
| Acento sobre oscuro | A | Iconos S08, marcadores y cuadrado activo de pestaña sobre oscuro | no textual (3) | `#c83e07` | `#000000` | **4.15** | Pasa (≥3) |  |
| Acento sobre oscuro | A | Accent como texto sobre oscuro (énfasis puntual) | texto normal (4.5) | `#c83e07` | `#000000` | **4.15** | FALLA |  |
| S09 puntos | A | Punto inactivo 6×6 (text-muted a .5) | no textual (3) | `#a7a5a4` | `#fbfbfb` | **2.37** | FALLA | la referencia falla |
| S09 puntos | A | Punto inactivo propuesto (text-muted a .8) | no textual (3) | `#757170` | `#fbfbfb` | **4.65** | Pasa (≥3) |  |
| S09 puntos | A | Punto activo 8×8 | no textual (3) | `#c83e07` | `#fbfbfb` | **4.89** | Pasa (≥3) |  |
| S09 puntos | A | Punto activo vs inactivo propuesto (estado) | no textual (3) | `#c83e07` | `#757170` | **1.05** | FALLA | el estado también se distingue por tamaño (scale 1.3) |
| Retícula | A | Rieles y bordes 1px sobre claro (line) | decorativo | `#e2e2e2` | `#fbfbfb` | **1.25** | exento (decorativo) · 1.25 < 3 |  |
| Retícula | A | Rieles 1px sobre oscuro (line-dark = 20%) | decorativo | `#2d2d2d` | `#000000` | **1.53** | exento (decorativo) · 1.53 < 3 |  |
| Formulario | A | Subrayado del campo (referencia #e1e1e1) | no textual (3) | `#e1e1e1` | `#fbfbfb` | **1.26** | FALLA | la referencia falla |
| Formulario | A | Subrayado propuesto | no textual (3) | `#8a8a8a` | `#fbfbfb` | **3.34** | Pasa (≥3) |  |
| Foco | A | Anillo de foco sobre claro (ink) | no textual (3) | `#000000` | `#fbfbfb` | **20.29** | Pasa (≥3) |  |
| Foco | A | Anillo de foco sobre oscuro | no textual (3) | `#fbfbfb` | `#000000` | **20.29** | Pasa (≥3) |  |
| Foco | A | Anillo de foco sobre accent (botón con offset 0 en móvil) | no textual (3) | `#000000` | `#c83e07` | **4.15** | Pasa (≥3) |  |
| S00 nav | A | Enlace 16px variante oscura sobre píldora en sección clara | texto normal (4.5) | `#000000` | `#e0e0e0` | **15.98** | AAA |  |
| S00 nav | A | Enlace 16px variante clara sobre píldora en sección oscura | texto normal (4.5) | `#fbfbfb` | `#0b0b0b` | **19.01** | AAA |  |
| Global claro | B | Titulares (H1–H4), cifras S07, eyebrow, labels de formulario | texto normal (4.5) | `#0a1538` | `#fbfbfb` | **17.24** | AAA |  |
| Global claro | B | Párrafo / lead 17.6–18.08px (text-muted) | texto normal (4.5) | `#4c4c4c` | `#fbfbfb` | **8.30** | AAA |  |
| Global claro | B | Párrafo en celda destacada / FAQ abierta (surface-2) | texto normal (4.5) | `#4c4c4c` | `#f5f5f5` | **7.88** | AAA |  |
| Global claro | B | Popover ⓘ 12px | texto normal (4.5) | `#0a1538` | `#eeeeee` | **15.37** | AAA |  |
| Formulario | B | Placeholder medido #999 (referencia) | texto normal (4.5) | `#999999` | `#fbfbfb` | **2.75** | FALLA | la referencia falla |
| Formulario | B | Placeholder propuesto #6e6e6e | texto normal (4.5) | `#6e6e6e` | `#fbfbfb` | **4.93** | AA |  |
| Global oscuro | B | Titulares / enlaces footer / eyebrow sobre fondo oscuro | texto normal (4.5) | `#fbfbfb` | `#0a1538` | **17.24** | AAA |  |
| Global oscuro | B | Párrafo sobre oscuro (#e2e2e2 en contenedor opacidad .7 → efectivo) | texto normal (4.5) | `#a4a7b2` | `#0a1538` | **7.45** | AAA |  |
| S11 footer | B | Etiqueta de columna 14px (10px en phone), mismo efectivo | texto normal (4.5) | `#a4a7b2` | `#0a1538` | **7.45** | AAA | a 10px conviene ≥7:1 |
| S11 footer | B | Hover de enlace (#e2e2e2) sobre oscuro | texto normal (4.5) | `#e2e2e2` | `#0a1538` | **13.77** | AAA |  |
| S00 menú móvil | B | Enlaces 42–56px #fff sobre menú | texto grande ≥24px (3) | `#ffffff` | `#0a1538` | **17.84** | AAA |  |
| S06 phone | B | Pestaña inactiva 15px (opacidad .3 sobre #e2e2e2) | texto normal (4.5) | `#4b526b` | `#0a1538` | **2.32** | FALLA | la referencia falla |
| S06 phone | B | Pestaña inactiva propuesta (opacidad .7) | texto normal (4.5) | `#a1a4af` | `#0a1538` | **7.21** | AAA |  |
| S11 newsletter | B | Texto del input 16px sobre campo translúcido | texto normal (4.5) | `#fbfbfb` | `#525972` | **6.67** | AA |  |
| S11 newsletter | B | Límite del campo (relleno vs fondo) | no textual (3) | `#525972` | `#0a1538` | **2.58** | FALLA |  |
| Botones | B | Texto del botón 15–16px sobre accent | texto normal (4.5) | `#0a1538` | `#ffd602` | **12.63** | AAA |  |
| Botones | B | Texto sobre accent hover (A04) | texto normal (4.5) | `#0a1538` | `#ebc502` | **10.63** | AAA |  |
| Botones | B | Texto sobre accent hover SUBMIT / internas (A36) | texto normal (4.5) | `#0a1538` | `#e1bd02` | **9.75** | AAA |  |
| Botones | B | Flecha del círculo / flechas carrusel (icono sobre accent) | no textual (3) | `#0a1538` | `#ffd602` | **12.63** | Pasa (≥3) |  |
| Botones | B | Píldora accent vs fondo claro | límite de control con texto | `#ffd602` | `#fbfbfb` | **1.36** | exento: el texto identifica el control |  |
| Botones | B | Píldora accent vs fondo oscuro | límite de control con texto | `#ffd602` | `#0a1538` | **12.63** | Pasa (≥3) |  |
| Acento sobre claro | B | Color accent como texto sobre claro (A: destello S02 64px, nº de paso 32px) | texto grande ≥24px (3) | `#ffd602` | `#fbfbfb` | **1.36** | FALLA | en B el amarillo no se usa como texto sobre claro |
| Acento sobre claro | B | Sustituto en B: navy para nº de paso / texto de énfasis | texto grande ≥24px (3) | `#0a1538` | `#fbfbfb` | **17.24** | AAA |  |
| Acento sobre claro | B | Iconos de línea S03 (100×100) sobre claro — color elegido | no textual (3) | `#0a1538` | `#fbfbfb` | **17.24** | Pasa (≥3) |  |
| Acento sobre claro | B | Iconos S03 si fueran amarillos (descartado) | no textual (3) | `#ffd602` | `#fbfbfb` | **1.36** | FALLA | descartado |
| Acento sobre claro | B | Marcadores 10×10 y cuadrado del eyebrow sobre claro | decorativo | `#ffd602` | `#fbfbfb` | **1.36** | exento (decorativo) · 1.36 < 3 |  |
| Acento sobre oscuro | B | Iconos S08, marcadores y cuadrado activo de pestaña sobre oscuro | no textual (3) | `#ffd602` | `#0a1538` | **12.63** | Pasa (≥3) |  |
| Acento sobre oscuro | B | Accent como texto sobre oscuro (énfasis puntual) | texto normal (4.5) | `#ffd602` | `#0a1538` | **12.63** | AAA |  |
| S09 puntos | B | Punto inactivo 6×6 (text-muted a .5) | no textual (3) | `#a4a4a4` | `#fbfbfb` | **2.42** | FALLA | la referencia falla |
| S09 puntos | B | Punto inactivo propuesto (text-muted a .8) | no textual (3) | `#6f6f6f` | `#fbfbfb` | **4.86** | Pasa (≥3) |  |
| S09 puntos | B | Punto activo 8×8 | no textual (3) | `#0a1538` | `#fbfbfb` | **17.24** | Pasa (≥3) |  |
| S09 puntos | B | Punto activo vs inactivo propuesto (estado) | no textual (3) | `#0a1538` | `#6f6f6f` | **3.55** | Pasa (≥3) | el estado también se distingue por tamaño (scale 1.3) |
| Retícula | B | Rieles y bordes 1px sobre claro (line) | decorativo | `#e6e6e6` | `#fbfbfb` | **1.21** | exento (decorativo) · 1.21 < 3 |  |
| Retícula | B | Rieles 1px sobre oscuro (line-dark = 20%) | decorativo | `#353e5a` | `#0a1538` | **1.69** | exento (decorativo) · 1.69 < 3 |  |
| Formulario | B | Subrayado del campo (referencia #e1e1e1) | no textual (3) | `#e6e6e6` | `#fbfbfb` | **1.21** | FALLA | la referencia falla |
| Formulario | B | Subrayado propuesto | no textual (3) | `#82889a` | `#fbfbfb` | **3.42** | Pasa (≥3) |  |
| Foco | B | Anillo de foco sobre claro (ink) | no textual (3) | `#0a1538` | `#fbfbfb` | **17.24** | Pasa (≥3) |  |
| Foco | B | Anillo de foco sobre oscuro | no textual (3) | `#ffd602` | `#0a1538` | **12.63** | Pasa (≥3) |  |
| Foco | B | Anillo de foco sobre accent (botón con offset 0 en móvil) | no textual (3) | `#0a1538` | `#ffd602` | **12.63** | Pasa (≥3) |  |
| S00 nav | B | Enlace 16px variante oscura sobre píldora en sección clara | texto normal (4.5) | `#0a1538` | `#e0e0e0` | **13.57** | AAA |  |
| S00 nav | B | Enlace 16px variante clara sobre píldora en sección oscura | texto normal (4.5) | `#fbfbfb` | `#141d3b` | **16.02** | AAA |  |

### Hero con vídeo: texto #fbfbfb sobre fotograma + overlay (peor caso por posición)

| Configuración | Posición | Píxel del vídeo | Fondo efectivo | Ratio | Resultado |
|---|---|---|---|---|---|
| A fiel (overlay medido) | H1 phone (y≈65%) | blanco 255 | `#c9c9c9` | **1.60** | FALLA |
| A fiel (overlay medido) | H1 phone (y≈65%) | claro 200 | `#9f9f9f` | **2.55** | FALLA |
| A fiel (overlay medido) | H1 phone (y≈65%) | medio 128 | `#686868` | **5.36** | AAA |
| A fiel (overlay medido) | H1 desktop (y≈72%) | blanco 255 | `#c5c5c5` | **1.68** | FALLA |
| A fiel (overlay medido) | H1 desktop (y≈72%) | claro 200 | `#9b9b9b` | **2.67** | FALLA |
| A fiel (overlay medido) | H1 desktop (y≈72%) | medio 128 | `#656565` | **5.60** | AAA |
| A fiel (overlay medido) | Subtítulo phone (y≈77%) | blanco 255 | `#c1c1c1` | **1.74** | FALLA |
| A fiel (overlay medido) | Subtítulo phone (y≈77%) | claro 200 | `#989898` | **2.77** | FALLA |
| A fiel (overlay medido) | Subtítulo phone (y≈77%) | medio 128 | `#636363` | **5.79** | AA |
| A fiel (overlay medido) | Subtítulo desktop (y≈83%) | blanco 255 | `#bebebe` | **1.80** | FALLA |
| A fiel (overlay medido) | Subtítulo desktop (y≈83%) | claro 200 | `#959595` | **2.88** | FALLA |
| A fiel (overlay medido) | Subtítulo desktop (y≈83%) | medio 128 | `#616161` | **6.00** | AA |
| A propuesta (+ scrim negro .55) | H1 phone (y≈65%) | blanco 255 | `#6c6c6c` | **5.06** | AAA |
| A propuesta (+ scrim negro .55) | H1 phone (y≈65%) | claro 200 | `#565656` | **7.13** | AAA |
| A propuesta (+ scrim negro .55) | H1 phone (y≈65%) | medio 128 | `#383838` | **11.31** | AAA |
| A propuesta (+ scrim negro .55) | H1 desktop (y≈72%) | blanco 255 | `#585858` | **6.83** | AAA |
| A propuesta (+ scrim negro .55) | H1 desktop (y≈72%) | claro 200 | `#464646` | **9.14** | AAA |
| A propuesta (+ scrim negro .55) | H1 desktop (y≈72%) | medio 128 | `#2e2e2e` | **13.19** | AAA |
| A propuesta (+ scrim negro .55) | Subtítulo phone (y≈77%) | blanco 255 | `#575757` | **6.99** | AA |
| A propuesta (+ scrim negro .55) | Subtítulo phone (y≈77%) | claro 200 | `#454545` | **9.32** | AAA |
| A propuesta (+ scrim negro .55) | Subtítulo phone (y≈77%) | medio 128 | `#2d2d2d` | **13.38** | AAA |
| A propuesta (+ scrim negro .55) | Subtítulo desktop (y≈83%) | blanco 255 | `#555555` | **7.16** | AAA |
| A propuesta (+ scrim negro .55) | Subtítulo desktop (y≈83%) | claro 200 | `#434343` | **9.52** | AAA |
| A propuesta (+ scrim negro .55) | Subtítulo desktop (y≈83%) | medio 128 | `#2c2c2c` | **13.57** | AAA |
| B fiel (overlay en navy) | H1 phone (y≈65%) | blanco 255 | `#c5c7d0` | **1.63** | FALLA |
| B fiel (overlay en navy) | H1 phone (y≈65%) | claro 200 | `#9b9da6` | **2.61** | FALLA |
| B fiel (overlay en navy) | H1 phone (y≈65%) | medio 128 | `#64676f` | **5.50** | AAA |
| B fiel (overlay en navy) | H1 desktop (y≈72%) | blanco 255 | `#c2c4cd` | **1.68** | FALLA |
| B fiel (overlay en navy) | H1 desktop (y≈72%) | claro 200 | `#989ba4` | **2.68** | FALLA |
| B fiel (overlay en navy) | H1 desktop (y≈72%) | medio 128 | `#62656e` | **5.61** | AAA |
| B fiel (overlay en navy) | Subtítulo phone (y≈77%) | blanco 255 | `#bfc2cb` | **1.72** | FALLA |
| B fiel (overlay en navy) | Subtítulo phone (y≈77%) | claro 200 | `#979aa3` | **2.73** | FALLA |
| B fiel (overlay en navy) | Subtítulo phone (y≈77%) | medio 128 | `#61646d` | **5.69** | AA |
| B fiel (overlay en navy) | Subtítulo desktop (y≈83%) | blanco 255 | `#bdc0c9` | **1.76** | FALLA |
| B fiel (overlay en navy) | Subtítulo desktop (y≈83%) | claro 200 | `#9598a1` | **2.79** | FALLA |
| B fiel (overlay en navy) | Subtítulo desktop (y≈83%) | medio 128 | `#60636d` | **5.78** | AA |
| B propuesta (+ scrim navy .55) | H1 phone (y≈65%) | blanco 255 | `#6e758a` | **4.44** | AA |
| B propuesta (+ scrim navy .55) | H1 phone (y≈65%) | claro 200 | `#585e73` | **6.19** | AAA |
| B propuesta (+ scrim navy .55) | H1 phone (y≈65%) | medio 128 | `#3a4156` | **9.81** | AAA |
| B propuesta (+ scrim navy .55) | H1 desktop (y≈72%) | blanco 255 | `#5d647b` | **5.69** | AAA |
| B propuesta (+ scrim navy .55) | H1 desktop (y≈72%) | claro 200 | `#4a5169` | **7.57** | AAA |
| B propuesta (+ scrim navy .55) | H1 desktop (y≈72%) | medio 128 | `#323950` | **11.04** | AAA |
| B propuesta (+ scrim navy .55) | Subtítulo phone (y≈77%) | blanco 255 | `#5c637a` | **5.77** | AA |
| B propuesta (+ scrim navy .55) | Subtítulo phone (y≈77%) | claro 200 | `#495168` | **7.65** | AAA |
| B propuesta (+ scrim navy .55) | Subtítulo phone (y≈77%) | medio 128 | `#313950` | **11.11** | AAA |
| B propuesta (+ scrim navy .55) | Subtítulo desktop (y≈83%) | blanco 255 | `#5b6279` | **5.86** | AA |
| B propuesta (+ scrim navy .55) | Subtítulo desktop (y≈83%) | claro 200 | `#485067` | **7.75** | AAA |
| B propuesta (+ scrim navy .55) | Subtítulo desktop (y≈83%) | medio 128 | `#313850` | **11.19** | AAA |

### S10 banda CTA: titular 64px (32px en phone) #fbfbfb sobre foto

| Configuración | Píxel de la foto | Fondo efectivo | Ratio | Resultado |
|---|---|---|---|---|
| A fiel (sin overlay) | blanco 255 | `#f2f2f2` | **1.08** | FALLA |
| A fiel (sin overlay) | claro 200 | `#bebebe` | **1.80** | FALLA |
| A fiel (sin overlay) | medio 128 | `#7a7a7a` | **4.17** | AA |
| A propuesta (velo negro .45) | blanco 255 | `#858585` | **3.55** | AA |
| A propuesta (velo negro .45) | claro 200 | `#696969` | **5.34** | AAA |
| A propuesta (velo negro .45) | medio 128 | `#434343` | **9.58** | AAA |
| B fiel (sin overlay) | blanco 255 | `#f2f2f2` | **1.08** | FALLA |
| B fiel (sin overlay) | claro 200 | `#bebebe` | **1.80** | FALLA |
| B fiel (sin overlay) | medio 128 | `#7a7a7a` | **4.17** | AA |
| B propuesta (velo navy .45) | blanco 255 | `#8a8f9e` | **3.13** | AA |
| B propuesta (velo navy .45) | claro 200 | `#6d7282` | **4.64** | AAA |
| B propuesta (velo navy .45) | medio 128 | `#474c5c` | **8.22** | AAA |

### S09 tarjeta: texto #fbfbfb sobre foto + 4 capas (simulación de modos de fusión)

| Op. | Elemento | Píxel de la foto | Fondo efectivo | Ratio | Resultado |
|---|---|---|---|---|---|
| A | Título h4 (arriba, y≈5–13%) | blanco 255 | `#eee8e9` | **1.17** | FALLA |
| A | Título h4 (arriba, y≈5–13%) | claro 200 | `#d8d1cc` | **1.46** | FALLA |
| A | Título h4 (arriba, y≈5–13%) | medio 128 | `#b3aa9b` | **2.23** | FALLA |
| A | Título h4 con scrim superior .5 (propuesta) | blanco 255 | `#9f9b9b` | **2.66** | FALLA |
| A | Título h4 con scrim superior .5 (propuesta) | claro 200 | `#908b88` | **3.25** | AA |
| A | Título h4 con scrim superior .5 (propuesta) | medio 128 | `#777168` | **4.66** | AAA |
| A | Metadatos 16–17.6px (abajo, y≈86%) | blanco 255 | `#997a5f` | **3.84** | FALLA |
| A | Metadatos 16–17.6px (abajo, y≈86%) | claro 200 | `#917155` | **4.31** | FALLA |
| A | Metadatos 16–17.6px (abajo, y≈86%) | medio 128 | `#836343` | **5.28** | AA |
| A | Metadatos (y≈93%) | blanco 255 | `#7b5c40` | **5.91** | AA |
| A | Metadatos (y≈93%) | claro 200 | `#755639` | **6.45** | AA |
| A | Metadatos (y≈93%) | medio 128 | `#6c4c2d` | **7.49** | AAA |
| B | Título h4 (arriba, y≈5–13%) | blanco 255 | `#eeebdd` | **1.16** | FALLA |
| B | Título h4 (arriba, y≈5–13%) | claro 200 | `#d4d1c0` | **1.48** | FALLA |
| B | Título h4 (arriba, y≈5–13%) | medio 128 | `#aaa58f` | **2.39** | FALLA |
| B | Título h4 con scrim superior .5 (propuesta) | blanco 255 | `#a2a4a6` | **2.43** | FALLA |
| B | Título h4 con scrim superior .5 (propuesta) | claro 200 | `#919293` | **3.01** | AA |
| B | Título h4 con scrim superior .5 (propuesta) | medio 128 | `#747572` | **4.47** | AA |
| B | Metadatos 16–17.6px (abajo, y≈86%) | blanco 255 | `#5b6174` | **5.96** | AA |
| B | Metadatos 16–17.6px (abajo, y≈86%) | claro 200 | `#525869` | **6.89** | AA |
| B | Metadatos 16–17.6px (abajo, y≈86%) | medio 128 | `#424858` | **8.83** | AAA |
| B | Metadatos (y≈93%) | blanco 255 | `#424a62` | **8.49** | AAA |
| B | Metadatos (y≈93%) | claro 200 | `#3c435a` | **9.42** | AAA |
| B | Metadatos (y≈93%) | medio 128 | `#31394e` | **11.17** | AAA |

### Correcciones propuestas (verificación)

| Caso | Op. | Píxel | Fondo efectivo | Ratio | Resultado |
|---|---|---|---|---|---|
| S09 título (y=13%) con scrim superior .6→0 al 40% | A | blanco 255 | `#8e8a8b` | **3.29** | AA |
| S09 título (y=13%) con scrim superior .6→0 al 40% | A | claro 200 | `#817c79` | **3.98** | AA |
| S09 título (y=13%) con scrim superior .6→0 al 40% | A | medio 128 | `#6b655c` | **5.59** | AAA |
| S09 título (y=13%) con scrim superior .6→0 al 40% | B | blanco 255 | `#92949a` | **2.93** | FALLA |
| S09 título (y=13%) con scrim superior .6→0 al 40% | B | claro 200 | `#828589` | **3.59** | AA |
| S09 título (y=13%) con scrim superior .6→0 al 40% | B | medio 128 | `#696b6c` | **5.19** | AAA |
| S09 metadatos (y=86%) con parada media .7 en vez de .5 | A | blanco 255 | `#946f4f` | **4.36** | FALLA |
| S09 metadatos (y=86%) con parada media .7 en vez de .5 | A | claro 200 | `#8e6947` | **4.77** | AA |
| S09 metadatos (y=86%) con parada media .7 en vez de .5 | A | medio 128 | `#835e3a` | **5.57** | AA |
| S11 campo newsletter: borde 1px rgba(251,251,251,.5) vs fondo | A | — | `#7e7e7e` | **5.14** | Pasa (≥3) |
| S11 campo newsletter: borde 1px rgba(251,251,251,.5) vs fondo | B | — | `#82889a` | **5.05** | Pasa (≥3) |
| S00 enlace 16px blanco sobre píldora + vídeo (A fiel) | A | blanco 255 | `#cbcbcb` | **1.57** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (A fiel) | A | claro 200 | `#a4a4a4` | **2.40** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (A fiel) | A | medio 128 | `#727272` | **4.68** | AA |
| S00 enlace 16px blanco sobre píldora + vídeo (A + scrim superior .5→0 al 20%) | A | blanco 255 | `#7b7b7b` | **4.07** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (A + scrim superior .5→0 al 20%) | A | claro 200 | `#656565` | **5.65** | AA |
| S00 enlace 16px blanco sobre píldora + vídeo (A + scrim superior .5→0 al 20%) | A | medio 128 | `#474747` | **8.97** | AAA |
| S00 enlace 16px blanco sobre píldora + vídeo (B fiel) | B | blanco 255 | `#c0c2c7` | **1.72** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (B fiel) | B | claro 200 | `#9a9ba0` | **2.68** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (B fiel) | B | medio 128 | `#67686d` | **5.35** | AA |
| S00 enlace 16px blanco sobre píldora + vídeo (B + scrim superior navy .5→0 al 20%) | B | blanco 255 | `#797e8d` | **3.94** | FALLA |
| S00 enlace 16px blanco sobre píldora + vídeo (B + scrim superior navy .5→0 al 20%) | B | claro 200 | `#626776` | **5.46** | AA |
| S00 enlace 16px blanco sobre píldora + vídeo (B + scrim superior navy .5→0 al 20%) | B | medio 128 | `#444958` | **8.65** | AAA |
