import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/contact";

// La primera carga del servidor de desarrollo compila el laboratorio y puede tardar.
test.setTimeout(60_000);

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  // El formulario está hidratado cuando desactiva la validación nativa.
  await page.waitForFunction(() => document.querySelector("form.cform")?.hasAttribute("novalidate"));
}

async function rellenar(page: Page, over: Partial<Record<string, string>> = {}) {
  const d = { nombre: "Ana Pérez", correo: "ana@empresa.co", telefono: "+57 318 363 7106", mensaje: "Necesito 500 pendones", ...over };
  await page.getByLabel("Nombre", { exact: false }).first().fill(d.nombre);
  await page.locator("#cf-correo").fill(d.correo);
  await page.locator("#cf-telefono").fill(d.telefono);
  await page.locator("#cf-mensaje").fill(d.mensaje);
}
const enviar = (page: Page) => page.getByRole("button", { name: /Enviar mensaje|Enviando/ });

test.describe("formulario de contacto", () => {
  test("campos vacíos: errores asociados por aria-describedby y foco al primer inválido", async ({ page }) => {
    await listo(page);
    await enviar(page).click();
    const nombre = page.locator("#cf-nombre");
    await expect(nombre).toBeFocused();
    for (const k of ["nombre", "correo", "telefono", "autorizaDatos"]) {
      const c = page.locator(`#cf-${k}`);
      await expect(c).toHaveAttribute("aria-invalid", "true");
      const ids = (await c.getAttribute("aria-describedby"))!.split(" ");
      expect(ids).toContain(`cf-${k}-error`);
      await expect(page.locator(`#cf-${k}-error`)).toBeVisible();
      await expect(page.locator(`#cf-${k}-error`)).not.toBeEmpty();
    }
    // La región de estado resume cuántos campos fallan.
    const estado = page.locator('[data-contact-form] [role="status"][aria-live="polite"]');
    await expect(estado).toContainText("4 campos");
  });

  test("el foco va al primer campo inválido que no es el primero", async ({ page }) => {
    await listo(page);
    await rellenar(page, { correo: "ana@" });
    await enviar(page).click();
    await expect(page.locator("#cf-correo")).toBeFocused();
    await expect(page.locator("#cf-nombre")).not.toHaveAttribute("aria-invalid", "true");
  });

  test("teléfono con formato internacional válido; texto inválido", async ({ page }) => {
    await listo(page);
    await page.route("**/api/contacto", (r) => r.fulfill({ status: 200, json: { ok: true } }));
    await rellenar(page, { telefono: "abc" });
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).click();
    await expect(page.locator("#cf-telefono")).toBeFocused();
    await page.locator("#cf-telefono").fill("+1 (305) 264-3417");
    await enviar(page).click();
    await expect(page.getByText("Mensaje enviado")).toBeVisible();
  });

  test("red caída: mensaje de fallo y datos conservados", async ({ page }) => {
    await listo(page);
    await page.route("**/api/contacto", (r) => r.abort("failed"));
    await rellenar(page);
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).click();
    await expect(page.getByText("No pudimos enviar su mensaje")).toBeVisible();
    await expect(page.locator("#cf-nombre")).toHaveValue("Ana Pérez");
    await expect(page.locator("#cf-correo")).toHaveValue("ana@empresa.co");
    await expect(page.locator("#cf-mensaje")).toHaveValue("Necesito 500 pendones");
    await expect(page.locator("#cf-autorizaDatos")).toBeChecked();
  });

  test("doble clic en Enviar dispara una sola petición", async ({ page }) => {
    await listo(page);
    let n = 0;
    await page.route("**/api/contacto", async (r) => {
      n++;
      await new Promise((ok) => setTimeout(ok, 400));
      await r.fulfill({ status: 200, json: { ok: true } });
    });
    await rellenar(page);
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).dblclick();
    await expect(page.getByText("Mensaje enviado")).toBeVisible();
    expect(n).toBe(1);
  });

  test("503: ofrece el enlace mailto con los datos y no pierde lo escrito", async ({ page }) => {
    await listo(page);
    await page.route("**/api/contacto", (r) => r.fulfill({ status: 503, json: { ok: false, reason: "not_configured" } }));
    await rellenar(page);
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).click();
    const mail = page.getByRole("link", { name: "Escribir por correo" });
    await expect(mail).toBeVisible();
    const href = (await mail.getAttribute("href"))!;
    expect(href.startsWith("mailto:mercadeo@imagenesgraficas.com?")).toBe(true);
    const body = new URLSearchParams(href.split("?")[1]).get("body")!;
    expect(body).toContain("Ana Pérez");
    expect(body).toContain("ana@empresa.co");
    expect(body).toContain("Necesito 500 pendones");
    await expect(page.locator("#cf-nombre")).toHaveValue("Ana Pérez");
  });

  test("el cuerpo enviado lleva el campo trampa vacío y la autorización", async ({ page }) => {
    await listo(page);
    let body: Record<string, unknown> = {};
    await page.route("**/api/contacto", async (r) => {
      body = r.request().postDataJSON();
      await r.fulfill({ status: 200, json: { ok: true } });
    });
    await rellenar(page);
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).click();
    await expect(page.getByText("Mensaje enviado")).toBeVisible();
    expect(body.website).toBe("");
    expect(body.autorizaDatos).toBe(true);
    expect(body.correo).toBe("ana@empresa.co");
  });

  test("400 del servidor: muestra los errores y enfoca el campo", async ({ page }) => {
    await listo(page);
    await page.route("**/api/contacto", (r) => r.fulfill({ status: 400, json: { errors: { correo: "Revise el correo: le falta la @ o el dominio." } } }));
    await rellenar(page);
    await page.locator("#cf-autorizaDatos").check();
    await enviar(page).click();
    await expect(page.locator("#cf-correo")).toBeFocused();
    await expect(page.locator("#cf-correo-error")).toBeVisible();
  });

  test("el campo trampa no es accesible ni visible", async ({ page }) => {
    await listo(page);
    const trampa = page.locator("#cf-website");
    expect(await trampa.evaluate((n) => n.closest("[aria-hidden='true']") !== null)).toBe(true);
    expect(await trampa.getAttribute("tabindex")).toBe("-1");
  });
});

test.describe("tarjetas de contacto (P11)", () => {
  test("4 tarjetas con teléfono, Cómo llegar sin API key y datos de Escríbanos", async ({ page }) => {
    await page.goto(RUTA);
    const tarjetas = page.locator(".ccard");
    await expect(tarjetas).toHaveCount(4);
    for (const ciudad of ["cali", "bogotá", "miami"]) {
      const t = page.locator(`[data-card="${ciudad}"]`);
      await expect(t.locator('a[href^="tel:"]')).toHaveCount(1);
      const href = (await t.getByRole("link", { name: /Cómo llegar/ }).getAttribute("href"))!;
      expect(href.startsWith("https://www.google.com/maps/search/?api=1&query=")).toBe(true);
      expect(href).not.toMatch(/key=/i);
    }
    const esc = page.locator('[data-card="escribanos"]');
    await expect(esc.locator('a[href^="mailto:mercadeo@"]')).toHaveCount(1);
    await expect(esc.locator('a[href^="https://wa.me/"]')).toHaveCount(1);
    await expect(esc.locator('a[href^="tel:"]')).toHaveCount(1);
  });

  test("distribución: 4 / 2×2 / 1 columna según el viewport", async ({ page }) => {
    await page.goto(RUTA);
    await expect(page.locator(".ccard")).toHaveCount(4);
    const w = page.viewportSize()!.width;
    const xs = await page.locator(".ccard").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
    const columnas = new Set(xs).size;
    expect(columnas).toBe(w >= 1200 ? 4 : w >= 720 ? 2 : 1);
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(sobra).toBe(false);
  });
});
