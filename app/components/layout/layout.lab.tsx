import { GridRails } from "./GridRails";

const SECCIONES = [
  { s: "media", t: "Sección media (hero)" },
  { s: "light", t: "Sección clara" },
  { s: "dark", t: "Sección oscura" },
  { s: "light", t: "Sección clara 2" },
  { s: "media", t: "Sección media 2" },
] as const;

/** Página larga para probar nav (A01/A02/A05) y footer (A34). */
export default function LayoutLab() {
  return (
    <div>
      {SECCIONES.map((x, i) => (
        <section
          key={i}
          data-surface={x.s}
          style={{
            position: "relative",
            minHeight: "150vh",
            padding: "160px 64px 64px",
            background: x.s === "light" ? "var(--color-paper)" : "var(--color-ink-bg)",
            color: "var(--fg)",
          }}
        >
          <GridRails tone={x.s === "light" ? "light" : "dark"} />
          <h2 className="t-h2">{x.t}</h2>
          {i === SECCIONES.length - 1 && (
            <a href="#fin" data-lab-last style={{ position: "absolute", bottom: 64, left: 64, textDecoration: "underline" }}>
              Último enlace del contenido
            </a>
          )}
        </section>
      ))}
    </div>
  );
}
