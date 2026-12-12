import { Icon } from "../../components/ui/Icon";
import { correos, servicioAlCliente, sedes, whatsapp } from "../../content/site";
import { microcopy } from "../../content/microcopy";
import "./contact.css";

/** Enlace de Google Maps sin API key. */
export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const NUEVA = ` ${microcopy.enlaces.pestanaNueva}`;

/** P11: cuatro tarjetas (Cali, Bogotá, Miami y "Escríbanos"). 4 → 2×2 → 1 columna. */
export function ContactCards() {
  const m = microcopy;
  return (
    <section className="ccards" data-surface="light" aria-labelledby="ccards-titulo" data-contact-cards>
      <h2 id="ccards-titulo" className="sr-only">
        {m.secciones.sedes}
      </h2>
      <ul className="ccards__list">
        {sedes.map((s) => (
          <li key={s.ciudad} className="ccard" data-card={s.ciudad.toLowerCase()}>
            <Icon name="ubicacion" size={28} />
            <h3 className="ccard__title">{s.ciudad}</h3>
            <dl className="ccard__body">
              <div className="ccard__row">
                <dt className="ccard__key">{m.sedes.direccion}</dt>
                <dd className="ccard__val">{s.direccion.text}</dd>
              </div>
              <div className="ccard__row">
                <dt className="ccard__key">{m.sedes.telefono}</dt>
                <dd className="ccard__val">
                  <a href={`tel:${s.telHref}`} aria-label={`${m.sedes.llamarAria(s.ciudad)}: ${s.telefono.text}`}>
                    {s.telefono.text}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="ccard__val ccard__go">
              <a
                href={mapsHref(s.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${m.sedes.comoLlegarAria(s.ciudad)} ${m.enlaces.pestanaNueva}`}
              >
                {m.sedes.comoLlegar}
              </a>
            </p>
          </li>
        ))}

        <li className="ccard" data-card="escribanos">
          <Icon name="correo" size={28} />
          <h3 className="ccard__title">{m.secciones.escribanos}</h3>
          <dl className="ccard__body">
            <div className="ccard__row">
              <dt className="ccard__key">{m.escribanos.correo}</dt>
              <dd className="ccard__val">
                <a href={correos.mercadeo.href}>{correos.mercadeo.texto.text}</a>
              </dd>
            </div>
            <div className="ccard__row">
              <dt className="ccard__key">{m.escribanos.whatsapp}</dt>
              <dd className="ccard__val">
                <a href={whatsapp.waHref} target="_blank" rel="noopener noreferrer">
                  {whatsapp.numero.text}
                  <span className="sr-only">{NUEVA}</span>
                </a>
              </dd>
            </div>
            <div className="ccard__row">
              <dt className="ccard__key">{m.escribanos.pqrs}</dt>
              <dd className="ccard__val">
                <a href={`tel:${servicioAlCliente.telHref}`}>{servicioAlCliente.telefono.text}</a>
              </dd>
            </div>
          </dl>
        </li>
      </ul>
    </section>
  );
}

export default ContactCards;
