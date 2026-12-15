import { AboutProcess, type ProcessStep } from "./AboutProcess";
import { nosotros, proceso } from "../../content/home";
import { microcopy } from "../../content/microcopy";
import type { IconName } from "../../components/ui/Icon";

const ICONOS: IconName[] = ["planear", "crear", "producir", "logistica"];

const steps: ProcessStep[] = proceso.map((p, i) => ({
  num: String(i + 1).padStart(2, "0"),
  title: p.title,
  body: p.body,
  icon: ICONOS[i],
  tab: microcopy.proceso.pestanas[i],
}));

export default function AboutProcessLab() {
  return (
    <div data-surface="light" style={{ background: "var(--color-paper)" }}>
      <div style={{ height: "100vh" }} data-lab-spacer="top" />
      <AboutProcess label={nosotros.etiqueta} header={nosotros.titulo} lead={nosotros.textoInicio} body={nosotros.texto} steps={steps} />
      <div style={{ height: "100vh" }} data-lab-spacer="bottom" />
    </div>
  );
}
