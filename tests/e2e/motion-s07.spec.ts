import { expect, test, type Page } from "@playwright/test";

const RUTA = "/_lab/stats";
const FINALES = ["1.500", "6.500 m²", "460.000"];
const CEROS = ["0", "0 m²", "0"];

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-stat]").first().waitFor({ state: "attached" });
  // Hidratación: tras montar, los contadores arrancan en 0 (salvo movimiento reducido).
  await page.waitForTimeout(300);
}

const scrollA = (page: Page, y: number) => page.evaluate((v) => window.scrollTo(0, v), y);
const centrar = (page: Page, sel: string) =>
  page.locator(sel).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
const topDe = (page: Page, sel: string) =>
  page.locator(sel).evaluate((el) => el.getBoundingClientRect().top + window.scrollY);

/** Luminancia aproximada (0–1) de un color computado en rgb()/rgba()/color(srgb …). */
function luminancia(css: string): number {
  const srgb = css.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (srgb) return 0.2126 * +srgb[1] + 0.7152 * +srgb[2] + 0.0722 * +srgb[3];
  const n = css.match(/[\d.]+/g)!.map(Number);
  return (0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]) / 255;
}
const fondoDe = (page: Page) =>
  page.locator('[data-section="gradient-band"]').evaluate((n) => getComputedStyle(n).backgroundColor);
const colorTitulo = (page: Page) =>
  page.locator('[data-section="gradient-band"] h2').evaluate((n) => getComputedStyle(n).color);

test.describe("S07 cifras", () => {
  test("A24: 1,8 s después de entrar, cada contador muestra exactamente el texto final", async ({ page }) => {
    await listo(page);
    const contadores = page.locator("[data-counter]");
    await expect(contadores).toHaveCount(3);
    for (let i = 0; i < 3; i++) await expect(contadores.nth(i)).toHaveText(CEROS[i]);
    for (let i = 0; i < 3; i++) {
      await centrar(page, `[data-stat]:nth-child(${i + 1})`);
      await page.waitForTimeout(1800);
      await expect(contadores.nth(i)).toHaveText(FINALES[i]);
    }
  });

  test("A24: el conteo es lineal (a mitad de camino va por la mitad) y se reinicia al salir", async ({ page }) => {
    await listo(page);
    const c = page.locator("[data-counter]").first();
    await centrar(page, "[data-stat]:nth-child(1)");
    await page.waitForTimeout(800); // ≈ (0,8 − 0,05) / 1,5 = 50 %
    const medio = Number((await c.innerText()).replace(/\./g, ""));
    expect(medio).toBeGreaterThan(1500 * 0.3);
    expect(medio).toBeLessThan(1500 * 0.7);
    await page.waitForTimeout(1200);
    await expect(c).toHaveText("1.500");
    await scrollA(page, 0);
    await expect(c).toHaveText("0");
    await centrar(page, "[data-stat]:nth-child(1)");
    await page.waitForTimeout(1800);
    await expect(c).toHaveText("1.500");
  });

  test("A25: el contenedor de cada cifra aparece al entrar", async ({ page }) => {
    await listo(page);
    const caja = page.locator("[data-stat-box]").first();
    await expect.poll(() => caja.evaluate((n) => +getComputedStyle(n).opacity)).toBeLessThan(0.1);
    await centrar(page, "[data-stat]:nth-child(1)");
    await expect.poll(() => caja.evaluate((n) => +getComputedStyle(n).opacity), { timeout: 3000 }).toBe(1);
    await expect(caja).toHaveAttribute("data-revealed", "");
  });

  test("las cifras caben en su celda sin desbordar", async ({ page }) => {
    await listo(page);
    for (let i = 1; i <= 3; i++) {
      await centrar(page, `[data-stat]:nth-child(${i})`);
      await page.waitForTimeout(1800);
      const ok = await page
        .locator(`[data-stat]:nth-child(${i})`)
        .evaluate((cell) => {
          const f = cell.querySelector("[data-counter]")!.getBoundingClientRect();
          const c = cell.getBoundingClientRect();
          return f.left >= c.left - 0.5 && f.right <= c.right + 0.5;
        });
      expect(ok).toBe(true);
    }
  });
});

test.describe("P04 banda degradada", () => {
  test("con la banda a medio camino el fondo es intermedio entre los dos extremos", async ({ page }) => {
    await listo(page);
    const top = await topDe(page, '[data-section="gradient-band"]');
    const vh = page.viewportSize()!.height;
    await scrollA(page, top - vh); // la banda entra por abajo
    await expect.poll(async () => luminancia(await fondoDe(page))).toBeLessThan(0.1);
    const oscuro = luminancia(await fondoDe(page));
    const tituloIni = luminancia(await colorTitulo(page));
    await scrollA(page, top); // llega arriba
    await expect.poll(async () => luminancia(await fondoDe(page))).toBeGreaterThan(0.95);
    const claro = luminancia(await fondoDe(page));
    const tituloFin = luminancia(await colorTitulo(page));
    expect(tituloIni).toBeGreaterThan(0.9); // titular claro al entrar
    expect(tituloFin).toBeLessThan(0.1); // y oscuro al llegar

    await scrollA(page, top - vh / 2); // banda centrada a medio recorrido
    await expect
      .poll(async () => {
        const l = luminancia(await fondoDe(page));
        return l > oscuro + 0.1 && l < claro - 0.1;
      })
      .toBe(true);
  });

  test("100vh, con título, texto y CTA a /nosotros#bic", async ({ page }) => {
    await listo(page);
    const b = page.locator('[data-section="gradient-band"]');
    expect((await b.boundingBox())!.height).toBe(page.viewportSize()!.height);
    await expect(b.locator("h2")).toHaveText("Nuestro principal aliado: El Planeta Tierra");
    await expect(b.locator("a[data-pill]")).toHaveAttribute("href", "/nosotros#bic");
  });
});

test.describe("S10 banda CTA", () => {
  test("80vh, titular en dos líneas y CTA a /contacto", async ({ page }) => {
    await listo(page);
    const b = page.locator('[data-section="cta-band"]');
    expect((await b.boundingBox())!.height).toBeCloseTo(page.viewportSize()!.height * 0.8, 0);
    await expect(b.locator("[data-cta-line]")).toHaveText([
      "Creamos experiencias originales y",
      "generamos resultados memorables",
    ]);
    await expect(b.locator("a[data-pill]")).toHaveAttribute("href", "/contacto");
  });

  test("A32: la imagen baja de escala 1.1 a 1 con el scroll", async ({ page }) => {
    await listo(page);
    const escala = () =>
      page.locator(".cta-band__img").evaluate((n) => {
        const t = getComputedStyle(n).transform;
        return t === "none" ? 1 : new DOMMatrix(t).a;
      });
    const top = await topDe(page, '[data-section="cta-band"]');
    const vh = page.viewportSize()!.height;
    await scrollA(page, top - vh);
    await expect.poll(escala, { timeout: 4000 }).toBeGreaterThan(1.095);
    await scrollA(page, top + (await page.locator('[data-section="cta-band"]').evaluate((n) => n.clientHeight)) - vh);
    await expect.poll(escala, { timeout: 4000 }).toBeLessThan(1.005);
  });

  test("A33: las líneas aparecen al entrar y se ocultan al salir", async ({ page }) => {
    await listo(page);
    const lineas = page.locator("[data-cta-line]");
    const op = (i: number) => lineas.nth(i).evaluate((n) => +getComputedStyle(n).opacity);
    await expect.poll(() => op(0)).toBeLessThan(0.1);
    await centrar(page, '[data-section="cta-band"]');
    await expect.poll(() => op(0), { timeout: 3000 }).toBe(1);
    await expect.poll(() => op(1), { timeout: 3000 }).toBe(1);
    await scrollA(page, 0);
    await expect.poll(() => op(0), { timeout: 3000 }).toBeLessThan(0.1);
  });
});

test.describe("movimiento reducido", () => {
  test.use({ reducedMotion: "reduce" });

  test("los contadores muestran el valor final de inmediato y todo es visible", async ({ page }) => {
    await listo(page);
    const contadores = page.locator("[data-counter]");
    for (let i = 0; i < 3; i++) await expect(contadores.nth(i)).toHaveText(FINALES[i]);
    await centrar(page, "[data-stat]:nth-child(1)");
    await page.waitForTimeout(200);
    await expect(contadores.first()).toHaveText("1.500");
    // D13: la caja de cada cifra y las líneas del titular hacen solo fundido (opacidad 1, sin transform).
    const bloques = page.locator("[data-stat-box], [data-cta-line]");
    const n = await bloques.count();
    for (let i = 0; i < n; i++) {
      const b = bloques.nth(i);
      await b.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect.poll(() => b.evaluate((e) => +getComputedStyle(e).opacity), { timeout: 4000 }).toBe(1);
      expect(await b.evaluate((e) => getComputedStyle(e).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
    }
  });

  test("P04 sigue el scroll (color) y S10 sin zoom ni parallax", async ({ page }) => {
    await listo(page);
    await page.waitForFunction(() => document.documentElement.classList.contains("lenis"));
    const top = await topDe(page, '[data-section="gradient-band"]');
    await scrollA(page, top - page.viewportSize()!.height + 100);
    await page.waitForTimeout(500);
    expect(luminancia(await fondoDe(page))).toBeLessThan(0.3);
    await scrollA(page, top);
    await expect.poll(async () => luminancia(await fondoDe(page)), { timeout: 4000 }).toBeGreaterThan(0.85);
    const t = await page.locator(".cta-band__img").evaluate((n) => getComputedStyle(n).transform);
    expect(t).toBe("none");
  });
});
