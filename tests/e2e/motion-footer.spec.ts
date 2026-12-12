import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/layout";

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("footer[data-footer]").waitFor({ state: "attached" });
  await page.waitForTimeout(300);
}
const alFinal = async (page: Page) => {
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(800);
};

test.describe("footer revelado", () => {
  test("position: fixed en ≥720 y static en phone", async ({ page }) => {
    await listo(page);
    const w = page.viewportSize()!.width;
    const pos = await page.locator("footer[data-footer]").evaluate((n) => getComputedStyle(n).position);
    expect(pos).toBe(w >= 720 ? "fixed" : "static");
  });

  test("≥720: espaciador de 100vh al final y el titular queda dentro del viewport al final", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 720, "solo ≥720");
    await listo(page);
    const vh = page.viewportSize()!.height;
    const esp = page.locator("[data-footer-spacer]");
    expect((await esp.evaluate((n) => n.getBoundingClientRect().height))).toBe(vh);
    await alFinal(page);
    const t = page.locator("[data-footer-headline]");
    await expect(t).toBeInViewport({ ratio: 1 });
    const ty = await page.locator("[data-footer-content]").evaluate((n) => {
      const m = getComputedStyle(n).transform;
      return m === "none" ? 0 : new DOMMatrix(m).m42;
    });
    expect(Math.abs(ty)).toBeLessThan(1);
  });

  test("≥720: antes del final el footer está tapado y desplazado (y>0 al comenzar el rango)", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 720, "solo ≥720");
    await listo(page);
    const vh = page.viewportSize()!.height;
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    await page.evaluate((y) => window.scrollTo(0, y), max - 1.3 * vh - 50);
    await page.waitForTimeout(600);
    const ty = () =>
      page.locator("[data-footer-content]").evaluate((n) => {
        const m = getComputedStyle(n).transform;
        return m === "none" ? 0 : new DOMMatrix(m).m42;
      });
    expect(await ty()).toBeGreaterThan(120);
    await page.evaluate((y) => window.scrollTo(0, y), max - 0.9 * vh);
    await page.waitForTimeout(600);
    const mid = await ty();
    expect(mid).toBeGreaterThan(20);
    expect(mid).toBeLessThan(110);
  });

  test("teclado: tabular al primer enlace del footer lo deja en el viewport", async ({ page }) => {
    await listo(page);
    await page.locator("[data-lab-last]").focus();
    await page.keyboard.press("Tab");
    await expect(page.locator("footer[data-footer] :focus")).toHaveCount(1);
    await page.waitForTimeout(800);
    await expect(page.locator("footer[data-footer] :focus")).toBeInViewport({ ratio: 1 });
  });

  test("estructura: columnas, redes y newsletter", async ({ page }) => {
    await listo(page);
    const f = page.locator("footer[data-footer]");
    await expect(f.locator("[data-footer-headline]")).toHaveText("La Fábrica de las Grandes Ideas");
    for (const red of ["Instagram", "Facebook", "Pinterest", "YouTube"]) {
      await expect(f.locator(`a[aria-label^="${red}"]`)).toHaveCount(1);
    }
    await expect(f.locator('a[href^="tel:"]').first()).toBeAttached();
    await expect(f.locator('form[data-newsletter] input[type="email"]')).toBeAttached();
    expect(await f.locator("text=/WhatsApp/i").count()).toBe(0);
  });

  test("newsletter: correo inválido muestra el error y envío válido muestra éxito", async ({ page }) => {
    await listo(page);
    let cuerpo: unknown = null;
    await page.route("**/api/newsletter", async (r) => {
      cuerpo = r.request().postDataJSON();
      await r.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    const f = page.locator("footer[data-footer]");
    const input = f.locator('form[data-newsletter] input[type="email"]');
    const submit = f.locator("form[data-newsletter] button[type=submit]");
    await input.evaluate((n) => n.scrollIntoView());
    await alFinal(page);
    await input.fill("sin-arroba");
    await submit.click();
    await expect(f.locator("[data-newsletter-status]")).toContainText("Revise el correo");
    await input.fill("a@b.co");
    await submit.click();
    await expect(f.locator("[data-newsletter-status]")).toContainText("Listo", { timeout: 4000 });
    expect(cuerpo).toMatchObject({ correo: "a@b.co", website: "" });
  });

  test("newsletter: 503 not_configured muestra el correo de mercadeo", async ({ page }) => {
    await listo(page);
    await page.route("**/api/newsletter", (r) =>
      r.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ ok: false, reason: "not_configured" }) }),
    );
    await alFinal(page);
    const f = page.locator("footer[data-footer]");
    await f.locator('form[data-newsletter] input[type="email"]').fill("a@b.co");
    await f.locator("form[data-newsletter] button[type=submit]").click();
    await expect(f.locator('[data-newsletter-status] a[href^="mailto:mercadeo@"]')).toBeVisible({ timeout: 4000 });
  });
});
