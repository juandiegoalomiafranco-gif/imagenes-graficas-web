import { correos, nombre, redes } from "../content/site";
import type { Sede } from "../content/types";
import { SITE_URL } from "./site-url";

const PAIS: Record<Sede["ciudad"], string> = { Cali: "CO", Bogotá: "CO", Miami: "US" };

export function organizationLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: nombre.text,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-ig-oscuro-trim.png`,
    sameAs: redes.map((r) => r.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: correos.mercadeo.texto.text,
    },
  };
}

/** Sin `openingHours`: el horario está pendiente con IG. */
export function localBusinessLd(sede: Sede): object {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${nombre.text} - ${sede.ciudad}`,
    url: SITE_URL,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    telephone: sede.telHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: sede.direccion.text,
      addressLocality: sede.ciudad,
      addressCountry: PAIS[sede.ciudad],
    },
  };
}
