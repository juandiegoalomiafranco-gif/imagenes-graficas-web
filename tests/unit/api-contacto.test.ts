import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMail = vi.fn();
vi.mock("../../app/lib/mailer.js", async (orig) => ({
  ...(await orig<typeof import("../../app/lib/mailer.js")>()),
  sendMail: (...a: unknown[]) => sendMail(...a),
}));

import { GET, POST } from "../../api/contacto";
const { sendMail: realSendMail } = await vi.importActual<typeof import("../../app/lib/mailer.js")>("../../app/lib/mailer.js");

const valido = {
  nombre: "Ana Pérez",
  correo: "ana@empresa.co",
  telefono: "+57 318 363 7106",
  autorizaDatos: true,
};
const req = (body: unknown, init: RequestInit = {}) =>
  new Request("http://localhost/api/contacto", {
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

describe("POST /api/contacto", () => {
  it("200 {ok:true} y envía el correo con replyTo", async () => {
    const res = await POST(req({ ...valido, mensaje: "Hola", linea: "agencia-btl" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledTimes(1);
    const msg = sendMail.mock.calls[0][0];
    expect(msg.replyTo).toBe("ana@empresa.co");
    expect(msg.text).toContain("Hola");
    expect(msg.text).toContain("agencia-btl");
  });

  it("400 {errors} con datos inválidos y no envía", async () => {
    const res = await POST(req({ ...valido, correo: "ana@" }));
    expect(res.status).toBe(400);
    const j = await res.json();
    expect(j.errors.correo).toBeTruthy();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("400 con JSON inválido", async () => {
    const res = await POST(req("{no es json"));
    expect(res.status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("202 sin enviar si el campo trampa llega lleno", async () => {
    const res = await POST(req({ ...valido, website: "http://spam.example" }));
    expect(res.status).toBe(202);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("502 sin detalles si falla el proveedor", async () => {
    sendMail.mockRejectedValue(new Error("secreto: api key rota ana@empresa.co"));
    const res = await POST(req(valido));
    expect(res.status).toBe(502);
    const txt = await res.text();
    expect(txt).not.toContain("secreto");
    expect(txt).not.toContain("ana@empresa.co");
  });

  it("503 not_configured si faltan las variables", async () => {
    for (const k of ["MAIL_API_KEY", "MAIL_TO"]) {
      vi.stubEnv("MAIL_API_KEY", "key");
      vi.stubEnv("MAIL_TO", "destino@ig.co");
      vi.stubEnv(k, "");
      const res = await POST(req(valido));
      expect(res.status).toBe(503);
      expect(await res.json()).toEqual({ ok: false, reason: "not_configured" });
    }
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("413 si el cuerpo supera 20 kB", async () => {
    const res = await POST(req({ ...valido, mensaje: "a".repeat(21_000) }));
    expect(res.status).toBe(413);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("413 por content-length declarado", async () => {
    const res = await POST(req(valido, { headers: { "content-type": "application/json", "content-length": "99999" } }));
    expect(res.status).toBe(413);
  });

  it("415 si el Content-Type no es application/json", async () => {
    const res = await POST(req(JSON.stringify(valido), { headers: { "content-type": "text/plain" } }));
    expect(res.status).toBe(415);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("400 si el teléfono es excesivamente largo", async () => {
    const res = await POST(req({ ...valido, telefono: "3" + " ".repeat(60) + "1234567" }));
    expect(res.status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("las respuestas son JSON, sin caché y sin detalles internos", async () => {
    const ok = await POST(req(valido));
    expect(ok.headers.get("content-type")).toMatch(/^application\/json/);
    expect(ok.headers.get("cache-control")).toBe("no-store");
    sendMail.mockRejectedValue(new Error("Resend 401 key=re_abcdefghij1234"));
    const mal = await POST(req(valido));
    expect(mal.headers.get("content-type")).toMatch(/^application\/json/);
    expect(await mal.text()).not.toMatch(/Resend|re_|key/i);
  });

  it("405 para GET y otros métodos, con Allow", async () => {
    const res = await GET(new Request("http://localhost/api/contacto"));
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toBe("POST");
    const mod = await import("../../api/contacto");
    for (const m of ["PUT", "DELETE", "PATCH"] as const) {
      const r = await (mod as any)[m](new Request("http://localhost/api/contacto", { method: m }));
      expect(r.status).toBe(405);
    }
  });

  it("no registra datos personales en los logs", async () => {
    const spies = (["log", "error", "warn", "info"] as const).map((k) => vi.spyOn(console, k).mockImplementation(() => {}));
    sendMail.mockRejectedValue(new Error("falló ana@empresa.co"));
    await POST(req(valido));
    const salida = JSON.stringify(spies.flatMap((s) => s.mock.calls));
    expect(salida).not.toContain("ana@empresa.co");
    expect(salida).not.toContain("Ana");
    spies.forEach((s) => s.mockRestore());
  });
});

describe("sendMail", () => {
  const msg = { subject: "Asunto", text: "Cuerpo", replyTo: "ana@empresa.co" };

  it("llama al proveedor con la clave en la cabecera y el destino de MAIL_TO", async () => {
    const f = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    await realSendMail(msg, { fetch: f as unknown as typeof fetch, env: { MAIL_API_KEY: "k", MAIL_TO: "a@x.co, b@x.co" } });
    expect(f).toHaveBeenCalledTimes(1);
    const [url, init] = f.mock.calls[0];
    expect(String(url)).toMatch(/^https:\/\//);
    expect(init.headers.authorization ?? init.headers.Authorization).toBe("Bearer k");
    const body = JSON.parse(init.body);
    expect(body.to).toEqual(["a@x.co", "b@x.co"]);
    expect(body.reply_to).toBe("ana@empresa.co");
    expect(body.subject).toBe("Asunto");
  });

  it("lanza si el proveedor responde con error (sin incluir la clave)", async () => {
    const f = vi.fn().mockResolvedValue(new Response("nope", { status: 500 }));
    await expect(
      realSendMail(msg, { fetch: f as unknown as typeof fetch, env: { MAIL_API_KEY: "k-secreta", MAIL_TO: "a@x.co" } }),
    ).rejects.toThrow(/500/);
    await expect(
      realSendMail(msg, { fetch: f as unknown as typeof fetch, env: { MAIL_API_KEY: "k-secreta", MAIL_TO: "a@x.co" } }),
    ).rejects.not.toThrow(/k-secreta/);
  });

  it("lanza si faltan las variables y no llama a la red", async () => {
    const f = vi.fn();
    await expect(realSendMail(msg, { fetch: f as unknown as typeof fetch, env: {} })).rejects.toThrow();
    expect(f).not.toHaveBeenCalled();
  });

  it("quita saltos de línea del asunto", async () => {
    const f = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    await realSendMail({ ...msg, subject: "A\r\nBcc: x@y.co" }, { fetch: f as unknown as typeof fetch, env: { MAIL_API_KEY: "k", MAIL_TO: "a@x.co" } });
    expect(JSON.parse(f.mock.calls[0][1].body).subject).not.toMatch(/[\r\n]/);
  });
});
