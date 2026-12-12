import type { ReactNode } from "react";
import { GridRails } from "../../components/layout/GridRails";
import "./patterns.css";

type Props = {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
};

/** P12 · Plantilla de texto legal: columna de 620 px enmarcada por líneas con ■ en las esquinas. */
export function LegalLayout({ title, intro, children }: Props) {
  return (
    <section className="pat legal" data-pattern="legal-layout" data-surface="light">
      <GridRails tone="light" />
      <div className="legal__rule" aria-hidden="true" />
      <div className="legal__box">
        <div className="legal__col">
          <h1 className="legal__title t-h1">{title}</h1>
          {intro ? <div className="legal__intro t-body">{intro}</div> : null}
          {children ? <div className="legal__body">{children}</div> : null}
        </div>
      </div>
      <div className="legal__rule" aria-hidden="true" />
    </section>
  );
}

/** Sección numerada de un texto legal (el número va en el título que pasa la página). */
export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="legal__section">
      <h2 className="legal__heading t-h3">{heading}</h2>
      <div className="legal__text t-body">{children}</div>
    </div>
  );
}
