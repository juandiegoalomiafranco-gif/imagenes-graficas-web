import { validateContact } from "../app/lib/contact-schema.js";
import { isMailConfigured, jsonResponse, methodNotAllowed, readJsonBody, sendMail } from "../app/lib/mailer.js";

const MAX_BYTES = 20 * 1024;

const sinSaltos = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function POST(req: Request): Promise<Response> {
  const body = await readJsonBody(req, MAX_BYTES);
  if (!body.ok) return body.response;

  // Campo trampa: responde como si todo fuera bien y no envía nada.
  const trampa = (body.value as { website?: unknown } | null)?.website;
  if (typeof trampa === "string" && trampa.trim() !== "") return jsonResponse({ ok: true }, 202);

  const r = validateContact(body.value);
  if (!r.ok) return jsonResponse({ errors: r.errors }, 400);

  if (!isMailConfigured()) return jsonResponse({ ok: false, reason: "not_configured" }, 503);

  const d = r.data;
  const text = [
    `Nombre: ${d.nombre}`,
    `Correo: ${d.correo}`,
    `Teléfono: ${d.telefono}`,
    d.empresa ? `Empresa: ${d.empresa}` : null,
    d.linea ? `Línea de interés: ${d.linea}` : null,
    "Autoriza el tratamiento de datos: sí",
    "",
    d.mensaje ?? "(sin mensaje)",
  ]
    .filter((l) => l !== null)
    .join("\n");

  try {
    await sendMail({ subject: `Contacto web: ${sinSaltos(d.nombre)}`, text, replyTo: d.correo });
  } catch {
    return jsonResponse({ ok: false }, 502);
  }
  return jsonResponse({ ok: true });
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const OPTIONS = methodNotAllowed;
