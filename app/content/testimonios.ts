/**
 * Testimonios del carrusel de la home actual (aud:275-289). Ninguno trae nombre de
 * persona; cargo y empresa son los encabezados literales de cada tarjeta.
 * Pendiente con IG (spec §9.5): fecha y permiso de uso de cada uno.
 */
import type { Testimonio } from "./types";
import { lit } from "./types";

export const titulo = lit("Lo que dicen nuestros Clientes", "aud:275-276");

export const testimonios: Testimonio[] = [
  {
    cita: lit(
      "Imágenes Gráficas, realizaron un trabajo impecable, quedó espectacular. Increíble cómo quedó todo, mil gracias de verdad.",
      "aud:278",
    ),
    empresa: lit("Fundación Valle del Lili", "aud:279"),
  },
  {
    cita: lit(
      "Quiero que le des mi más sincero agradecimiento a todo el equipo de Imágenes Gráficas por el apoyo que nos dieron con nuestras producciones, se hizo en tiempo record y realmente estamos muy satisfechos con los productos, en especial las cajas de presentación que han sido un éxito.",
      "aud:281",
    ),
    cargo: lit("Jefe de compras", "aud:282"),
    // El nombre no está claro: el encabezado dice "Future" y el archivo del logo "futupro"
    // (aud:280-283, man:8389). Se oculta la empresa, no el testimonio (D7).
    empresa: lit(
      "Future",
      "aud:283",
      "Nombre exacto del cliente: «Future» en el texto y «futupro» en el logo (aud:280-283, man:8389).",
    ),
  },
  {
    cita: lit(
      "En nombre de Postobón S.A, escribo para expresar mi agradecimiento por el compromiso y esfuerzo de Imágenes Gráficas BIC S.A.S. Logramos cumplir el compromiso adquirido con Expoartesano 2015 y alcanzar nuestros objetivos de marca. Para nosotros es muy importante saber que contamos con un proveedor que también es un socio estratégico.",
      "aud:285",
    ),
    cargo: lit("Director", "aud:286"),
    empresa: lit("Postobón", "aud:285"),
  },
  {
    cita: lit(
      "Desde la unidad de Gestión del Cambio, queremos agradecer a Imágenes Gráficas por todo el apoyo brindado en las últimas semanas. El tiempo de respuesta ha sido oportuno y han cumplido con la calidad que los caracteriza. Esperamos seguir contando con ustedes como nuestro aliado, gracias.",
      "aud:288",
    ),
    cargo: lit("Director corporativo de desarrollo organizacional", "aud:289"),
    empresa: lit("Coomeva", "aud:289"),
  },
];
