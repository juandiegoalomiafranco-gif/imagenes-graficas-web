import { Eyebrow } from "../../components/ui/Eyebrow";
import { PillButton } from "../../components/ui/PillButton";
import { GridRails } from "../../components/layout/GridRails";
import { Reveal } from "../../motion/primitives";
import "./patterns.css";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: { label: string; href: string };
  /** `true`: eyebrow y título a la izquierda; texto y botón a la derecha. Por defecto: eyebrow a la izquierda y título + texto a la derecha. */
  flip?: boolean;
  /** Nivel del título (2 por defecto). */
  level?: 2 | 3;
};

/** P02 · Cabecera partida / bloque narrativo. */
export function SplitHeader({ eyebrow, title, lead, action, flip = false, level = 2 }: Props) {
  const heading = (
    <Reveal kind="up" as={level === 2 ? "h2" : "h3"} className="split-header__title t-h2">
      {title}
    </Reveal>
  );
  const leadEl = lead ? (
    <Reveal kind="fade" as="p" className="split-header__lead t-body">
      {lead}
    </Reveal>
  ) : null;
  const actionEl = action ? (
    <div className="split-header__action">
      <PillButton href={action.href} arrow>
        {action.label}
      </PillButton>
    </div>
  ) : null;

  return (
    <div className="pat split-header" data-pattern="split-header" data-surface="light" data-flip={flip}>
      <GridRails tone="light" />
      {flip ? (
        <>
          <div className="split-header__side">
            <Eyebrow label={eyebrow} />
            {heading}
          </div>
          <div className="split-header__main">
            {leadEl}
            {actionEl}
          </div>
        </>
      ) : (
        <>
          <div className="split-header__side">
            <Eyebrow label={eyebrow} />
          </div>
          <div className="split-header__main">
            {heading}
            {leadEl}
            {actionEl}
          </div>
        </>
      )}
    </div>
  );
}
