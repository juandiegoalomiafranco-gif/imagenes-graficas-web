import { expect, test, type Page } from "@playwright/test";

const medir = (page: Page) =>
  page.evaluate(() => {
    const track = document.querySelector("[data-marquee-track]") as HTMLElement;
    const half = track.querySelector("[data-marquee-half]") as HTMLElement;
    const win = track.parentElement as HTMLElement;
    const r = track.getBoundingClientRect();
    const w = win.getBoundingClientRect();
    const m = new DOMMatrix(getComputedStyle(track).transform);
    return { t: performance.now(), x: m.m41, left: r.left, right: r.right, wl: w.left, wr: w.right, half: half.offsetWidth, vw: innerWidth };
  });

for (const width of [1920, 390]) {
  test.describe(`marquee a ${width}`, () => {
    test.use({ viewport: { width, height: 900 } });

    test("la pista siempre cubre la ventana y avanza a 50±3 px/s", async ({ page }) => {
      test.setTimeout(60000);
      await page.goto("/_lab/valuecards");
      await page.waitForFunction(() => document.documentElement.classList.contains("js"));
      await page.locator("[data-marquee-track]").evaluate((n) => n.scrollIntoView({ block: "center" }));
      const muestras = [];
      for (let i = 0; i < 4; i++) {
        muestras.push(await medir(page));
        if (i < 3) await page.waitForTimeout(3300);
      }
      for (const m of muestras) {
        expect(m.left).toBeLessThanOrEqual(m.wl + 0.5);
        expect(m.right).toBeGreaterThanOrEqual(m.wr - 0.5);
        expect(m.half).toBeGreaterThanOrEqual(m.vw); // cada mitad ≥ viewport → pista ≥ 2 × viewport
      }
      const a = muestras[0];
      const z = muestras[3];
      let d = a.x - z.x;
      if (d < 0) d += a.half;
      const v = d / ((z.t - a.t) / 1000);
      expect(v).toBeGreaterThan(47);
      expect(v).toBeLessThan(53);
    });

    test("no se pausa con hover", async ({ page }) => {
      await page.goto("/_lab/valuecards");
      await page.waitForFunction(() => document.documentElement.classList.contains("js"));
      const track = page.locator("[data-marquee-track]");
      await track.evaluate((n) => n.scrollIntoView({ block: "center" }));
      const w = (await track.locator("xpath=..").boundingBox())!;
      await page.mouse.move(w.x + w.width / 2, w.y + w.height / 2);
      const a = await medir(page);
      await page.waitForTimeout(1000);
      const b = await medir(page);
      expect(Math.abs(b.x - a.x)).toBeGreaterThan(30);
    });

    test("reduced motion: estático y legible", async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", baseURL });
      const page = await ctx.newPage();
      await page.goto("/_lab/valuecards");
      await page.waitForFunction(() => document.documentElement.classList.contains("js"));
      const track = page.locator("[data-marquee-track]");
      await track.evaluate((n) => n.scrollIntoView({ block: "center" }));
      const a = await medir(page);
      await page.waitForTimeout(500);
      const b = await medir(page);
      expect(b.x).toBe(a.x);
      await expect(page.locator(".marquee__half:not([aria-hidden]) li:not([aria-hidden])").first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await ctx.close();
    });
  });
}
