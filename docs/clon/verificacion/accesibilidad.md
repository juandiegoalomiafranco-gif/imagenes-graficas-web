# Verificación de accesibilidad (WCAG 2.2 AA)

Fecha: 2026-12-12 · Rama `claude/exciting-allen-3jyvqo`.

## Qué se probó

`tests/e2e/a11y.spec.ts` (3 proyectos: phone 390, tablet 768, desktop 1440):

- axe-core con las etiquetas `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` en las 19 rutas de `rutasPrerender`, tras esperar la entrada del nav y recorrer toda la página con scroll. Falla ante cualquier violación `serious` o `critical`.
- Foco visible con Tab (outline o sombra de 2 px o más).
- Tabular hasta un enlace del footer lo deja dentro del viewport.
- En tablet y phone, el nav oculto reaparece al recibir foco.

`tests/e2e/reduced-motion.spec.ts` (`reducedMotion: 'reduce'`, sin scroll):

- `/`, `/nosotros`, `/soluciones`: ningún texto visible de `main` con opacidad efectiva menor que 1 (se ignoran los paneles plegados, que están ocultos con `visibility`).
- La palabra rotatoria del hero no cambia en 6 s.
- Los contadores muestran el valor final.

## Qué falló y cómo se corrigió

| Violación | Dónde | Causa | Corrección |
|---|---|---|---|
| `color-contrast` (serious) | Pestañas S06 inactivas, home en phone: 2,37:1 | `opacity: 0.3` | `opacity: 0.7` en `about-process.css` |
| `label-content-name-mismatch` (serious) | Enlaces de servicios (home y `/soluciones`), tarjetas del carrusel de casos | `aria-labelledby`/`aria-describedby` que no coincidían con el texto visible | Se quitaron; el nombre accesible sale del contenido (`Services.tsx`, `CaseCarousel.tsx`) |
| `target-size` (serious) | Enlaces de la columna "Empresa" del footer, 22 px de alto, 19 rutas en phone | Altura de línea menor que 24 px | `.footer__list > li > a { min-height: 24px }` |
| Opacidad < 1 con movimiento reducido | `.about__lead` y `.s06-step__body` (0,7 estático) | Atenuación por `opacity` | Color `--color-muted-on-ink` (el mismo gris al 70 %) |
| Foco | Nav oculto en phone: tras `focus()` el scroll lo volvía a ocultar | El handler de scroll no miraba el foco | `Navbar.tsx` no oculta mientras el foco esté dentro del header |
| `color-contrast` (falso positivo axe) y defecto visual | `/politica-de-datos`, `/blog/packaging-…` en desktop | `main` de 900 px exactos: el footer fijo (detrás) quedaba como fondo para axe y podía asomar en páginas cortas | `.site-main { min-height: calc(100vh + 1px) }` en ≥720 px |

Revisión de la prueba: los `eyebrow` con repetición vuelven a su estado inicial al salir del viewport (por diseño, A16); la prueba de axe fuerza su estado final con una hoja de estilo antes de auditar.

## Tokens

Ningún token de `app/styles/tokens.css` se modificó. Los contrastes se arreglaron en el componente o su CSS.

## Qué queda

- axe solo detecta una parte de las barreras. Pendiente revisión manual con lector de pantalla (NVDA/VoiceOver) del carrusel de casos, el acordeón de pasos y el menú móvil.
- El contraste del texto sobre el vídeo/foto del hero y sobre imágenes de fondo no se puede medir con axe de forma fiable; revisar a mano cuando llegue el vídeo (D4).
- Las pestañas S06 inactivas pasaron de 0,3 a 0,7 de opacidad: es un cambio visual leve para cumplir 4,5:1.
