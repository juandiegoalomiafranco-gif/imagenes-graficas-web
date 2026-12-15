import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/patterns";

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator('[data-pattern="filter-grid"]').first().waitFor({ state: "attached" });
}

const ancho = (page: Page) => page.viewportSize()!.width;

test.describe("P08 · FilterGrid", () => {
  test("muestra 9 tarjetas, «Cargar más» suma 9 y se oculta al llegar al final", async ({ page }) => {
    await listo(page);
    const grid = page.locator('[data-lab="filter-synthetic"]');
    const tarjetas = grid.locator("[data-card]");
    const mas = grid.getByRole("button", { name: "Cargar más" });
    await expect(tarjetas).toHaveCount(9);
    await expect(grid.locator("[data-status]")).toHaveText("Mostrando 9 de 27");
    await mas.click();
    await expect(tarjetas).toHaveCount(18);
    await mas.click();
    await expect(tarjetas).toHaveCount(27);
    await expect(mas).toHaveCount(0);
    await expect(grid.locator("[data-status]")).toHaveText("Mostrando 27 de 27");
  });

  test("el contenido real arranca en 9 y las pestañas filtran", async ({ page }) => {
    await listo(page);
    const grid = page.locator('[data-lab="filter-real"]');
    const tarjetas = grid.locator("[data-card]");
    await expect(tarjetas.first()).toBeAttached();
    expect(await tarjetas.count()).toBeLessThanOrEqual(9);
    const pestanas = grid.locator("[data-tab]");
    expect(await pestanas.count()).toBeGreaterThan(2);
    await expect(pestanas.first()).toHaveAttribute("aria-pressed", "true");
    await pestanas.nth(1).click();
    await expect(pestanas.nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(pestanas.first()).toHaveAttribute("aria-pressed", "false");
    expect(await tarjetas.count()).toBeGreaterThan(0);
  });

  test("columnas: 3 en desktop y 1 en tablet y phone", async ({ page }) => {
    await listo(page);
    const cols = await page
      .locator('[data-lab="filter-synthetic"] .fgrid__grid')
      .evaluate((n) => getComputedStyle(n).gridTemplateColumns.split(" ").length);
    expect(cols).toBe(ancho(page) >= 1200 ? 3 : 1);
  });
});

test.describe("P09 · SideDrawer", () => {
  const abrir = async (page: Page) => {
    await listo(page);
    const trigger = page.locator("[data-drawer-trigger]");
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    return { trigger, dialog };
  };

  test("mide 576 px (312 en phone) y bloquea el scroll del fondo", async ({ page }) => {
    const { dialog } = await abrir(page);
    await expect.poll(async () => Math.round((await dialog.boundingBox())!.width)).toBe(ancho(page) < 720 ? 312 : 576);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe("hidden");
  });

  test("Esc cierra y devuelve el foco al disparador", async ({ page }) => {
    const { trigger, dialog } = await abrir(page);
    await expect(page.getByRole("button", { name: "Cerrar panel" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).not.toBe("hidden");
  });

  test("la X cierra y devuelve el foco", async ({ page }) => {
    const { trigger, dialog } = await abrir(page);
    await page.getByRole("button", { name: "Cerrar panel" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("clic fuera cierra y devuelve el foco", async ({ page }) => {
    const { trigger, dialog } = await abrir(page);
    await page.mouse.click(5, 300);
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("atrapa el foco con Tab y Mayús+Tab", async ({ page }) => {
    const { dialog } = await abrir(page);
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Tab");
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
  });
});

test.describe("P03 · StepAccordion", () => {
  const activo = (page: Page) =>
    page.locator('[data-pattern="step-accordion"] [data-step][data-active="true"]').getAttribute("data-step");

  test("avanza solo a los 8 s y un clic activa el paso", async ({ page }) => {
    await listo(page);
    const seccion = page.locator('[data-pattern="step-accordion"]');
    await seccion.scrollIntoViewIfNeeded();
    await expect(seccion.locator("[data-step]")).toHaveCount(4);
    expect(await activo(page)).toBe("0");
    await page.waitForTimeout(6500);
    expect(await activo(page)).toBe("0");
    await expect.poll(() => activo(page), { timeout: 5000 }).toBe("1");
    const cabeza = seccion.locator("[data-step='3'] button");
    await cabeza.click();
    await expect(cabeza).toHaveAttribute("aria-expanded", "true");
    expect(await activo(page)).toBe("3");
  });

  test("con movimiento reducido no avanza", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await listo(page);
    await page.locator('[data-pattern="step-accordion"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(9500);
    expect(await activo(page)).toBe("0");
  });

  test("desktop: la columna activa se expande y las demás se pliegan", async ({ page }) => {
    test.skip(ancho(page) < 1200, "solo ≥1200");
    await listo(page);
    const pasos = page.locator('[data-pattern="step-accordion"] [data-step]');
    await pasos.first().scrollIntoViewIfNeeded();
    const w = await pasos.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(w[0]).toBeGreaterThan(450);
    for (const p of w.slice(1)) expect(p).toBeLessThan(60);
    expect(await page.locator('[data-pattern="step-accordion"] .steps__list').evaluate((e) => Math.round(e.getBoundingClientRect().height))).toBe(440);
  });
});

test.describe("P07 · FaqAccordion", () => {
  test("ítems independientes con aria-expanded y región asociada", async ({ page }) => {
    await listo(page);
    const faq = page.locator('[data-pattern="faq-accordion"]');
    const botones = faq.locator("button[aria-expanded]");
    await expect(botones).toHaveCount(3);
    await expect(botones.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(botones.nth(1)).toHaveAttribute("aria-expanded", "false");
    await botones.nth(1).scrollIntoViewIfNeeded();
    await botones.nth(1).click();
    await expect(botones.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(botones.nth(0)).toHaveAttribute("aria-expanded", "true");
    const id = await botones.nth(1).getAttribute("aria-controls");
    await expect(page.locator(`[id="${id}"]`)).toHaveAttribute("role", "region");
    await expect(page.locator(`[id="${id}"] li, [id="${id}"] p`).first()).toBeVisible();
    await botones.nth(0).click();
    await expect(botones.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(botones.nth(1)).toHaveAttribute("aria-expanded", "true");
  });
});

test.describe("P12 · LegalLayout, medidas y tipografía", () => {
  test("columna de 620 px en desktop", async ({ page }) => {
    test.skip(ancho(page) < 1200, "solo ≥1200");
    await listo(page);
    const w = await page.locator(".legal__col").evaluate((n) => Math.round(n.getBoundingClientRect().width));
    expect(w).toBe(620);
  });

  test("todo texto de los patrones va a peso 400", async ({ page }) => {
    await listo(page);
    const malos = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll("[data-pattern] *").forEach((el) => {
        const own = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
        if (own && getComputedStyle(el).fontWeight !== "400") out.push(el.tagName + "." + (el as HTMLElement).className);
      });
      return out;
    });
    expect(malos).toEqual([]);
  });
});

test.describe("texto en el DOM y visible con movimiento reducido", () => {
  test("cada patrón tiene su texto y es visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await listo(page);
    for (const id of [
      "inner-hero", "split-header", "step-accordion", "photo-band", "faq-accordion", "filter-grid", "legal-layout",
    ]) {
      const seccion = page.locator(`[data-pattern="${id}"]`).first();
      const texto = (await seccion.textContent())?.trim() ?? "";
      expect(texto.length, id).toBeGreaterThan(20);
      const titulos = seccion.locator("h1, h2, h3").first();
      await titulos.scrollIntoViewIfNeeded();
      await expect(titulos, id).toBeVisible();
      // D13: fundido de opacidad al entrar, sin desplazamiento.
      await expect.poll(() => titulos.evaluate((n) => getComputedStyle(n).opacity), { timeout: 4000, message: id }).toBe("1");
      expect(await titulos.evaluate((n) => getComputedStyle(n).transform), id).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
    }
  });
});
