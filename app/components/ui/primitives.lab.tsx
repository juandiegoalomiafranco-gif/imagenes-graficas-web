import { Eyebrow } from "./Eyebrow";
import { CornerMarkers } from "./CornerMarkers";
import { Icon, type IconName } from "./Icon";
import { PillButton } from "./PillButton";
import { GridRails } from "../layout/GridRails";
import { Reveal } from "../../motion/primitives";

const ICONOS: IconName[] = ["idea", "impresion", "visibilidad", "btl", "importados", "stock", "medida", "sostenible",
  "planear", "crear", "producir", "logistica", "llave", "reloj", "ubicacion", "telefono", "correo", "whatsapp", "flecha"];

export default function PrimitivesLab() {
  return (
    <div style={{ position: "relative" }}>
      <GridRails tone="light" />
      <section data-surface="light" style={{ position: "relative", padding: "98px 64px", display: "grid", gap: 32 }}>
        <CornerMarkers />
        <Eyebrow label="Etiqueta de sección" />
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <PillButton href="#a">Sin flecha</PillButton>
          <PillButton href="#b" arrow>Con flecha</PillButton>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ICONOS.map((n) => <Icon key={n} name={n} size={40} />)}
        </div>
      </section>
      <section data-surface="dark" style={{ position: "relative", padding: "98px 64px", display: "grid", gap: 32, background: "var(--color-ink-bg)", color: "var(--fg)" }}>
        <GridRails tone="dark" />
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <PillButton href="#c">Sin flecha</PillButton>
          <PillButton href="#d" arrow>Con flecha</PillButton>
        </div>
      </section>
      <section data-surface="light" style={{ padding: "98px 64px", display: "grid", gap: 600 }}>
        <Reveal kind="fade"><p className="t-body">Reveal fade</p></Reveal>
        <Reveal kind="up" delay={0.1}><h2 className="t-h3">Reveal up</h2></Reveal>
        <Reveal kind="eyebrow"><p className="t-eyebrow">Reveal eyebrow</p></Reveal>
      </section>
    </div>
  );
}
