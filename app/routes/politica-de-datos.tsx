import { politicaDatos } from "../content/legales";
import { microcopy } from "../content/microcopy";
import { LegalLayout, LegalSection } from "../sections/pages/LegalLayout";
import { pageMeta } from "../seo/meta";
import { Pendiente } from "./pendiente";

export const meta = () => pageMeta("/politica-de-datos");

export default function PoliticaDatos() {
  const m = microcopy.legales.politicaDatos;
  const doc = politicaDatos.documento;
  return (
    <LegalLayout title={m.titulo} intro={<p>{m.texto}</p>}>
      <LegalSection heading={doc.etiqueta.text}>
        <p>
          <a className="pat-link" href={doc.href} target="_blank" rel="noopener noreferrer">
            {microcopy.cta.abrirPdf} {microcopy.enlaces.pdf}
            <span className="sr-only"> {microcopy.enlaces.pestanaNueva}</span>
          </a>
        </p>
      </LegalSection>
      <Pendiente motivo={politicaDatos.html.pending} />
      <Pendiente motivo={politicaDatos.autorizacion.pending} />
    </LegalLayout>
  );
}
