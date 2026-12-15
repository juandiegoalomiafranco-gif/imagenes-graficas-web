import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { microcopy } from "../../content/microcopy";
import { useLenis } from "../../motion/LenisProvider";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";
import "./patterns.css";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Rol o etiqueta bajo el título (mayúsculas). */
  subtitle?: string;
  image?: { src: string; alt?: string };
  /** Si el disparador no recibe foco al hacer clic (Safari), pásalo aquí para devolverle el foco. */
  returnFocusTo?: React.RefObject<HTMLElement | null>;
  children?: ReactNode;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EXIT_MS = 700;
/** Política `gentle` (D13): el panel solo se funde (sin deslizarse); coincide con patterns.css. */
const EXIT_MS_GENTLE = 500;

/**
 * P09 · Panel lateral (576 px en tablet y desktop, 312 en phone). Cierra con Esc, con la X o con
 * un clic fuera; atrapa el foco y lo devuelve al disparador; bloquea el scroll del fondo (y detiene
 * Lenis). Se monta solo mientras está abierto o saliendo, en un portal sobre el nav.
 */
export function SideDrawer({ open, onClose, title, subtitle, image, returnFocusTo, children }: Props) {
  const uid = useId();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [render, setRender] = useState(false);
  const [shown, setShown] = useState(false);

  // Montaje, entrada y salida.
  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setRender(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setShown(false);
    const target = returnFocusTo?.current ?? restoreRef.current;
    if (target?.isConnected && restoreRef.current !== null) target.focus();
    restoreRef.current = null;
    const t = window.setTimeout(() => setRender(false), allowsTransformMotion(getMotionPolicy()) ? EXIT_MS : EXIT_MS_GENTLE);
    return () => window.clearTimeout(t);
  }, [open, returnFocusTo]);

  // Foco inicial en la X al montar el panel.
  useEffect(() => {
    if (render && open) closeRef.current?.focus();
  }, [render, open]);

  // Esc cierra.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Bloqueo del scroll del fondo mientras el panel esté montado.
  useEffect(() => {
    if (!render) return;
    const html = document.documentElement;
    const body = document.body;
    const prev = { overflow: html.style.overflow, pad: body.style.paddingRight };
    const bar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (bar > 0) body.style.paddingRight = `${bar}px`;
    lenis?.stop();
    return () => {
      html.style.overflow = prev.overflow;
      body.style.paddingRight = prev.pad;
      lenis?.start();
    };
  }, [render, lenis]);

  // Trampa de foco.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const nodes = Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
      (n) => n.offsetParent !== null || n === document.activeElement,
    );
    if (!nodes.length) {
      e.preventDefault();
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const current = document.activeElement;
    if (e.shiftKey && (current === first || !panelRef.current?.contains(current))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (current === last || !panelRef.current?.contains(current))) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!render || typeof document === "undefined") return null;

  return createPortal(
    <div className="drawer-root" data-pattern="side-drawer" data-state={shown && open ? "open" : "closed"}>
      <div className="drawer__overlay" data-drawer-overlay onClick={() => onClose()} aria-hidden="true" />
      <div
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        data-surface="light"
        data-lenis-prevent
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <button ref={closeRef} type="button" className="drawer__close" onClick={() => onClose()} aria-label={microcopy.panel.cerrar}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        {image ? <img className="drawer__media" src={image.src} alt={image.alt ?? ""} /> : null}
        <div className="drawer__body">
          <h2 className="drawer__title t-h4" id={`${uid}-title`}>
            {title}
          </h2>
          {subtitle ? <p className="drawer__subtitle t-label">{subtitle}</p> : null}
          <div className="drawer__content t-body">{children}</div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
