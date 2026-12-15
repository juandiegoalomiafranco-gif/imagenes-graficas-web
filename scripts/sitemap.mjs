// Postbuild: genera build/client/sitemap.xml desde rutasPrerender y ajusta robots.txt al SITE_URL.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "..");
const server = await createServer({ root, configFile: false, appType: "custom", server: { middlewareMode: true }, logLevel: "error" });
try {
  const { rutasPrerender } = await server.ssrLoadModule("/app/content/rutas.ts");
  const { SITE_URL } = await server.ssrLoadModule("/app/seo/site-url.ts");
  const rutas = rutasPrerender.filter((r) => !r.startsWith("/_lab"));
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    rutas.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  writeFileSync(resolve(root, "build/client/sitemap.xml"), xml);
  const robotsPath = resolve(root, "build/client/robots.txt");
  const robots = readFileSync(robotsPath, "utf8").replace(/^Sitemap:.*$/m, `Sitemap: ${SITE_URL}/sitemap.xml`);
  writeFileSync(robotsPath, robots);
  console.log(`sitemap.xml: ${rutas.length} rutas (${SITE_URL})`);
} finally {
  await server.close();
}
