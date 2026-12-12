import { PillButton } from "../components/ui/PillButton";
import { microcopy } from "../content/microcopy";
import "./soluciones.$linea.css";

/** Página de error 404 de las rutas dinámicas (slug desconocido). */
export function NoEncontrada() {
  const m = microcopy.noEncontrada;
  return (
    <section className="lin-404" data-surface="light">
      <h1 className="t-h2">{m.titulo}</h1>
      <p className="t-body">{m.texto}</p>
      <PillButton href="/">{m.inicio}</PillButton>
    </section>
  );
}
