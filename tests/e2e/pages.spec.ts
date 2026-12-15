import { expect, test, type Page } from "@playwright/test";
import { rutasPrerender } from "../../app/content/rutas";

async function abrir(page: Page, ruta: string) {
  const res = await page.goto(ruta);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  return res;
}

for (const ruta of rutasPrerender) {
  test(`${ruta}: 200, un h1, sin errores de consola y sin scroll horizontal`, async ({ page }) => {
    const errores: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errores.push(m.text());
    });
    page.on("pageerror", (e) => errores.push(e.message));

    const res = await abrir(page, ruta);
    expect(res?.status()).toBe(200);
    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    // Un h1 puede ser solo para lectores de pantalla: basta con que exista y tenga texto.
    await expect(h1).not.toHaveText("");
    await page.waitForTimeout(500);
    const { sw, cw } = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
    expect(sw).toBeLessThanOrEqual(cw);
    expect(errores).toEqual([]);
  });
}

test("el h1 es visible en las rutas con título a la vista", async ({ page }) => {
  for (const ruta of rutasPrerender.filter((r) => r !== "/contacto")) {
    await abrir(page, ruta);
    await expect(page.locator("h1"), ruta).toBeVisible();
  }
});

for (const ruta of ["/soluciones/no-existe", "/blog/no-existe"]) {
  test(`${ruta} responde 404 o muestra la página de error`, async ({ page }) => {
    const res = await page.goto(ruta);
    const h1 = page.getByRole("heading", { level: 1 });
    const es404 = res?.status() === 404;
    const muestraError = (await h1.count()) === 1 && /no encontramos/i.test((await h1.textContent()) ?? "");
    expect(es404 || muestraError).toBe(true);
  });
}

test("el panel de Dettol abre y cierra con Esc devolviendo el foco", async ({ page }) => {
  await abrir(page, "/casos-de-exito");
  const disparador = page.locator("[data-drawer-trigger]");
  await disparador.scrollIntoViewIfNeeded();
  await disparador.click();
  const panel = page.getByRole("dialog");
  await expect(panel).toBeVisible();
  for (const etiqueta of ["PROYECTO", "EL RETO", "LA ACCIÓN", "RESULTADOS"]) {
    await expect(panel.getByText(etiqueta, { exact: true })).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(disparador).toBeFocused();
});

test("el panel de reconocimientos de /nosotros devuelve el foco al cerrarse", async ({ page }) => {
  await abrir(page, "/nosotros");
  const tarjeta = page.locator(".nos-card").first();
  await tarjeta.scrollIntoViewIfNeeded();
  await tarjeta.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(tarjeta).toBeFocused();
});
