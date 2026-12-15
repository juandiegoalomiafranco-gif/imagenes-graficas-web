/**
 * Envío de correo por el proveedor (Resend, API HTTPS) y utilidades comunes de las
 * funciones de /api. Las credenciales solo se leen en el servidor: MAIL_API_KEY,
 * MAIL_TO y, opcional, MAIL_FROM. No se registra ningún dato personal.
 */

export type MailMessage = { subject: string; text: string; replyTo: string };
export type MailDeps = { fetch: typeof fetch; env: Record<string, string | undefined> };

const PROVEEDOR = "https://api.resend.com/emails";
const REMITENTE_POR_DEFECTO = "Sitio web <onboarding@resend.dev>";

const sinSaltos = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export function isMailConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(env.MAIL_API_KEY?.trim() && env.MAIL_TO?.trim());
}

export async function sendMail(
  msg: MailMessage,
  deps: MailDeps = { fetch: (...a) => fetch(...a), env: process.env },
): Promise<void> {
  const key = deps.env.MAIL_API_KEY?.trim();
  const to = (deps.env.MAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || to.length === 0) throw new Error("mail: not configured");

  const res = await deps.fetch(PROVEEDOR, {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: deps.env.MAIL_FROM?.trim() || REMITENTE_POR_DEFECTO,
      to,
      subject: sinSaltos(msg.subject),
      text: msg.text,
      reply_to: sinSaltos(msg.replyTo),
    }),
  });
  // Solo el código de estado: el cuerpo del proveedor puede repetir datos del mensaje.
  if (!res.ok) throw new Error(`mail: provider responded ${res.status}`);
}

/* ---------- Utilidades de las funciones de /api ---------- */

export const jsonResponse = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

export const methodNotAllowed = (_req?: Request) => jsonResponse({ ok: false }, 405, { allow: "POST" });

/** Lee un JSON de hasta `maxBytes`. Devuelve la respuesta de error lista si no se puede. */
export async function readJsonBody(
  req: Request,
  maxBytes: number,
): Promise<{ ok: true; value: unknown } | { ok: false; response: Response }> {
  const tipo = (req.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (tipo !== "application/json") return { ok: false, response: jsonResponse({ ok: false }, 415) };
  const declarado = Number(req.headers.get("content-length"));
  if (Number.isFinite(declarado) && declarado > maxBytes) {
    return { ok: false, response: jsonResponse({ ok: false }, 413) };
  }
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { ok: false, response: jsonResponse({ ok: false }, 400) };
  }
  if (new TextEncoder().encode(raw).length > maxBytes) {
    return { ok: false, response: jsonResponse({ ok: false }, 413) };
  }
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return { ok: false, response: jsonResponse({ ok: false }, 400) };
  }
}
