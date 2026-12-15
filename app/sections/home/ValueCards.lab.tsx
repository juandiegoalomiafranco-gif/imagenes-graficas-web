import { clientes, valores } from "../../content/home";
import { testimonios, titulo } from "../../content/testimonios";
import type { Lit } from "../../content/types";
import { GridRails } from "../../components/layout/GridRails";
import { LogoMarquee } from "./LogoMarquee";
import { ValueCards, type ValueCardItem } from "./ValueCards";

const ICONOS = ["llave", "reloj"] as const;
const num = (i: number) => String(i + 1).padStart(2, "0");

const valoresItems: ValueCardItem[] = valores
  .filter((v) => !v.pending)
  .map((v, i) => ({ num: num(i), title: v.title, body: v.body, icon: ICONOS[i % ICONOS.length] }));

const testimoniosItems: ValueCardItem[] = testimonios
  .filter((t) => !t.pending)
  .map((t, i) => ({
    num: num(i),
    title: t.cita,
    meta: [t.cargo, t.empresa].filter((m): m is Lit => !!m && !m.pending),
  }));

const clientesItems = clientes.items.filter((c) => !c.pending).map((c) => ({ name: c.nombre }));

const espacio = { height: "120vh" } as const;

/** Laboratorio: S03, S04 y testimonios con espacio de scroll antes y después. */
export default function ValueCardsLab() {
  return (
    <div style={{ position: "relative", background: "var(--color-paper)" }}>
      <GridRails tone="light" />
      <div style={espacio} />
      <div data-lab="s03">
        <ValueCards items={valoresItems} label="Valores" />
      </div>
      <div style={espacio} />
      <div data-lab="s04">
        <LogoMarquee title={clientes.titulo} items={clientesItems} />
      </div>
      <div style={espacio} />
      <div data-lab="testimonios">
        <h2 className="t-h2" style={{ padding: "0 16px 32px" }}>{titulo.text}</h2>
        <ValueCards items={testimoniosItems} variant="quote" label={titulo.text} />
      </div>
      <div style={espacio} />
    </div>
  );
}
