import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { rutasPrerender } from "../../app/content/rutas";
import { sedes } from "../../app/content/site";
import { localBusinessLd, organizationLd } from "../../app/seo/jsonld";
import { pageMeta } from "../../app/seo/meta";
import { SITE_URL } from "../../app/seo/site-url";

const ROOT = resolve(__dirname, "../..");
const CLIENT = resolve(ROOT, "build/client");
type Meta = Record<string, unknown>;
const find = (m: Meta[], k: string, v: string) => m.find((x) => x[k] === v);
const title = (m: Meta[]) => m.find((x) => "title" in x)!.title as string;
const desc = (m: Meta[]) => find(m, "name", "description")!.content as string;

describe("pageMeta", () => {
  const metas = rutasPrerender.map((r) => [r, pageMeta(r) as Meta[]] as const);

  it.each(metas)("%s: título, descripción, canonical, OG y Twitter", (ruta, m) => {
    expect(title(m).length).toBeGreaterThan(0);
    expect(title(m).length).toBeLessThanOrEqual(60);
    expect(desc(m).length).toBeGreaterThan(0);
    expect(desc(m).length).toBeLessThanOrEqual(155);
    const canonical = ruta === "/" ? `${SITE_URL}/` : `${SITE_URL}${ruta}`;
    expect(find(m, "tagName", "link")).toMatchObject({ rel: "canonical", href: canonical });
    expect(find(m, "property", "og:url")!.content).toBe(canonical);
    expect(find(m, "property", "og:title")!.content).toBe(title(m));
    expect(find(m, "property", "og:description")!.content).toBe(desc(m));
    expect(find(m, "property", "og:locale")!.content).toBe("es_CO");
    expect(find(m, "property", "og:image")!.content).toMatch(/^https:\/\//);
    expect(find(m, "name", "twitter:card")).toBeTruthy();
  });

  it("títulos y descripciones son únicos", () => {
    expect(new Set(metas.map(([, m]) => title(m))).size).toBe(metas.length);
    expect(new Set(metas.map(([, m]) => desc(m))).size).toBe(metas.length);
  });

  it("sin VERCEL_ENV=production la página es noindex", () => {
    expect(find(pageMeta("/") as Meta[], "name", "robots")!.content).toBe("noindex, nofollow");
  });

  it("rechaza rutas desconocidas", () => {
    expect(() => pageMeta("/no-existe")).toThrow();
  });
});

describe("JSON-LD", () => {
  it("Organization con nombre, url, redes y correo", () => {
    const o = organizationLd() as Record<string, any>;
    expect(o["@type"]).toBe("Organization");
    expect(o.name).toBe("Imágenes Gráficas BIC S.A.S.");
    expect(o.url).toBe(SITE_URL);
    expect(o.sameAs.length).toBeGreaterThanOrEqual(3);
    expect(o.contactPoint.email).toBe("mercadeo@imagenesgraficas.com");
  });

  it("3 LocalBusiness con la dirección literal y sin openingHours", () => {
    const ld = sedes.map((s) => localBusinessLd(s) as Record<string, any>);
    expect(ld.map((l) => l.address.streetAddress)).toEqual([
      "Calle 24 No. 4-31",
      "Calle 127c 4-51",
      "390 NW 86th Ct #8 33126",
    ]);
    expect(ld.map((l) => l.address.addressCountry)).toEqual(["CO", "CO", "US"]);
    expect(ld.map((l) => l.address.addressLocality)).toEqual(["Cali", "Bogotá", "Miami"]);
    for (const l of ld) {
      expect(l["@type"]).toBe("LocalBusiness");
      expect(l.telephone).toMatch(/^\+\d+$/);
      expect(l).not.toHaveProperty("openingHours");
    }
  });
});

describe("build (requiere npm run build)", () => {
  const built = existsSync(resolve(CLIENT, "index.html"));
  const ld = (html: string) =>
    [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));

  it("la home tiene meta y JSON-LD (1 Organization, 3 LocalBusiness)", () => {
    expect(built, "falta build/client: ejecute npm run build").toBe(true);
    const html = readFileSync(resolve(CLIENT, "index.html"), "utf8");
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/"`);
    expect(html).toContain('property="og:image"');
    const data = ld(html);
    expect(data.filter((d) => d["@type"] === "Organization")).toHaveLength(1);
    expect(data.filter((d) => d["@type"] === "LocalBusiness")).toHaveLength(3);
  });

  it("sitemap.xml lista todas las rutas y excluye /_lab", () => {
    const xml = readFileSync(resolve(CLIENT, "sitemap.xml"), "utf8");
    for (const r of rutasPrerender) expect(xml).toContain(`<loc>${SITE_URL}${r === "/" ? "/" : r}</loc>`);
    expect(xml).not.toContain("_lab");
    expect((xml.match(/<loc>/g) ?? []).length).toBe(rutasPrerender.length);
  });

  it("robots.txt apunta al sitemap", () => {
    const txt = readFileSync(resolve(CLIENT, "robots.txt"), "utf8");
    expect(txt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(txt).toMatch(/Allow: \//);
  });
});
