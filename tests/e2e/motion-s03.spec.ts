import { expect, test } from "@playwright/test";

const RUTA = "/_lab/valuecards";
const op = (l: import("@playwright/test").Locator) => l.evaluate((n) => Number(getComputedStyle(n).opacity));

test.describe("S03 · A13", () => {
  test("el título pasa de opacidad ~0.5 a 1 al recorrer su rango", async ({ page }) => {
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    const t = page.locator('[data-lab="s03"] [data-value-title]').first();
    await t.waitFor({ state: "attached" });
    // Antes del rango: su borde superior está justo bajo el viewport.
    await t.evaluate((n) => window.scrollTo(0, n.getBoundingClientRect().top + scrollY - innerHeight - 40));
    await expect.poll(() => op(t), { timeout: 4000 }).toBeLessThan(0.56);
    expect(await op(t)).toBeGreaterThan(0.45);
    // Tras el rango: su borde inferior toca el borde inferior del viewport.
    await t.evaluate((n) => {
      const r = n.getBoundingClientRect();
      window.scrollTo(0, r.bottom + scrollY - innerHeight + 200);
    });
    await expect.poll(() => op(t), { timeout: 4000 }).toBeGreaterThan(0.98);
    await expect
      .poll(() => t.evaluate((n) => Math.abs(new DOMMatrix(getComputedStyle(n).transform).m42)), { timeout: 4000 })
      .toBeLessThan(1);
    // A mitad del rango el valor es intermedio.
    await t.evaluate((n) => {
      const r = n.getBoundingClientRect();
      window.scrollTo(0, r.top + scrollY - innerHeight + r.height / 2);
    });
    await expect.poll(async () => { const o = await op(t); return o > 0.6 && o < 0.9; }, { timeout: 4000 }).toBe(true);
  });

  test("el HTML inicial no oculta el texto (sin opacity:0 en línea)", async ({ page }) => {
    const res = await page.request.get(RUTA);
    expect(res.ok()).toBe(true);
    await page.goto(RUTA);
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll("[data-value-title]")].filter((n) => /opacity:\s*0(;|$)/.test(n.getAttribute("style") ?? "")).length,
    );
    expect(bad).toBe(0);
  });

  test("testimonios: título = cita y meta = cargo + empresa, omite lo pendiente", async ({ page }) => {
    await page.goto(RUTA);
    const cards = page.locator('[data-lab="testimonios"] [data-value-card]');
    await expect(cards).toHaveCount(4);
    await expect(cards.first().locator(".vc__meta")).toHaveText("Fundación Valle del Lili");
    // La empresa «Future» está pendiente: se omite el dato, no el testimonio.
    await expect(cards.nth(1).locator(".vc__meta")).toHaveText("Jefe de compras");
    await expect(cards.nth(2).locator(".vc__meta")).toHaveText("DirectorPostobón");
    await expect(page.locator('[data-lab="testimonios"]')).not.toContainText("Future");
  });

  test("reduced motion: Lenis activo, el título hace solo fundido (sin y) y llega a opacidad 1", async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await ctx.newPage();
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    const titles = page.locator("[data-value-title]");
    await titles.first().waitFor({ state: "attached" });
    const n = await titles.count();
    expect(n).toBeGreaterThan(0);
    await page.waitForFunction(() => document.documentElement.classList.contains("lenis"));
    for (let i = 0; i < n; i++) {
      await titles.nth(i).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect.poll(() => op(titles.nth(i)), { timeout: 4000 }).toBeGreaterThan(0.98);
      expect(await titles.nth(i).evaluate((e) => getComputedStyle(e).transform)).toBe("none");
    }
    await ctx.close();
  });
});
