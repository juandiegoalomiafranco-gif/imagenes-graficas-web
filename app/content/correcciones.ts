/**
 * Erratas del sitio actual que el contenido nuevo corrige. Solo las que la auditoría
 * marca como errata (aud:199; "Heilderberg (sic, es Heidelberg)" en aud:151;
 * "Préstamos (por Prestamos)" en el inventario §3).
 *
 * `original` es el texto tal como está en la línea citada (`src`) y `corregido`, el que
 * usa el contenido. Cada par lleva contexto para que el reemplazo sea inequívoco.
 * La prueba de literalidad acepta un `Lit` si, al devolver cada `corregido` a su
 * `original`, coincide con la fuente.
 *
 * No se corrige "3º años" (aud:1410): no se sabe qué cifra es; ese texto queda pendiente.
 */
export type Correccion = { original: string; corregido: string; src: string };

export const correcciones: Correccion[] = [
  { original: "Alemanes Heilderberg", corregido: "Alemanes Heidelberg", src: "aud:584" },
  { original: "Múltimateriales", corregido: "Multimateriales", src: "aud:760" },
  { original: "Estratégias en redes sociales", corregido: "Estrategias en redes sociales", src: "aud:488" },
  { original: "renta de moviliario", corregido: "renta de mobiliario", src: "aud:922" },
  { original: "amplia gama de sutratos", corregido: "amplia gama de sustratos", src: "aud:593" },
  { original: "Cuero y manofaturados", corregido: "Cuero y manufacturados", src: "aud:1248" },
  { original: "Préstamos a nuestros clientes", corregido: "Prestamos a nuestros clientes", src: "aud:777" },
  { original: "exportadora de mas de 15 años", corregido: "exportadora de más de 15 años", src: "aud:777" },
  { original: "producción de mas de 100 mil", corregido: "producción de más de 100 mil", src: "aud:1415" },
  { original: "Dettol en mas del 300%", corregido: "Dettol en más del 300%", src: "aud:1416" },
  { original: "proyecto mas exitoso", corregido: "proyecto más exitoso", src: "aud:1416" },
  { original: "producto, contactenos.", corregido: "producto, contáctenos.", src: "aud:1449" },
  { original: "estrategias de BTL mas comunes", corregido: "estrategias de BTL más comunes", src: "aud:1700" },
  { original: "al año mas de 1500", corregido: "al año más de 1500", src: "aud:1701" },
  { original: "directamente y mas de 11.000", corregido: "directamente y más de 11.000", src: "aud:1701" },
];
