import { lineas } from "../../content/lineas";
import { CaseCarousel, casosToCards } from "./CaseCarousel";
import { Services } from "./Services";

const espacio = { height: "140vh", background: "var(--color-paper)" } as const;

/** Laboratorio de S08 y S09 con espacio de scroll antes y después (sticky, entradas y cortina). */
export default function ServicesLab() {
  return (
    <div>
      <div data-surface="light" style={espacio} />
      <Services items={lineas} />
      <CaseCarousel cards={casosToCards()} />
      <div data-surface="light" style={espacio} />
    </div>
  );
}
