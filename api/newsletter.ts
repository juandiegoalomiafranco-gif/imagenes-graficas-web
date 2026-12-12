import { validateEmail } from "../app/lib/contact-schema.js";
import { microcopy } from "../app/content/microcopy.js";
import { isMailConfigured, jsonResponse, methodNotAllowed, readJsonBody, sendMail } from "../app/lib/mailer.js";

const MAX_BYTES = 2 * 1024;

export async function POST(req: Request): Promise<Response> {
  const body = await readJsonBody(req, MAX_BYTES);
  if (!body.ok) return body.response;

  const v = (body.value && typeof body.value === "object" ? body.value : {}) as { correo?: unknown; website?: unknown };

  if (typeof v.website === "string" && v.website.trim() !== "") return jsonResponse({ ok: true }, 202);

  const correo = typeof v.correo === "string" ? v.correo.trim() : "";
  if (!validateEmail(correo)) return jsonResponse({ errors: { correo: microcopy.newsletter.errorCorreo } }, 400);

  if (!isMailConfigured()) return jsonResponse({ ok: false, reason: "not_configured" }, 503);

  try {
    await sendMail({
      subject: "Nueva suscripción al boletín",
      text: `Solicitud de suscripción al boletín del sitio web:\n\n${correo}`,
      replyTo: correo,
    });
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
