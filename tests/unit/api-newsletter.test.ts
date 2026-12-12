import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMail = vi.fn();
vi.mock("../../app/lib/mailer.js", async (orig) => ({
  ...(await orig<typeof import("../../app/lib/mailer.js")>()),
  sendMail: (...a: unknown[]) => sendMail(...a),
}));

import { GET, POST } from "../../api/newsletter";
import { microcopy } from "../../app/content/microcopy";

const req = (body: unknown, init: RequestInit = {}) =>
  new Request("http://localhost/api/newsletter", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
    ...init,
  });

beforeEach(() => {
  sendMail.mockReset();
  sendMail.mockResolvedValue(undefined);
  vi.stubEnv("MAIL_API_KEY", "key");
  vi.stubEnv("MAIL_TO", "destino@ig.co");
});
afterEach(() => vi.unstubAllEnvs());

describe("POST /api/newsletter", () => {
  it("200 y envía el aviso de suscripción", async () => {
    const res = await POST(req({ correo: "ana@empresa.co" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail.mock.calls[0][0].text).toContain("ana@empresa.co");
  });

  it("400 con correo inválido y mensaje de microcopy", async () => {
    const res = await POST(req({ correo: "ana@" }));
    expect(res.status).toBe(400);
    expect((await res.json()).errors.correo).toBe(microcopy.newsletter.errorCorreo);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("400 con JSON inválido", async () => {
    expect((await POST(req("{x"))).status).toBe(400);
  });

  it("202 sin enviar si website llega lleno", async () => {
    const res = await POST(req({ correo: "ana@empresa.co", website: "x" }));
    expect(res.status).toBe(202);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("502 sin detalles si falla el proveedor", async () => {
    sendMail.mockRejectedValue(new Error("detalle interno"));
    const res = await POST(req({ correo: "ana@empresa.co" }));
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain("detalle");
  });

  it("503 not_configured si faltan las variables", async () => {
    vi.stubEnv("MAIL_TO", "");
    const res = await POST(req({ correo: "ana@empresa.co" }));
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, reason: "not_configured" });
  });

  it("413 si el cuerpo es grande", async () => {
    expect((await POST(req({ correo: "ana@empresa.co", x: "a".repeat(5000) }))).status).toBe(413);
  });

  it("415 si el Content-Type no es application/json", async () => {
    const res = await POST(new Request("http://localhost/api/newsletter", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ correo: "ana@empresa.co" }) }));
    expect(res.status).toBe(415);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("405 en otros métodos", async () => {
    const res = await GET(new Request("http://localhost/api/newsletter"));
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toBe("POST");
  });
});
