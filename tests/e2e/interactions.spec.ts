import { expect, test } from "@playwright/test";

const luminancia = (rgb: string) => {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

test.describe("interacciones y transiciones", () => {
  test("tras navegar de / a /nosotros el nav se recalcula sin hacer scroll", async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1200, "enlaces del nav visibles solo ≥1200");
    await page.goto("/");
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    await page.locator("[data-nav-enter][data-entered]").waitFor({ state: "attached", timeout: 8000 });
    await page.locator("[data-nav-link]", { hasText: "Nosotros" }).click();
    await page.waitForURL("**/nosotros");
    await expect(page.locator("[data-nav]")).toHaveAttribute("data-tone", "light", { timeout: 6000 });
    const tone = await page.locator("[data-nav]").getAttribute("data-tone");
    const fondo = await page.evaluate(() => {
      const x = Math.round(window.innerWidth / 2);
      const el = document.elementsFromPoint(x, 31).find((e) => !e.closest("[data-nav-root]") && e.closest("[data-surface]"));
      return el?.closest<HTMLElement>("[data-surface]")?.dataset.surface ?? "dark";
    });
    expect(tone).toBe(fondo === "light" ? "light" : "dark");
    const color = await page.locator("[data-nav-link]").first().evaluate((n) => getComputedStyle(n).color);
    // Texto claro solo sobre fondo oscuro y viceversa.
    expect(luminancia(color) > 0.5).toBe(fondo !== "light");
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("la View Transition de la página dura 800 ms lineal", async ({ page }) => {
    await page.goto("/");
    const regla = await page.evaluate(() => {
      for (const sh of Array.from(document.styleSheets)) {
        try {
          for (const r of Array.from(sh.cssRules)) {
            if (r.cssText.includes("view-transition-new(root)")) return r.cssText;
          }
        } catch {
          /* hoja de otro origen */
        }
      }
      return "";
    });
    expect(regla).toContain("0.8s");
    expect(regla).toContain("linear");
  });

  test(":active del pill vuelve al color base y la flecha a 0°", async ({ page }) => {
    await page.goto("/_lab/primitives");
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    const pill = page.locator("a[data-pill]:has(.pill__arrow), button[data-pill]:has(.pill__arrow)").first();
    await pill.scrollIntoViewIfNeeded();
    const label = pill.locator(".pill__label");
    const base = await label.evaluate((n) => getComputedStyle(n).backgroundColor);
    await pill.hover();
    await expect.poll(() => label.evaluate((n) => getComputedStyle(n).backgroundColor), { timeout: 3000 }).not.toBe(base);
    await page.mouse.down();
    await expect.poll(() => label.evaluate((n) => getComputedStyle(n).backgroundColor), { timeout: 3000 }).toBe(base);
    await expect
      .poll(() => pill.locator(".pill__arrow").evaluate((n) => getComputedStyle(n).rotate), { timeout: 3000 })
      .toMatch(/^(0deg|none)$/);
    await page.mouse.up();
  });
});
