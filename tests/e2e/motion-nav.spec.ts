import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/layout";

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-nav]").waitFor({ state: "attached" });
  // Espera a que termine la entrada A01 (marca data-entered).
  await page.locator("[data-nav-enter][data-entered]").waitFor({ state: "attached", timeout: 8000 });
}

const scrollA = (page: Page, y: number) => page.evaluate((v) => window.scrollTo(0, v), y);
const tyDe = (page: Page) =>
  page.locator("[data-nav]").evaluate((n) => {
    const t = getComputedStyle(n).transform;
    return t === "none" ? 0 : new DOMMatrix(t).m42;
  });
const colorDe = (page: Page, v: string) =>
  page.evaluate((c) => {
    const p = document.createElement("span");
    p.style.color = c;
    document.body.append(p);
    const out = getComputedStyle(p).color;
    p.remove();
    return out;
  }, v);

test.describe("navbar", () => {
  test("desktop: sigue visible tras bajar 2000px y los enlaces cambian según la sección", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1200, "solo ≥1200");
    await listo(page);
    const link = page.locator("[data-nav-link]").first();
    const claro = await colorDe(page, "var(--color-on-ink)");
    const oscuro = await colorDe(page, "var(--color-ink)");
    await expect.poll(() => link.evaluate((n) => getComputedStyle(n).color)).toBe(claro);
    await scrollA(page, 2000); // sección light
    await expect.poll(() => link.evaluate((n) => getComputedStyle(n).color), { timeout: 4000 }).toBe(oscuro);
    expect(await tyDe(page)).toBe(0);
    await expect(page.locator("[data-nav]")).toBeInViewport();
    await scrollA(page, 3500); // sección dark
    await expect.poll(() => link.evaluate((n) => getComputedStyle(n).color), { timeout: 4000 }).toBe(claro);
    expect(await tyDe(page)).toBe(0);
  });

  test("desktop: píldora de vidrio con 4 enlaces y CTA a /contacto", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1200, "solo ≥1200");
    await listo(page);
    await expect(page.locator("[data-nav-link]")).toHaveText(["Nosotros", "Soluciones", "Casos de éxito", "Blog"]);
    const cta = page.locator("[data-nav] a[data-pill]");
    await expect(cta).toHaveAttribute("href", "/contacto");
    expect((await cta.boundingBox())!.height).toBe(42);
  });

  test("tablet/phone: se oculta al bajar 300px y reaparece al subir 100px", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1200, "solo <1200");
    await listo(page);
    expect(await tyDe(page)).toBe(0);
    await scrollA(page, 300);
    await expect.poll(() => tyDe(page), { timeout: 4000 }).toBeLessThan(0);
    await scrollA(page, 200);
    await expect.poll(() => tyDe(page), { timeout: 4000 }).toBe(0);
  });

  test("tablet/phone: el nav oculto reaparece al recibir foco por teclado", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1200, "solo <1200");
    await listo(page);
    await scrollA(page, 600);
    await expect.poll(() => tyDe(page), { timeout: 4000 }).toBeLessThan(0);
    await page.locator("[data-menu-button]").focus();
    await expect.poll(() => tyDe(page), { timeout: 4000 }).toBe(0);
  });

  test("menú móvil: abre a 100vh con fondo ink-bg, Esc cierra y devuelve el foco al botón", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1200, "solo <1200");
    await listo(page);
    const boton = page.locator("[data-menu-button]");
    const menu = page.locator("#menu-movil");
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    const vh = page.viewportSize()!.height;
    const inkBg = await colorDe(page, "var(--color-ink-bg)");
    await expect.poll(async () => (await menu.boundingBox())?.height, { timeout: 4000 }).toBe(vh);
    await expect.poll(() => menu.evaluate((n) => getComputedStyle(n).backgroundColor), { timeout: 4000 }).toBe(inkBg);
    await expect(menu.locator("a")).toHaveText(["Nosotros", "Soluciones", "Casos de éxito", "Blog", "Contáctenos"]);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(boton).toBeFocused();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
  });

  test("menú móvil: el foco queda atrapado y el scroll bloqueado mientras está abierto", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1200, "solo <1200");
    await listo(page);
    await page.locator("[data-menu-button]").click();
    await expect(page.locator("#menu-movil")).toBeVisible();
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press("Tab");
      const dentro = await page.evaluate(
        () => !!document.activeElement?.closest("#menu-movil, [data-menu-button]"),
      );
      expect(dentro).toBe(true);
    }
    await page.mouse.move(100, 400);
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("el enlace «Saltar al contenido» es el primer foco y apunta a main#contenido", async ({ page }) => {
    await listo(page);
    await page.keyboard.press("Tab");
    const a = page.locator("[data-skip-link]");
    await expect(a).toBeFocused();
    await expect(a).toHaveText("Saltar al contenido");
    await expect(a).toHaveAttribute("href", "#contenido");
    await expect(page.locator("main#contenido")).toHaveCount(1);
  });
});
