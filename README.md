# Imágenes Gráficas BIC S.A.S. — sitio web

Sitio de Imágenes Gráficas BIC S.A.S. construido con React Router 7 (modo SPA con prerender),
Tailwind CSS 4, motion y lenis. Tipografía Aspekta autoalojada.

## Scripts

- `npm run dev`: servidor de desarrollo en http://localhost:5173
- `npm run build`: compila y prerenderiza en `build/client`
- `npm run preview`: sirve la compilación
- `npm run typecheck`: genera tipos de rutas y revisa TypeScript
- `npm test`: pruebas unitarias (vitest, en `tests/unit`)
- `npm run test:e2e`: pruebas de extremo a extremo (Playwright, en `tests/e2e`)

## Configuración

Copia `.env.example` a `.env` y completa `MAIL_API_KEY` y `MAIL_TO` (solo servidor).
Despliegue en Vercel (`vercel.json`): salida `build/client`, redirecciones 301 desde las URLs de WordPress.

Documentación de diseño en `docs/clon/`.
