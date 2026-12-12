// Genera las variantes AVIF y WebP (640, 1280 y 1920 px de ancho, sin ampliar) de todas las
// imágenes que referencia `app/content/*`, más el manifiesto `app/content/imagenes.generated.json`
// que usa <Picture>. Las remotas se descargan solo de www.imagenesgraficas.com (plan, Tarea 12).
//
// Uso: node scripts/optimize-images.mjs   (requiere python3 con Pillow y soporte AVIF)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "..");
const cacheDir = resolve(root, "node_modules/.cache/ig-img");
const outDir = resolve(root, "public/img");
const manifestPath = resolve(root, "app/content/imagenes.generated.json");
const WIDTHS = [640, 1280, 1920];
const IMG_EXT = /\.(jpe?g|png|webp)$/i;
const REMOTO = "https://www.imagenesgraficas.com/wp-content/uploads/";

/** Recorre cualquier estructura y devuelve los `src` de imagen que encuentre. */
function recolectar(valor, out = new Set(), vistos = new Set()) {
  if (!valor || typeof valor !== "object" || vistos.has(valor)) return out;
  vistos.add(valor);
  if (Array.isArray(valor)) {
    for (const v of valor) recolectar(v, out, vistos);
    return out;
  }
  for (const [k, v] of Object.entries(valor)) {
    if ((k === "src" || k === "poster") && typeof v === "string" && IMG_EXT.test(v)) out.add(v);
    else recolectar(v, out, vistos);
  }
  return out;
}

/** Nombre de archivo estable a partir del src original. */
function slug(src) {
  const sinBase = src.startsWith(REMOTO)
    ? src.slice(REMOTO.length)
    : src.replace(/^\/heroes\/img\//, "heroes/");
  return sinBase
    .replace(extname(sinBase), "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function origenLocal(src) {
  if (src.startsWith("/")) return resolve(root, "public" + src);
  if (!src.startsWith(REMOTO)) throw new Error(`Origen no permitido: ${src}`);
  const destino = resolve(cacheDir, slug(src) + extname(src).toLowerCase());
  if (existsSync(destino)) return destino;
  const res = await fetch(src, { headers: { "User-Agent": "Mozilla/5.0 (optimize-images)" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${src}`);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, Buffer.from(await res.arrayBuffer()));
  return destino;
}

const PY = `
import json, sys
from PIL import Image, ImageOps
src, out_base, widths = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
im = ImageOps.exif_transpose(Image.open(src))
alpha = im.mode in ("RGBA", "LA", "P")
im = im.convert("RGBA" if alpha else "RGB")
W, H = im.size
# Anchos menores que el original (con margen de 80 px) más el original, tope en el mayor ancho.
hechos = sorted({w for w in widths if w < W - 80} | {min(W, max(widths))})
for tw in hechos:
    th = round(H * tw / W)
    r = im if tw == W else im.resize((tw, th), Image.LANCZOS)
    r.save(f"{out_base}-{tw}.avif", "AVIF", quality=55, speed=6)
    r.save(f"{out_base}-{tw}.webp", "WEBP", quality=78, method=6)
print(json.dumps({"w": W, "h": H, "widths": hechos}))
`;

const server = await createServer({ root, configFile: false, appType: "custom", server: { middlewareMode: true }, logLevel: "error" });
const srcs = new Set();
try {
  const dir = resolve(root, "app/content");
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".ts"))) {
    const mod = await server.ssrLoadModule(`/app/content/${f}`);
    recolectar(mod, srcs);
  }
} finally {
  await server.close();
}

mkdirSync(outDir, { recursive: true });
const manifiesto = {};
let errores = 0;
for (const src of [...srcs].sort()) {
  try {
    const nombre = slug(src);
    const info = JSON.parse(
      execFileSync("python3", ["-I", "-c", PY, await origenLocal(src), resolve(outDir, nombre), JSON.stringify(WIDTHS)], {
        encoding: "utf8",
      }),
    );
    manifiesto[src] = { base: `/img/${nombre}`, ...info };
    console.log(`ok  ${nombre} (${info.w}×${info.h}) → ${info.widths.join(", ")}`);
  } catch (e) {
    errores++;
    console.error(`ERR ${src}: ${e.message.split("\n")[0]}`);
  }
}
writeFileSync(manifestPath, JSON.stringify(manifiesto, null, 2) + "\n");
console.log(`\n${Object.keys(manifiesto).length} imágenes, ${errores} errores → ${manifestPath}`);
if (errores) process.exitCode = 1;
