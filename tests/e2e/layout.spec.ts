import { expect, test } from "@playwright/test";

const RUTA = "/_lab/primitives";

test.describe("primitivas de layout", () => {
  test("rieles de 1px en x=16/1423 (≥720) y x=8/381 (phone)", async ({ page }, info) => {
    await page.goto(RUTA);
    const vw = page.viewportSize()!.width;
    const left = page.locator('[data-rails][data-tone="light"] [data-rail="left"]').first();
    const right = page.locator('[data-rails][data-tone="light"] [data-rail="right"]').first();
    await expect(left).toBeAttached();
    const l = (await left.boundingBox())!;
    const r = (await right.boundingBox())!;
    const gutter = vw < 720 ? 8 : 16;
    expect(l.x).toBe(gutter);
    expect(r.x).toBe(vw - gutter - 1);
    expect(l.width).toBe(1);
    expect(r.width).toBe(1);
    if (info.project.name === "desktop") {
      expect(l.x).toBe(16);
      expect(r.x).toBe(1423);
    }
    if (info.project.name === "phone") {
      expect(l.x).toBe(8);
      expect(r.x).toBe(381);
    }
  });

  test("PillButton mide 42px de alto con radio 40", async ({ page }) => {
    await page.goto(RUTA);
    const pills = page.locator("main [data-pill]");
    await pills.first().waitFor();
    expect(await pills.count()).toBeGreaterThanOrEqual(4);
    for (const el of await pills.all()) {
      const box = (await el.boundingBox())!;
      expect(box.height).toBe(42);
      const radius = await el.evaluate((n) => getComputedStyle(n).borderTopLeftRadius);
      expect(radius).toBe("40px");
    }
  });

  test("hover del PillButton pasa a accent-hover", async ({ page }) => {
    await page.goto(RUTA);
    const label = page.locator("main [data-pill] .pill__label").first();
    const rest = await label.evaluate((n) => getComputedStyle(n).backgroundColor);
    await label.hover();
    await expect
      .poll(() => label.evaluate((n) => getComputedStyle(n).backgroundColor))
      .not.toBe(rest);
    await expect
      .poll(() => label.evaluate((n) => getComputedStyle(n).backgroundColor))
      .toBe("rgb(235, 197, 2)");
  });

  test("font-weight computado 400 en todo el texto", async ({ page }) => {
    await page.goto(RUTA);
    await page.waitForLoadState("networkidle");
    const malos = await page.evaluate(() => {
      const out: string[] = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n: Node | null;
      while ((n = w.nextNode())) {
        if (!n.textContent?.trim() || !n.parentElement) continue;
        const el = n.parentElement;
        if (["SCRIPT", "STYLE"].includes(el.tagName)) continue;
        const fw = getComputedStyle(el).fontWeight;
        if (fw !== "400") out.push(`${el.tagName}:${fw}`);
      }
      return out;
    });
    expect(malos).toEqual([]);
  });

  test("tras el scroll, los Reveal terminan con opacity 1", async ({ page }) => {
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    const reveals = page.locator("[data-reveal]");
    await reveals.first().waitFor({ state: "attached" });
    const n = await reveals.count();
    expect(n).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < n; i++) {
      await reveals.nth(i).scrollIntoViewIfNeeded();
    }
    for (let i = 0; i < n; i++) {
      const el = reveals.nth(i);
      await el.scrollIntoViewIfNeeded();
      await expect
        .poll(() => el.evaluate((e) => getComputedStyle(e).opacity), { timeout: 8000 })
        .toBe("1");
    }
  });

  test("con reduced motion los Reveal están visibles sin esperar", async ({ browser }) => {
    const ctx = await browser.newContext({
      reducedMotion: "reduce",
      baseURL: test.info().project.use.baseURL,
    });
    const page = await ctx.newPage();
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    await page.locator("[data-reveal]").first().waitFor({ state: "attached" });
    // D13 (gentle): solo fundido de opacidad; nunca hay transform, ni antes ni después de entrar.
    const reveals = page.locator("[data-reveal]");
    const n = await reveals.count();
    expect(n).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < n; i++) {
      const el = reveals.nth(i);
      await el.scrollIntoViewIfNeeded();
      expect(await el.evaluate((e) => getComputedStyle(e).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
      await expect.poll(() => el.evaluate((e) => getComputedStyle(e).opacity), { timeout: 8000 }).toBe("1");
    }
    await ctx.close();
  });

  test("A16: el texto del eyebrow termina en opacidad 1 y x 0 al llegar a su sección", async ({ page }) => {
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    const textos = page.locator(".eyebrow__text");
    await textos.first().waitFor({ state: "attached" });
    const n = await textos.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const el = textos.nth(i);
      await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect
        .poll(() => el.evaluate((e) => {
          const m = new DOMMatrix(getComputedStyle(e).transform);
          return [Number(getComputedStyle(e).opacity), Math.round(m.m41), +m.a.toFixed(2)];
        }), { timeout: 8000 })
        .toEqual([1, 0, 1]);
    }
  });

  test("el HTML inicial no trae opacity:0 en línea dentro de [data-reveal]", async ({ request }) => {
    const res = await request.get(RUTA);
    const html = await res.text();
    const ocultos = [...html.matchAll(/<[^>]*data-reveal[^>]*style="[^"]*(opacity:\s*0|visibility:\s*hidden)[^"]*"[^>]*>/g)];
    expect(ocultos.map((m) => m[0])).toEqual([]);
    const ocultos2 = [...html.matchAll(/<[^>]*style="[^"]*(opacity:\s*0|visibility:\s*hidden)[^"]*"[^>]*data-reveal[^>]*>/g)];
    expect(ocultos2.map((m) => m[0])).toEqual([]);
  });
});
