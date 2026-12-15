import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { Picture } from "../../components/ui/Picture";
import { GridRails } from "../../components/layout/GridRails";
import { PillButton } from "../../components/ui/PillButton";
import { microcopy } from "../../content/microcopy";
import "./patterns.css";

/** Id de la pestaña que muestra todos los ítems. */
export const FILTER_ALL = "all";

export type FilterItem = {
  id: string;
  /** Id de la pestaña a la que pertenece. */
  group: string;
  title: string;
  description?: string;
  image: { src: string; alt?: string };
  /** Filas «etiqueta · valor» al pie de la tarjeta. */
  meta?: { label: string; value: string }[];
  /** Si existe, el título es un enlace real (rastreable y con clic medio) a esa ruta. */
  href?: string;
};

export type FilterEmptyState = { titulo: string; texto: string; accion?: string };

type Props = {
  tabs: { id: string; label: string }[];
  items: FilterItem[];
  pageSize?: number;
  /** Id de la pestaña «todas» (por defecto `FILTER_ALL`). */
  allId?: string;
  /** Textos del estado vacío (por defecto, el de proyectos de `microcopy`). */
  emptyState?: FilterEmptyState;
  /** Si se pasa, el título de la tarjeta es un botón que la abre (p. ej. un SideDrawer). */
  onSelect?: (item: FilterItem) => void;
};

/**
 * P08 · Portafolio filtrable con «Cargar más». Pestañas en mayúsculas (la activa con ■), retícula de
 * 3 columnas sin hueco (1 columna en tablet y phone), `pageSize` tarjetas por página y botón que
 * desaparece al llegar al final. El filtro actúa sobre todos los ítems, no solo los cargados.
 */
export function FilterGrid({ tabs, items, pageSize = 9, allId = FILTER_ALL, emptyState, onSelect }: Props) {
  const [tab, setTab] = useState(tabs[0]?.id ?? allId);
  const [shown, setShown] = useState(pageSize);
  const gridRef = useRef<HTMLUListElement>(null);
  const focusIndex = useRef<number | null>(null);
  const empty = emptyState ?? microcopy.listado.sinProyectos;

  const filtered = useMemo(() => (tab === allId ? items : items.filter((i) => i.group === tab)), [items, tab, allId]);
  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  // Tras «Cargar más», el foco pasa a la primera tarjeta nueva (el botón puede desaparecer).
  useEffect(() => {
    if (focusIndex.current === null) return;
    gridRef.current?.querySelector<HTMLElement>(`[data-card-index="${focusIndex.current}"]`)?.focus({ preventScroll: true });
    focusIndex.current = null;
  }, [shown]);

  const selectTab = (id: string) => {
    setTab(id);
    setShown(pageSize);
  };
  const loadMore = () => {
    focusIndex.current = visible.length;
    setShown((s) => s + pageSize);
  };

  return (
    <section className="pat fgrid" data-pattern="filter-grid" data-surface="light">
      <GridRails tone="light" />
      <div className="fgrid__inner">
        <div className="fgrid__tabs" role="group" aria-label={microcopy.listado.filtros}>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className="fgrid__tab t-label"
              data-tab={t.id}
              aria-pressed={tab === t.id}
              onClick={() => selectTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="fgrid__empty" data-empty>
            <h3 className="fgrid__empty-title t-h4">{empty.titulo}</h3>
            <p className="fgrid__empty-text t-body">{empty.texto}</p>
            {empty.accion && tab !== allId ? (
              <PillButton onClick={() => selectTab(allId)}>{empty.accion}</PillButton>
            ) : null}
          </div>
        ) : (
          <ul className="fgrid__grid" key={tab} ref={gridRef}>
            {visible.map((item, i) => (
              <li key={item.id} className="fcard" data-card data-card-index={i} tabIndex={-1}>
                <Picture
                  img={{ src: item.image.src, alt: item.image.alt ?? "" }}
                  className="fcard__img"
                  sizes="(min-width: 75rem) 33vw, 100vw"
                />
                <span className="fcard__shade" aria-hidden="true" />
                <div className="fcard__top">
                  <h3 className="fcard__title t-h4">
                    {item.href ? (
                      <Link to={item.href} viewTransition className="fcard__action">
                        {item.title}
                      </Link>
                    ) : onSelect ? (
                      <button type="button" className="fcard__action" onClick={() => onSelect(item)}>
                        {item.title}
                      </button>
                    ) : (
                      item.title
                    )}
                  </h3>
                  {item.description ? <p className="fcard__desc t-body">{item.description}</p> : null}
                </div>
                {item.meta?.length ? (
                  <dl className="fcard__meta">
                    {item.meta.map((m) => (
                      <div className="fcard__row" key={m.label}>
                        <dt className="t-label">{m.label}</dt>
                        <dd className="t-body">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </li>
            ))}
          </ul>
        )}

        {filtered.length > 0 ? (
          <div className="fgrid__more">
            <p className="fgrid__status t-small" role="status" data-status>
              {microcopy.listado.mostrando(visible.length, filtered.length)}
            </p>
            {remaining > 0 ? (
              <PillButton onClick={loadMore}>{microcopy.listado.cargarMas}</PillButton>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
