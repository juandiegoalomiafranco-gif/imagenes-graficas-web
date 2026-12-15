import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

/** Letras del Statement y títulos de ValueCards: su opacidad (0,15→1 / 0,5→1) va ligada al scroll y se mantiene (D13). */
const LIGADOS_AL_SCROLL = ".statement__l, [data-value-title]";

for (const ruta of ["/", "/nosotros", "/soluciones"]) {
  test(`movimiento reducido en ${ruta}: Lenis activo, texto en pantalla a opacidad 1 y sin transforms`, async ({ page }) => {
    test.setTimeout(90_000); // recorre la página entera
    await page.goto(ruta);
    await page.waitForFunction(() => document.documentElement.classList.contains("js"));
    // D13: Lenis sigue activo con «Reducir movimiento».
    await page.waitForFunction(() => document.documentElement.classList.contains("lenis"));
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500); // entrada del hero y del nav
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    const vh = page.viewportSize()!.height;
    const problemas: string[] = [];
    for (let y = 0; y < alto; y += Math.round(vh * 0.6)) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(900); // fundido de 0,6 s + spring de los valores ligados al scroll
      problemas.push(
        ...(await page.evaluate((excluir) => {
          const out: string[] = [];
          const main = document.querySelector("main")!;
          const vhh = window.innerHeight;
          const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
          const vistos = new Set<Element>();
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.textContent?.trim()) continue;
            const el = n.parentElement;
            if (!el || vistos.has(el) || el.matches(excluir)) continue;
            if (!el.checkVisibility({ visibilityProperty: true })) continue;
            const r = el.getBoundingClientRect();
            // Solo lo que está de lleno dentro del viewport (los bordes pueden estar a medio fundir).
            if (r.top < 80 || r.bottom > vhh - 80 || r.width === 0) continue;
            vistos.add(el);
            let op = 1;
            for (let e: Element | null = el; e; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
            if (op < 0.99) out.push(`${el.tagName.toLowerCase()}.${el.className} "${n.textContent.trim().slice(0, 30)}" op=${op.toFixed(2)}`);
          }
          // Sin desplazamientos, escalas ni zoom en los elementos animados.
          document
            .querySelectorAll('[data-reveal], [data-stat-box], [data-cta-line], [data-step-title], [data-value-title], .parallax__img, .cta-band__img')
            .forEach((e) => {
              const t = getComputedStyle(e).transform;
              if (t !== "none" && t !== "matrix(1, 0, 0, 1, 0, 0)") out.push(`transform ${(e as HTMLElement).className} ${t}`);
            });
          return out;
        }, LIGADOS_AL_SCROLL)),
      );
    }
    expect([...new Set(problemas)]).toEqual([]);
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
