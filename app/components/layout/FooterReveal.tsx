import { Facebook, Instagram, Youtube } from "lucide-react";
import { useMotionValue, useMotionValueEvent, useScroll, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { documentos } from "../../content/nosotros";
import { politicaDatos } from "../../content/legales";
import { microcopy } from "../../content/microcopy";
import {
  aviso, correos, derechos, eslogan, intranet, nombre, redes, sedes, servicioAlCliente, trabajeConNosotros,
  visitaTambien, whatsapp,
} from "../../content/site";
import { useLenis } from "../../motion/LenisProvider";
import { allowsTransformMotion, getMotionPolicy } from "../../motion/policy";

const WIDE = "(min-width: 45rem)"; // ≥720: footer fijo

function Pinterest() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.5 20.5 12 9.5M8.6 12.6c-.9-3.3 1.6-5.6 4.1-5.2 2.2.4 3 2.7 2.2 4.6-.8 1.9-2.5 2.6-3.7 1.7" />
    </svg>
  );
}
const REDES_ICONO: Record<string, ReactNode> = {
  Instagram: <Instagram size={20} strokeWidth={1.5} aria-hidden="true" />,
  Facebook: <Facebook size={20} strokeWidth={1.5} aria-hidden="true" />,
  Pinterest: <Pinterest />,
  YouTube: <Youtube size={20} strokeWidth={1.5} aria-hidden="true" />,
};

const codigoEtica = documentos.find((d) => d.etiqueta.text.toUpperCase().includes("ETICA"));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Estado = "idle" | "enviando" | "exito" | "errorCorreo" | "errorEnvio" | "noConfigurado";

/** UI del newsletter (la API es de la Tarea 11): un solo envío a la vez, campo trampa `website`. */
function Newsletter() {
  const [estado, setEstado] = useState<Estado>("idle");
  const enVuelo = useRef(false);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enVuelo.current) return;
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const website = String(fd.get("website") ?? "");
    if (!EMAIL_RE.test(email)) {
      setEstado("errorCorreo");
      return;
    }
    enVuelo.current = true;
    setEstado("enviando");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: email, website }),
      });
      if (res.ok) setEstado("exito");
      else if (res.status === 400 || res.status === 422) setEstado("errorCorreo");
      else if (res.status === 503) {
        const body = await res.json().catch(() => null);
        setEstado(body?.reason === "not_configured" ? "noConfigurado" : "errorEnvio");
      } else setEstado("errorEnvio");
    } catch {
      setEstado("errorEnvio");
    } finally {
      enVuelo.current = false;
    }
  }

  const n = microcopy.newsletter;
  return (
    <form className="newsletter" data-newsletter onSubmit={enviar} noValidate>
      <label className="newsletter__label t-news" htmlFor="newsletter-email">
        {n.titulo}
      </label>
      <div className="newsletter__row">
        <input
          id="newsletter-email"
          className="newsletter__input t-input"
          type="email"
          name="email"
          autoComplete="email"
          placeholder={n.placeholder}
          aria-label={n.etiqueta}
          aria-invalid={estado === "errorCorreo"}
          aria-describedby="newsletter-status"
          required
        />
        {/* Trampa para bots: fuera de pantalla y sin foco. */}
        <div className="newsletter__trap" aria-hidden="true">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <button className="newsletter__submit t-label" type="submit" disabled={estado === "enviando"}>
          {estado === "enviando" ? n.enviando : n.boton}
        </button>
      </div>
      <p id="newsletter-status" className="newsletter__status t-small" role="status" aria-live="polite" data-newsletter-status data-estado={estado}>
        {estado === "exito" && n.exito}
        {estado === "errorCorreo" && n.errorCorreo}
        {estado === "errorEnvio" && n.errorEnvio}
        {estado === "noConfigurado" && (
          <>
            {n.errorEnvio}{" "}
            <a href={correos.mercadeo.href}>{correos.mercadeo.texto.text}</a>
          </>
        )}
      </p>
    </form>
  );
}

function Columna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="footer__col">
      <h3 className="footer__col-title t-foot-label">{titulo}</h3>
      <ul className="footer__list">{children}</ul>
    </div>
  );
}

/**
 * A34: footer fijo detrás del contenido (≥720) con un espaciador de 100vh; el contenido sube y 125 → 0,
 * lineal con el scroll entre [máx − 1,3·vh, máx − 0,5·vh] (exacto a 1440; estimación en 768).
 * En <720 va en el flujo normal.
 */
export function FooterReveal() {
  const lenis = useLenis();
  const rangoRef = useRef<[number, number]>([0, 1]);
  const [ancho, setAncho] = useState(false);
  const { scrollY } = useScroll();
  const y = useMotionValue(0);
  const compute = (v: number) => {
    if (!allowsTransformMotion(getMotionPolicy())) return 0;
    const [a, b] = rangoRef.current;
    return 125 * (1 - Math.min(1, Math.max(0, (v - a) / (b - a))));
  };
  useMotionValueEvent(scrollY, "change", (v) => {
    if (ancho) y.set(compute(v));
  });

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const calc = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      rangoRef.current = [max - 1.3 * vh, max - 0.5 * vh];
      setAncho(mq.matches);
      y.set(mq.matches ? compute(window.scrollY) : 0);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(document.body);
    window.addEventListener("resize", calc);
    mq.addEventListener("change", calc);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", calc);
      mq.removeEventListener("change", calc);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Teclado: si un elemento del footer fijo recibe foco estando tapado, bajar hasta el final.
  const onFocus = () => {
    if (!window.matchMedia(WIDE).matches) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY < max - 2) {
      if (lenis) lenis.scrollTo(max, { immediate: true });
      else window.scrollTo(0, max);
    }
  };

  const anio = new Date().getFullYear();
  const f = microcopy.footer;
  return (
    <>
      <div className="footer-spacer" data-footer-spacer aria-hidden="true" />
      <footer className="footer" data-footer data-surface="dark" onFocusCapture={onFocus}>
        <motion.div className="footer__content" data-footer-content style={ancho ? { y } : undefined}>
          <div className="footer__top">
            <div className="footer__lead">
              <h2 className="footer__headline t-foot-title" data-footer-headline>
                {eslogan.text}
              </h2>
              <Newsletter />
            </div>
            <div className="footer__cols">
              <Columna titulo={f.empresa}>
                <li><Link to="/nosotros" viewTransition>{microcopy.nav.nosotros}</Link></li>
                <li><Link to="/soluciones" viewTransition>{microcopy.nav.soluciones}</Link></li>
                <li><Link to="/casos-de-exito" viewTransition>{microcopy.nav.casos}</Link></li>
                <li><Link to="/blog" viewTransition>{microcopy.nav.blog}</Link></li>
                <li><a href={intranet.href}>{intranet.etiqueta.text}</a></li>
              </Columna>
              <Columna titulo={f.legales}>
                <li><a href={politicaDatos.documento.href} target="_blank" rel="noopener noreferrer">{f.politicaDatos}</a></li>
                {codigoEtica && (
                  <li><a href={codigoEtica.href} target="_blank" rel="noopener noreferrer">Código de ética</a></li>
                )}
                <li><a href={correos.talentoHumano.href}>{trabajeConNosotros.titulo.text}</a></li>
                <li><a href={`tel:${servicioAlCliente.telHref}`}>{servicioAlCliente.titulo.text}</a></li>
              </Columna>
              <Columna titulo={f.contacto}>
                {sedes.map((s) => (
                  <li key={s.ciudad} className="footer__sede">
                    <span>{s.ciudad}</span>
                    <span>{s.direccion.text}</span>
                    <a href={`tel:${s.telHref}`}>{s.telefono.text}</a>
                  </li>
                ))}
                <li><a href={correos.mercadeo.href}>{correos.mercadeo.texto.text}</a></li>
                <li><a href={`tel:${whatsapp.telHref}`}>{whatsapp.numero.text}</a></li>
              </Columna>
              <div className="footer__col">
                <h3 className="footer__col-title t-foot-label">{f.siganos}</h3>
                <ul className="footer__social">
                  {redes.map((r) => (
                    <li key={r.red}>
                      <a href={r.href} aria-label={f.redAria(r.red, nombre.text)} target="_blank" rel="noopener noreferrer">
                        {REDES_ICONO[r.red]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <img
              className="footer__isotipo"
              src="/brand/isotipo-ig-blanco-trim.png"
              alt=""
              aria-hidden="true"
              width={477}
              height={446}
            />
            <div className="footer__legal">
              <p className="t-small footer__aviso">{aviso.text}</p>
              <p className="t-small footer__aviso">
                {f.derechos(anio, nombre.text)}. {derechos.text}
              </p>
              <div className="footer__visita">
                <span className="t-body">{visitaTambien.texto.text}</span>
                <a href={visitaTambien.enlace.href} target="_blank" rel="noopener noreferrer">
                  <img src="/brand/logo-imagraphic-blanco-trim.png" alt={visitaTambien.logo.alt.text} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
