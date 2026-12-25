import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, lerp } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./SplitDepthCurtain.css";

export type SplitPresetId = "database" | "fullstack" | "interface";

export interface SplitDepthCurtainProps {
  heading?: string;
  headingAs?: "h2" | "h3";
  description?: string;
  /** `scroll` liga a cortina ao progresso de scroll; `interactive` fixa nos presets manuais. */
  mode?: "scroll" | "interactive";
  initialPreset?: SplitPresetId;
  reducedMotion?: boolean | null;
  className?: string;
}

const PRESETS: readonly { id: SplitPresetId; label: string; split: number; summary: string }[] = [
  {
    id: "database",
    label: "Base de Dados",
    split: 0.25,
    summary:
      "Corte a 25%: foco na fundação relacional (MySQL, MariaDB e PostgreSQL) e na integridade dos requisitos levantados com o cliente.",
  },
  {
    id: "fullstack",
    label: "Ligação Full-Stack",
    split: 0.5,
    summary:
      "Corte equilibrado a 50%: articulação entre a lógica Back-End (PHP, Laravel, Node.js, ExpressJS, Jest) e a entrega na interface web.",
  },
  {
    id: "interface",
    label: "Interface",
    split: 0.75,
    summary:
      "Corte a 75%: prioridade à camada Front-End (HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade)) em produção responsiva.",
  },
];

const STRATA = [
  { x: 44, y: 112, h: 116, k: "Persistência SQL", t: "Base de Dados", s1: "MySQL, MariaDB", s2: "PostgreSQL", cls: "sdc-strata-l" },
  { x: 340, y: 104, h: 132, k: "Servidor e APIs", t: "Lógica Back-End", s1: "PHP, Laravel, Node.js", s2: "ExpressJS, Jest", cls: undefined },
  { x: 636, y: 112, h: 116, k: "Cliente Web", t: "Interface Web", s1: "HTML, CSS, JS, TS", s2: "Angular, Laravel (Blade)", cls: "sdc-strata-r" },
] as const;

const MOBILE_STRATA = [
  { y: 58, k: "Persistência SQL", t: "Base de Dados", s1: "MySQL, MariaDB", s2: "PostgreSQL", cls: "sdc-strata-l" },
  { y: 170, k: "Servidor e APIs", t: "Lógica Back-End", s1: "PHP, Laravel, Node.js", s2: "ExpressJS, Jest", cls: undefined },
  { y: 282, k: "Cliente Web", t: "Interface Web", s1: "HTML, CSS, JS, TS", s2: "Angular, Laravel (Blade)", cls: "sdc-strata-r" },
] as const;

function DuotoneArchitectureSvg({ negative }: { negative?: boolean }) {
  const stroke = negative ? "#F8FAF7" : "#10261F";
  const muted = negative ? "#B5C9BF" : "#3F554B";
  const accent = negative ? "#F2B8C6" : "#8C1D40";
  const fill = negative ? "#19362C" : "#F8FAF7";
  const grid = negative ? "rgba(181,201,191,0.14)" : "rgba(16,38,31,0.09)";

  return (
    <>
      <svg
        className="sdc-svg sdc-svg--desktop"
        viewBox="0 0 880 340"
        role={negative ? undefined : "img"}
        aria-label={negative ? undefined : "Diagrama técnico Full-Stack: Base de Dados, Lógica Back-End e Interface Web"}
        aria-hidden={negative ? "true" : undefined}
      >
        <path d="M0 85H880M0 170H880M0 255H880M220 0V340M440 0V340M660 0V340" stroke={grid} strokeWidth="1" fill="none" />
        <rect x="24" y="24" width="832" height="292" rx="2" fill="none" stroke={muted} strokeDasharray="4 6" />
        <path d="M244 170H340M540 170H636" pathLength={100} fill="none" stroke={accent} strokeWidth="2" />
        <path d="M736 112V62H144V112" pathLength={100} fill="none" stroke={muted} strokeWidth="1.25" strokeDasharray="5 4" />

        {STRATA.map((b, i) => {
          const cx = b.x + 100;
          const mid = i === 1;
          return (
            <g key={b.t} className={b.cls}>
              <rect x={b.x} y={b.y} width="200" height={b.h} rx="2" fill={fill} stroke={mid ? accent : stroke} strokeWidth={mid ? 2 : 1.5} />
              {!mid && <line x1={b.x} y1={b.y + 26} x2={b.x + 200} y2={b.y + 26} stroke={accent} strokeWidth="1.5" />}
              <text x={cx} y={130} textAnchor="middle" fill={accent} className="sdc-svg-sub">{b.k}</text>
              <text x={cx} y={mid ? 164 : 168} textAnchor="middle" fill={stroke} className="sdc-svg-label">{b.t}</text>
              <text x={cx} y={mid ? 190 : 192} textAnchor="middle" fill={muted} className="sdc-svg-sub">{b.s1}</text>
              <text x={cx} y={mid ? 209 : 210} textAnchor="middle" fill={muted} className="sdc-svg-sub">{b.s2}</text>
            </g>
          );
        })}

        <text x="440" y="52" textAnchor="middle" fill={muted} className="sdc-svg-sub">Ciclo pedido HTTP, validação de domínio e resposta estruturada</text>
        <text x="44" y="294" textAnchor="start" fill={muted} className="sdc-svg-sub">Estrutura e Servidor</text>
        <text x="836" y="294" textAnchor="end" fill={muted} className="sdc-svg-sub">Interface e Leitura</text>
      </svg>

      <svg
        className="sdc-svg sdc-svg--mobile"
        viewBox="0 0 340 420"
        role={negative ? undefined : "img"}
        aria-label={negative ? undefined : "Diagrama técnico Full-Stack vertical: Base de Dados, Lógica Back-End e Interface Web"}
        aria-hidden={negative ? "true" : undefined}
      >
        <path d="M0 105H340M0 210H340M0 315H340M170 0V420" stroke={grid} strokeWidth="1" fill="none" />
        <rect x="14" y="14" width="312" height="392" rx="2" fill="none" stroke={muted} strokeDasharray="4 6" />
        <path d="M170 152V170M170 264V282" pathLength={100} fill="none" stroke={accent} strokeWidth="2" />

        {MOBILE_STRATA.map((b, i) => {
          const mid = i === 1;
          return (
            <g key={b.t} className={b.cls}>
              <rect x="26" y={b.y} width="288" height="94" rx="2" fill={fill} stroke={mid ? accent : stroke} strokeWidth={mid ? 2 : 1.5} />
              <line x1="26" y1={b.y} x2="314" y2={b.y} stroke={accent} strokeWidth="2" />
              <text x="170" y={b.y + 21} textAnchor="middle" fill={accent} className="sdc-svg-mob-sub">{b.k}</text>
              <text x="170" y={b.y + 44} textAnchor="middle" fill={stroke} className="sdc-svg-mob-label">{b.t}</text>
              <text x="170" y={b.y + 65} textAnchor="middle" fill={muted} className="sdc-svg-mob-sub">{b.s1}</text>
              <text x="170" y={b.y + 82} textAnchor="middle" fill={muted} className="sdc-svg-mob-sub">{b.s2}</text>
            </g>
          );
        })}

        <text x="26" y="396" textAnchor="start" fill={muted} className="sdc-svg-mob-sub">Estrutura e Servidor</text>
        <text x="314" y="396" textAnchor="end" fill={muted} className="sdc-svg-mob-sub">Interface e Leitura</text>
      </svg>
    </>
  );
}

export function SplitDepthCurtain({
  heading = "Do planeamento até à publicação",
  headingAs = "h2",
  description = "Bases de dados relacionais, lógica interna no servidor e interfaces claras para o utilizador — trabalhadas como um único sistema coerente.",
  mode = "scroll",
  initialPreset = "fullstack",
  reducedMotion,
  className,
}: SplitDepthCurtainProps) {
  const HeadingTag = headingAs;
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const [manualPreset, setManualPreset] = useState<SplitPresetId | null>(
    mode === "interactive" ? initialPreset : null,
  );

  const inViewport = useInViewport(rootRef, { rootMargin: "120px 0px", threshold: 0 });

  const applySplit = useCallback((split: number, shiftFactor: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const clamped = clamp01(split);
    stage.style.setProperty("--sdc-split", clamped.toFixed(4));
    stage.style.setProperty("--sdc-shift-a", `${(shiftFactor * 8).toFixed(2)}px`);
    stage.style.setProperty("--sdc-shift-b", `${(-shiftFactor * 8).toFixed(2)}px`);
    if (readoutRef.current) {
      readoutRef.current.textContent = `Corte ${Math.round(clamped * 100)}%`;
    }
  }, []);

  const isScrollControlled = mode === "scroll" && manualPreset === null && !isReduced;

  const handleScrollProgress = useCallback(
    (progress: number) => {
      if (!isScrollControlled) return;
      const p = clamp01(progress);
      applySplit(lerp(0.18, 0.82, p), lerp(-1, 1, p));
    },
    [isScrollControlled, applySplit],
  );

  useScrollProgress(rootRef, {
    mode: "viewport",
    disabled: isReduced,
    paused: !isScrollControlled || !inViewport,
    fallbackProgress: 0.5,
    emitState: false,
    onProgress: handleScrollProgress,
  });

  useEffect(() => {
    if (manualPreset !== null) {
      const found = PRESETS.find((p) => p.id === manualPreset) ?? PRESETS[1];
      if (found) applySplit(found.split, 0);
      return;
    }
    if (isReduced) {
      applySplit(0.5, 0);
      if (readoutRef.current) readoutRef.current.textContent = "Corte estático 50%";
    }
  }, [manualPreset, isReduced, applySplit]);

  const activePreset = PRESETS.find((p) => p.id === manualPreset) ?? null;

  return (
    <section
      ref={rootRef}
      className={className ? `sdc-root ${className}` : "sdc-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      data-animated-preset={manualPreset !== null && !isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div className="sdc-header">
        <div>
          <HeadingTag className="sdc-heading">{heading}</HeadingTag>
          {description && <p className="sdc-desc">{description}</p>}
        </div>
        <span ref={readoutRef} className="sdc-readout">
          {isReduced ? "Corte estático 50%" : "Corte 50%"}
        </span>
      </div>

      <div className="sdc-controls" role="group" aria-label="Selecionar corte do diagrama">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="sdc-btn"
            aria-pressed={manualPreset === preset.id}
            onClick={() => setManualPreset(preset.id)}
          >
            {preset.label}
          </button>
        ))}

        {mode === "scroll" && manualPreset !== null && !isReduced && (
          <button
            type="button"
            className="sdc-btn sdc-btn--reset"
            onClick={() => setManualPreset(null)}
          >
            Retomar scroll
          </button>
        )}
      </div>

      <div ref={stageRef} className="sdc-stage">
        <div className="sdc-layer sdc-layer--pos">
          <DuotoneArchitectureSvg />
        </div>
        <div className="sdc-layer sdc-layer--neg" aria-hidden="true">
          <DuotoneArchitectureSvg negative />
        </div>
        <div className="sdc-seam" aria-hidden="true">
          <div className="sdc-seam-line" />
          <div className="sdc-seam-handle">|</div>
        </div>
      </div>

      <p className="sdc-status" role="status" aria-live="polite">
        {activePreset
          ? activePreset.summary
          : isReduced
            ? "Modo estático equilibrado a 50%. Utilize os botões acima para inspecionar cada camada."
            : "Deslize a página para mover a cortina duotone ou escolha um corte fixo acima."}
      </p>
    </section>
  );
}
