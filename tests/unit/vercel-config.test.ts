import { readFileSync } from "node:fs";
import { pathToRegexp } from "path-to-regexp";
import { describe, expect, it } from "vitest";

type Redirect = { source: string; destination: string; permanent?: boolean };
const config = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  redirects: Redirect[];
};

describe("vercel.json redirects", () => {
  it.each(config.redirects.map((r) => r.source))("%s compila y acepta con y sin barra final", (source) => {
    const re = pathToRegexp(source);
    const base = source.replace(/\{\/\}\?$|\/\?$/, "");
    expect(re.test(base)).toBe(true);
    expect(re.test(`${base}/`)).toBe(true);
  });

  it("ninguna regla captura /index.php/intranet/", () => {
    for (const { source } of config.redirects) {
      const re = pathToRegexp(source);
      expect(re.test("/index.php/intranet/")).toBe(false);
      expect(re.test("/index.php/intranet")).toBe(false);
    }
  });
});

describe("vercel.json cabeceras de seguridad", () => {
  const full = JSON.parse(readFileSync("vercel.json", "utf8")) as {
    headers: { source: string; headers: { key: string; value: string }[] }[];
  };
  const global = full.headers.find((h) => h.source === "/(.*)");
  const val = (k: string) => global?.headers.find((h) => h.key.toLowerCase() === k.toLowerCase())?.value ?? "";

  it("se aplican a todas las rutas", () => expect(global).toBeDefined());

  it("CSP restrictiva: sin orígenes comodín, sin eval, sin embebido ni objetos", () => {
    const csp = val("Content-Security-Policy");
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toMatch(/img-src [^;]*https:\/\/www\.imagenesgraficas\.com/);
    expect(csp).not.toMatch(/'unsafe-eval'/);
    expect(csp).not.toMatch(/(^|[ ;])\*($|[ ;])/);
    expect(csp).not.toMatch(/(^|[ ;])https?:($|[ ;])/);
  });

  it("resto de cabeceras", () => {
    expect(val("X-Content-Type-Options")).toBe("nosniff");
    expect(val("X-Frame-Options")).toBe("DENY");
    expect(val("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(val("Permissions-Policy")).toContain("camera=()");
    expect(val("Strict-Transport-Security")).toMatch(/max-age=(\d{8,})/);
  });
});
