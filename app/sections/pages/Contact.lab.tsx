import { GridRails } from "../../components/layout/GridRails";
import { ContactCards } from "./ContactCards";
import { ContactForm } from "./ContactForm";

/** /_lab/contact: P10 (formulario) + P11 (tarjetas). */
export default function ContactLab() {
  return (
    <div style={{ position: "relative" }}>
      <GridRails tone="light" />
      <ContactForm />
      <ContactCards />
    </div>
  );
}
