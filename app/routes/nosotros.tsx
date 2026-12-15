import { altTexto } from "../content/types";
import { useRef, useState } from "react";
import { ctaFinal } from "../content/home";
import { microcopy } from "../content/microcopy";
import {
  certificaciones,
  citaGerente,
  cifras,
  compromisos,
  documentos,
  equidad,
  hero,
  bic,
  planta,
  reconocimientos,
} from "../content/nosotros";
import { CtaBand } from "../sections/home/CtaBand";
import { Statement } from "../sections/home/Statement";
import { Stats } from "../sections/home/Stats";
import { ValueCards } from "../sections/home/ValueCards";
import { FaqAccordion } from "../sections/pages/FaqAccordion";
import { InnerHero } from "../sections/pages/InnerHero";
import { PhotoBand } from "../sections/pages/PhotoBand";
import { SideDrawer } from "../sections/pages/SideDrawer";
import { SplitHeader } from "../sections/pages/SplitHeader";
import { pageMeta } from "../seo/meta";
import { mostrar, num, Pendiente } from "./pendiente";
import "./nosotros.css";

export const meta = () => pageMeta("/nosotros");

const equidadItems = equidad.items.map((t, i) => ({ num: num(i), title: t }));
const premios = reconocimientos.items;
const docs = documentos.filter(mostrar);

const grupoAcordeon = compromisos.map((g) => ({
  question: g.titulo.text,
  answer: (
    <>
      {g.intro ? <p className="nos-faq-intro">{g.intro.text}</p> : null}
      <ul className="nos-faq-list">
        {g.items.map((it) => (
          <li key={it.text}>{it.text}</li>
        ))}
      </ul>
      {g.cita ? (
        <p>
          {g.cita.texto.text} {g.cita.autor.text}, {g.cita.cargo.text}
        </p>
      ) : null}
    </>
  ),
}));

export default function Nosotros() {
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);
  const disparador = useRef<HTMLButtonElement | null>(null);
  const premio = premios[indice];

  return (
    <>
      <InnerHero title={hero.titulo.text} lead={hero.texto.text} image={{ src: hero.imagen.src, alt: altTexto(hero.imagen) }} />

      <SplitHeader eyebrow={microcopy.secciones.sostenibilidad} title={equidad.titulo.text} lead={equidad.comfandi.texto.text} action={{ label: equidad.comfandi.enlace.etiqueta.text, href: equidad.comfandi.enlace.href }} />
      <ValueCards items={equidadItems} label={equidad.titulo.text} />

      <PhotoBand
        image={{ src: planta.imagen.src }}
        caption={{ title: planta.titulo.text, text: planta.texto.text, action: { label: microcopy.cta.verVideo, href: planta.video.href } }}
      />

      <Stats etiqueta={microcopy.secciones.cifras} titulo={cifras.titulo} texto={cifras.texto} items={cifras.items} cta={{ label: microcopy.cta.cotizar, href: "/contacto" }} />

      <Statement text={citaGerente.texto} />
      <p className="nos-autor t-body" data-surface="light">
        <strong>{citaGerente.autor.text}</strong>
        <span>{citaGerente.cargo.text}</span>
      </p>

      <div id="bic" className="nos-bic" data-surface="light">
        <SplitHeader eyebrow={microcopy.secciones.sostenibilidad} title={reconocimientos.titulo.text} />
        <ul className="nos-bic__grid">
          {premios.map((p, i) => (
            <li key={p.title.text}>
              <button
                type="button"
                className="nos-card"
                onClick={(e) => {
                  disparador.current = e.currentTarget;
                  setIndice(i);
                  setAbierto(true);
                }}
              >
                <h3 className="nos-card__title t-h4">{p.title.text}</h3>
                <span className="nos-card__more t-label">{microcopy.panel.abrir}</span>
              </button>
            </li>
          ))}
        </ul>
        {mostrar(certificaciones) ? (
          <>
            <h3 className="nos-bic__sub t-h4">{certificaciones.titulo.text}</h3>
            <ul className="nos-bic__logos">
              {certificaciones.logos.map((l) => (
                <li key={l.src}>
                  <img src={l.src} alt={l.alt} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
            <Pendiente motivo={certificaciones.pending} />
          </>
        ) : null}
        <Pendiente motivo={bic.pending} />
        <h3 className="nos-bic__sub t-h4">{microcopy.secciones.documentos}</h3>
        <ul className="nos-docs">
          {docs.map((d) => (
            <li key={d.href}>
              <a href={d.href} target="_blank" rel="noopener noreferrer">
                <span className="t-body">{d.etiqueta.text}</span>
                <span className="nos-docs__tag t-label">
                  {microcopy.enlaces.pdf}
                  <span className="sr-only"> {microcopy.enlaces.pestanaNueva}</span>
                </span>
              </a>
              <Pendiente motivo={d.pending} />
            </li>
          ))}
        </ul>
        <SideDrawer
          open={abierto}
          onClose={() => setAbierto(false)}
          title={premio.title.text}
          subtitle={reconocimientos.titulo.text}
          returnFocusTo={disparador}
        >
          <p>{premio.body?.text}</p>
        </SideDrawer>
      </div>

      <FaqAccordion eyebrow={microcopy.secciones.compromisos} title={compromisos[0].titulo.text} items={grupoAcordeon} />

      <CtaBand title={ctaFinal.titulo} image={ctaFinal.imagen} cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }} />
    </>
  );
}
