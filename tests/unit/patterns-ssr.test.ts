/**
 * Patrones de páginas internas: el HTML del servidor (renderToString) contiene el texto
 * visible y ningún elemento lleva `opacity:0` en línea antes de hidratar.
 */
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { proyectos } from "../../app/content/casos";
import { lineas, paginaSoluciones } from "../../app/content/lineas";
import { microcopy } from "../../app/content/microcopy";
import { compromisos, equidad, hero, planta } from "../../app/content/nosotros";
import { FaqAccordion } from "../../app/sections/pages/FaqAccordion";
import { FILTER_ALL, FilterGrid } from "../../app/sections/pages/FilterGrid";
import { InnerHero } from "../../app/sections/pages/InnerHero";
import { LegalLayout, LegalSection } from "../../app/sections/pages/LegalLayout";
import { PhotoBand } from "../../app/sections/pages/PhotoBand";
import { SideDrawer } from "../../app/sections/pages/SideDrawer";
import { SplitHeader } from "../../app/sections/pages/SplitHeader";
import { StepAccordion } from "../../app/sections/pages/StepAccordion";

const decode = (s: string) =>
  s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");

const reales = proyectos.filter((p) => !p.pending).slice(0, 12);

const casos: [string, () => ReturnType<typeof createElement>, string[]][] = [
  ["InnerHero", () => createElement(InnerHero, { title: hero.titulo.text, lead: hero.texto.text, image: { src: hero.imagen.src } }), [hero.titulo.text, hero.texto.text]],
  [
    "SplitHeader",
    () => createElement(SplitHeader, { eyebrow: microcopy.secciones.sostenibilidad, title: equidad.titulo.text, lead: equidad.comfandi.texto.text }),
    [microcopy.secciones.sostenibilidad, equidad.titulo.text, equidad.comfandi.texto.text],
  ],
  [
    "StepAccordion",
    () => createElement(StepAccordion, { eyebrow: microcopy.secciones.pasos, title: paginaSoluciones.texto.text, items: paginaSoluciones.diferenciales }),
    [paginaSoluciones.texto.text, ...paginaSoluciones.diferenciales.map((d) => d.title.text)],
  ],
  [
    "PhotoBand",
    () => createElement(PhotoBand, { image: { src: planta.imagen.src }, caption: { title: planta.titulo.text, text: planta.texto.text } }),
    [planta.titulo.text, planta.texto.text],
  ],
  [
    "FaqAccordion",
    () =>
      createElement(FaqAccordion, {
        eyebrow: microcopy.secciones.compromisos,
        title: compromisos[0].titulo.text,
        items: compromisos.map((g) => ({ question: g.titulo.text, answer: createElement("p", null, g.items[0].text) })),
      }),
    [compromisos[0].titulo.text, compromisos[1].titulo.text, compromisos[2].items[0].text],
  ],
  [
    "FilterGrid",
    () =>
      createElement(FilterGrid, {
        tabs: [{ id: FILTER_ALL, label: microcopy.listado.todas }],
        items: reales.map((p, i) => ({ id: String(i), group: p.linea, title: p.titulo.text, image: { src: p.imagen.src } })),
      }),
    [microcopy.listado.todas, reales[0].titulo.text, microcopy.listado.cargarMas],
  ],
  [
    "LegalLayout",
    () =>
      createElement(
        LegalLayout,
        { title: microcopy.legales.politicaDatos.titulo, intro: createElement("p", null, microcopy.legales.politicaDatos.texto) },
        createElement(LegalSection, { heading: lineas[0].nombre.text, children: createElement("p", null, lineas[0].claim.text) }),
      ),
    [microcopy.legales.politicaDatos.titulo, microcopy.legales.politicaDatos.texto, lineas[0].nombre.text, lineas[0].claim.text],
  ],
];

describe("patrones internos: HTML del servidor", () => {
  it.each(casos)("%s lleva su texto y ningún opacity:0 en línea", (_n, make, textos) => {
    const html = renderToString(make());
    const plano = decode(html);
    for (const t of textos) expect(plano).toContain(decode(t));
    expect(html).not.toMatch(/style="[^"]*opacity:\s*0(?![.\d])/);
  });

  it("FilterGrid muestra solo 9 tarjetas y el botón «Cargar más» en el HTML inicial", () => {
    const items = Array.from({ length: 20 }, (_, i) => ({ id: String(i), group: "x", title: `T${i}`, image: { src: "/a.jpg" } }));
    const html = renderToString(createElement(FilterGrid, { tabs: [{ id: FILTER_ALL, label: "Todas" }], items }));
    expect(html.match(/data-card-index=/g)).toHaveLength(9);
    expect(html).toContain(microcopy.listado.cargarMas);
  });

  it("SideDrawer cerrado no deja nada en el HTML", () => {
    const html = renderToString(createElement(SideDrawer, { open: false, onClose: () => {}, title: "x" }));
    expect(html).toBe("");
  });
});
