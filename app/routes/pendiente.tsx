import { microcopy } from "../content/microcopy";
import "./pendiente.css";

/** Vista previa de revisión: `VITE_SHOW_PENDING=1` muestra lo que aún no tiene dato. */
export const MOSTRAR_PENDIENTES = import.meta.env.VITE_SHOW_PENDING === "1";

/** Un ítem con `pending` se omite del build público. */
export const mostrar = (x: { pending?: string }) => !x.pending || MOSTRAR_PENDIENTES;

/** Etiqueta «PENDIENTE» con el motivo; no pinta nada en el build público. */
export function Pendiente({ motivo }: { motivo?: string }) {
  if (!MOSTRAR_PENDIENTES || !motivo) return null;
  return (
    <p className="pend-tag t-small" data-pendiente>
      <strong>{microcopy.pendiente}</strong> {motivo}
    </p>
  );
}

/** `01`, `02`… para tarjetas numeradas. */
export const num = (i: number) => String(i + 1).padStart(2, "0");
