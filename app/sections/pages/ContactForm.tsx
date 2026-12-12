import { useEffect, useRef, useState, type FormEvent } from "react";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PillButton } from "../../components/ui/PillButton";
import { Reveal } from "../../motion/primitives";
import { microcopy } from "../../content/microcopy";
import { contacto, correos } from "../../content/site";
import { lineas } from "../../content/lineas";
import { validateContact, type ContactErrors, type ContactInput } from "../../lib/contact-schema";
import "./contact.css";

type Values = {
  nombre: string;
  correo: string;
  telefono: string;
  empresa: string;
  linea: string;
  mensaje: string;
  autorizaDatos: boolean;
  website: string;
};
type Status = "idle" | "sending" | "success" | "network" | "server" | "notConfigured";
type FieldName = Exclude<keyof Values, "website">;

const VACIO: Values = { nombre: "", correo: "", telefono: "", empresa: "", linea: "", mensaje: "", autorizaDatos: false, website: "" };
const ORDEN: FieldName[] = ["nombre", "correo", "telefono", "empresa", "linea", "mensaje", "autorizaDatos"];
const F = microcopy.formulario;

/** Enlace `mailto:` con lo que la persona escribió (D5: cuando la API no está configurada). */
export function buildMailto(v: Pick<Values, "nombre" | "correo" | "telefono" | "empresa" | "linea" | "mensaje">) {
  const linea = lineas.find((l) => l.slug === v.linea)?.nombre.text ?? "";
  const lineasTexto = [
    `${F.campos.nombre.etiqueta}: ${v.nombre}`,
    `${F.campos.correo.etiqueta}: ${v.correo}`,
    `${F.campos.telefono.etiqueta}: ${v.telefono}`,
  ];
  if (v.empresa) lineasTexto.push(`${F.campos.empresa.etiqueta}: ${v.empresa}`);
  if (linea) lineasTexto.push(`${F.campos.linea.etiqueta}: ${linea}`);
  const cuerpo = [...lineasTexto, "", v.mensaje].join("\n");
  return `${correos.mercadeo.href}?subject=${encodeURIComponent(F.noConfigurado.asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(VACIO);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");
  const [js, setJs] = useState(false);
  const sending = useRef(false);
  const refs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  // Con JS se desactiva la validación nativa para mostrar los mensajes propios.
  useEffect(() => setJs(true), []);

  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((p) => ({ ...p, [k]: v }));

  function focusFirst(errs: ContactErrors) {
    const first = ORDEN.find((k) => errs[k]);
    if (first) refs.current[first]?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;

    const r = validateContact({ ...values, linea: values.linea || undefined });
    if (!r.ok) {
      setErrors(r.errors);
      setSummary(F.errores.resumen(Object.keys(r.errors).length));
      setStatus("idle");
      focusFirst(r.errors);
      return;
    }
    setErrors({});
    setSummary("");
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...r.data, website: values.website }),
      });
      if (res.ok) {
        setValues(VACIO);
        setStatus("success");
      } else if (res.status === 400) {
        const j = (await res.json().catch(() => ({}))) as { errors?: ContactErrors };
        const errs = j.errors ?? {};
        setErrors(errs);
        setSummary(F.errores.resumen(Math.max(1, Object.keys(errs).length)));
        setStatus("idle");
        focusFirst(errs);
      } else if (res.status === 503) {
        setStatus("notConfigured");
      } else {
        setStatus("server");
      }
    } catch {
      setStatus("network");
    } finally {
      sending.current = false;
    }
  }

  const ids = (k: FieldName) => ({
    id: `cf-${k}`,
    error: errors[k] ? `cf-${k}-error` : undefined,
    help: `cf-${k}-help`,
  });
  const describedBy = (k: FieldName, withHelp: boolean) =>
    [withHelp ? ids(k).help : undefined, ids(k).error].filter(Boolean).join(" ") || undefined;

  const text = (k: FieldName, label: string, opts: { type: string; auto?: string; placeholder: string; help?: string; half?: boolean; required?: boolean }) => (
    <div className={`field ${opts.half ? "cform__half" : "cform__row"}`}>
      <label className="field__label" htmlFor={ids(k).id}>
        {label}
        {opts.required && <span className="field__req" aria-hidden="true">*</span>}
        {opts.required && <span className="sr-only"> ({F.obligatorio})</span>}
      </label>
      <input
        ref={(el) => void (refs.current[k] = el)}
        className="field__control"
        id={ids(k).id}
        name={k}
        type={opts.type}
        autoComplete={opts.auto}
        placeholder={opts.placeholder}
        required={opts.required}
        value={values[k] as string}
        onChange={(e) => set(k, e.target.value as never)}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={describedBy(k, Boolean(opts.help))}
        inputMode={k === "telefono" ? "tel" : undefined}
      />
      {opts.help && <p className="field__help" id={ids(k).help}>{opts.help}</p>}
      {errors[k] && <p className="field__error" id={ids(k).error}>{errors[k]}</p>}
    </div>
  );

  const c = F.campos;
  const exito = status === "success";

  return (
    <section className="contact" data-surface="light" aria-labelledby="contacto-titulo" data-contact-form>
      <div className="contact__inner">
        <div className="contact__head">
          <Eyebrow label={microcopy.secciones.escribanos} />
          <Reveal kind="up" as="h2" className="contact__title t-h2">
            <span id="contacto-titulo">{contacto.titulo.text}</span>
          </Reveal>
          <p className="contact__lead t-body">{contacto.texto.text}</p>
        </div>

        <form
          className="cform"
          method="post"
          action="/api/contacto"
          noValidate={js}
          onSubmit={onSubmit}
          aria-describedby="cf-nota"
          hidden={exito}
        >
          <p className="cform__row cform__note t-body" id="cf-nota">{F.notaObligatorios}</p>

          {text("nombre", c.nombre.etiqueta, { type: "text", auto: "name", placeholder: c.nombre.placeholder, half: true, required: true })}
          {text("correo", c.correo.etiqueta, { type: "email", auto: "email", placeholder: c.correo.placeholder, help: c.correo.ayuda, half: true, required: true })}
          {text("telefono", c.telefono.etiqueta, { type: "tel", auto: "tel", placeholder: c.telefono.placeholder, help: c.telefono.ayuda, required: true })}
          {text("empresa", c.empresa.etiqueta, { type: "text", auto: "organization", placeholder: c.empresa.placeholder })}

          <div className="field cform__row">
            <label className="field__label" htmlFor={ids("linea").id}>{c.linea.etiqueta}</label>
            <select
              ref={(el) => void (refs.current.linea = el)}
              className="field__control"
              id={ids("linea").id}
              name="linea"
              value={values.linea}
              onChange={(e) => set("linea", e.target.value)}
              aria-invalid={errors.linea ? true : undefined}
              aria-describedby={describedBy("linea", false)}
            >
              <option value="">{c.linea.noSe}</option>
              {lineas.map((l) => (
                <option key={l.slug} value={l.slug}>{l.nombre.text}</option>
              ))}
            </select>
            {errors.linea && <p className="field__error" id={ids("linea").error}>{errors.linea}</p>}
          </div>

          <div className="field cform__row">
            <label className="field__label" htmlFor={ids("mensaje").id}>{c.mensaje.etiqueta}</label>
            <textarea
              ref={(el) => void (refs.current.mensaje = el)}
              className="field__control"
              id={ids("mensaje").id}
              name="mensaje"
              rows={4}
              placeholder={c.mensaje.placeholder}
              value={values.mensaje}
              onChange={(e) => set("mensaje", e.target.value)}
              aria-invalid={errors.mensaje ? true : undefined}
              aria-describedby={describedBy("mensaje", false)}
            />
            {errors.mensaje && <p className="field__error" id={ids("mensaje").error}>{errors.mensaje}</p>}
          </div>

          <div className="field cform__row">
            <div className="consent">
              <input
                ref={(el) => void (refs.current.autorizaDatos = el)}
                className="consent__box"
                id={ids("autorizaDatos").id}
                name="autorizaDatos"
                type="checkbox"
                required
                checked={values.autorizaDatos}
                onChange={(e) => set("autorizaDatos", e.target.checked)}
                aria-invalid={errors.autorizaDatos ? true : undefined}
                aria-describedby={describedBy("autorizaDatos", false)}
              />
              <span className="consent__text">
                <label htmlFor={ids("autorizaDatos").id}>
                  {c.autorizaDatos.antesDelEnlace}{" "}
                </label>
                <a href="/politica-de-datos" target="_blank" rel="noopener noreferrer">
                  {c.autorizaDatos.enlace}
                  <span className="sr-only"> {microcopy.enlaces.pestanaNueva}</span>
                </a>
                {c.autorizaDatos.despuesDelEnlace}
                <span aria-hidden="true">*</span>
                <span className="sr-only"> ({F.obligatorio})</span>
              </span>
            </div>
            {errors.autorizaDatos && <p className="field__error" id={ids("autorizaDatos").error}>{errors.autorizaDatos}</p>}
          </div>

          {/* Campo trampa: los bots lo llenan, las personas no lo ven. */}
          <div className="cform__trap" aria-hidden="true">
            <label htmlFor="cf-website">{c.website.etiqueta}</label>
            <input
              id="cf-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </div>

          <div className="cform__actions">
            <PillButton type="submit">{status === "sending" ? F.enviando : F.enviar}</PillButton>
          </div>

          <noscript>
            <p className="cform__row cform__note">
              <a href={correos.mercadeo.href}>{correos.mercadeo.texto.text}</a>
            </p>
          </noscript>
        </form>

        <div className="cstatus" role="status" aria-live="polite" aria-atomic="true" data-status={status}>
          {summary && status === "idle" && <p className="cstatus__summary">{summary}</p>}
          {status === "sending" && <p className="cstatus__text">{F.enviando}</p>}
          {exito && (
            <div className="cstatus__panel" data-tone="ok">
              <h3 className="cstatus__title">{F.exito.titulo}</h3>
              <p className="cstatus__text">{F.exito.texto}</p>
              <div className="cstatus__actions">
                <button type="button" className="cstatus__link" onClick={() => setStatus("idle")}>{F.exito.otro}</button>
              </div>
            </div>
          )}
          {status === "network" && (
            <div className="cstatus__panel" data-tone="error">
              <h3 className="cstatus__title">{F.errorRed.titulo}</h3>
              <p className="cstatus__text">{F.errorRed.texto}</p>
            </div>
          )}
          {status === "server" && (
            <div className="cstatus__panel" data-tone="error">
              <h3 className="cstatus__title">{F.errorServidor.titulo}</h3>
              <p className="cstatus__text">{F.errorServidor.texto}</p>
              <div className="cstatus__actions">
                <a className="cstatus__link" href={correos.mercadeo.href}>{correos.mercadeo.texto.text}</a>
              </div>
            </div>
          )}
          {status === "notConfigured" && (
            <div className="cstatus__panel" data-tone="error">
              <h3 className="cstatus__title">{F.noConfigurado.titulo}</h3>
              <p className="cstatus__text">{F.noConfigurado.texto}</p>
              <div className="cstatus__actions">
                <PillButton href={buildMailto(values)}>{F.noConfigurado.boton}</PillButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export type { ContactInput };
export default ContactForm;
