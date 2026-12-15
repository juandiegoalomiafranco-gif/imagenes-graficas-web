# Diferencias medidas: clon vs equitifyasset.com (2026-12-13)

Cuatro análisis con el mismo método en las dos páginas (Playwright, 1440×900 y 390×844; entrada de
rueda y trackpad por CDP). Informes completos, JSON y vídeos lado a lado en el scratchpad de la sesión
(`diff/{scroll,textos,mouse,tipografia}/`).

## Lo que ya coincide (medido)
- Scroll: Lenis con lerp ≈0,09–0,1, misma distancia y asentamiento ante trackpad y rueda; el clon no pierde más frames que la referencia.
- Tipografía: Aspekta Variable a 400, tamaños, interlineado, tracking y suavizado (≤0,5 px de diferencia). El clon tiene menos salto de fuente al cargar.
- Animaciones A01, A11/A12, A13, A17, A21, A24, A28, A32, A34; hovers de color (A03, A04, A35, A36); física del carrusel (flechas, snap, arrastre 1:1 sin inercia).

## Defectos y corrección asignada

| # | Defecto | Sev. | Corrección | Grupo |
|---|---|---|---|---|
| 1 | Eyebrows (A16) nunca aparecen: `inView` observa el span trasladado −155 px dentro de `overflow:hidden` | Alta | Observar el contenedor y animar el span (`app/motion/primitives.tsx`) | Movimiento |
| 2 | Hero con foto + zoom; la referencia usa vídeo en bucle (A10, 27,36 s) | Alta | Vídeo propio con fotos reales de IG (provisional) | Hero |
| 3 | Nav ilegible tras navegar: tono no se recalcula al cambiar de ruta | Alta | Recalcular el tono al cambiar de ruta | Mouse |
| 4 | Sin transición entre páginas; la referencia hace un fundido de 800 ms lineal | Alta | View transitions en la navegación interna | Mouse |
| 5 | Títulos sin `text-wrap: balance` (viudas) | Alta | Regla global en H1–H5 y párrafos de tarjeta | Tipografía |
| 6 | Reducir movimiento apaga Lenis y todo el movimiento (la referencia lo ignora) | Alta* | Política «término medio» (`app/motion/policy.ts`, D13) | Movimiento |
| 7 | Subtítulo del hero (A07) entra con el CTA; ref. +0,4 s (desktop) / +0,15 s (móvil) | Media | Delay ≈1,05 s / ≈0,7 s | Hero |
| 8 | Palabra rotatoria (A06) por JS en el hilo principal | Media | WAAPI + pausa fuera de pantalla | Hero |
| 9 | Hover de tarjeta S09: ref. título −116 px Y y datos +161 px Y con spring 900 ms; clon desliza datos en X | Media | Movimiento en Y como la referencia | Mouse |
| 10 | `:active` de pill y SUBMIT: ref. vuelve al color base y la flecha a 0° (~180 ms) | Media | Estado `:active` igual | Mouse |
| 11 | Carrusel: la referencia hace bucle (prev en el inicio → último); clon limita | Media | Bucle | Mouse |
| 12 | Elasticidad de arrastre 0,3 en ref., 0,1 en clon | Media | `dragElastic 0.3` | Mouse |
| 13 | Faltan glifos «²», «‹ › « »» en la fuente (caen a Arial) | Media | Fuente completa o marcado alternativo | Tipografía |
| 14 | Suavizado de scroll distinto por sección (235/70 vs 200/60) | Baja | `SCROLL_SMOOTH` 235/70 central | Movimiento |
| 15 | Caja de cifras (A25) arranca ~190 ms antes | Baja | `delay 0.19` | Movimiento |
| 16 | Banda CTA: `filter` sobre la imagen que escala | Baja | Quitar filtro, `will-change` solo ahí | Movimiento |
| 17 | S06 lee el layout cada frame | Baja | `useScroll` + IntersectionObserver | Movimiento |
| 18 | Cursor `pointer` en tarjetas del carrusel (ref. `default`) y flechas con cambio de color en hover | Baja | Igualar | Mouse |
| 19 | Subrayado en hover de servicios y color en redes (la referencia no tiene hover ahí) | Baja | Quitar | Mouse |

\* Alta si el Mac del usuario tiene activado «Reducir movimiento».

Diferencias intencionales que se mantienen: paleta de marca IG y anillo de foco propio (accesibilidad).

Ronda 3 (decisión del usuario): el destello de S02 vuelve a ser color de letra, como en la referencia,
con el amarillo de marca en lugar del naranja. En S05 el titular se acorta a «Somos la compañía de
comunicación gráfica» (misma escala h2 y 2 líneas, como la referencia); el resto de la frase, literal,
abre el párrafo.
