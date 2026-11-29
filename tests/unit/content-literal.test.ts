/**
 * Contenido literal de IG (Task 2).
 *
 * Corpus: `docs/research/inventario-contenido-ig.md` + `docs/research/auditoria-sitio-actual.md`.
 * Un `Lit` pasa si su texto normalizado aparece en el corpus y en las líneas que cita (`src`).
 * Normalización: NFKC (deshace ligaduras como "ﬁ"), sin comillas tipográficas ni rectas,
 * espacios colapsados. Las erratas solo se corrigen vía `app/content/correcciones.ts`:
 * un `Lit` corregido pasa si al devolver cada `corregido` a su `original` coincide.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import * as blog from "../../app/content/blog";
import * as casos from "../../app/content/casos";
import { correcciones } from "../../app/content/correcciones";
import * as home from "../../app/content/home";
import * as legales from "../../app/content/legales";
import * as lineas from "../../app/content/lineas";
import { microcopy } from "../../app/content/microcopy";
import * as nosotros from "../../app/content/nosotros";
import { rutasPrerender } from "../../app/content/rutas";
import * as site from "../../app/content/site";
import * as testimonios from "../../app/content/testimonios";
import { BLOG_SLUGS, LINEA_SLUGS, UP } from "../../app/content/types";
import type { Img, Lit } from "../../app/content/types";

const ROOT = resolve(__dirname, "../..");
const read = (p: string) => readFileSync(resolve(ROOT, p), "utf8");

const AUD = read("docs/research/auditoria-sitio-actual.md");
const INV = read("docs/research/inventario-contenido-ig.md");
const MAN = read("docs/research/manifest-imagenes-sitio-actual.json");
const FUENTES = { aud: AUD.split("\n"), man: MAN.split("\n") } as const;

const COMILLAS = /["'“”„‟‘’‚‛«»‹›]/g;
const normalize = (s: string) =>
  s.normalize("NFKC").replace(COMILLAS, "").replace(/\s+/g, " ").trim();

/** Quita la notación de la auditoría (`P:`, `T:`, `LI:`, `##`, viñetas) para poder unir líneas. */
const sinMarca = (linea: string) => linea.replace(/^\s*(?:#{1,6}\s+|(?:P|T|LI):\s+|-\s+)/, "");
const CORPUS = normalize(
  [INV, AUD].map((doc) => doc.split("\n").map(sinMarca).join("\n")).join("\n"),
);

const deshacerCorrecciones = (texto: string) =>
  correcciones.reduce((t, c) => t.split(c.corregido).join(c.original), texto);

const variantes = (texto: string) => [normalize(texto), normalize(deshacerCorrecciones(texto))];

function lineasCitadas(src: string): string | null {
  const m = /^(aud|man):(\d+)(?:-(\d+))?$/.exec(src);
  if (!m) return null;
  const fuente = FUENTES[m[1] as keyof typeof FUENTES];
  const desde = Number(m[2]);
  const hasta = m[3] ? Number(m[3]) : desde;
  if (hasta < desde || hasta > fuente.length) return null;
  return normalize(fuente.slice(desde - 1, hasta).map(sinMarca).join("\n"));
}

/* ---------- recorrido de todos los exports de contenido ---------- */

type Hallado<T> = { ruta: string; valor: T };
const lits: Hallado<Lit>[] = [];
const imgs: Hallado<Img>[] = [];
const enlaces: Hallado<{ href: string; src: string }>[] = [];

function recorrer(valor: unknown, ruta: string, vistos: WeakSet<object>) {
  if (valor === null || typeof valor !== "object") return;
  if (vistos.has(valor)) return;
  vistos.add(valor);
  if (Array.isArray(valor)) {
    valor.forEach((v, i) => recorrer(v, `${ruta}[${i}]`, vistos));
    return;
  }
  const o = valor as Record<string, unknown>;
  if (typeof o.text === "string" && "src" in o) {
    lits.push({ ruta, valor: o as Lit });
    return;
  }
  if (typeof o.src === "string" && "alt" in o) imgs.push({ ruta, valor: o as Img });
  if (typeof o.href === "string" && typeof o.src === "string") {
    enlaces.push({ ruta, valor: o as { href: string; src: string } });
  }
  for (const [k, v] of Object.entries(o)) recorrer(v, `${ruta}.${k}`, vistos);
}

const MODULOS = { site, home, lineas, casos, testimonios, nosotros, blog, legales };
for (const [nombre, mod] of Object.entries(MODULOS)) {
  // Cada objeto se registra una sola vez aunque se reexporte desde otro módulo.
  recorrer(mod, nombre, new WeakSet());
}
const unicos = <T>(xs: Hallado<T>[]) => [...new Map(xs.map((x) => [x.valor, x])).values()];
const LITS = unicos(lits);
const IMGS = unicos(imgs);
const ENLACES = unicos(enlaces);

/* ---------- pruebas ---------- */

describe("contenido literal de IG", () => {
  it("hay contenido en todos los módulos", () => {
    expect(LITS.length).toBeGreaterThan(400);
    expect(IMGS.length).toBeGreaterThan(100);
    for (const nombre of Object.keys(MODULOS)) {
      expect(LITS.some((l) => l.ruta.startsWith(`${nombre}.`)), nombre).toBe(true);
    }
  });

  it("ningún Lit tiene src vacío ni con formato desconocido", () => {
    const malos = LITS.filter(({ valor }) => !/^(aud|man):\d+(-\d+)?$/.test(valor.src ?? ""));
    expect(malos.map((l) => `${l.ruta}: "${l.valor.src}"`)).toEqual([]);
  });

  it("cada Lit aparece en el corpus (inventario + auditoría)", () => {
    const fuera = LITS.filter(({ valor }) => !variantes(valor.text).some((v) => CORPUS.includes(v)));
    expect(fuera.map((l) => `${l.ruta} [${l.valor.src}]: ${l.valor.text}`)).toEqual([]);
  });

  it("cada Lit aparece en las líneas que cita", () => {
    const malos = LITS.filter(({ valor }) => {
      const citado = lineasCitadas(valor.src);
      return citado === null || !variantes(valor.text).some((v) => citado.includes(v));
    });
    expect(malos.map((l) => `${l.ruta} [${l.valor.src}]: ${l.valor.text}`)).toEqual([]);
  });

  it("ningún Lit conserva ligaduras ni queda vacío", () => {
    const malos = LITS.filter(({ valor }) => /[ﬀ-ﬆ]/.test(valor.text) || !valor.text.trim());
    expect(malos.map((l) => l.ruta)).toEqual([]);
  });

  it("no publica año de fundación ni número de empleados (D6)", () => {
    const prohibido = /\b(1989|1990|1999|280|187)\b|más de 200 personas/;
    const malos = LITS.filter(({ valor }) => prohibido.test(valor.text));
    expect(malos.map((l) => `${l.ruta}: ${l.valor.text}`)).toEqual([]);
  });
});

describe("correcciones de erratas", () => {
  it("cada corrección cita la línea donde está el original", () => {
    expect(correcciones.length).toBeGreaterThan(0);
    for (const c of correcciones) {
      expect(c.original).not.toBe(c.corregido);
      const citado = lineasCitadas(c.src);
      expect(citado, c.src).not.toBeNull();
      expect(citado!.includes(normalize(c.original)), `${c.src}: ${c.original}`).toBe(true);
    }
  });
});

describe("imágenes y enlaces", () => {
  it("cada imagen es una de las curadas o una URL del sitio actual citada en las fuentes", () => {
    const malas = IMGS.filter(({ valor }) => {
      if (valor.src.startsWith("/heroes/img/")) return !existsSync(resolve(ROOT, "public" + valor.src));
      if (valor.src.startsWith(UP)) {
        const ruta = "UP/" + valor.src.slice(UP.length);
        return !(AUD.includes(ruta) || INV.includes(ruta) || MAN.includes(valor.src));
      }
      return true;
    });
    expect(malas.map((i) => `${i.ruta}: ${i.valor.src}`)).toEqual([]);
  });

  it("cada enlace externo con cita aparece en la línea citada", () => {
    const malos = ENLACES.filter(({ valor }) => {
      const citado = lineasCitadas(valor.src);
      if (citado === null) return true;
      const url = new URL(valor.href);
      const formas = [
        valor.href,
        valor.href.replace(UP, "UP/"),
        valor.href.replace("https://www.imagenesgraficas.com", "SITE"),
        url.pathname.length > 1 ? url.pathname : valor.href,
      ];
      return !formas.some((f) => citado.includes(normalize(f)));
    });
    expect(malos.map((e) => `${e.ruta} [${e.valor.src}]: ${e.valor.href}`)).toEqual([]);
  });

  it("los correos van sin ligaduras y las redes sin parámetros de rastreo", () => {
    const hrefs = JSON.stringify(MODULOS).match(/"(mailto:[^"]+|https?:[^"]+)"/g) ?? [];
    expect(hrefs.length).toBeGreaterThan(0);
    for (const h of hrefs) {
      expect(/^[\x20-\x7E]+$/.test(h), h).toBe(true);
      expect(h).not.toMatch(/igshid|utm_/);
    }
  });
});

describe("estructura", () => {
  it("las 8 líneas usan los slugs de vercel.json, en orden", () => {
    expect(lineas.lineas.map((l) => l.slug)).toEqual([...LINEA_SLUGS]);
    for (const l of lineas.lineas) {
      expect(l.queHacemos.length, l.slug).toBeGreaterThan(0);
      expect(l.proyectos.length, l.slug).toBeGreaterThan(0);
      expect(l.proyectos.every((p) => p.linea === l.slug), l.slug).toBe(true);
    }
  });

  it("los 4 artículos del blog usan sus slugs", () => {
    expect(blog.posts.map((p) => p.slug)).toEqual([...BLOG_SLUGS]);
    for (const p of blog.posts) expect(p.cuerpo.length, p.slug).toBeGreaterThan(0);
  });

  it("site.sedes son Cali, Bogotá y Miami con teléfono E.164 y consulta de mapa", () => {
    expect(site.sedes.map((s) => s.ciudad)).toEqual(["Cali", "Bogotá", "Miami"]);
    // Fijo colombiano del literal "(+57-2)…" pasado al plan de 10 dígitos vigente desde 2021:
    // +57 + 60 + indicativo de 1 dígito + número de 7.
    const fijoColombia = (d: string) => (/^57\d{8}$/.test(d) ? `5760${d.slice(2)}` : d);
    for (const s of site.sedes) {
      expect(s.telHref).toMatch(/^\+\d{10,15}$/);
      const digitos = fijoColombia(s.telefono.text.replace(/\D/g, ""));
      expect(s.telHref.slice(1).endsWith(digitos), `${s.ciudad} ${s.telHref}`).toBe(true);
      expect(s.mapsQuery).toBe(`${s.direccion.text}, ${s.ciudad}`);
    }
    expect(site.sedes.map((s) => s.telHref)).toEqual(["+576024416153", "+573183637106", "+13052643417"]);
    // La sede de Cali sigue publicada (sin `pending`) pero lleva la revisión para IG.
    const cali = site.sedes[0];
    expect(cali.pending).toBeUndefined();
    expect(cali.revision?.pending).toMatch(/IG/);
    expect(site.servicioAlCliente.telHref).toBe(cali.telHref);
  });

  it("los contadores cuadran con su literal (D6)", () => {
    expect(home.cifras.items.map((c) => c.value)).toEqual([1500, 6500, 460000]);
    for (const c of home.cifras.items) {
      expect(c.literal.text.replace(/\D/g, "").startsWith(String(c.value)), c.literal.text).toBe(true);
    }
  });

  it("rutasPrerender lista todas las rutas públicas y cubre los destinos de vercel.json", () => {
    expect(rutasPrerender).toEqual([
      "/",
      "/nosotros",
      "/soluciones",
      ...LINEA_SLUGS.map((s) => `/soluciones/${s}`),
      "/casos-de-exito",
      "/blog",
      ...BLOG_SLUGS.map((s) => `/blog/${s}`),
      "/contacto",
      "/politica-de-datos",
    ]);
    const vercel = JSON.parse(read("vercel.json")) as { redirects: { destination: string }[] };
    for (const r of vercel.redirects) expect(rutasPrerender).toContain(r.destination);
  });

  it("microcopy solo tiene textos de interfaz, sin datos", () => {
    const textos: string[] = [];
    const juntar = (v: unknown) => {
      if (typeof v === "string") textos.push(v);
      else if (v && typeof v === "object") Object.values(v).forEach(juntar);
    };
    juntar(microcopy);
    expect(textos.length).toBeGreaterThan(40);
    // Sin cifras, correos, URLs ni teléfonos: llegan por parámetro desde el contenido.
    const conDatos = textos.filter((t) => /\d|[\w.-]+@[\w-]+\.[a-z]|https?:|\+57/i.test(t));
    expect(conDatos).toEqual([]);
  });
});
