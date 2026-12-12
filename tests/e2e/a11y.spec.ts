import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { rutasPrerender } from "../../app/content/rutas";

async function listo(page: Page, ruta: string) {
  await page.goto(ruta);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-nav-enter][data-entered]").waitFor({ state: "attached", timeout: 8000 });
}

/** Recorre la página entera para que lo revelado por scroll quede en su estado final. */
async function recorrer(page: Page) {
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  const paso = Math.round((page.viewportSize()?.height ?? 800) * 0.7);
  for (let y = 0; y <= alto; y += paso) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
}

test.describe("axe WCAG 2.2 AA", () => {
  for (const ruta of rutasPrerender) {
    test(`sin violaciones serias en ${ruta}`, async ({ page }) => {
      test.setTimeout(60_000);
      await listo(page, ruta);
      await recorrer(page);
      // Los reveals con repetición (eyebrow) vuelven a su estado inicial al salir del viewport; se audita su estado final.
      await page.addStyleTag({ content: "[data-reveal]{opacity:1!important;transform:none!important}" });
      await page.waitForTimeout(300);
      const r = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const graves = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      const resumen = graves.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(resumen).toEqual([]);
    });
  }
});

test.describe("teclado", () => {
  test("el foco con Tab es visible (≥2px)", async ({ page }) => {
    await listo(page, "/");
    for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
    const r = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      const ow = parseFloat(cs.outlineWidth) || 0;
      const outline = cs.outlineStyle !== "none" && ow >= 2;
      const sombra = cs.boxShadow !== "none" && /\d+px/.test(cs.boxShadow) && cs.boxShadow.split(/\s+/).some((t) => parseFloat(t) >= 2);
      return { tag: el.tagName, outline, sombra };
    });
    expect(r.tag).not.toBe("BODY");
    expect(r.outline || r.sombra).toBe(true);
  });

  test("tabular hasta un enlace del footer lo deja dentro del viewport", async ({ page }) => {
    await listo(page, "/");
    const objetivo = page.locator("footer a[href='/blog']").first();
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press("Tab");
      if (await objetivo.evaluate((n) => n === document.activeElement)) break;
    }
    expect(await objetivo.evaluate((n) => n === document.activeElement)).toBe(true);
    await page.waitForTimeout(600);
    const caja = await objetivo.boundingBox();
    const vh = page.viewportSize()!.height;
    expect(caja).not.toBeNull();
    expect(caja!.y).toBeGreaterThanOrEqual(0);
    expect(caja!.y + caja!.height).toBeLessThanOrEqual(vh + 1);
  });

  test("en <1200 el nav oculto reaparece al recibir foco", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1200, "solo tablet y phone");
    await listo(page, "/");
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo(0, 1800));
    await expect(page.locator("[data-nav]")).toHaveAttribute("data-hidden", "true");
    await page.locator("[data-menu-button]").focus();
    await expect(page.locator("[data-nav]")).toHaveAttribute("data-hidden", "false");
    await expect(page.locator("[data-nav]")).toBeInViewport();
  });
});
