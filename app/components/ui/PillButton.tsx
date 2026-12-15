import type { ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  children: ReactNode;
  href?: string;
  /** Añade el círculo con flecha (A09): separación 4px, la flecha rota 0 → −45° en hover. */
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

/** Botón pill de 42px (A04/A09). El hover es CSS con el spring 505/36 convertido a linear() (tokens.css). */
export function PillButton({ children, href, arrow = false, className = "", type = "button", onClick }: Props) {
  const inner = (
    <>
      <span className="pill__label t-label">{children}</span>
      {arrow && (
        <span className="pill__circle" aria-hidden="true">
          <svg className="pill__arrow" width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M2 7.5h11M8.5 3l4.5 4.5L8.5 12" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      )}
    </>
  );
  const cls = `pill ${className}`.trim();
  // Rutas internas: navegación del cliente con View Transition (fundido de página completa, A39b).
  if (href && href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link className={cls} to={href} viewTransition data-pill>
        {inner}
      </Link>
    );
  }
  return href ? (
    <a className={cls} href={href} data-pill>
      {inner}
    </a>
  ) : (
    <button className={cls} type={type} onClick={onClick} data-pill>
      {inner}
    </button>
  );
}
