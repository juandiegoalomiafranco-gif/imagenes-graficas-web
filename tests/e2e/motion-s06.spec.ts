import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/aboutprocess";

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-s06]").waitFor({ state: "attached" });
  await page.waitForTimeout(400);
}

const scrollA = (page: Page, y: number) => page.evaluate((v) => window.scrollTo(0, v), y);
const topAbs = (page: Page, sel: string) =>
  page.locator(sel).evaluate((n) => n.getBoundingClientRect().top + window.scrollY);
const ty = (page: Page, sel: string) =>
  page.locator(sel).evaluate((n) => {
    const t = getComputedStyle(n).transform;
    return t === "none" ? 0 : new DOMMatrix(t).m42;
  });
const ancho = (page: Page) => page.viewportSize()!.width;

test.describe("s06 discos (≥720)", () => {
  test("A21: el disco 4 va de −480 a 0 y el disco 1 de 0 a +46 en 300 px", async ({ page }) => {
    test.skip(ancho(page) < 720, "solo ≥720");
    await listo(page);
    const vh = page.viewportSize()!.height;
    const col = await topAbs(page, "[data-s06-discs]");
    // Antes del rango: el top de la columna está por debajo del 50 % del viewport.
    await scrollA(page, col - vh * 0.5 - 200);
    await page.waitForTimeout(1500);
    expect(Math.abs((await ty(page, '[data-disc="4"]')) + 480)).toBeLessThanOrEqual(10);
    expect(Math.abs(await ty(page, '[data-disc="1"]'))).toBeLessThanOrEqual(5);
    // A mitad del rango el disco 4 va por la mitad.
    await scrollA(page, col - vh * 0.5 + 150);
    await page.waitForTimeout(1500);
    expect(Math.abs((await ty(page, '[data-disc="4"]')) + 240)).toBeLessThanOrEqual(15);
    // Después del rango.
    await scrollA(page, col - vh * 0.5 + 400);
    await page.waitForTimeout(1500);
    expect(Math.abs(await ty(page, '[data-disc="4"]'))).toBeLessThanOrEqual(10);
    expect(Math.abs((await ty(page, '[data-disc="1"]')) - 46)).toBeLessThanOrEqual(5);
  });

  test("A22: el disco activo pasa de gris a color", async ({ page }) => {
    test.skip(ancho(page) < 720, "solo ≥720");
    await listo(page);
    const vh = page.viewportSize()!.height;
    const step1 = await topAbs(page, '[data-step="01"]');
    const filtro = (n: string) => page.locator(`[data-disc="${n}"]`).evaluate((e) => getComputedStyle(e).filter);
    await scrollA(page, step1 - vh * 0.5 - 100);
    await page.waitForTimeout(1200);
    expect(await filtro("1")).toBe("grayscale(1)");
    await scrollA(page, step1 - vh * 0.5 + 50);
    await expect.poll(() => filtro("1"), { timeout: 4000 }).toMatch(/grayscale\((0|0\.0\d*)\)|none/);
    expect(await filtro("4")).toBe("grayscale(1)");
  });

  test("los 4 pasos tienen texto visible", async ({ page }) => {
    test.skip(ancho(page) < 720, "solo ≥720");
    await listo(page);
    await expect(page.locator("[data-s06-grid] .s06-step__title")).toHaveCount(4);
    const textos = await page.locator("[data-s06-grid] .s06-step__title").allTextContents();
    expect(textos.every((t) => t.trim().length > 3)).toBe(true);
  });
});

test.describe("s06 pestañas (<720)", () => {
  test("A23: la pestaña activa pasa de 01 a 04 al recorrer el bloque", async ({ page }) => {
    test.skip(ancho(page) >= 720, "solo phone");
    await listo(page);
    const wrap = page.locator("[data-s06-phone]");
    const h = await wrap.evaluate((n) => n.getBoundingClientRect().height);
    const vh = page.viewportSize()!.height;
    expect(Math.abs(h - 3.2 * vh)).toBeLessThanOrEqual(2);
    const top = await topAbs(page, "[data-s06-phone]");
    const span = h - vh;
    await scrollA(page, top - 70 + 10);
    await expect(wrap).toHaveAttribute("data-active-step", "01");
    const sticky = await page.locator(".s06-sticky").evaluate((n) => getComputedStyle(n).position + "/" + getComputedStyle(n).top);
    expect(sticky).toBe("sticky/70px");
    await expect(page.locator('[data-s06-tab="01"]')).toHaveAttribute("aria-current", "step");
    await scrollA(page, top - 70 + span * 0.4);
    await expect(wrap).toHaveAttribute("data-active-step", "02");
    await scrollA(page, top - 70 + span * 0.65);
    await expect(wrap).toHaveAttribute("data-active-step", "03");
    await scrollA(page, top - 70 + span - 5);
    await expect(wrap).toHaveAttribute("data-active-step", "04");
    await expect(page.locator('[data-s06-tab="04"]')).toHaveAttribute("aria-current", "step");
    await expect(page.locator('[data-s06-panel="04"] .s06-step__title')).toBeVisible();
    await expect(page.locator('[data-s06-panel="01"] .s06-step__title')).toBeHidden();
  });
});

test.describe("s06 con movimiento reducido", () => {
  test.use({ reducedMotion: "reduce" });

  test("todo el texto de los 4 pasos es visible y los discos están en su posición final", async ({ page }) => {
    await listo(page);
    const w = ancho(page);
    const titulos = page.locator(w >= 720 ? "[data-s06-grid] .s06-step__title" : ".s06-panel .s06-step__title");
    await expect(titulos).toHaveCount(4);
    const cuerpos = page.locator(w >= 720 ? "[data-s06-grid] .s06-step__body" : ".s06-panel .s06-step__body");
    for (let i = 0; i < 4; i++) {
      await titulos.nth(i).scrollIntoViewIfNeeded();
      await expect(titulos.nth(i)).toBeVisible();
      await expect(cuerpos.nth(i)).toBeVisible();
      // D13: el título hace solo fundido de opacidad (sin x) al entrar.
      await expect
        .poll(() => titulos.nth(i).evaluate((n) => Number(getComputedStyle(n).opacity)), { timeout: 4000 })
        .toBe(1);
      expect(await titulos.nth(i).evaluate((n) => getComputedStyle(n).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
    }
    if (w >= 720) {
      await page.locator("[data-s06-discs]").scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      expect(Math.abs(await ty(page, '[data-disc="4"]'))).toBeLessThanOrEqual(10);
      expect(Math.abs((await ty(page, '[data-disc="1"]')) - 46)).toBeLessThanOrEqual(5);
    }
  });
});
