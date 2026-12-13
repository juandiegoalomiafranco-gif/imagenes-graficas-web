import { animate, stagger } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { microcopy } from "../../content/microcopy";
import { useLenis } from "../../motion/LenisProvider";
import { getMotionPolicy, allowsTransformMotion } from "../../motion/policy";
import { PillButton } from "../ui/PillButton";

const LINKS = [
  { href: "/nosotros", label: microcopy.nav.nosotros },
  { href: "/soluciones", label: microcopy.nav.soluciones },
  { href: "/casos-de-exito", label: microcopy.nav.casos },
  { href: "/blog", label: microcopy.nav.blog },
];

/** A05: overlay a pantalla completa. Altura con spring ≈k450 c32, filas y 15→0 con spring k235 c24 y stagger 18 ms. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const first = useRef(true);

  // Apertura / cierre animados.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      el.hidden = true;
      return;
    }
    const reduce = !allowsTransformMotion(getMotionPolicy());
    const button = document.querySelector<HTMLElement>("[data-menu-button]");
    if (open) {
      el.hidden = false;
      el.dataset.open = "true";
      if (!reduce) {
        animate(el, { height: [63, window.innerHeight] }, { type: "spring", stiffness: 450, damping: 32 }).then(() => {
          el.style.height = "";
        });
        animate(
          el.querySelectorAll("[data-menu-row]"),
          { opacity: [0, 1], y: [15, 0] },
          { type: "spring", stiffness: 235, damping: 24, delay: stagger(0.018, { startDelay: 0.05 }) },
        );
      }
      el.querySelector<HTMLElement>("a")?.focus();
    } else {
      el.dataset.open = "false";
      if (reduce) {
        el.hidden = true;
      } else {
        animate(el, { height: [el.offsetHeight, 63] }, { type: "spring", stiffness: 450, damping: 32 }).then(() => {
          if (el.dataset.open !== "true") {
            el.hidden = true;
            el.style.height = "";
          }
        });
      }
      if (el.contains(document.activeElement)) button?.focus();
    }
  }, [open]);

  // Bloqueo de scroll mientras está abierto (Lenis stop o overflow en html si no hay Lenis).
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
      lenis?.start();
    };
  }, [open, lenis]);

  // Esc cierra y devuelve el foco al botón; Tab queda atrapado entre el botón y los enlaces.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        document.querySelector<HTMLElement>("[data-menu-button]")?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [
        document.querySelector<HTMLElement>("[data-menu-button]"),
        ...Array.from(ref.current?.querySelectorAll<HTMLElement>("a") ?? []),
      ].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && (i === -1 || i === items.length - 1)) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div ref={ref} id="menu-movil" className="mobile-menu" data-open="false" hidden>
      <nav className="mobile-menu__nav" aria-label={microcopy.nav.region}>
        <ul className="mobile-menu__list">
          {LINKS.map((l) => (
            <li key={l.href} className="mobile-menu__row" data-menu-row>
              <Link className="mobile-menu__link t-menu" to={l.href} viewTransition onClick={onClose}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__cta" data-menu-row>
          <PillButton href="/contacto">{microcopy.nav.contacto}</PillButton>
        </div>
      </nav>
    </div>
  );
}
