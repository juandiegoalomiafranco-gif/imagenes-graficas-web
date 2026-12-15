# Verificación de seguridad

Fecha: 2026-12-12 · Rama `claude/exciting-allen-3jyvqo`.

## Qué se probó

| Prueba | Resultado |
|---|---|
| `rg 'AIza\|sk_\|re_[A-Za-z0-9]{10}\|api[_-]?key' build/client` tras `npm run build` | Sin resultados |
| Nombres `MAIL_API_KEY`, `MAIL_TO`, `MAIL_FROM` en `build/client` | Sin resultados |
| `MAIL_API_KEY` en el código fuente | Solo `app/lib/mailer.ts` (lo importan únicamente `api/*.ts`), `.env.example`, README, plan y pruebas |
| `console.*` en `api/` y `app/lib/` | Ninguno; la prueba "no registra datos personales" sigue en verde |
| CSP real en Chromium sobre el build estático (`/`, `/contacto`, `/nosotros`, `/soluciones`, `/blog`, con scroll completo) | 0 eventos `securitypolicyviolation`, 0 errores de consola, la página hidrata |
| Control negativo (quitando `'unsafe-inline'` de `script-src`) | Aparecen violaciones: la detección funciona |
| `npm audit --omit=dev --json` | Ver más abajo |

## API (`api/contacto.ts`, `api/newsletter.ts`)

Ya cumplían: validación en servidor (`validateContact` / `validateEmail`), campo trampa `website` (202 sin enviar), tope de cuerpo (20 kB / 2 kB, por `content-length` y por tamaño real), errores sin detalle (502 solo `{ok:false}`, 503 `not_configured`), asuntos sin saltos de línea, `Content-Type: application/json; charset=utf-8` y `Cache-Control: no-store` en toda respuesta, 405 con `Allow: POST`.

Corregido:

1. **Content-Type de la petición**: ahora se exige `application/json` (415 si no). Corta los envíos cruzados con `text/plain` o formularios. Prueba en ambos `api-*.test.ts`.
2. **Teléfono**: tope de 30 caracteres (antes solo se acotaban los dígitos, no los espacios). Prueba en `api-contacto.test.ts`.
3. **Respuestas sin filtraciones**: prueba nueva que comprueba cabeceras JSON y que un error del proveedor con clave no aparece en el cuerpo.
4. **Defecto de cliente**: `FooterReveal` leía `body.error` pero la API responde `reason`; el aviso "no configurado" del boletín nunca se activaba. Ahora lee `reason`.

## Cabeceras (`vercel.json`, ruta `/(.*)`)

Ya estaban `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`. Se añadieron:

- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.imagenesgraficas.com; media-src 'self' https://www.imagenesgraficas.com; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'`
- `X-Frame-Options: DENY`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` (sin `preload`: es una decisión de dominio)

`tests/unit/vercel-config.test.ts` comprueba las cabeceras y que la CSP no tenga comodines, `unsafe-eval` ni esquemas abiertos.

## Qué queda

- `script-src 'unsafe-inline'` es necesario: React Router prerenderiza scripts en línea distintos por página (contexto de datos) y el script que añade la clase `js` antes del primer pintado. Quitarlo exige nonces (no posibles en HTML estático) o un hash por página generado en el build. Riesgo bajo: el sitio no refleja entrada del usuario en el HTML.
- `style-src 'unsafe-inline'` por los estilos en línea de motion.
- Si se añade vídeo de hero propio o un embed de YouTube hay que ampliar `media-src` o `frame-src`.
- Sin límite de tasa en `/api/*` (solo el campo trampa y el tope de tamaño). Recomendado: regla de Vercel Firewall por IP.
- La API no comprueba `Origin`; con el 415 y el JSON obligatorio un envío entre sitios ya no es posible sin preflight CORS, y las funciones no devuelven cabeceras CORS.

## `npm audit --omit=dev`

5 vulnerabilidades: 0 críticas, **4 altas**, 1 baja. No se actualizó nada.

| Paquete | Gravedad | Origen | Exposición real |
|---|---|---|---|
| vite | alta (directa) | lectura de archivos y traversal del servidor de desarrollo | Solo desarrollo; no se ejecuta en Vercel (sitio estático) |
| postcss | alta | XSS por `</style>` al serializar y lectura vía sourcemap | Solo en el build, con CSS propio |
| nanoid | alta | bucle con tamaño negativo o cero | Transitiva de herramientas de build |
| source-map-js | alta | DoS con secciones de sourcemap | Solo build |
| esbuild | baja | lectura de archivos del servidor de desarrollo en Windows | Solo desarrollo |

Todas viven en la cadena de herramientas (vite, postcss y sus dependencias), no en el código servido. Todas tienen `fixAvailable`; recomendado subir `vite` en un cambio aparte.
