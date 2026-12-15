import { contacto } from "../content/site";
import { ContactCards } from "../sections/pages/ContactCards";
import { ContactForm } from "../sections/pages/ContactForm";
import { PhotoBand } from "../sections/pages/PhotoBand";
import { pageMeta } from "../seo/meta";

export const meta = () => pageMeta("/contacto");

export default function Contacto() {
  return (
    <>
      {/* El formulario (P10) abre con un h2; el h1 de la página es el mismo título, solo para lectores de pantalla. */}
      <h1 className="sr-only">{contacto.titulo.text}</h1>
      <ContactForm />
      <ContactCards />
      <PhotoBand image={{ src: contacto.foto.src }} hideOnPhone />
    </>
  );
}
