import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/hero";

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-current-word]").waitFor({ state: "attached" });
}
const palabra = (page: Page) => page.locator("[data-current-word]").evaluate((n) => n.textContent ?? "");
const opacidad = (page: Page, i: number) =>
  page.locator(`[data-letter="${i}"]`).evaluate((n) => Number(getComputedStyle(n).opacity));

test.describe("S01 hero", () => {
  test("la palabra visible cambia 3 veces en 8.25 s (±0.3)", async ({ page }) => {
    await listo(page);
    const inicial = await palabra(page);
    expect(["impactantes", "impresas", "sostenibles"]).toContain(inicial);
    // Primer cambio (≈1 s tras hidratar), luego cuenta 3 cambios más.
    await expect.poll(() => palabra(page), { timeout: 5000, intervals: [50] }).not.toBe(inicial);
    const t0 = Date.now();
    let ultima = await palabra(page);
    const cambios: number[] = [];
    while (cambios.length < 3 && Date.now() - t0 < 11000) {
      const p = await palabra(page);
      if (p !== ultima) {
        cambios.push(Date.now() - t0);
        ultima = p;
      }
      await page.waitForTimeout(25);
    }
    expect(cambios).toHaveLength(3);
    expect(cambios[2] / 1000).toBeGreaterThan(8.25 - 0.3);
    expect(cambios[2] / 1000).toBeLessThan(8.25 + 0.3);
  });

  test("las letras entran con y 150%→0 y salen 0→−150%", async ({ page }) => {
    await listo(page);
    const primera = page.locator("[data-word='1'] [data-l]").first();
    const reposo = page.locator("[data-word='2'] [data-l]").first();
    const ty0 = await reposo.evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).m42);
    expect(ty0).toBeGreaterThan(0); // oculta debajo de la línea
    await expect.poll(() => palabra(page), { timeout: 5000, intervals: [30] }).toBe("impresas");
    await page.waitForTimeout(1550);
    const ty1 = await primera.evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).m42);
    expect(Math.abs(ty1)).toBeLessThan(1);
  });

  test("el hero mide innerHeight y S02 mide 0.8 × innerHeight", async ({ page }) => {
    await listo(page);
    const h = await page.evaluate(() => window.innerHeight);
    expect(await page.locator("[data-section='hero']").evaluate((n) => n.getBoundingClientRect().height)).toBeCloseTo(h, 0);
    expect(await page.locator("[data-section='statement']").evaluate((n) => n.getBoundingClientRect().height)).toBeCloseTo(h * 0.8, 0);
  });

  test("subtítulo y CTA terminan visibles", async ({ page }) => {
    await listo(page);
    await expect(page.locator(".hero__sub")).toHaveCSS("opacity", "1", { timeout: 4000 });
    await expect(page.locator(".hero__cta")).toHaveCSS("opacity", "1", { timeout: 4000 });
  });
});

test.describe("S02 declaración", () => {
  test("con S02 a mitad de su rango, la letra N/2 está entre 0.4 y 0.8", async ({ page }) => {
    await listo(page);
    const n = await page.locator("[data-letter]").count();
    expect(n).toBe(31);
    const y = await page.locator(".statement__text").evaluate((h) => {
      const r = h.getBoundingClientRect();
      const top = r.top + window.scrollY;
      const s0 = top - 0.9 * window.innerHeight;
      const s1 = top + r.height - 0.6 * window.innerHeight;
      return (s0 + s1) / 2;
    });
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(400);
    const o = await opacidad(page, Math.floor(n / 2));
    expect(o).toBeGreaterThan(0.4);
    expect(o).toBeLessThan(0.8);
    expect(await opacidad(page, 0)).toBeCloseTo(1, 2);
    expect(await opacidad(page, n - 1)).toBeCloseTo(0.15, 2);
  });

  test("destello: la letra pasa a --color-accent y vuelve al color base", async ({ page }) => {
    await listo(page);
    const rango = await page.locator(".statement__text").evaluate((h) => {
      const r = h.getBoundingClientRect();
      const top = r.top + window.scrollY;
      return { s0: top - 0.9 * window.innerHeight, s1: top + r.height - 0.6 * window.innerHeight };
    });
    await page.evaluate((v) => window.scrollTo(0, v), rango.s0);
    await page.waitForTimeout(300);
    await page.evaluate((v) => window.scrollTo(0, v), (rango.s0 + rango.s1) / 2);
    await page.waitForTimeout(200);
    const letra = page.locator("[data-letter='0']");
    const accent = await page.evaluate(() => {
      const p = document.createElement("span");
      p.style.color = "var(--color-accent)";
      document.body.append(p);
      const c = getComputedStyle(p).color;
      p.remove();
      return c;
    });
    // Paleta B: marcador (box-shadow) en lugar de color (sistema-diseno § 5.6); paleta A: color = acento.
    await expect(letra).toHaveClass(/is-flash/);
    const flash = await letra.evaluate((n) => {
      const c = getComputedStyle(n);
      return { color: c.color, sombra: c.boxShadow };
    });
    const paletaB = await page.evaluate(() => document.documentElement.dataset.palette === "b");
    if (paletaB) expect(flash.sombra).toContain(accent);
    else expect(flash.color).toBe(accent);
    // Tras ~0.75 s + 300 ms vuelve al color base.
    await expect.poll(() => letra.evaluate((n) => n.classList.contains("is-flash")), { timeout: 2500 }).toBe(false);
    await expect.poll(() => letra.evaluate((n) => getComputedStyle(n).boxShadow), { timeout: 1500 }).toBe("none");
  });

  test("el HTML del servidor trae el texto sin opacity inline", async ({ request }) => {
    const html = await (await request.get(RUTA)).text();
    expect(html).not.toMatch(/style="[^"]*opacity:\s*0[;"]/);
  });
});

test.describe("movimiento reducido", () => {
  // D13 «término medio»: la palabra no rota (sería desplazamiento) y el CTA entra solo con fundido;
  // S02 conserva su fundido letra a letra (solo opacidad) y termina con todas las letras a 1.
  test("la palabra no cambia en 6 s, el CTA no se desplaza y S02 termina con todas las letras a 1", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", baseURL: test.info().project.use.baseURL, viewport: test.info().project.use.viewport });
    const page = await ctx.newPage();
    await page.goto(RUTA);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    await page.locator("[data-current-word]").waitFor({ state: "attached" });
    const antes = await palabra(page);
    await page.waitForTimeout(6000);
    expect(await palabra(page)).toBe(antes);
    await expect(page.locator(".hero__cta")).toHaveCSS("opacity", "1");
    await expect(page.locator(".hero__cta")).toHaveCSS("transform", "none");
    // Recorre S02 completa: el fundido por letra llega al final de su rango.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += 300) await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(1500);
    const ops = await page.locator("[data-letter]").evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(ops).toHaveLength(31);
    for (const o of ops) expect(o).toBe("1");
    await ctx.close();
  });
});
