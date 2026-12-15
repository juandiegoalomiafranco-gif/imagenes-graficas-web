# Animaciones de la home de equitifyasset.com — transcripción con valores medidos

Referencia: https://equitifyasset.com/ (Framer; framer-motion por dentro).
Fecha de medición: 2026-11-23. Anchos: 1440×900, 768×1024, 390×844 (Chromium headless con Playwright).
Destino: Vite + React 19 + Tailwind 4 + `motion` + GSAP + Lenis (todos instalados en el repo destino).

## 0. Cómo se midió (clean room) y nivel de confianza

Todo sale de observar la página en ejecución. No se leyó HTML fuente, CSS (`styleSheets`/`cssRules`) ni bundles JS.

| Técnica | Para qué |
|---|---|
| `document.getAnimations()` + `effect.getTiming()` / `getKeyframes()` sondeado en cada frame | Duración, delay, easing y keyframes exactos de WAAPI. Framer anima con WAAPI las apariciones (*appear*), las transiciones CSS y los springs convertidos a `linear(...)` |
| `MutationObserver` sobre el atributo `style` (solo opacity, transform, filter, color, etc.) | Animaciones JS de framer-motion: valor por frame con timestamp y `scrollY` |
| Muestreo con `requestAnimationFrame` de `getComputedStyle` | Curvas tiempo→valor tras un disparo (entrar en viewport, hover, click, salto de scroll) |
| Scroll programático paso a paso con espera hasta que se asienta | Mapa estable `scrollY → valor` de los efectos ligados al scroll |
| Respuesta a un salto de scroll (de y1 a y2, muestreando 2,5 s) | Spring de suavizado de los valores ligados al scroll |
| `page.mouse.wheel` + muestreo de `scrollY` | Detección de Lenis |
| `emulateMedia` / `reducedMotion: 'reduce'` | Si respeta `prefers-reduced-motion` |
| Capturas, vídeo (`recordVideo`) y frames | Evidencia visual |

**Ajustes numéricos.** Para cada spring se buscó el par (stiffness, damping, mass=1) que mejor reproduce la curva muestreada, minimizando el error cuadrático. Las curvas de tiempo se ajustaron con una cuadrícula de `cubic-bezier`. En cada caso se indica el RMSE.

- Si la curva venía en las keyframes/`linear()` de WAAPI (muestras cada 10 ms), el ajuste es prácticamente exacto (RMSE < 0,001) → **[ALTA]**.
- Si sale de muestrear estilos en headless (~30-60 fps, con jitter) → **[MEDIA]**, marcado **(estimación)**.
- Si hay pocos puntos o un rango deducido → **[BAJA] (estimación)**.

**Hallazgos globales:**
- **Lenis** está activo en los tres anchos: `<html class="lenis lenis-autoToggle">`, y durante el scroll con rueda se añaden `lenis-scrolling lenis-smooth`.
- **`prefers-reduced-motion` NO se respeta:** con `reduce` emulado, la carga, la rotación de palabras, los efectos de scroll y los contadores se comportan igual. En el clon conviene respetarlo; los snippets lo hacen.
- **Cifras reales de S07:** los contadores terminan en **$1.5B / $750M / $435M**. El screenshot estático de referencia ($262M/$131M/$76M) se capturó a mitad de la cuenta. Evidencia: `anim-shots/s07-counters-1440-final.jpg`.
- **El footer (S11) es `position: fixed` en 1440 y 768** (z-index 1, alto 100vh). El contenido principal termina con un hueco de 100vh que lo deja ver. En 390 el footer está en el flujo normal.
- **S06 no tiene pin/sticky en 1440 ni en 768:** los discos se expanden ligados al scroll mientras la columna se desplaza con normalidad. **En 390 S06 cambia de componente:** pasa a una tarjeta *sticky* (top 70px) con pestañas que avanzan con el scroll.

### Conflictos con la skill `animation-extractor` (prevalecen las reglas de la tarea)

| Fase / regla de la skill | Conflicto | Cómo se resolvió |
|---|---|---|
| Fases 1.1-1.3: `web_fetch` del HTML, CSS y bundles JS; buscar `@keyframes` | Prohibido por las reglas clean room | Se sustituyó por observación en runtime (WAAPI, estilos computados, MutationObserver sobre `style`). Un registro capturó por accidente el texto de un `<style>` inyectado; se eliminó de los datos (`scripts-b/scrub.py`) y se filtró en el instrumentador |
| Fase 1.5 (bloqueante): pedir vídeo/screenshots al usuario | Soy un subagente sin canal con el usuario y Playwright permite generar la evidencia | Evidencia propia: vídeo, frames, muestreo por frame |
| Fase 3: preguntar qué animaciones implementar y qué stack hay | La tarea pide todas y el stack ya se conoce | Se entregan todas |
| Leyendas de confianza con emojis | Las instrucciones del entorno piden no usar emojis | Etiquetas de texto [ALTA]/[MEDIA]/[BAJA] más "(estimación)" |
| Plantillas con `"use client"` y `cn` de `@/lib/utils` (Next/shadcn) | El destino es Vite + React 19 | Se omite `"use client"` (no hace falta en Vite) y no se depende de `cn` |
| Arquetipo 8: GSAP SplitText / split-type para texto por letra | No hace falta otra dependencia: el texto ya se trocea en React | Troceo manual en spans + motion |

---

## 1. Tabla resumen

Columnas: ID · sección · elemento · disparador · propiedades (inicial→final) · duración · easing/spring · delay/stagger · ligada a scroll · responsive · evidencia (`anim-data/`, `anim-shots/`).

Leyenda: «spring k/c» = stiffness/damping con mass 1.

| ID | Secc. | Elemento | Disparador | Propiedades | Duración | Easing / spring | Delay / stagger | Scroll-linked | Responsive | Evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| A01 | S00 | Navbar completa | Carga | opacity 0.001→1; y −52→0 px | ~0,63 s (asentamiento) | spring k200 c30 [ALTA] | delay 0,3 s | no | igual en 390/768 | load-1440.json; load-1440-*.jpg |
| A02 | S00 | Color de enlaces del nav según el fondo | Cruce de sección clara/oscura bajo el nav | color #fbfbfb ↔ #000 | 400 ms | cubic-bezier(0.4,0,0.2,1) [ALTA] | — | no (umbral) | desktop (en 390/768 el nav es hamburguesa) | scroll-1440.json |
| A03 | S00 | Enlaces del nav | hover | color #fbfbfb→#e2e2e2 | 400 ms | cubic-bezier(0.4,0,0.2,1) [ALTA] | — | no | desktop | hover-1440.json; hover-navHow-* |
| A04 | S00/S01/S07/S09/S10 | Botones pill naranja (CONTACT US, START INVESTING, OUR PORTFOLIO) | hover | background #c83e07→rgb(189,50,0) | ~0,4 s | spring k505 c36 (≈ duration 0.4, bounce 0.2) [ALTA] | — | no | todos | hover-1440.json; hover-contact-* |
| A05 | S00 (390/768) | Menú hamburguesa | click | alto del nav 63px→100vh (layout); bg transparente→#000; filas opacity 0→1 e y 15→0; letras opacity 0.001→1 | 0,4 s bg; ~0,6 s filas; 2 s letras | layout ≈k450 c32; bg k505 c36; filas ≈k235 c24; letras k200 c40 | filas stagger ≈18 ms (estimación); letras delay 0/0/0,1/0,3 s por ítem | no | solo 390/768 | menu-390.json; menu-390-*.jpg |
| A06 | S01 | Palabra rotatoria del titular, por letra | Bucle temporal | entra: y 150%→0; sale: y 0→−150% (por letra) | 1,375 s por letra | cubic-bezier(0.11,0.72,0,1) [ALTA] | stagger de entrada = 0,55 s/(n−1); de salida = 0,4125 s/(n−1); intervalo 2,75 s | no | igual en 390/768 | load-1440.json; load-1440-1800.jpg |
| A07 | S01 | Subtítulo del hero (2 líneas) | Carga | opacity 0→1 | ~0,6 s | cubic-bezier(0.7,0,0.25,0.8) (estimación) [MEDIA] | ~1,3 s tras navegar (≈0,5 s tras hidratar) | no | igual | load-1440.json |
| A08 | S01 | CTA del hero (pill + círculo) | Carga | opacity 0.001→1; y 51→0 | ~0,63 s | spring k200 c30 [ALTA] | delay 0,6 s | no | igual | load-1440.json |
| A09 | S01/S07/S09 | Flecha del botón circular | hover | rotate 0→−45° | ~0,4 s | spring ≈k550-600 c38-40 ≈ A04 [MEDIA] | — | no | desktop | hover2-1440.json; hover-heroCta-* |
| A10 | S01 | Vídeo de fondo | autoplay | MP4 en bucle de 27,36 s, muted | — | — | — | no | igual | load-1440.json (media, no es código) |
| A11 | S02 | Titular «Where Capital Becomes Ownership», letra a letra | Scroll-linked | opacity 0.15→1 secuencial (31 caracteres) | rango 398 px (1440) / 419 px (768) | lineal; `offset ["start 0.9","end 0.6"]` [ALTA] | 1/N del progreso por letra | **sí**, sin suavizado | verificado en 1440 y 768 | map-s02ramp-1440.json; s02-letters-*.json |
| A12 | S02 | Destello de color por letra | Letra llega a opacity 1 | color → #c83e07 al instante; mantiene ~0,75 s; vuelve a #000 | 0,3 s de vuelta | linear [ALTA]; hold ≈0,75-0,8 s (estimación) | — | disparo por scroll | igual | s02-time-1440.json; s02-mid-1440.jpg |
| A13 | S03 | Títulos de las dos tarjetas | Scroll-linked + suavizado | opacity 0.5→1; y −32→0 | rango = alto del título (58 px) | lineal `["start end","end end"]` + suavizado ≈k235 c70 (estimación) | — | **sí** | igual | map-s03titles-1440.json; step-s03title-1440.json |
| A14 | S01/S03/S05/S07/S09 | Párrafos con fade (descripciones, filas de datos del carrusel) | Entrada en viewport (once) | opacity 0→1 (0→0.7 en el párrafo de S05) | ~0,6 s | cubic-bezier(0.7,0,0.25,0.8) (estimación) [MEDIA] | — | no | igual | scroll-1440.json |
| A15 | S04 | Marquee de logos | Bucle | translateX continuo hacia la izquierda | 50 px/s | linear [ALTA] | — | no | 50 px/s también en 390; **no** se pausa con hover | marquee-1440.json; marquee-390.json |
| A16 | S05/S07/S08/S09 | Etiqueta de sección (cuadrado + texto) | Entrada en viewport (se repite) | opacity 0.2→1; x −155→0; scale 0.8→1 | ~0,5 s | spring ≈k540 c64 [ALTA, RMSE 0.0008] | — | no | igual | appear-1440.json |
| A17 | S05-S09 | h2 y párrafos «appear» (incluye párrafos de paso de S06 y labels de S07) | Entrada en viewport (once) | opacity 0.001→1; y 50→0 | ~1,7 s hasta asentar (visible ~0,4 s) | spring k500 c80 [ALTA] | h2 0,2 s; p 0,1 s; labels S07 0,1/0,3/0,5 s | no | igual | scroll-1440.json |
| A19 | S06 | Títulos de paso («We Source»…) | Entrada en viewport (se repite) | opacity 0→1; x −80→0 | ~0,9 s | spring ≈k160 c48 (estimación) [MEDIA] | — | no | 768 igual; en 390 forman parte de A23 | appear-1440.json |
| A21 | S06 | Discos apilados (4) | Scroll-linked + suavizado | y del disco 1: 0→+46; disco 2: −160→0; disco 3: −320→0; disco 4: −480→0 | rango 300 px | lineal; empieza con el top de la columna en el 50% del viewport [ALTA]; suavizado ≈k200 c60 (estimación) | — | **sí**, sin pin | 768 igual; en 390 lo sustituye A23 | map-s06discs-1440.json; map-s06discs4-1440.json; step-s06disc-1440.json |
| A22 | S06 | Disco activo (color/gris) | Top del bloque cruza el 50% del viewport | filter grayscale 1↔0 | ~0,7 s | spring k200 c30 [ALTA] | — | umbral de scroll | 768 igual | scroll-1440.json; map-s06discs-1440.json |
| A23 | S06 (390) | Proceso *sticky* con pestañas | Scroll (sticky top 70 px) | paso activo 01→04; indicador naranja; tira de pestañas desplazada; contenido con layout FLIP; imagen y +14→−9 | cambio cada ~480-540 px | layout spring (estimación) | — | **sí** (sticky CSS) | solo 390 | mobile-390.json; m390-s06-*.jpg |
| A24 | S07 | Contadores | Entrada en viewport (se repite: vuelve a 0 al salir) | texto 0→$1.5B / $750M / $435M | 1,5 s | linear [ALTA] | ~50 ms tras disparar | no | en 390 cada cifra se dispara al entrar | counter-1440.json; s07-counters-*.jpg |
| A25 | S07 | Contenedor de cada cifra | Entrada en viewport (once) | opacity 0→1; y 26→0; scale 0.9→1 | ~0,4 s | spring ≈k650 c43 (≈ duration 0.35, bounce 0.2) (estimación) | — | no | igual | counter-1440.json |
| A27 | S08 (390) | Iconos de servicios | Entrada en viewport (se repite) | opacity 0→1; y 69→0; scale 0.9→1 | ~0,9 s | spring (estimación) [BAJA] | — | no | **solo 390**; además S08 es sticky top 0 | scroll-390.json; m390-s08-*.jpg |
| A28 | S09 | Tarjetas del carrusel | Montaje del componente | opacity 0→1 | 0,4 s | cubic-bezier(0.32,0.72,0,1) [ALTA] | stagger 60 ms | no | igual | load-1440.json |
| A29 | S09 | Navegación del carrusel (flechas, puntos, arrastre) | click / drag | pista x −(ancho de tarjeta + gap) por paso; puntos: bg, opacity y scale | ~0,45 s pista | pista spring ≈k240 c28 (estimación); puntos: bg 200 ms ease, opacity 300 ms ease, scale 350 ms cubic-bezier(0.32,0.72,0,1) [ALTA] | — | no | sin autoplay; arrastre 1:1 con *snap* | carousel-1440.json; s09-*.jpg |
| A30 | S09 | Hover de tarjeta del carrusel | hover | imagen saturate 0.4→0.9; capas de tinte opacity 1 (0.86)→0; título y datos ocultos | ~0,9 s | spring k100 c16 (≈ duration 0.9, bounce 0.2) [ALTA] | — | no | desktop | carousel-1440.json; s09-card-hover-*.jpg |
| A32 | S10 | Imagen de fondo del CTA | Scroll-linked + suavizado | scale 1.1→1 | rango = alto del contenedor (734 px) | lineal `["start end","end end"]` [ALTA] | — | **sí** | igual | map-footer-1440.json |
| A33 | S10 | Titular del CTA (2 líneas) | Entrada en viewport (se repite en ambos sentidos) | opacity 0→1; y 44→0 | ~0,6 s | spring ≈k200 c30 (estimación) [MEDIA] | línea 2 ≈ +25 ms | no | igual | appear-1440.json |
| A34 | S11 | Footer fijo revelado | Scroll-linked + suavizado | contenido y 125→0 | ventana de 720 px (1440) / 823 px (768) | lineal en [maxScroll−1.3·vh, maxScroll−0.5·vh] (1440) (estimación en otros anchos) | — | **sí** | fixed en 1440/768; en flujo en 390 | map-footer-1440.json; map-footer-768.json; s11-footer-*.jpg |
| A35 | S11 | Enlaces del footer | hover | color #fbfbfb→#e2e2e2 | 600 ms | cubic-bezier(0.4,0,0.2,1) [ALTA] | — | no | — | hover-footer-1440.json |
| A36 | S11 | Botón SUBMIT | hover | background #c83e07→rgb(176,54,5) | 200 ms | cubic-bezier(0.44,0,0.56,1) [ALTA] | — | no | — | hover-footer-1440.json |
| A37 | S11 | Logo 3D | autoplay | MP4 en bucle de 5,17 s | — | — | — | no | en 390 no hace autoplay al cargar | load-*.json (media) |
| A38 | S11 | Cursor 15×15 que parpadea (oculto) | Bucle | opacity 0↔1 cada ~700 ms | 150 ms | ease | — | no | invisible (ancestro con opacity 0) → **no replicar** | blink-1440.json |
| A39 | Global | Smooth scroll Lenis | Rueda / trackpad | scrollY interpolado | ~1,2 s para 600 px | lerp ≈0,1 (estimación) | — | — | 3 anchos | lenis-1440.json |

Sin animación (comprobado): resplandor naranja de S08 (imagen estática rotada 180°), hover de las tarjetas de S03 y de los ítems de S08, fondo del pill del nav (constante rgba(74,74,74,.15)), marcadores de esquina de S02, iconos de S03 y servicios de S08 en desktop. La navbar no se oculta ni cambia de fondo al hacer scroll: solo cambia el color de los enlaces (A02).

Recuento por sección: S00: 5 (A01-A05) · S01: 5 (A06-A10) · S02: 2 · S03: 2 (A13 y A14 compartida) · S04: 1 · S05: 3 (A14, A16, A17) · S06: 5 (A17, A19, A21, A22, A23) · S07: 5 (A14, A16, A17, A24, A25) · S08: 3 (A16, A17, A27) · S09: 6 (A14, A16, A17, A28, A29, A30) · S10: 3 (A04, A32, A33) · S11: 5 (A34-A38) · global: 1 (A39). En total son **35 animaciones distintas** (A01-A39 sin A18/A20/A26/A31, fusionadas en A14/A17), varias reutilizadas en más de una sección.

---

## 2. Fichas y código

### 2.0 Tokens compartidos (crear una vez)

`src/motion/tokens.ts`. Recoge todos los springs y curvas medidos. Los colores y filtros se animan con un *tween* cuya curva es la del spring medido (`springEase`), porque Framer anima esas propiedades con WAAPI y una `linear()` derivada del spring.

```ts
// src/motion/tokens.ts
import type { Transition } from "motion/react"

export const spring = (stiffness: number, damping: number, mass = 1): Transition => ({
  type: "spring",
  stiffness,
  damping,
  mass,
})

/** Springs medidos (mass = 1). [ALTA] = leído de WAAPI; resto = ajuste por muestreo. */
export const SPRING = {
  appear: spring(200, 30), // A01 A08 A22 A33  [ALTA]
  reveal: spring(500, 80), // A17               [ALTA]
  button: spring(505, 36), // A04 A09 ≈ {duration: .4, bounce: .2} [ALTA]
  card: spring(100, 16), // A30 ≈ {duration: .9, bounce: .2}       [ALTA]
  label: spring(540, 64), // A16 [ALTA, RMSE .0008]
  step: spring(160, 48), // A19 (estimación)
  counterBox: spring(650, 43), // A25 (estimación)
  menuRow: spring(235, 24), // A05 (estimación)
  menuLetter: spring(200, 40), // A05 [ALTA]
  menuLayout: spring(450, 32), // A05 (estimación)
  slide: spring(240, 28), // A29 (estimación)
} as const

/** Suavizado de valores ligados al scroll (useSpring). Ajuste de 2 respuestas al escalón: k 185-235, c 55-70. */
export const SCROLL_SMOOTH = { stiffness: 200, damping: 60, mass: 1 } // (estimación)

export const EASE = {
  letter: [0.11, 0.72, 0, 1], // A06 [ALTA]
  fade: [0.7, 0, 0.25, 0.8], // A07 A14 (estimación, RMSE .0044)
  material: [0.4, 0, 0.2, 1], // A02 A03 A35 [ALTA]
  ios: [0.32, 0.72, 0, 1], // A28 A29 [ALTA]
  framer: [0.44, 0, 0.56, 1], // A36 [ALTA]
} as const

/** Curva 0..1 de un spring (v0 = 0), para usar como `ease` en tweens de color/filtro. */
export function springEase(stiffness: number, damping: number, durationSec: number, mass = 1) {
  const w0 = Math.sqrt(stiffness / mass)
  const z = damping / (2 * Math.sqrt(stiffness * mass))
  return (t: number) => {
    if (t >= 1) return 1
    const s = t * durationSec
    if (z < 1) {
      const wd = w0 * Math.sqrt(1 - z * z)
      return 1 - Math.exp(-z * w0 * s) * (Math.cos(wd * s) + ((z * w0) / wd) * Math.sin(wd * s))
    }
    if (z === 1) return 1 - Math.exp(-w0 * s) * (1 + w0 * s)
    const r1 = -w0 * (z - Math.sqrt(z * z - 1))
    const r2 = -w0 * (z + Math.sqrt(z * z - 1))
    const a = -r2 / (r1 - r2)
    return 1 - (a * Math.exp(r1 * s) + (1 - a) * Math.exp(r2 * s))
  }
}

export const COLOR_TWEEN = {
  button: { duration: 0.4, ease: springEase(505, 36, 0.4) }, // A04
  card: { duration: 0.9, ease: springEase(100, 16, 0.9) }, // A30
  disc: { duration: 0.7, ease: springEase(200, 30, 0.7) }, // A22
} as const
```

---

### A01 · S00 · Entrada de la navbar · arquetipo reveal (carga) · motion/react · [ALTA]

- **Disparador:** carga. En Framer es una animación *appear* que arranca antes de hidratar; en nuestra medición empezó a t≈0,78 s desde la navegación y su delay propio es 0,3 s.
- **Propiedades:** `opacity 0.001→1` y `translateY −52px→0`. La barra está centrada con `translateX(-50%)`.
- **Spring:** stiffness 200, damping 30, mass 1 (ζ≈1,06; sin rebote). Obtenido de las 77 keyframes WAAPI muestreadas cada 10 ms, con RMSE 3·10⁻⁷. Asienta en ≈630 ms.
- **Repetición:** no. **Responsive:** igual en 390/768. **Reduced motion:** la referencia lo ignora; aquí se desactiva.

```tsx
// src/components/nav/NavbarAppear.tsx
import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { SPRING } from "@/motion/tokens"

export function NavbarAppear({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.header
      className="fixed left-1/2 top-0 z-10 w-full"
      style={{ x: "-50%", willChange: "transform" }}
      initial={reduce ? false : { opacity: 0.001, y: -52 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SPRING.appear, delay: 0.3 }}
    >
      {children}
    </motion.header>
  )
}
```

### A02 · S00 · Color de los enlaces según la sección de debajo · CSS + IntersectionObserver · [ALTA] en timing, (estimación) en el umbral

- **Valores:** color `#fbfbfb` (secciones oscuras: hero, S05/S06, S08, S10, footer) ↔ `#000` (S02/S03/S04, S07, S09). Es una transición CSS de 400 ms con `cubic-bezier(0.4,0,0.2,1)`.
- **Umbral:** cambia cuando el borde superior de la sección cruza la franja del nav (0-63 px). Medido en 1440 con pasos de 50 px: S02 en sy≈900, S05 en ≈2300, S07 en ≈4000, S08 en ≈4800, S09 en ≈5850 y S10 en ≈6900.
- El pill del nav no cambia de fondo (`rgba(74,74,74,.15)` constante), y CONTACT US no cambia.

```tsx
// src/components/nav/useNavTheme.ts — marca cada sección con data-nav="light" | "dark"
import { useEffect, useState } from "react"

export function useNavTheme(defaultTheme: "light" | "dark" = "dark") {
  const [theme, setTheme] = useState(defaultTheme)
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-nav]")
    // banda de 1px a ~30px del borde superior (centro del nav de 63px)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setTheme((e.target as HTMLElement).dataset.nav as "light" | "dark")
      },
      { rootMargin: "-30px 0px -100% 0px", threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  return theme
}

// Uso en el enlace (A02 + A03):
// const theme = useNavTheme()
// <a className={`transition-colors duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]
//    ${theme === "light" ? "text-black" : "text-[#fbfbfb] hover:text-[#e2e2e2]"}`}>HOME</a>
```

### A03 / A35 · Hover de enlaces (nav y footer) · CSS puro · [ALTA]

- **Nav:** color `#fbfbfb → #e2e2e2`, 400 ms, `cubic-bezier(0.4,0,0.2,1)`. Ida y vuelta iguales.
- **Footer:** el mismo cambio, pero con **600 ms**.

```tsx
export const navLink = "transition-colors duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-[#e2e2e2]"
export const footerLink = "transition-colors duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] text-[#fbfbfb] hover:text-[#e2e2e2]"
```

### A04 + A09 · Botón pill naranja con flecha · spring-hover · motion/react · [ALTA] bg / [MEDIA] flecha

- **Fondo** (pill y círculo a la vez): `#c83e07 → rgb(189,50,0)` y vuelta. Es una animación WAAPI de 400 ms con una `linear()` que corresponde a un spring k505 c36 (ζ 0,80; sobreoscilación del 1,5%), ajustado con RMSE 4·10⁻⁴. Equivale a `{type:"spring", duration:0.4, bounce:0.2}` de motion.
- **Flecha:** `rotate 0 → −45°` (→ pasa a ↗), spring con ζ≈0,8, k≈550-600 (RMSE 0,006). Se usa el mismo spring del botón (estimación).
- Se aplica a CONTACT US (solo fondo), START INVESTING del hero, START INVESTING de S07 y OUR PORTFOLIO de S09.

```tsx
// src/components/ui/PillButton.tsx
import { motion, useReducedMotion } from "motion/react"
import { COLOR_TWEEN, SPRING } from "@/motion/tokens"

const bg = { rest: { backgroundColor: "#c83e07" }, hover: { backgroundColor: "rgb(189, 50, 0)" } }

export function PillButton({ href, label, withArrow = true }: { href: string; label: string; withArrow?: boolean }) {
  const reduce = useReducedMotion()
  const t = reduce ? { duration: 0 } : COLOR_TWEEN.button
  return (
    <motion.a href={href} initial="rest" animate="rest" whileHover="hover" whileFocus="hover" className="inline-flex items-center gap-1">
      <motion.span variants={bg} transition={t} className="rounded-full px-4 py-3 text-[15px] uppercase text-[#fbfbfb]">
        {label}
      </motion.span>
      {withArrow && (
        <motion.span variants={bg} transition={t} className="grid size-[41px] place-items-center rounded-full">
          <motion.svg
            variants={{ rest: { rotate: 0 }, hover: { rotate: reduce ? 0 : -45 } }}
            transition={SPRING.button}
            width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden
          >
            <path d="M2 7.5h11M8.5 3l4.5 4.5L8.5 12" stroke="#fbfbfb" strokeWidth="1.4" />
          </motion.svg>
        </motion.span>
      )}
    </motion.a>
  )
}
```

### A05 · S00 (390/768) · Menú hamburguesa · layout + stagger · motion/react · [MEDIA]

Medido en 390 (en 768 se usa el mismo nav móvil).

- **Apertura:**
  1. El contenedor del nav pasa de 63 px a 100vh con una animación de layout (FLIP con scale/translate). Spring ≈k450 c32, ζ≈0,75 (estimación; RMSE 0,013).
  2. El fondo pasa de `transparent` a `#000` con WAAPI de 400 ms y spring k505 c36.
  3. Filas (Home / How We Work / Properties / About Us): `opacity 0→1` e `y 15→0`. Spring ≈k235 c24 (ζ 0,8; opacity llega a 1,015 de rebote). Stagger ≈18 ms en orden visual (estimación con una resolución de frame de ±16 ms).
  4. Letras de cada ítem: `opacity 0.001→1`. Spring k200 c40 (ζ 1,41) [ALTA, WAAPI de 2 s]. Delay por ítem: Home 0, How We Work 0, Properties 0,1 s, About Us 0,3 s.
  5. Aparece además CONTACT US. El icono hamburguesa pasa a una X (dos líneas cruzadas, ver `menu-390-open.jpg`); su transformación no se midió (estimación: rotación ±45° con el mismo spring de layout).
- **Cierre:** el fondo vuelve a transparente (400 ms, spring k505 c36) y la altura se contrae con el mismo spring de layout. Los ítems desaparecen sin animación propia medible.

```tsx
// src/components/nav/MobileMenu.tsx
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { COLOR_TWEEN, SPRING } from "@/motion/tokens"

const items = [
  { label: "Home", href: "/", letterDelay: 0 },
  { label: "How We Work", href: "/how-we-work", letterDelay: 0 },
  { label: "Properties", href: "/properties", letterDelay: 0.1 },
  { label: "About Us", href: "/about", letterDelay: 0.3 },
]

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  return (
    <motion.nav
      layout
      transition={reduce ? { duration: 0 } : { layout: SPRING.menuLayout, backgroundColor: COLOR_TWEEN.button }}
      animate={{ backgroundColor: open ? "rgb(0,0,0)" : "rgba(0,0,0,0)" }}
      className={`fixed inset-x-0 top-0 z-10 overflow-hidden ${open ? "h-dvh" : "h-[63px]"}`}
    >
      <motion.button layout="position" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)} className="absolute right-4 top-[13px] size-[37px]">
        <motion.span className="absolute left-2 right-2 h-px bg-[#fbfbfb]" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} transition={SPRING.menuLayout} />
        <motion.span className="absolute left-2 right-2 h-px bg-[#fbfbfb]" animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} transition={SPRING.menuLayout} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="mt-[80px] px-4"
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.018 } } }}
          >
            {items.map((it) => (
              <motion.li
                key={it.label}
                className="border-b border-white/10 py-3 text-[42px] leading-tight text-[#fbfbfb]"
                variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: SPRING.menuRow } }}
              >
                <a href={it.href} aria-label={it.label}>
                  {Array.from(it.label).map((ch, i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      initial={{ opacity: 0.001 }}
                      animate={{ opacity: 1 }}
                      transition={reduce ? { duration: 0 } : { ...SPRING.menuLetter, delay: it.letterDelay }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
```

### A06 · S01 · Rotación de palabra por letra · text-split + bucle · motion/react · [ALTA]

- **Ciclo:** «Ownership» → «Cash Flow» → «Tax Benefits» → … Cambia cada **2,75 s** (= 2 × 1,375 s; medido 2,746-2,780 s). El primer cambio ocurre ≈1,0 s después de hidratar (≈1,8 s desde la navegación) (estimación).
- **Por letra** (`display:inline-block`; el porcentaje es relativo al alto de la letra):
  - La palabra que sale: `translateY 0 → −150%`.
  - La que entra: `translateY 150% → 0`.
  - Salida y entrada **empiezan a la vez**, en el mismo hueco.
  - Duración 1,375 s; `cubic-bezier(0.11, 0.72, 0, 1)` (getTiming exacto).
- **Stagger:** el reparto total es fijo y se divide entre las letras:
  - Entrada: 550 ms (0,4 × D) en total → 68,75 ms/letra con 9 caracteres y 50 ms/letra con 12.
  - Salida: 412,5 ms (0,3 × D) en total → 51,56 ms/letra y 37,5 ms/letra respectivamente.
  - Los espacios cuentan como letra.
- **Recorte:** las letras quedan ocultas fuera de la línea (ver `load-1440-1800.jpg`), así que hace falta `overflow:hidden` en la línea.
- **Responsive:** igual en 390 (letras de 47 px de alto).

```tsx
// src/components/hero/RotatingWord.tsx
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react"
import { useEffect, useState } from "react"
import { EASE } from "@/motion/tokens"

const D = 1.375

export function RotatingWord({
  words = ["Ownership", "Cash Flow", "Tax Benefits"],
  interval = 2.75,
  firstDelay = 1.0, // (estimación)
  className = "",
}: { words?: string[]; interval?: number; firstDelay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduce) return
    let id = 0
    const t = window.setTimeout(() => {
      setI((v) => (v + 1) % words.length)
      id = window.setInterval(() => setI((v) => (v + 1) % words.length), interval * 1000)
    }, firstDelay * 1000)
    return () => {
      clearTimeout(t)
      clearInterval(id)
    }
  }, [reduce, words.length, interval, firstDelay])

  return (
    // inline-grid: palabra saliente y entrante comparten celda; overflow oculta el ±150%
    <span className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{words[i]}</span>
      <AnimatePresence initial={false}>
        <Word key={words[i]} text={words[i]} />
      </AnimatePresence>
    </span>
  )
}

function Word({ text }: { text: string }) {
  const chars = Array.from(text)
  const n = chars.length
  const inStep = n > 1 ? (0.4 * D) / (n - 1) : 0
  const outStep = n > 1 ? (0.3 * D) / (n - 1) : 0
  const letter: Variants = {
    from: { y: "150%" },
    in: (k: number) => ({ y: "0%", transition: { duration: D, ease: EASE.letter, delay: k * inStep } }),
    out: (k: number) => ({ y: "-150%", transition: { duration: D, ease: EASE.letter, delay: k * outStep } }),
  }
  return (
    <motion.span aria-hidden className="col-start-1 row-start-1 whitespace-pre" initial="from" animate="in" exit="out">
      {chars.map((c, k) => (
        <motion.span key={k} custom={k} variants={letter} className="inline-block will-change-transform">
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </motion.span>
  )
}
// Uso: <h1 className="text-[79px] leading-none">100% <RotatingWord /></h1>
```

### A07 + A14 · Párrafos con fade · reveal · motion/react · [MEDIA] (estimación de curva)

- **Curva:** opacity 0→1 en ≈600 ms. El ajuste conjunto de 3 muestras (descripción de S03, párrafo de S05 y fila de datos de S09) da `cubic-bezier(0.7, 0, 0.25, 0.8)` con RMSE 0,0044. La forma es de arranque lento y subida brusca hacia el 45%. No hay transform ni blur.
- **Opacidad final:** en S05 y en los párrafos de paso de S06 es **0.7**, no 1.
- **Disparo:** entrada en viewport, una sola vez (no se repite al volver). Se disparó cuando el párrafo estaba casi entero en pantalla, así que se usa `amount ≈ 0.5` (estimación).
- **Hero (A07):** la misma curva al cargar, ≈1,3 s desde la navegación.

```tsx
// src/components/motion/FadeIn.tsx
import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { EASE } from "@/motion/tokens"

export function FadeIn({ children, to = 1, delay = 0, onMount = false, className }: { children: ReactNode; to?: number; delay?: number; onMount?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const transition = reduce ? { duration: 0 } : { duration: 0.6, ease: EASE.fade, delay }
  return onMount ? (
    <motion.div className={className} initial={{ opacity: 0 }} animate={{ opacity: to }} transition={transition}>{children}</motion.div>
  ) : (
    <motion.div className={className} initial={{ opacity: 0 }} whileInView={{ opacity: to }} viewport={{ once: true, amount: 0.5 }} transition={transition}>{children}</motion.div>
  )
}
// Hero: <FadeIn onMount delay={0.5}>…</FadeIn>   S05/S06: <FadeIn to={0.7}>…</FadeIn>
```

### A08 · S01 · Entrada del CTA del hero · reveal en carga · [ALTA]

`opacity 0.001→1` e `y 51→0`, spring k200 c30 y delay 0,6 s. Es la misma *appear* que A01.

```tsx
<motion.div initial={reduce ? false : { opacity: 0.001, y: 51 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING.appear, delay: 0.6 }}>
  <PillButton href="/contact" label="START INVESTING" />
</motion.div>
```

### A10 · S01 · Vídeo de fondo · MEDIA (no es código)

MP4 de 27,36 s en bucle, `autoplay muted loop`, servido desde framerusercontent. Aparece cuando carga (no se midió fundido). Para el clon hace falta el asset o un sustituto.

```tsx
<video className="absolute inset-0 size-full object-cover" src="/media/hero.mp4" autoPlay muted loop playsInline preload="auto" />
```

### A11 + A12 · S02 · Revelado letra a letra ligado al scroll y destello naranja · scroll-linked · motion/react · [ALTA]

- **Mecánica:** 31 caracteres (los espacios incluidos) con opacity base **0.15**. Cada letra sube a 1 de forma **lineal y secuencial**: cada una ocupa 1/31 del progreso y no se solapan.
- **Rango:**
  - `target` = bloque del titular; `offset ["start 0.9", "end 0.6"]` (desde que el top del titular está al 90% del viewport hasta que su borde inferior está al 60%).
  - En 1440 equivale a sy 386→784 (398 px, 12,84 px por letra; medido con pasos de 3 px).
  - En 768 da sy 456→875 (419 px), lo que confirma la fórmula.
- **Sin suavizado:** al saltar el scroll el valor cambia en el mismo frame. Al subir, las letras vuelven a 0.15.
- **Destello (A12):** cuando una letra llega a 1, su color pasa **al instante** a `#c83e07`. Se mantiene ≈750-800 ms (estimación; muestreado: naranja hasta t≈795 ms, primer frame intermedio en 825 ms) y vuelve a `#000` con transición CSS **300 ms linear** (getAnimations: `CSSTransition color 300ms linear`). Al hacer scroll hacia arriba no hay destello.
- **No hay blur:** el filtro está declarado pero siempre vale `blur(0px)`.

```tsx
// src/components/sections/ScrollLetterReveal.tsx
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { useEffect, useRef, useState } from "react"

const BASE = 0.15
const FLASH = "#c83e07"
const INK = "#000000"
const HOLD_MS = 750 // (estimación)

export function ScrollLetterReveal({ text = "Where Capital Becomes Ownership", className = "" }: { text?: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.6"] })
  if (reduce) return <h2 ref={ref} className={className}>{text}</h2>

  const chars = Array.from(text)
  let idx = 0
  // se agrupan por palabra para que el salto de línea no parta palabras
  const words = text.split(/(\s)/)
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className={w.trim() ? "inline-block whitespace-nowrap" : undefined}>
          {Array.from(w).map((c) => {
            const i = idx++
            return <Letter key={i} char={c} index={i} total={chars.length} progress={scrollYProgress} />
          })}
        </span>
      ))}
    </h2>
  )
}

function Letter({ char, index, total, progress }: { char: string; index: number; total: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [BASE, 1])
  const [flash, setFlash] = useState(false)
  const last = useRef(BASE)
  useMotionValueEvent(opacity, "change", (v) => {
    if (v >= 1 && last.current < 1 && progress.getVelocity() >= 0) setFlash(true)
    last.current = v
  })
  useEffect(() => {
    if (!flash) return
    const t = window.setTimeout(() => setFlash(false), HOLD_MS)
    return () => clearTimeout(t)
  }, [flash])
  return (
    <motion.span
      style={{ opacity, color: flash ? FLASH : INK, transition: flash ? "none" : "color 300ms linear" }}
      className="will-change-[opacity]"
    >
      {char === " " ? " " : char}
    </motion.span>
  )
}
```

### A13 · S03 · Títulos de tarjeta ligados al scroll · scroll-parallax con suavizado · motion/react · [ALTA] mapa / [MEDIA] suavizado

- **Mapa estable:** `opacity 0.5→1` y `y −32→0` lineales con `target` = el propio título y `offset ["start end", "end end"]`. Es decir, en el tramo de scroll igual a su alto (58 px en 1440), desde que su top toca el borde inferior del viewport hasta que lo toca su borde inferior. Comprobado: sy 950 da 0.578 (calculado 0.578); sy 1000 da 1.
- **Suavizado:** tras un salto el valor converge con un spring muy sobreamortiguado: k≈235, c≈70, ζ≈2,3, RMSE 0,0014 (estimación). En los discos (A21) sale k185 c55; se unifica en `SCROLL_SMOOTH`. Llega al 50% en ≈225 ms y al 95% en ≈700 ms.
- Las dos tarjetas van a la vez (misma fila). Al subir se revierte.

```tsx
// src/components/motion/ScrollLinkedTitle.tsx
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { useRef, type ReactNode } from "react"
import { SCROLL_SMOOTH } from "@/motion/tokens"

export function ScrollLinkedTitle({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const p = useSpring(scrollYProgress, SCROLL_SMOOTH)
  const opacity = useTransform(p, [0, 1], [0.5, 1])
  const y = useTransform(p, [0, 1], [-32, 0])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { opacity, y, willChange: "transform" }}>
      {children}
    </motion.div>
  )
}
```

### A15 · S04 · Marquee de logos · marquee-loop · CSS puro · [ALTA]

- Velocidad **50 px/s hacia la izquierda**, constante, en 1440 y en 390. No se pausa con hover (medido: 50,00 px/s con el ratón encima).
- 21 celdas de 220 px (200 px en 390), con separadores verticales. La primera celda, «Our Tenants», es fija y no se desplaza.
- La duración del bucle se calcula como ancho del set / 50.

```tsx
// src/components/sections/LogoMarquee.tsx  (+ CSS global abajo)
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

export function LogoMarquee({ children, speed = 50 }: { children: ReactNode; speed?: number }) {
  const setRef = useRef<HTMLDivElement>(null)
  const [dur, setDur] = useState(30)
  useLayoutEffect(() => {
    const el = setRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setDur(el.offsetWidth / speed))
    ro.observe(el)
    return () => ro.disconnect()
  }, [speed])
  return (
    <div className="flex overflow-clip">
      <div className="marquee-track flex shrink-0" style={{ "--marquee-d": `${dur}s` } as CSSProperties}>
        <div ref={setRef} className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>{children}</div>
      </div>
    </div>
  )
}
```

```css
/* src/index.css */
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-track { animation: marquee var(--marquee-d, 30s) linear infinite; will-change: transform; }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }
```

### A16 · S05/S07/S08/S09 · Etiqueta de sección («INVESTMENT STRATEGY», «PROVEN RECORD», «DIVISIONS», «PORTFOLIO») · reveal con repetición · [ALTA]

- `opacity 0.2→1`, `x −155→0` y `scale 0.8→1` a la vez, con spring k≈540, c≈64 (ζ 1,38; RMSE 0,0008, ajuste de x y de opacity por separado). Asienta en ≈500 ms.
- **Disparo:** en cuanto entra en el viewport. **Se repite:** al salir por abajo (scroll hacia arriba) vuelve al estado inicial con el mismo spring.
- El contenedor recorta el texto (en el screenshot completo se ve «■ ATEGY»).

```tsx
// src/components/motion/SectionLabel.tsx
import { motion, useReducedMotion } from "motion/react"
import { SPRING } from "@/motion/tokens"

export function SectionLabel({ text }: { text: string }) {
  const reduce = useReducedMotion()
  return (
    <div className="flex items-center gap-[14px] overflow-hidden">
      <span className="size-[10px] shrink-0 bg-[#e85102]" />
      <motion.span
        className="text-[12px] uppercase"
        initial={reduce ? false : { opacity: 0.2, x: -155, scale: 0.8 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: false, amount: "some" }}
        transition={SPRING.label}
      >
        {text}
      </motion.span>
    </div>
  )
}
```

### A17 (+ párrafos de paso de S06 y labels de S07) · Aparición «reveal up» · reveal-on-scroll · [ALTA]

- **Propiedades:** `opacity 0.001→1` (WAAPI; `linear()` de 1,7 s = spring k500 c80, RMSE 3·10⁻⁵) e `y 50→0` (JS, mismo spring; ζ 1,79, sin rebote).
- **Delays:** h2 0,2 s; párrafos de paso 0,1 s; labels de las cifras de S07 0,1 / 0,3 / 0,5 s (stagger 0,2 s).
- **Una sola vez:** no se repite al volver a entrar.
- **Umbral:** se disparó con entre el 11% y el 47% del elemento visible → `amount 0.3` (estimación).

```tsx
// src/components/motion/RevealUp.tsx
import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { SPRING } from "@/motion/tokens"

export function RevealUp({ children, delay = 0, as = "div", className }: { children: ReactNode; delay?: number; as?: "div" | "h2" | "p"; className?: string }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0.001, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ ...SPRING.reveal, delay }}
    >
      {children}
    </Tag>
  )
}
// <RevealUp as="h2" delay={0.2}>Invest With Strategy, …</RevealUp>
// S07: {labels.map((l, i) => <RevealUp as="p" delay={0.1 + i * 0.2}>{l}</RevealUp>)}
```

### A19 · S06 · Títulos de paso («We Source», «You Choose», «We Close», «You Own») · reveal con repetición · [MEDIA]

`opacity 0→1` y `x −80→0`, spring ≈k160 c48 (ζ 1,9; RMSE 0,0036) (estimación). Se dispara al entrar y **se repite**: al salir por abajo vuelve a `x −80` y opacity 0. La columna recorta, por eso en el screenshot completo se ve «/e Source».

```tsx
<motion.div
  className="overflow-visible"
  initial={reduce ? false : { opacity: 0, x: -80 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: false, amount: "some" }}
  transition={SPRING.step}
>
  We Source
</motion.div>
```

### A21 + A22 · S06 · Discos apilados que se expanden y disco activo · scroll-parallax (sin pin) · motion/react · [ALTA] mapa / [MEDIA] suavizado

- **Sin sticky ni pin** en 1440 y 768: la columna central (529×1200 en 1440) sube con el scroll de forma normal (medido: su top baja 1:1 con `scrollY`).
- **Discos (A21):** 4 imágenes de 371×268 separadas 140 px en su posición final. En reposo inicial están apretadas hacia arriba:

  | Disco | translateY inicial → final |
  |---|---|
  | 1 | 0 → +46 px |
  | 2 | −160 → 0 |
  | 3 | −320 → 0 |
  | 4 | −480 → 0 |

  Las cuatro son lineales con el progreso; para k ≥ 2, `y = −160·(k−1)·(1−p)`.
  - **Rango:** empieza cuando el top de la columna está en el **50% del viewport**; dura **300 px** (sy 2250→2550 en 1440, top de columna 451→151 px) → `offset ["start center", "start 150px"]` (el final en 768 es una estimación).
  - **Suavizado:** spring de respuesta al escalón k≈185, c≈55 (ζ 2,0; RMSE 0,0012).
- **Disco activo (A22):** cada bloque 01-04 tiene `filter: grayscale(1)` salvo el activo, `grayscale(0)` (naranja). Es activo el último bloque cuyo top ha pasado el **50% del viewport**: los cambios ocurren cuando el top del bloque 02 llega a 451 px, el del 03 a 451 px, etc. La transición es WAAPI de 700 ms con spring k200 c30 (exacto); entra uno y sale otro a la vez.
- En **390** este bloque no existe: lo sustituye A23.

```tsx
// src/components/sections/ProcessDiscs.tsx
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { useRef, useState } from "react"
import { COLOR_TWEEN, SCROLL_SMOOTH } from "@/motion/tokens"

const discs = ["/img/disc-1.png", "/img/disc-2.png", "/img/disc-3.png", "/img/disc-4.png"]

export function ProcessDiscs() {
  const col = useRef<HTMLDivElement>(null)
  const blocks = useRef<(HTMLDivElement | null)[]>([])
  const reduce = useReducedMotion()
  const { scrollYProgress, scrollY } = useScroll({ target: col, offset: ["start center", "start 150px"] })
  const p = useSpring(scrollYProgress, SCROLL_SMOOTH)
  const [active, setActive] = useState(0)

  useMotionValueEvent(scrollY, "change", () => {
    const mid = window.innerHeight / 2
    let a = 0
    blocks.current.forEach((b, i) => { if (b && b.getBoundingClientRect().top <= mid) a = i })
    setActive(a)
  })

  return (
    <div ref={col} className="relative h-[1200px] w-[529px]">
      {discs.map((src, i) => (
        <div key={src} ref={(el) => { blocks.current[i] = el }} className="relative h-[300px]">
          <motion.div animate={{ filter: `grayscale(${active === i ? 0 : 1})` }} transition={COLOR_TWEEN.disc} className="absolute inset-0 grid place-items-center">
            <Disc src={src} index={i} progress={p} reduce={!!reduce} />
          </motion.div>
        </div>
      ))}
    </div>
  )
}

function Disc({ src, index, progress, reduce }: { src: string; index: number; progress: MotionValue<number>; reduce: boolean }) {
  const y = useTransform(progress, [0, 1], index === 0 ? [0, 46] : [-160 * index, 0])
  return <motion.img src={src} alt="" className="h-[268px] w-[371px]" style={reduce ? undefined : { y, willChange: "transform" }} />
}
```

### A23 · S06 solo en 390 · Proceso *sticky* con pestañas · sticky-scroll · CSS sticky + motion (alternativa GSAP) · [MEDIA]

- En 390 S06 es una tarjeta (374×844) con `position: sticky; top: 70px` (se pega desde sy≈2901).
- El paso activo cambia con el scroll: 01 hasta sy≈3400, 02 desde ≈3420-3450, 03 desde ≈3900 y 04 desde ≈4440 (cada ~480-540 px).
- **Pestañas** (SOURCING / SELECTION / EXECUTION / OWNERSHIP): el indicador naranja de 10×10 se mueve a la pestaña activa con una animación de layout compartida (opacity 0/1 y scale con rebote). La tira se desplaza en horizontal (−187 px en el paso 03→04) para que la pestaña activa se vea.
- **Contenido:** número, título y texto cambian con FLIP (translate3d + scale, spring con un rebote ligero). La imagen del disco tiene un parallax `y +14→−9` px.
- **Recomendación:** CSS sticky + motion (`useScroll` sobre el contenedor alto → índice de paso; `layoutId` para el indicador). GSAP ScrollTrigger con `pin` solo hace falta si se quiere *snap* entre pasos.

```tsx
// src/components/sections/ProcessTabsMobile.tsx
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "motion/react"
import { useRef, useState } from "react"

const steps = [
  { tab: "SOURCING", n: "01", title: "We Source", body: "…" },
  { tab: "SELECTION", n: "02", title: "You Choose", body: "…" },
  { tab: "EXECUTION", n: "03", title: "We Close", body: "…" },
  { tab: "OWNERSHIP", n: "04", title: "You Own", body: "…" },
]
const STEP_PX = 510 // (estimación: 480-540 px por paso)

export function ProcessTabsMobile() {
  const wrap = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 70px", "end end"] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))))
  const s = steps[active]
  return (
    <div ref={wrap} style={{ height: `calc(844px + ${STEP_PX * (steps.length - 1)}px)` }}>
      <div className="sticky top-[70px] h-[844px] overflow-hidden px-2">
        <LayoutGroup>
          <motion.div className="flex gap-6 whitespace-nowrap" animate={{ x: active >= 3 ? -187 : 0 }} transition={{ type: "spring", stiffness: 450, damping: 32 }}>
            {steps.map((st, i) => (
              <span key={st.tab} className={`relative flex items-center gap-2 text-[12px] ${i === active ? "text-white" : "text-white/50"}`}>
                {i === active && <motion.span layoutId="tab-dot" className="size-[10px] bg-[#e85102]" transition={{ type: "spring", stiffness: 450, damping: 32 }} />}
                {st.tab}
              </span>
            ))}
          </motion.div>
        </LayoutGroup>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={s.n} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
            <p className="text-[12px]">{s.n}</p>
            <h3 className="text-[24px]">{s.title}</h3>
            <p className="text-[15px] opacity-70">{s.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
```

Alternativa GSAP (si se prefiere *snap* por paso):

```ts
// dentro de useGSAP(() => { … }, { scope: wrapRef })
ScrollTrigger.create({
  trigger: wrapRef.current,
  start: "top 70px",
  end: `+=${STEP_PX * 3}`,
  pin: stickyRef.current,
  snap: { snapTo: 1 / 3, duration: 0.4, ease: "power2.out" },
  onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * 4))),
})
```

### A24 + A25 · S07 · Contadores y su contenedor · motion/react · [ALTA] cuenta / [MEDIA] contenedor

- **Cuenta (A24):** de 0 al objetivo en **1,5 s, lineal** (1 M por ms en la primera cifra). Empieza ≈50 ms después de entrar.
  - **Formato:**
    - Cifra 1: notación compacta con hasta 3 dígitos significativos («$8.2M», «$66.8M», «$108M», «$1.24B», «$1.5B»).
    - Cifras 2 y 3: entero más una «M» estática («$33M» … «$750M»).
  - **Finales:** $1.5B, $750M y $435M.
  - **Se reinicia:** al salir del viewport el texto vuelve a «$0» y la cuenta se repite al volver.
- **Contenedor (A25):** `opacity 0→1`, `y 26→0` y `scale 0.9→1`, con spring k≈650 c≈43 (ζ 0,84; sobreoscilación de escala 1,0015; RMSE 0,007) (estimación). Se anima solo la primera vez. Umbral de disparo ≈50% visible (estimación).
- En 390 cada cifra se dispara por separado al entrar.

```tsx
// src/components/sections/StatCounter.tsx
import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { SPRING } from "@/motion/tokens"

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 3 })

export function StatCounter({ to, mode }: { to: number; mode: "compact" | "millions" }) {
  // mode "compact": to = 1_500_000_000 -> "$1.5B" ; mode "millions": to = 750 -> "$750M"
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduce = useReducedMotion()
  const [v, setV] = useState(0)

  useEffect(() => {
    if (!inView) { setV(0); return } // se reinicia al salir, como la referencia
    if (reduce) { setV(to); return }
    const c = animate(0, to, { duration: 1.5, ease: "linear", delay: 0.05, onUpdate: setV })
    return () => c.stop()
  }, [inView, to, reduce])

  const text = mode === "compact" ? compact.format(v) : `${Math.round(v)}M`
  return (
    <motion.div
      ref={ref}
      className="text-[96px] leading-none tabular-nums"
      initial={reduce ? false : { opacity: 0, y: 26, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={SPRING.counterBox}
    >
      ${text}
    </motion.div>
  )
}
// <StatCounter to={1_500_000_000} mode="compact" /> <StatCounter to={750} mode="millions" /> <StatCounter to={435} mode="millions" />
```

### A27 · S08 solo en 390 · Iconos de servicios y sección sticky · [BAJA] (estimación)

- En 390 cada icono (59×59) entra con `opacity 0→1`, `y 69→0` y `scale 0.9→1` y **se repite** al volver. A los ~620 ms va por opacity 0.89, lo que encaja con un spring parecido a A16/A17 (estimación).
- Además, el contenedor de S08 es `position: sticky; top: 0` (alto 1483), y S09 pasa por encima al final (efecto cortina, ver `m390-s08-sticky-*.jpg`).
- En desktop ni los iconos ni los ítems tienen animación.

```tsx
<motion.svg
  className="size-[59px] md:!transform-none md:!opacity-100"
  initial={{ opacity: 0, y: 69, scale: 0.9 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: false, amount: "some" }}
  transition={{ type: "spring", stiffness: 200, damping: 30 }} // (estimación)
/>
```

### A28 + A29 · S09 · Carrusel de propiedades: entrada, flechas, puntos y arrastre · motion/react · [ALTA]/[MEDIA]

- **Entrada (A28):** al montarse el componente (no espera al viewport), cada tarjeta pasa de opacity 0 a 1 en **400 ms** con `cubic-bezier(0.32,0.72,0,1)` y **stagger 60 ms** (es una CSS animation con getTiming exacto).
- **Sin autoplay:** 6 s sin moverse.
- **Paso:** 6 tarjetas con 3 visibles en 1440 → 4 posiciones (4 puntos). Cada paso mueve la pista un ancho de tarjeta más el gap (≈470 px en 1440).
  - Transición de la pista ≈450 ms: spring k≈240, c≈28 (ζ 0,9; RMSE 0,0014). La alternativa CSS `ease 360ms` da RMSE 0,0031 (estimación).
- **Arrastre:** el contenido sigue al puntero 1:1 y al soltar se ajusta a la posición más cercana teniendo en cuenta la inercia. Medido: −300 px de arrastre lo llevó al índice 2.
- **Puntos:**

  | Estado | background | opacity | scale |
  |---|---|---|---|
  | Activo | #c83e07 | 1 | 1.3 |
  | Inactivo | rgb(83,79,77) | 0.5 | 1 |

  Transiciones CSS: bg 200 ms `ease`, opacity 300 ms `ease`, transform 350 ms `cubic-bezier(0.32,0.72,0,1)`.
- **Flechas:** botones circulares naranjas de 40 px; sin hover medible aparte del cursor.

```tsx
// src/components/sections/PropertyCarousel.tsx
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { EASE, SPRING } from "@/motion/tokens"

export function PropertyCarousel({ cards, visible = 3, gap = 4 }: { cards: { title: string; img: string }[]; visible?: number; gap?: number }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [cardW, setCardW] = useState(0)
  const [index, setIndex] = useState(0)
  const x = useMotionValue(0)
  const reduce = useReducedMotion()
  const maxIndex = Math.max(0, cards.length - visible)
  const step = cardW + gap

  useLayoutEffect(() => {
    const el = viewport.current
    if (!el) return
    const ro = new ResizeObserver(() => setCardW((el.clientWidth - gap * (visible - 1)) / visible))
    ro.observe(el)
    return () => ro.disconnect()
  }, [visible, gap])

  useEffect(() => {
    const c = animate(x, -index * step, reduce ? { duration: 0 } : SPRING.slide)
    return () => c.stop()
  }, [index, step, reduce, x])

  return (
    <div className="relative">
      <div ref={viewport} className="overflow-hidden">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          style={{ x, gap }}
          drag="x"
          dragConstraints={{ left: -maxIndex * step, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(_, info) => {
            const projected = -x.get() - info.velocity.x * 0.2
            setIndex(Math.max(0, Math.min(maxIndex, Math.round(projected / step))))
          }}
        >
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              style={{ width: cardW, flexShrink: 0 }}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE.ios, delay: i * 0.06 }}
            >
              {/* <PropertyCard {...c} /> (A30) */}
            </motion.div>
          ))}
        </motion.div>
      </div>
      <button aria-label="Previous slide" onClick={() => setIndex((v) => Math.max(0, v - 1))} className="absolute left-[10px] top-1/2 size-10 -translate-y-1/2 rounded-full bg-[#c83e07]" />
      <button aria-label="Next slide" onClick={() => setIndex((v) => Math.min(maxIndex, v + 1))} className="absolute right-[10px] top-1/2 size-10 -translate-y-1/2 rounded-full bg-[#c83e07]" />
      <div className="mt-8 flex justify-center gap-[10px]">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className="size-[6px] rounded-full"
            style={{
              backgroundColor: i === index ? "#c83e07" : "rgb(83,79,77)",
              opacity: i === index ? 1 : 0.5,
              transform: `scale(${i === index ? 1.3 : 1})`,
              transition: "background-color 200ms ease, opacity 300ms ease, transform 350ms cubic-bezier(0.32,0.72,0,1)",
            }}
          />
        ))}
      </div>
    </div>
  )
}
```

### A30 · S09 · Hover de tarjeta de propiedad · spring-hover · motion/react · [ALTA] valores / [MEDIA] capas

- **En reposo:** la imagen tiene `filter: brightness(1.05) contrast(1) saturate(0.4)` y encima 4 capas: 3 con opacity 1 (tinte cálido) y un degradado con opacity 0.86 (`linear-gradient(rgba(255,162,0,0.02) …)`). Encima van el título y la fila LOCATION/TYPE.
- **Con hover:** saturate 0.4→0.9; las 4 capas pasan a opacity 0; el título y la fila de datos desaparecen (la fila se desplaza ≈−217 px en X; estimación de dirección).
- **Animación:** WAAPI de 900 ms con `linear()` = spring k100 c16 (ζ 0,8; RMSE 2·10⁻⁴) ≈ `{duration .9, bounce .2}`. Con mouseleave vuelve igual.

```tsx
// src/components/sections/PropertyCard.tsx
import { motion, useReducedMotion } from "motion/react"
import { COLOR_TWEEN, SPRING } from "@/motion/tokens"

export function PropertyCard({ title, img, location, type }: { title: string; img: string; location: string; type: string }) {
  const reduce = useReducedMotion()
  const t = reduce ? { duration: 0 } : SPRING.card
  return (
    <motion.article initial="rest" animate="rest" whileHover="hover" className="relative aspect-[467/463] overflow-hidden">
      <motion.img
        src={img} alt={title}
        className="absolute inset-0 size-full object-cover"
        variants={{
          rest: { filter: "brightness(1.05) contrast(1) saturate(0.4)" },
          hover: { filter: "brightness(1.05) contrast(1) saturate(0.9)" },
        }}
        transition={reduce ? { duration: 0 } : COLOR_TWEEN.card}
      />
      <motion.div className="absolute inset-0 bg-[#ffe9c9]/40 mix-blend-multiply" variants={{ rest: { opacity: 1 }, hover: { opacity: 0 } }} transition={t} />
      <motion.div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,162,0,0.02)] to-black/60" variants={{ rest: { opacity: 0.86 }, hover: { opacity: 0 } }} transition={t} />
      <motion.h3 className="absolute left-4 top-4 text-[24px] text-white" variants={{ rest: { opacity: 1 }, hover: { opacity: 0 } }} transition={t}>{title}</motion.h3>
      <motion.dl className="absolute inset-x-4 bottom-4 text-[12px] text-white" variants={{ rest: { opacity: 1, x: 0 }, hover: { opacity: 0, x: -217 } }} transition={t}>
        <div className="flex justify-between"><dt>LOCATION</dt><dd>{location}</dd></div>
        <div className="flex justify-between"><dt>TYPE</dt><dd>{type}</dd></div>
      </motion.dl>
    </motion.article>
  )
}
```

### A32 · S10 · Imagen de fondo del CTA (zoom-out con el scroll) · scroll-parallax · [ALTA]

`scale 1.1→1` lineal con `target` = contenedor de la imagen y `offset ["start end", "end end"]`. En 1440 va de sy 5953 a 6688, con el contenedor de 734 px. Lleva el mismo suavizado de scroll. El `filter: brightness(0.95) contrast(1)` es constante.

```tsx
const ref = useRef<HTMLDivElement>(null)
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
const scale = useTransform(useSpring(scrollYProgress, SCROLL_SMOOTH), [0, 1], [1.1, 1])
return (
  <div ref={ref} className="absolute inset-0 overflow-hidden">
    <motion.img src="/img/cta.jpg" alt="" className="size-full object-cover brightness-[.95]" style={reduce ? undefined : { scale }} />
  </div>
)
```

### A33 · S10 · Titular del CTA en dos líneas · reveal con repetición · [MEDIA]

`opacity 0→1` e `y 44→0` por línea, spring ≈k200 c30 (ajuste: línea 1 k190 c29, línea 2 k210 c31) (estimación). La línea 2 arranca ≈25 ms después; probablemente es solo que entra antes en el viewport la de arriba (estimación).

**Se repite en los dos sentidos:** se oculta cuando sale por arriba (sy≈7200 en 1440) y cuando sale por abajo. Por eso al final de la página aparece superpuesta al footer mientras se oculta (ver `scroll-1440-contact-sheet.jpg`).

```tsx
{["What We Built for Ourselves", "We Now Build for You"].map((line, i) => (
  <motion.span
    key={line}
    className="block"
    initial={reduce ? false : { opacity: 0, y: 44 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ ...SPRING.appear, delay: i * 0.025 }}
  >
    {line}
  </motion.span>
))}
```

### A34 · S11 · Footer fijo que se revela con parallax · scroll-linked · motion/react · [ALTA] valores / [MEDIA] fórmula del rango

- **Estructura (1440/768):** el footer es `position: fixed; inset: 0; z-index: 1` y ocupa todo el viewport. Su contenido mide 850 px en 1440 (924 en 768) y queda anclado abajo (top 50/100 px). El contenido principal va encima con fondo propio y termina con un hueco de **100vh** (docH = main + vh).
- **Parallax:** el contenido del footer hace `translateY 125→0`, lineal con el scroll, más el suavizado de scroll.
  - 1440 (maxScroll 7581, vh 900): de sy 6411 a 7131 → **[maxScroll−1,3·vh, maxScroll−0,5·vh]**, 720 px.
  - 768 (maxScroll 7932, vh 1024): de 6673 a 7496 → [maxScroll−1,23·vh, maxScroll−0,43·vh], 823 px.
  - La fórmula en vh es una aproximación (estimación ±80 px en 768).
- **En 390** el footer va en el flujo normal (no fixed). La traslación sigue existiendo, aunque su rango no se midió.

```tsx
// src/components/layout/FooterReveal.tsx
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { useLayoutEffect, useRef, type ReactNode } from "react"
import { SCROLL_SMOOTH } from "@/motion/tokens"

export function FooterReveal({ main, footer }: { main: ReactNode; footer: ReactNode }) {
  const reduce = useReducedMotion()
  const range = useRef<[number, number]>([0, 1])
  const { scrollY } = useScroll()

  useLayoutEffect(() => {
    const calc = () => {
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      range.current = [max - 1.3 * vh, max - 0.5 * vh] // (estimación de fórmula; exacto en 1440)
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(document.body)
    window.addEventListener("resize", calc)
    return () => { ro.disconnect(); window.removeEventListener("resize", calc) }
  }, [])

  const raw = useTransform(scrollY, (v) => {
    const [a, b] = range.current
    const p = Math.min(1, Math.max(0, (v - a) / (b - a)))
    return 125 * (1 - p)
  })
  const y = useSpring(raw, SCROLL_SMOOTH)

  return (
    <>
      <main className="relative z-[2] bg-[#fbfbfb]">{main}</main>
      {/* hueco que destapa el footer fijo (solo md+) */}
      <div aria-hidden className="hidden h-dvh md:block" />
      <footer className="relative z-[1] bg-black md:fixed md:inset-0 md:flex md:items-end">
        <motion.div className="w-full" style={reduce ? undefined : { y, willChange: "transform" }}>{footer}</motion.div>
      </footer>
    </>
  )
}
```

### A36 · S11 · Hover del botón SUBMIT · [ALTA]

```tsx
<motion.button
  initial={{ backgroundColor: "#c83e07" }}
  whileHover={{ backgroundColor: "rgb(176, 54, 5)" }}
  transition={{ duration: 0.2, ease: EASE.framer }}
  className="rounded-full px-4 py-3 text-white"
>
  SUBMIT
</motion.button>
```

### A37 / A38 · S11 · Logo 3D (vídeo) y cursor parpadeante oculto

- **A37:** MP4 de 5,17 s en bucle `autoplay muted` (en 390 no arranca al cargar: `autoplay=false`, `paused`). Es media: hace falta el asset. En 390 se recomienda reproducirlo al entrar en viewport.
- **A38:** cuadrado blanco de 15×15 que alterna opacity 0↔1 cada ~700 ms (transición CSS de 150 ms `ease`), dentro de una columna del footer con un ancestro a opacity 0. **No se ve**, así que no se replica.

```tsx
const vref = useRef<HTMLVideoElement>(null)
const inView = useInView(vref, { amount: 0.2 })
useEffect(() => { const v = vref.current; if (!v) return; if (inView) v.play().catch(() => {}); else v.pause() }, [inView])
// <video ref={vref} src="/media/footer-logo.mp4" muted loop playsInline />
```

### A39 · Global · Smooth scroll con Lenis · [MEDIA]

- **Detección:** `<html class="lenis lenis-autoToggle">` en los 3 anchos; durante la rueda se añaden `lenis-scrolling lenis-smooth`.
- **Comportamiento:** dos golpes de rueda de 300 px (600 px en total) dan scrollY = 289 a 189 ms, 537 a 444 ms, 579 a 633 ms, 594 a 840 ms y 600 a ~1,4 s. Es una aproximación exponencial: el resto se reduce a ≈1/3 cada 190 ms, lo que equivale a un **lerp ≈0,09-0,1 por frame a 60 fps**, el valor por defecto de Lenis (estimación).
- **Multiplicador:** 1 (600 px de rueda → 600 px).
- **Táctil:** no se probó; por defecto Lenis no suaviza el táctil.

```tsx
// src/motion/SmoothScroll.tsx — Lenis + motion (motion lee el scroll nativo; Lenis lo mueve de forma nativa)
import Lenis from "lenis"
import { useEffect } from "react"
import { frame, cancelFrame } from "motion/react"

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp)
    frame.update(update, true) // un solo bucle de frames compartido con motion
    return () => { cancelFrame(update); lenis.destroy() }
  }, [])
  return null
}
```

> Si en algún punto se usa GSAP ScrollTrigger (A23 alternativa), conectar `lenis.on("scroll", ScrollTrigger.update)` y mover `lenis.raf` a `gsap.ticker`, en lugar del `frame` de motion. Nunca hay que usar los dos bucles a la vez.

---

## 3. Recomendación de stack de motion para el clon

**Recomendado: `motion/react` como motor principal + Lenis para el smooth scroll + CSS puro para el marquee y las transiciones simples de color. GSAP queda opcional, solo para A23 si se quiere *snap*.**

Por qué:

1. **La referencia es framer-motion.** Casi todo lo medido son springs definidos por stiffness/damping:
   - nav y CTA: 200/30;
   - reveals: 500/80;
   - botones y tarjetas: springs con bounce 0.2;
   - suavizado de scroll: spring sobreamortiguado.

   Con `motion/react` se reproducen con los mismos números; GSAP no tiene springs físicos nativos y habría que aproximarlos con curvas.
2. **Los efectos ligados al scroll no usan pin.** S02, S03, S06 (discos), S10 y S11 son mapeos lineales de `useScroll({target, offset})` con suavizado `useSpring`, exactamente el modelo de motion. Los offsets medidos se escriben tal cual (`["start 0.9","end 0.6"]`, `["start end","end end"]`). El único bloque «pegajoso» (A23, solo 390) es `position: sticky` de CSS.
3. **Disparos en viewport con y sin repetición** (`whileInView` + `viewport.once`) y **animaciones de layout** (menú móvil, pestañas con `layoutId`, FLIP en A23) son nativos de motion.
4. **Lenis está presente en la referencia** y es compatible con `useScroll` porque desplaza el scroll nativo. Conviene enganchar `lenis.raf` al `frame` de motion para tener un solo bucle.
5. **CSS puro** para el marquee (50 px/s sin pausa) y para los hovers de color de enlaces y puntos del carrusel (son transiciones CSS en la referencia).
6. **Reduced motion:** la referencia no lo respeta. En el clon se recomienda respetarlo: todos los snippets incluyen `useReducedMotion` y el CSS lleva `@media (prefers-reduced-motion)`.

Orden de integración sugerido:
1. Tokens y Lenis.
2. CSS (marquee y hovers de color).
3. Reveals simples (A01, A08, A14, A16, A17, A19, A33).
4. Efectos de scroll (A11/A12, A13, A21/A22, A32, A34).
5. Componentes con estado (A06, A24/A25, A28-A30, A05, A23).

## 4. Checklist de validación (adaptado de la skill)

- [ ] **Lado a lado con la referencia a 1440/768/390:** hacer el mismo scroll con la rueda (Lenis activo en ambos).
- [ ] **S02:** la primera letra empieza a encenderse cuando el top del titular está al 90% del viewport; la última termina cuando su borde inferior está al 60%. Destello naranja ≈0,75 s y vuelta de 300 ms.
- [ ] **Hero:** cambio de palabra cada 2,75 s; las letras salen hacia arriba y entran desde abajo a la vez, sin que la línea salte de ancho.
- [ ] **S06 (desktop):** los discos se separan en 300 px de scroll a partir del 50% del viewport; el disco activo cambia al cruzar el centro.
- [ ] **S07:** cuenta lineal de 1,5 s hasta $1.5B / $750M / $435M; se reinicia al salir.
- [ ] **Footer:** destapado por el hueco de 100vh y contenido con `y 125→0` en los últimos ~0,8·vh de scroll útiles.
- [ ] **Rendimiento:** solo transform/opacity/filter en las animaciones de scroll, con `will-change` en los elementos de scroll continuo.
- [ ] **Reduced motion:** el contenido es visible y estático.

## 5. Evidencia

Todas las rutas son relativas a `/tmp/claude-0/-home-user-imagenes-graficas-web/11f1ea67-e89b-5239-a22b-e1b0a9e4d978/scratchpad/analysis/`.

**Tablas (`anim-data/`):**
- `resumen-medidas.csv`: resumen numérico por animación.
- `load-*.json`: WAAPI y estilos en la carga, por ancho y con reduce.
- `scroll-{390,768,1440}.json`: step-scroll con `scrollY` por mutación.
- `map-*.json`: mapas estables scroll→valor.
- `step-*.json`: respuestas al escalón.
- `appear-1440.json`, `counter-1440.json`, `carousel-1440.json`, `marquee-*.json`, `menu-390.json`, `mobile-390.json`, `hover*.json`, `lenis-1440.json`, `reduced-motion-1440.json`, `geom-*.json`, `s02-*.json`, `blink-1440.json`, `footer-1440.json`.

**Capturas (`anim-shots/`):**
- `load-*` (frames de carga);
- `scroll-1440-wheel.webm` + `video-frames-1440/` + `scroll-1440-contact-sheet.jpg` (recorrido con rueda);
- `s02-mid-1440.jpg`, `s07-counters-*`, `s09-*`, `hover-*`, `menu-390-*`, `m390-*`, `s11-footer-*`.

**Scripts (propios, de observación):** `/tmp/claude-0/-home-user-imagenes-graficas-web/11f1ea67-e89b-5239-a22b-e1b0a9e4d978/scratchpad/scripts-b/`, con el instrumentador `instrument.js` y los ajustadores `fitspring.py`, `fitbez.py`, `fitstep.py` y `fitappear.py`.
