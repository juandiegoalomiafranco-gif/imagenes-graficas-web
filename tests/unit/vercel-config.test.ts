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
