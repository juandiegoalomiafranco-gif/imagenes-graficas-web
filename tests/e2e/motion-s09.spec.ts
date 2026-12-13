import { expect, test, type Page } from "@playwright/test";
import { lineas } from "../../app/content/lineas";

const RUTA = "/_lab/services";
const anchoDe = (page: Page) => page.viewportSize()!.width;

async function listo(page: Page) {
  await page.goto(RUTA);
  await page.waitForFunction(() => document.documentElement.classList.contains("js"));
  await page.locator("[data-carousel-track]").waitFor({ state: "attached" });
  // Espera a que el ResizeObserver mida el paso de la pista.
  await expect.poll(() => page.locator("[data-card]").count()).toBeGreaterThan(3);
}

const verCarrusel = (page: Page) =>
  page.locator("[data-carousel]").evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }));

/** Desplazamiento X de la pista (matriz computada). */
const xDe = (page: Page) =>
  page.locator("[data-carousel-track]").evaluate((n) => {
    const t = getComputedStyle(n).transform;
    return t === "none" ? 0 : new DOMMatrix(t).m41;
  });

/** Ancho de tarjeta + gap, medidos en el DOM. */
const pasoDe = (page: Page) =>
  page.evaluate(() => {
    const cards = document.querySelectorAll("[data-card]");
    return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  });

test.describe("S08 servicios", () => {
  test("las 8 líneas con su enlace, icono y columnas por breakpoint", async ({ page }) => {
    await listo(page);
    const items = page.locator("[data-service]");
    await expect(items).toHaveCount(8);
    for (const l of lineas) {
      await expect(page.locator(`[data-service="${l.slug}"]`)).toHaveAttribute("href", `/soluciones/${l.slug}`);
      await expect(page.locator(`[data-service="${l.slug}"] h3`)).toHaveText(l.nombre.text);
    }
    await expect(page.locator("[data-service] svg")).toHaveCount(8);
    const columnas = await items.evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    const w = anchoDe(page);
    expect(columnas).toBe(w >= 1200 ? 4 : w >= 720 ? 2 : 1);
  });

  test("el resplandor solo existe en desktop", async ({ page }) => {
    await listo(page);
    const glow = page.locator("[data-glow]");
    await expect(glow).toHaveCount(1);
    const display = await glow.evaluate((n) => getComputedStyle(n).display);
    expect(display).toBe(anchoDe(page) >= 1200 ? "block" : "none");
    if (anchoDe(page) >= 1200) {
      expect(await glow.evaluate((n) => getComputedStyle(n).mixBlendMode)).toBe("difference");
    }
  });

  test("phone: la sección es sticky y los iconos entran al aparecer (A27)", async ({ page }) => {
    test.skip(anchoDe(page) >= 720, "solo phone");
    await listo(page);
    const seccion = page.locator("[data-services]");
    await expect(seccion).toHaveAttribute("data-stick", "");
    expect(await seccion.evaluate((n) => getComputedStyle(n).position)).toBe("sticky");
    const icono = page.locator("[data-svc-icon]").nth(3);
    expect(Number(await icono.evaluate((n) => getComputedStyle(n).opacity))).toBeLessThan(1);
    await icono.evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect.poll(() => icono.evaluate((n) => getComputedStyle(n).opacity), { timeout: 4000 }).toBe("1");
    await expect.poll(() => icono.evaluate((n) => getComputedStyle(n).transform), { timeout: 4000 }).toBe("none");
  });

  test("tablet/desktop: los iconos se ven sin animación", async ({ page }) => {
    test.skip(anchoDe(page) < 720, "solo tablet y desktop");
    await listo(page);
    const sticky = await page.locator("[data-services]").evaluate((n) => getComputedStyle(n).position);
    expect(sticky).not.toBe("sticky");
    for (const i of [0, 7]) {
      const icono = page.locator("[data-svc-icon]").nth(i);
      expect(await icono.evaluate((n) => getComputedStyle(n).opacity)).toBe("1");
    }
  });
});

test.describe("S09 carrusel", () => {
  test("A28: cada tarjeta entra en 400 ms con la curva iOS y 60 ms de escalón", async ({ page }) => {
    await listo(page);
    const anim = await page.locator("[data-card]").evaluateAll((els) =>
      els.slice(0, 3).map((e) => {
        const s = getComputedStyle(e);
        return { d: s.animationDuration, delay: s.animationDelay, f: s.animationTimingFunction };
      }),
    );
    expect(anim.map((a) => a.d)).toEqual(["0.4s", "0.4s", "0.4s"]);
    expect(anim.map((a) => a.delay)).toEqual(["0s", "0.06s", "0.12s"]);
    expect(anim[0].f).toBe("cubic-bezier(0.32, 0.72, 0, 1)");
  });

  test("un clic en la flecha derecha mueve la pista ancho de tarjeta + gap (±2 px)", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const paso = await pasoDe(page);
    expect(paso).toBeGreaterThan(300);
    expect(await xDe(page)).toBeCloseTo(0, 0);
    await page.locator("[data-carousel-next]").click();
    await expect.poll(async () => Math.abs((await xDe(page)) + paso) <= 2, { timeout: 4000 }).toBe(true);
    await page.locator("[data-carousel-prev]").click();
    await expect.poll(async () => Math.abs(await xDe(page)) <= 2, { timeout: 4000 }).toBe(true);
  });

  test("las flechas dan la vuelta y nunca se deshabilitan; cursor default en tarjetas y grab en la pista", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const paso = await pasoDe(page);
    const prev = page.locator("[data-carousel-prev]");
    const next = page.locator("[data-carousel-next]");
    await expect(prev).not.toHaveAttribute("aria-disabled", /.*/);
    expect(await prev.evaluate((n) => getComputedStyle(n).opacity)).toBe("1");
    const max = (await page.locator("[data-carousel-dot]").count()) - 1;
    await prev.click(); // en el inicio → último
    await expect.poll(async () => Math.abs((await xDe(page)) + max * paso) <= 2, { timeout: 4000 }).toBe(true);
    await next.click(); // en el final → primero
    await expect.poll(async () => Math.abs(await xDe(page)) <= 2, { timeout: 4000 }).toBe(true);
    expect(await page.locator("[data-card] .cc__card").first().evaluate((n) => getComputedStyle(n).cursor)).toBe("default");
    expect(await page.locator("[data-carousel-track]").evaluate((n) => getComputedStyle(n).cursor)).toBe("grab");
  });

  test("hover de tarjeta: el título sube 116 px y los datos bajan 161 px, solo en Y (A30)", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const tarjeta = page.locator("[data-card]").first();
    const dy = (sel: string) =>
      tarjeta.locator(sel).evaluate((n) => {
        const t = getComputedStyle(n).translate;
        const [x = "0", y = "0"] = t === "none" ? [] : t.split(" ");
        return [parseFloat(x), parseFloat(y)];
      });
    await tarjeta.hover();
    await expect.poll(async () => Math.round((await dy(".cc__title-card"))[1]), { timeout: 4000 }).toBe(-116);
    await expect.poll(async () => Math.round((await dy(".cc__meta"))[1]), { timeout: 4000 }).toBe(161);
    expect((await dy(".cc__meta"))[0]).toBe(0);
    expect((await dy(".cc__title-card"))[0]).toBe(0);
  });

  test("sin autoplay: la pista no se mueve sola", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    await page.waitForTimeout(3500);
    expect(Math.abs(await xDe(page))).toBeLessThanOrEqual(2);
  });

  test("el foco por teclado en la flecha es visible y el teclado recorre la pista", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    await page.locator("[data-carousel-section] a[data-pill]").focus();
    let enFlecha = false;
    for (let i = 0; i < 8 && !enFlecha; i++) {
      await page.keyboard.press("Tab");
      enFlecha = await page.evaluate(() => document.activeElement?.matches("[data-carousel-prev], [data-carousel-next]") ?? false);
    }
    expect(enFlecha).toBe(true);
    const flecha = page.locator(":focus");
    expect(await flecha.evaluate((n) => n.matches(":focus-visible"))).toBe(true);
    const anillo = await flecha.evaluate((n) => {
      const s = getComputedStyle(n);
      return { estilo: s.outlineStyle, ancho: parseFloat(s.outlineWidth) };
    });
    expect(anillo.estilo).not.toBe("none");
    expect(anillo.ancho).toBeGreaterThanOrEqual(2);
    // Flecha derecha del teclado = una posición.
    const paso = await pasoDe(page);
    await page.keyboard.press("ArrowRight");
    await expect.poll(async () => Math.abs((await xDe(page)) + paso) <= 2, { timeout: 4000 }).toBe(true);
  });

  test("las flechas y los puntos son botones con nombre accesible", async ({ page }) => {
    await listo(page);
    for (const sel of ["[data-carousel-prev]", "[data-carousel-next]"]) {
      const b = page.locator(sel);
      expect(await b.evaluate((n) => n.tagName)).toBe("BUTTON");
      expect(((await b.getAttribute("aria-label")) ?? "").length).toBeGreaterThan(3);
    }
    const puntos = page.locator("[data-carousel-dot]");
    const n = await puntos.count();
    expect(n).toBeGreaterThan(1);
    for (let i = 0; i < n; i++) {
      expect(await puntos.nth(i).evaluate((e) => e.tagName)).toBe("BUTTON");
      expect(((await puntos.nth(i).getAttribute("aria-label")) ?? "").length).toBeGreaterThan(3);
    }
    await expect(puntos.first()).toHaveAttribute("aria-current", "true");
  });

  test("un punto lleva la pista a su posición", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const paso = await pasoDe(page);
    await page.locator("[data-carousel-dot]").nth(2).click();
    await expect.poll(async () => Math.abs((await xDe(page)) + 2 * paso) <= 2, { timeout: 4000 }).toBe(true);
    await expect(page.locator("[data-carousel-dot]").nth(2)).toHaveAttribute("aria-current", "true");
  });

  test("arrastrar ajusta la pista a una tarjeta (snap)", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const paso = await pasoDe(page);
    const caja = (await page.locator("[data-card]").first().boundingBox())!;
    const y = caja.y + caja.height * 0.2; // fuera de las flechas
    const x0 = caja.x + caja.width - 20;
    await page.mouse.move(x0, y);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) {
      await page.mouse.move(x0 - i * 25, y);
      await page.waitForTimeout(16);
    }
    await page.mouse.up();
    await expect
      .poll(
        async () => {
          const x = Math.abs(await xDe(page));
          const k = Math.round(x / paso);
          return k >= 1 && Math.abs(x - k * paso) <= 2;
        },
        { timeout: 4000 },
      )
      .toBe(true);
  });

  test("hover: la imagen termina en saturate(0.9) y las capas de tinte en opacidad 0 (A30)", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const tarjeta = page.locator("[data-card]").first();
    const img = tarjeta.locator(".cc__img");
    expect(await img.evaluate((n) => getComputedStyle(n).filter)).toContain("saturate(0.4)");
    const capas = tarjeta.locator(".cc__layer");
    expect(await capas.nth(0).evaluate((n) => getComputedStyle(n).opacity)).toBe("1");
    await tarjeta.hover();
    await expect.poll(() => img.evaluate((n) => getComputedStyle(n).filter), { timeout: 4000 }).toContain("saturate(0.9)");
    for (let i = 0; i < 4; i++) {
      await expect.poll(() => capas.nth(i).evaluate((n) => getComputedStyle(n).opacity), { timeout: 4000 }).toBe("0");
    }
    await page.locator(".cc__title").hover();
    await expect.poll(() => img.evaluate((n) => getComputedStyle(n).filter), { timeout: 4000 }).toContain("saturate(0.4)");
  });

  test("las tarjetas llevan título, imagen con alt del contenido y enlace", async ({ page }) => {
    await listo(page);
    const primera = page.locator("[data-card]").first();
    await expect(primera.locator("h3")).not.toBeEmpty();
    const img = primera.locator("img");
    await expect(img).toHaveAttribute("loading", "lazy");
    await expect(img).toHaveAttribute("width", "467");
    await expect(img).toHaveAttribute("height", "463");
    expect(await primera.locator("a").getAttribute("href")).toMatch(/^\//);
  });
});

test.describe("movimiento reducido", () => {
  test.use({ reducedMotion: "reduce" });

  test("las tarjetas se ven sin animación y los iconos de servicios están en su estado final", async ({ page }) => {
    await listo(page);
    const cards = page.locator("[data-card]");
    const n = await cards.count();
    for (let i = 0; i < n; i++) {
      const c = cards.nth(i);
      // gentle conserva el fundido de opacidad de entrada (A28): termina en 1 sin desplazamiento.
      await expect.poll(() => c.evaluate((e) => getComputedStyle(e).opacity), { timeout: 3000 }).toBe("1");
      expect(await c.evaluate((e) => getComputedStyle(e).transform)).toBe("none");
    }
    for (let i = 0; i < 8; i++) {
      const ic = page.locator("[data-svc-icon]").nth(i);
      expect(await ic.evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
      expect(await ic.evaluate((e) => getComputedStyle(e).transform)).toBe("none");
    }
  });

  test("la flecha mueve la pista sin transición", async ({ page }) => {
    await listo(page);
    await verCarrusel(page);
    const paso = await pasoDe(page);
    await page.locator("[data-carousel-next]").click();
    await expect.poll(async () => Math.abs((await xDe(page)) + paso) <= 2, { timeout: 1500 }).toBe(true);
  });
});
