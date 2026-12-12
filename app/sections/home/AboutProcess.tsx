import { animate, inView, LayoutGroup, motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { Icon, type IconName } from "../../components/ui/Icon";
import { GridRails } from "../../components/layout/GridRails";
import { Reveal } from "../../motion/primitives";
import { SPRING } from "../../motion/tokens";
import type { Lit } from "../../content/types";
import "./about-process.css";

export type ProcessStep = {
  num: string;
  title: Lit;
  body?: Lit;
  icon: IconName;
  /** Texto corto de la pestaña de móvil; si falta se usa el título. */
  tab?: string;
};

type Props = { label: Lit; header: Lit; body: Lit; steps: ProcessStep[] };

/*
 * Disco propio (spec §6, S06: "los iconos de los discos son propios"): un cilindro de línea
 * dibujado en SVG, con el costado rayado y el icono del paso en perspectiva sobre la cara
 * superior. Mismo formato que la referencia (371×268) sin usar sus imágenes.
 */
const DW = 371, DH = 268, CX = DW / 2, CY = 110, RX = 165, RY = 92, GROSOR = 52;
const yInferior = (x: number, cy: number) => cy + RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2));
const RAYADO = Array.from({ length: Math.floor((2 * RX - 8) / 7) }, (_, i) => CX - RX + 4 + i * 7)
  .map((x) => `M${x.toFixed(1)} ${yInferior(x, CY).toFixed(1)}V${yInferior(x, CY + GROSOR).toFixed(1)}`)
  .join("");
const COSTADO = `M${CX - RX} ${CY}V${CY + GROSOR}A${RX} ${RY} 0 0 0 ${CX + RX} ${CY + GROSOR}V${CY}Z`;

function DiscArt({ icon }: { icon: IconName }) {
  return (
    <div className="s06-art">
      <svg viewBox={`0 0 ${DW} ${DH}`} aria-hidden="true" focusable="false">
        <path d={COSTADO} className="s06-art__fill s06-art__line" />
        <path d={RAYADO} className="s06-art__hatch" />
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} className="s06-art__fill s06-art__line" />
        <ellipse cx={CX} cy={CY} rx={RX * 0.72} ry={RY * 0.72} className="s06-art__line s06-art__line--soft" fill="none" />
      </svg>
      <span className="s06-art__icon" style={{ top: `${(CY / DH) * 100}%` }}>
        <Icon name={icon} size={86} />
      </span>
    </div>
  );
}

/** A21: rango de scroll de 300 px desde que el top de la columna cruza el 50 % del viewport. */
const RANGE_PX = 300;
/** Suavizado de valores ligados al scroll (animaciones.md § 2.0, estimación). */
const SCROLL_SMOOTH = { stiffness: 200, damping: 60, mass: 1 };
/** A19 (estimación). */
const SPRING_STEP = { type: "spring" as const, stiffness: 160, damping: 48 };
/** Indicador de pestaña de A23 (estimación). */
const SPRING_TAB = { type: "spring" as const, stiffness: 450, damping: 32 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const visible = (el: HTMLElement | null): el is HTMLElement => !!el && el.offsetParent !== null;

/** A19: el título entra con opacity 0→1 y x −80→0, con repetición. El estado inicial vive en CSS (solo con `.js`). */
function StepTitle({ as: Tag, className, children }: { as: "h3" | "h4"; className: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-revealed", "");
      return;
    }
    let current: { stop: () => void } | null = null;
    const stop = inView(
      el,
      () => {
        current?.stop();
        el.removeAttribute("data-revealed");
        const a = animate(el, { opacity: [0, 1], x: [-80, 0] }, SPRING_STEP);
        current = a;
        a.then(() => el.setAttribute("data-revealed", ""));
        return () => {
          current?.stop();
          el.removeAttribute("data-revealed");
          current = animate(el, { opacity: 0, x: -80 }, SPRING_STEP);
        };
      },
      { amount: "some" },
    );
    return () => {
      stop();
      current?.stop();
    };
  }, []);
  return (
    <Tag ref={ref} className={className} data-step-title>
      {children}
    </Tag>
  );
}

function Disc({ index, y, active, reduced, icon }: { index: number; y: MotionValue<number>; active: boolean; reduced: boolean; icon: IconName }) {
  return (
    <div className="s06-disc-cell" style={{ ["--row" as string]: index + 1 }}>
      <motion.div
        className="s06-disc"
        data-disc={index + 1}
        data-active={active ? "" : undefined}
        style={{ y }}
        initial={false}
        animate={{ filter: active ? "grayscale(0)" : "grayscale(1)" }}
        transition={reduced ? { duration: 0 } : { type: "spring", ...SPRING.nav }}
      >
        <DiscArt icon={icon} />
      </motion.div>
    </div>
  );
}

export function AboutProcess({ label, header, body, steps }: Props) {
  const reduced = !!useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const colRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeDisc, setActiveDisc] = useState(-1);
  const [activeTab, setActiveTab] = useState(0);

  // A21: progreso lineal 0→1 en 300 px, suavizado con un spring sobreamortiguado.
  const smooth = useSpring(0, SCROLL_SMOOTH);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const col = colRef.current;
      if (visible(col)) {
        const p = clamp((vh * 0.5 - col.getBoundingClientRect().top) / RANGE_PX);
        if (reducedRef.current) smooth.jump(1);
        else smooth.set(p);
        // A22: activo = último bloque cuyo top ya pasó el 50 % del viewport.
        let a = -1;
        stepRefs.current.forEach((el, i) => {
          if (el && el.getBoundingClientRect().top <= vh * 0.5) a = i;
        });
        setActiveDisc(a);
      }
      // A23: índice de paso = progreso dentro del tramo en que el panel está pegado.
      const wrap = wrapRef.current;
      const sticky = stickyRef.current;
      if (visible(wrap) && visible(sticky)) {
        const span = wrap.offsetHeight - sticky.offsetHeight;
        const p = span > 0 ? clamp((70 - wrap.getBoundingClientRect().top) / span) : 0;
        setActiveTab(Math.min(steps.length - 1, Math.floor(p * steps.length)));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [steps.length, smooth]);

  // Con movimiento reducido los discos van directamente a su posición final.
  useEffect(() => {
    if (reduced) smooth.jump(1);
  }, [reduced, smooth]);

  const y0 = useTransform(smooth, [0, 1], [0, 46]);
  const y1 = useTransform(smooth, [0, 1], [-160, 0]);
  const y2 = useTransform(smooth, [0, 1], [-320, 0]);
  const y3 = useTransform(smooth, [0, 1], [-480, 0]);
  const ys = [y0, y1, y2, y3];

  // La tira de pestañas se desplaza para que la activa quede a la vista.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = tabRefs.current[activeTab];
    if (!bar || !tab || bar.offsetParent === null) return;
    bar.scrollTo({ left: Math.max(0, tab.offsetLeft - 8), behavior: reduced ? "auto" : "smooth" });
  }, [activeTab, reduced]);

  const goToStep = (i: number) => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    if (!wrap || !sticky) return;
    const span = wrap.offsetHeight - sticky.offsetHeight;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 70 + ((i + 0.5) / steps.length) * span, behavior: reduced ? "auto" : "smooth" });
  };

  const tabOf = (s: ProcessStep) => s.tab ?? s.title.text;

  return (
    <section className="about" data-surface="dark" data-section="about-process" data-s06>
      <GridRails tone="dark" />
      <div className="about__head">
        <Eyebrow label={label.text} />
        <div className="about__text">
          <Reveal kind="up" as="h2" className="about__title t-h2">
            {header.text}
          </Reveal>
          <Reveal kind="fade" as="div">
            <p className="about__lead t-body">{body.text}</p>
          </Reveal>
        </div>
      </div>

      {/* Tablet y desktop: retícula con discos centrales (A21, A22, A19). */}
      <div className="s06-grid" ref={gridRef} data-s06-grid>
        {steps.map((s, i) => (
          <article
            key={s.num}
            className="s06-step"
            data-side={i % 2 === 0 ? "left" : "right"}
            data-step={s.num}
            style={{ ["--row" as string]: i + 1 }}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
          >
            <Icon name={s.icon} size={40} />
            <p className="s06-step__num t-label">{s.num}</p>
            <StepTitle as="h3" className="s06-step__title t-h3">
              {s.title.text}
            </StepTitle>
            {s.body && <p className="s06-step__body t-body">{s.body.text}</p>}
          </article>
        ))}
        <div className="s06-discs" ref={colRef} data-s06-discs>
          {steps.map((s, i) => (
            <Disc key={s.num} index={i} y={ys[i] ?? y3} active={activeDisc === i} reduced={reduced} icon={s.icon} />
          ))}
        </div>
      </div>

      {/* Phone: A23. Bloque de 3.2 × vh con panel sticky a 70 px y pestañas. */}
      <div className="s06-phone">
        <div className="s06-wrap" ref={wrapRef} data-s06-phone data-active-step={steps[activeTab]?.num}>
          <div className="s06-sticky" ref={stickyRef}>
            <LayoutGroup>
              <nav className="s06-tabs" ref={tabsRef} aria-label="Pasos del proceso">
                {steps.map((s, i) => (
                  <button
                    key={s.num}
                    type="button"
                    className="s06-tab t-label"
                    data-s06-tab={s.num}
                    aria-current={activeTab === i ? "step" : undefined}
                    onClick={() => goToStep(i)}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                  >
                    {activeTab === i && <motion.span layoutId="s06-dot" className="s06-dot" transition={SPRING_TAB} />}
                    {tabOf(s)}
                  </button>
                ))}
              </nav>
            </LayoutGroup>
            <div className="s06-panels">
              {steps.map((s, i) => (
                <div
                  key={s.num}
                  className="s06-panel"
                  data-s06-panel={s.num}
                  data-active={activeTab === i ? "" : undefined}
                >
                  <div className="s06-panel__discwrap">
                    <div className="s06-panel__disc">
                      <DiscArt icon={s.icon} />
                    </div>
                  </div>
                  <div className="s06-panel__text">
                    <p className="s06-step__num t-label">{s.num}</p>
                    <h4 className="s06-step__title t-h4">{s.title.text}</h4>
                    {s.body && <p className="s06-step__body t-body">{s.body.text}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutProcess;
