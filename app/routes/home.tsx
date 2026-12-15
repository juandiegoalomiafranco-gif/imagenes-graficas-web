import type { IconName } from "../components/ui/Icon";
import { cifras, clientes, ctaFinal, declaracion, hero, nosotros, proceso, sostenibilidad, valores } from "../content/home";
import { microcopy } from "../content/microcopy";
import { sedes } from "../content/site";
import { testimonios, titulo as tituloTestimonios } from "../content/testimonios";
import type { Lit } from "../content/types";
import { lineas } from "../content/lineas";
import { AboutProcess, type ProcessStep } from "../sections/home/AboutProcess";
import { CaseCarousel, casosToCards } from "../sections/home/CaseCarousel";
import { CtaBand } from "../sections/home/CtaBand";
import { GradientBand } from "../sections/home/GradientBand";
import { Hero } from "../sections/home/Hero";
import { LogoMarquee } from "../sections/home/LogoMarquee";
import { Services } from "../sections/home/Services";
import { Statement } from "../sections/home/Statement";
import { Stats } from "../sections/home/Stats";
import { ValueCards, type ValueCardItem } from "../sections/home/ValueCards";
import { JsonLd } from "../seo/JsonLd";
import { localBusinessLd } from "../seo/jsonld";
import { pageMeta } from "../seo/meta";
import "./home.css";

export const meta = () => pageMeta("/");

const num = (i: number) => String(i + 1).padStart(2, "0");
const publicado = <T extends { pending?: string }>(x: T) => !x.pending;

const ICONOS_VALOR: IconName[] = ["llave", "reloj"];
const valoresItems: ValueCardItem[] = valores
  .filter(publicado)
  .map((v, i) => ({ num: num(i), title: v.title, body: v.body, icon: ICONOS_VALOR[i % ICONOS_VALOR.length] }));

const clientesItems = clientes.items.filter(publicado).map((c) => ({ name: c.nombre }));

const ICONOS_PROCESO: IconName[] = ["planear", "crear", "producir", "logistica"];
const pasos: ProcessStep[] = proceso.map((p, i) => ({
  num: num(i),
  title: p.title,
  body: p.body,
  icon: ICONOS_PROCESO[i],
  tab: microcopy.proceso.pestanas[i],
}));

const testimoniosItems: ValueCardItem[] = testimonios.filter(publicado).map((t, i) => ({
  num: num(i),
  title: t.cita,
  meta: [t.cargo, t.empresa].filter((m): m is Lit => !!m && !m.pending),
}));

export default function Home() {
  return (
    <>
      <Hero
        words={hero.palabras}
        prefix={hero.prefijo}
        subtitle={hero.subtitulo}
        media={{ poster: hero.imagen.src, slides: hero.fotos }}
        cta={{ label: microcopy.cta.cotizar, href: "/contacto" }}
      />
      <Statement text={declaracion} />
      <ValueCards items={valoresItems} label="Valores" />
      <LogoMarquee title={clientes.titulo} items={clientesItems} />
      <AboutProcess label={nosotros.etiqueta} header={nosotros.titulo} lead={nosotros.textoInicio} body={nosotros.texto} steps={pasos} />
      <Stats
        etiqueta={microcopy.secciones.cifras}
        titulo={cifras.titulo}
        texto={cifras.texto}
        items={cifras.items}
        cta={{ label: microcopy.cta.cotizar, href: "/contacto" }}
      />
      <GradientBand
        title={sostenibilidad.titulo}
        body={sostenibilidad.texto}
        cta={{ label: microcopy.cta.verCompromiso, href: sostenibilidad.href }}
      />
      <Services items={lineas} />
      <CaseCarousel cards={casosToCards()} />
      <section data-surface="light" aria-labelledby="testimonios-titulo" className="home-testimonios">
        <h2 id="testimonios-titulo" className="t-h2">{tituloTestimonios.text}</h2>
        <ValueCards items={testimoniosItems} variant="quote" label={tituloTestimonios.text} />
      </section>
      <CtaBand title={ctaFinal.titulo} image={ctaFinal.imagen} cta={{ label: microcopy.cta.cotizar, href: ctaFinal.href }} />
      {sedes.map((s) => (
        <JsonLd key={s.ciudad} data={localBusinessLd(s)} />
      ))}
    </>
  );
}
