import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { rutasPrerender } from "../../app/content/rutas";
import { paginas } from "../../app/seo/paginas";

const CLIENT = resolve(__dirname, "../../build/client");

function htmls(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return htmls(p);
    return n === "index.html" ? [p] : [];
  });
}
const rutaDe = (file: string) => {
  const r = "/" + relative(CLIENT, file).replace(/\/?index\.html$/, "");
  return r === "/" ? "/" : r.replace(/\/$/, "");
};
const decode = (s: string) =>
  s
    .replace(/<!--.*?-->/gs, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");

describe("HTML prerenderizado", () => {
  // Solo las páginas prerenderizadas; public/heroes/* son maquetas estáticas ajenas a las rutas.
  const files = existsSync(CLIENT) ? htmls(CLIENT).filter((f) => rutasPrerender.includes(rutaDe(f))) : [];

  it("existe al menos la home (requiere npm run build)", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("paginas.ts cubre todas las rutas de rutas.ts", () => {
    expect(Object.keys(paginas).sort()).toEqual([...rutasPrerender].sort());
  });

  it.each(files.map((f) => [rutaDe(f), f] as const))("%s", (ruta, file) => {
    const html = readFileSync(file, "utf8");
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
    expect(html).toMatch(/<link rel="canonical" href="https:\/\/[^"]+"/);
    // Ningún elemento con texto queda oculto en el HTML estático.
    const ocultos = [...html.matchAll(/<([a-z0-9]+)\b[^>]*style="[^"]*opacity:\s*0(?:[;"\s])[^>]*>([^<]*\S[^<]*)</g)];
    expect(ocultos.map((m) => m[0])).toEqual([]);
    const pagina = paginas[ruta];
    if (pagina?.listo) {
      const texto = decode(html);
      for (const l of pagina.lits()) expect(texto, l.text).toContain(l.text.replace(/\s+/g, " "));
    }
  });
});
