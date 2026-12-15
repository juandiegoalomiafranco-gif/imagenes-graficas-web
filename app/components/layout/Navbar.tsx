import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigationType } from "react-router";
import { microcopy } from "../../content/microcopy";
import { nombre } from "../../content/site";
import { useLenis } from "../../motion/LenisProvider";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";
import { SPRING } from "../../motion/tokens";
import { PillButton } from "../ui/PillButton";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = [
  { href: "/nosotros", label: microcopy.nav.nosotros },
  { href: "/soluciones", label: microcopy.nav.soluciones },
  { href: "/casos-de-exito", label: microcopy.nav.casos },
  { href: "/blog", label: microcopy.nav.blog },
] as const;

const BAND_Y = 31; // centro del nav de 63px (A02)

/** Superficie bajo el nav: la primera sección con data-surface (de arriba abajo en z-order) en el punto (centro, 31px). */
function superficieBajoNav(): "light" | "dark" | null {
  const x = Math.round(window.innerWidth / 2);
  for (const el of document.elementsFromPoint(x, BAND_Y)) {
    if (el === document.documentElement || el.closest("[data-nav-root]")) continue;
    const s = (el as HTMLElement).closest<HTMLElement>("[data-surface]");
    if (s && s !== document.documentElement) return s.dataset.surface === "light" ? "light" : "dark";
  }
  return null; // p. ej. durante la View Transition: no hay página debajo; se conserva el tono actual
}

/** A01 entrada · A02 color según superficie · ocultar al bajar en <1200 · menú móvil (A05). */
export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const enterRef = useRef<HTMLDivElement>(null);
  const [surface, setSurface] = useState<"light" | "dark">("dark");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  openRef.current = open;

  // A01: spring 200/30, delay 0.3 s, y −52 → 0. El estado inicial es CSS (html.js [data-nav-enter]).
  useEffect(() => {
    const el = enterRef.current;
    if (!el) return;
    if (!allowsTransformMotion(getMotionPolicy())) {
      el.setAttribute("data-entered", "");
      return;
    }
    const a = animate(
      el,
      { opacity: [0.001, 1], y: [-52, 0] },
      { type: "spring", ...SPRING.nav, delay: 0.3 },
    );
    a.then(() => el.setAttribute("data-entered", ""));
    return () => a.stop();
  }, []);

  const tickRef = useRef<() => void>(() => {});
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  const lenis = useLenis();

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    const tick = () => {
      raf = 0;
      const s = superficieBajoNav();
      if (s) setSurface(s);
      const y = window.scrollY;
      const compact = window.matchMedia("(width < 75rem)").matches;
      const focoDentro = Boolean(headerRef.current?.contains(document.activeElement));
      if (!compact || y <= 63 || openRef.current || focoDentro) setHidden(false);
      else if (y > last) setHidden(true);
      else if (y < last) setHidden(false);
      last = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tickRef.current = on;
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Tras cambiar de ruta (la página nueva puede tener otra superficie bajo el nav) se recalcula el tono
  // sin esperar al scroll: en el siguiente frame, y de nuevo cuando termina la View Transition (800 ms).
  useEffect(() => {
    tickRef.current();
    const t1 = window.setTimeout(() => tickRef.current(), 100);
    const t2 = window.setTimeout(() => tickRef.current(), 900);
    const t3 = window.setTimeout(() => tickRef.current(), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pathname]);

  // Al navegar hacia delante, volver arriba (Lenis mantiene su propio scroll interno). En POP lo restaura ScrollRestoration.
  useEffect(() => {
    if (navType === "POP" || hash) return;
    lenis?.scrollTo(0, { immediate: true, force: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const tone = open ? "dark" : surface;

  return (
    <div data-nav-root>
      <a className="skip-link" href="#contenido" data-skip-link>
        {microcopy.saltarAlContenido}
      </a>
      <header
        ref={headerRef}
        className="nav"
        data-nav
        data-tone={tone}
        data-hidden={hidden && !open ? "true" : "false"}
        onFocusCapture={() => setHidden(false)}
      >
        <div ref={enterRef} className="nav__enter" data-nav-enter>
          <Link className="nav__logo" to="/" viewTransition aria-label={microcopy.nav.logo(nombre.text)}>
            <img className="nav__logo-img nav__logo-img--blanco" src="/brand/logo-ig-blanco-trim.png" alt={nombre.text} width={175} height={43} />
            <img className="nav__logo-img nav__logo-img--oscuro" src="/brand/logo-ig-oscuro-trim.png" alt="" aria-hidden="true" width={175} height={43} />
          </Link>
          <nav className="nav__bar" aria-label={microcopy.nav.region}>
            <div className="nav__pill">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} className="nav__link t-label" to={l.href} viewTransition data-nav-link>
                  {l.label}
                </Link>
              ))}
            </div>
            <PillButton href="/contacto">{microcopy.nav.contacto}</PillButton>
          </nav>
          <button
            type="button"
            className="nav__burger"
            data-menu-button
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? microcopy.nav.cerrarMenu : microcopy.nav.abrirMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav__burger-line" />
            <span className="nav__burger-line" />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
