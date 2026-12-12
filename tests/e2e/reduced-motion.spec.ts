import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

for (const ruta of ["/", "/nosotros", "/soluciones"]) {
  test(`movimiento reducido en ${ruta}: todo el texto con opacidad 1`, async ({ page }) => {
    await page.goto(ruta);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    await page.waitForTimeout(1500);
    const tenues = await page.evaluate(() => {
      const out: string[] = [];
      const main = document.querySelector("main")!;
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      const vistos = new Set<Element>();
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const el = n.parentElement;
        if (!el || vistos.has(el)) continue;
        if (!el.checkVisibility({ visibilityProperty: true })) continue; // plegado/oculto: no es contenido visible
        vistos.add(el);
        let op = 1;
        for (let e: Element | null = el; e; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
        if (op < 1) out.push(`${el.tagName.toLowerCase()}.${el.className} "${n.textContent.trim().slice(0, 30)}" op=${op.toFixed(2)}`);
      }
      return out;
    });
    expect(tenues).toEqual([]);
  });
}

test("movimiento reducido: la palabra del hero no cambia en 6 s", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  const hero = page.locator("main h1").first();
  await hero.waitFor();
  const estado = () =>
    hero.evaluate((h) => ({
      texto: (h.textContent ?? "").replace(/\s+/g, " ").trim(),
      activa: Array.from(h.querySelectorAll("[data-word]")).map((w) => w.hasAttribute("data-rest")),
    }));
  const antes = await estado();
  await page.waitForTimeout(6000);
  expect(await estado()).toEqual(antes);
});

test("movimiento reducido: los contadores muestran su valor final", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.waitForTimeout(800);
  const cont = page.locator("[data-counter]");
  const n = await cont.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const el = cont.nth(i);
    const mostrado = (await el.innerText()).replace(/\D/g, "");
    const final = ((await el.locator("xpath=following-sibling::*[contains(@class,'stat__sr')]").textContent()) ?? "").replace(/\D/g, "");
    expect(mostrado).toBe(final);
    expect(mostrado).not.toBe("");
  }
});
