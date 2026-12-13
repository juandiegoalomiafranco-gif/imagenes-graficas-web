import { expect, test } from "@playwright/test";

/** Anchos de cada línea renderizada de un elemento (agrupando rects por top). */
async function lineas(page: import("@playwright/test").Page, texto: string) {
  return page.evaluate((t) => {
    const el = [...document.querySelectorAll("h1,h2,h3,h4,h5")].find((e) => e.textContent?.includes(t));
    if (!el) return null;
    const r = document.createRange();
    r.selectNodeContents(el);
    const rows = new Map<number, { l: number; r: number }>();
    for (const q of r.getClientRects()) {
      if (q.width < 1) continue;
      const k = Math.round(q.top / 4);
      const c = rows.get(k);
      rows.set(k, { l: Math.min(c?.l ?? q.left, q.left), r: Math.max(c?.r ?? q.right, q.right) });
    }
    return [...rows.entries()].sort((a, b) => a[0] - b[0]).map(([, v]) => v.r - v.l);
  }, texto);
}

test("titulares equilibrados: sin última línea corta", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  const w = await lineas(page, "La Fábrica de las Grandes Ideas");
  expect(w).not.toBeNull();
  if (w!.length > 1) expect(w![w!.length - 1]).toBeGreaterThanOrEqual(w![0] * 0.4);
  const ts = await page.evaluate(() => getComputedStyle(document.querySelector("h2")!).textWrapStyle);
  expect(ts).toBe("balance");
});

test("«m²» se pinta como m + superíndice", async ({ page }) => {
  await page.goto("/");
  const sup = page.locator(".stat__suffix sup.sup2");
  await expect(sup).toHaveCount(1);
  expect(await sup.evaluate((e) => getComputedStyle(e, "::before").content)).toBe('"2"');
  await expect(page.locator(".stat__sr", { hasText: "m²" })).toHaveCount(1);
});
