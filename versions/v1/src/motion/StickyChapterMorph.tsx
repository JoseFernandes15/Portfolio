import { useCallback, useEffect, useRef, useState } from "react";
import { PROCESS_STAGES, type ProcessStage } from "../data/portfolio";
import { clamp01, lerp, segmentProgress, smoothstep } from "./math";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import styles from "./StickyChapterMorph.module.css";

export interface StickyChapterMorphProps {
  heading?: string;
  stages?: readonly ProcessStage[];
  reducedMotion?: boolean | null;
  className?: string;
}

const COMPACT_MEDIA_QUERY = "(max-width: 959px)";

function readIsCompact(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(COMPACT_MEDIA_QUERY).matches;
}

function useIsCompactViewport(): boolean {
  const [compact, setCompact] = useState<boolean>(readIsCompact);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia(COMPACT_MEDIA_QUERY);
    setCompact(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return compact;
}

const STAGE_PROGRESS_TARGETS = [0.12, 0.36, 0.64, 1] as const;

export function StickyChapterMorph({
  heading = "Do planeamento até à publicação",
  stages = PROCESS_STAGES,
  reducedMotion,
  className,
}: StickyChapterMorphProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const isCompact = useIsCompactViewport();
  const useStaticInteractive = isReduced || isCompact;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageShellRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  // Refs diretas para mutação SVG/CSSOM em rAF (zero re-render a 60Hz)
  const outlineRef = useRef<SVGPathElement | null>(null);
  const axesRef = useRef<SVGGElement | null>(null);
  const dbSlabRef = useRef<SVGGElement | null>(null);
  const dbKeysRef = useRef<SVGPathElement | null>(null);
  const backSlabRef = useRef<SVGGElement | null>(null);
  const backRoutesRef = useRef<SVGPathElement | null>(null);
  const connectorsRef = useRef<SVGPathElement | null>(null);
  const frontSlabRef = useRef<SVGGElement | null>(null);
  const frontGridRef = useRef<SVGGElement | null>(null);
  const finalFrameRef = useRef<SVGRectElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    isReduced ? stages.length - 1 : 0,
  );

  const applyBlueprintProgress = useCallback(
    (rawProgress: number, updateChapterIndex: boolean) => {
      const p = clamp01(rawProgress);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (readoutRef.current) {
        readoutRef.current.textContent = isReduced
          ? "Sistema completo"
          : `${Math.round(p * 100)}%`;
      }

      // 0% -> 22%: Contorno ortogonal da planta-base e eixos
      const planT = smoothstep(0, 0.22, p);
      if (outlineRef.current) {
        outlineRef.current.style.strokeDashoffset = `${((1 - planT) * 100).toFixed(2)}`;
      }
      if (axesRef.current) {
        axesRef.current.style.opacity = lerp(0.25, 1, planT).toFixed(3);
      }

      // 18% -> 46%: Laje Base de Dados (MySQL, MariaDB, PostgreSQL)
      const dbT = smoothstep(0.18, 0.46, p);
      if (dbSlabRef.current) {
        const y = lerp(26, 0, dbT);
        const sy = lerp(0.86, 1, dbT);
        dbSlabRef.current.style.opacity = lerp(0.14, 1, dbT).toFixed(3);
        dbSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px) scaleY(${sy.toFixed(3)})`;
      }
      if (dbKeysRef.current) {
        const keyDraw = segmentProgress(p, 0.22, 0.48);
        dbKeysRef.current.style.strokeDashoffset = `${((1 - keyDraw) * 100).toFixed(2)}`;
      }

      // 42% -> 72%: Laje Lógica Back-End (sobe -44px desde a base) + conectores verticais
      const backT = smoothstep(0.42, 0.72, p);
      if (backSlabRef.current) {
        const y = lerp(18, -44, backT);
        backSlabRef.current.style.opacity = lerp(0.08, 1, backT).toFixed(3);
        backSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
      }
      if (backRoutesRef.current) {
        const routeDraw = segmentProgress(p, 0.48, 0.74);
        backRoutesRef.current.style.strokeDashoffset = `${((1 - routeDraw) * 100).toFixed(2)}`;
      }
      if (connectorsRef.current) {
        const connDraw = segmentProgress(p, 0.44, 0.84);
        connectorsRef.current.style.strokeDashoffset = `${((1 - connDraw) * 100).toFixed(2)}`;
      }

      // 66% -> 92%: Laje Interface Front-End (sobe -88px) + grelha revelada por clip-path
      const frontT = smoothstep(0.66, 0.92, p);
      if (frontSlabRef.current) {
        const y = lerp(-24, -88, frontT);
        frontSlabRef.current.style.opacity = lerp(0.06, 1, frontT).toFixed(3);
        frontSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
      }
      if (frontGridRef.current) {
        const insetRight = ((1 - frontT) * 100).toFixed(1);
        frontGridRef.current.style.clipPath = `inset(0% ${insetRight}% 0% 0%)`;
        frontGridRef.current.style.opacity = lerp(0.15, 1, frontT).toFixed(3);
      }

      // 88% -> 100%: Enquadramento contínuo em cobalto #1446A0 (sistema publicado)
      const publishT = smoothstep(0.86, 1, p);
      if (finalFrameRef.current) {
        finalFrameRef.current.style.strokeDashoffset = `${((1 - publishT) * 100).toFixed(2)}`;
        finalFrameRef.current.style.opacity = publishT > 0.02 ? "1" : "0";
      }

      if (updateChapterIndex) {
        const idx =
          p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : Math.min(3, stages.length - 1);
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      }
    },
    [isReduced, stages.length],
  );

  const handleScrollProgress = useCallback(
    (progress: number) => {
      applyBlueprintProgress(progress, true);
    },
    [applyBlueprintProgress],
  );

  useScrollProgress(trackRef, {
    mode: "sticky",
    disabled: useStaticInteractive,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleScrollProgress,
  });

  // Em reduced-motion mostra sempre o sistema completo (100%); em mobile sincroniza com o botão selecionado.
  useEffect(() => {
    if (isReduced) {
      applyBlueprintProgress(1, false);
      return;
    }
    if (isCompact) {
      const targetProgress = STAGE_PROGRESS_TARGETS[activeIndex] ?? 1;
      applyBlueprintProgress(targetProgress, false);
    }
  }, [isReduced, isCompact, activeIndex, applyBlueprintProgress]);

  const activeStage = stages[activeIndex] ?? stages[0];

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    if (!isReduced) {
      const targetProgress = STAGE_PROGRESS_TARGETS[index] ?? 1;
      applyBlueprintProgress(targetProgress, false);
    }
  };

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="planta-camadas-heading"
    >
      <div className="v1-container">
        <div className={styles.sectionHead}>
          <h2 id="planta-camadas-heading" className={styles.heading}>
            {heading}
          </h2>
          <p className={styles.lead}>
            Cada projeto atravessa quatro camadas ligadas entre si, desde o levantamento de
            requisitos até à interface publicada.
          </p>
        </div>

        {useStaticInteractive && (
          <div
            className={styles.stageTabs}
            role="tablist"
            aria-label="Selecionar camada da arquitetura"
          >
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={
                  index === activeIndex
                    ? `${styles.stageTab} ${styles.stageTabActive}`
                    : styles.stageTab
                }
                onClick={() => handleSelectStage(index)}
              >
                {stage.label}
              </button>
            ))}
          </div>
        )}

        <div
          ref={trackRef}
          className={styles.track}
          data-reduced-motion={isReduced ? "true" : "false"}
          data-compact={isCompact ? "true" : "false"}
        >
          <div className={styles.columns}>
            <ol className={styles.chapters}>
              {stages.map((stage, index) => {
                const isActive = index === activeIndex;
                return (
                  <li
                    key={stage.id}
                    className={styles.chapter}
                    data-active={isActive ? "true" : "false"}
                  >
                    <div className={styles.chapterRule} aria-hidden="true" />
                    <h3 className={styles.chapterTitle}>{stage.title}</h3>
                    <p className={styles.chapterDesc}>{stage.description}</p>
                    <ul className={styles.techList} aria-label={`Tecnologias de ${stage.label}`}>
                      {stage.technologies.map((tech) => (
                        <li key={tech} className={styles.techItem}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>

            <div ref={stageShellRef} className={styles.stickyCol}>
              <div className={styles.stagePanel}>
                <div className={styles.stageHeader}>
                  <span className={styles.stageTitle}>
                    {activeStage ? activeStage.title : "Planta em Camadas"}
                  </span>
                  <span ref={readoutRef} className={`${styles.stageReadout} v1-tabular`}>
                    {isReduced ? "Sistema completo" : "0%"}
                  </span>
                </div>

                <div className={styles.progressTrack} aria-hidden="true">
                  <div ref={progressBarRef} className={styles.progressFill} />
                </div>

                <div className={styles.svgFrame}>
                  <svg
                    className={styles.blueprintSvg}
                    viewBox="0 0 600 480"
                    role="img"
                    aria-label="Planta técnica em camadas: Planeamento, Base de Dados, Lógica Back-End e Interface Front-End"
                  >
                    {/* Grelha arquitetónica sutil */}
                    <g ref={axesRef} className={styles.svgAxes}>
                      <line x1="40" y1="430" x2="560" y2="430" stroke="#CBD4DF" strokeWidth="1" />
                      <line x1="40" y1="48" x2="40" y2="430" stroke="#CBD4DF" strokeWidth="1" />
                      <line
                        x1="300"
                        y1="56"
                        x2="300"
                        y2="424"
                        stroke="#CBD4DF"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <text x="52" y="452" className={styles.svgCoord}>
                        Eixo estrutural Full-Stack
                      </text>
                      <text x="556" y="452" textAnchor="end" className={styles.svgCoord}>
                        Escala modular
                      </text>
                    </g>

                    {/* 0% — Contorno ortogonal da planta-base */}
                    <path
                      ref={outlineRef}
                      d="M 70 398 L 530 398 L 530 76 L 70 76 Z"
                      pathLength={100}
                      fill="none"
                      stroke="#68788C"
                      strokeWidth="1.25"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />

                    {/* Eixos verticais de dados entre lajes */}
                    <path
                      ref={connectorsRef}
                      d="M 190 342 L 190 156 M 300 342 L 300 156 M 410 342 L 410 156"
                      pathLength={100}
                      fill="none"
                      stroke="#1446A0"
                      strokeWidth="1.5"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />

                    {/* 25% — Laje Base de Dados */}
                    <g ref={dbSlabRef} className={styles.svgSlab}>
                      <polygon
                        points="300,294 504,342 300,390 96,342"
                        fill="#E4E9F0"
                        stroke="#121C27"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="176"
                        y="328"
                        width="68"
                        height="26"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <rect
                        x="266"
                        y="328"
                        width="68"
                        height="26"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <rect
                        x="356"
                        y="328"
                        width="68"
                        height="26"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <path
                        ref={dbKeysRef}
                        d="M 244 341 L 266 341 M 334 341 L 356 341"
                        pathLength={100}
                        fill="none"
                        stroke="#1446A0"
                        strokeWidth="2.5"
                        strokeDasharray="100"
                        strokeDashoffset={isReduced ? 0 : 100}
                      />
                      <text x="210" y="345" textAnchor="middle" className={styles.svgChipText}>
                        MySQL
                      </text>
                      <text x="300" y="345" textAnchor="middle" className={styles.svgChipText}>
                        MariaDB
                      </text>
                      <text x="390" y="345" textAnchor="middle" className={styles.svgChipText}>
                        PostgreSQL
                      </text>
                      <text x="108" y="384" className={styles.svgLayerLabel}>
                        Base de Dados
                      </text>
                    </g>

                    {/* 50% — Laje Lógica Back-End */}
                    <g ref={backSlabRef} className={styles.svgSlab}>
                      <polygon
                        points="300,248 504,296 300,344 96,296"
                        fill="#F2F4F7"
                        stroke="#121C27"
                        strokeWidth="1.5"
                      />
                      <path
                        ref={backRoutesRef}
                        d="M 164 296 L 236 296 L 262 280 L 338 280 L 364 296 L 436 296"
                        pathLength={100}
                        fill="none"
                        stroke="#1446A0"
                        strokeWidth="2"
                        strokeDasharray="100"
                        strokeDashoffset={isReduced ? 0 : 100}
                      />
                      <circle cx="190" cy="296" r="4" fill="#1446A0" />
                      <circle cx="300" cy="280" r="4.5" fill="#1446A0" />
                      <circle cx="410" cy="296" r="4" fill="#121C27" />
                      <text x="300" y="314" textAnchor="middle" className={styles.svgChipText}>
                        PHP, Laravel, Node.js, ExpressJS, Jest
                      </text>
                      <text x="108" y="338" className={styles.svgLayerLabel}>
                        Lógica Back-End e APIs
                      </text>
                    </g>

                    {/* 75% — Laje Interface Front-End */}
                    <g ref={frontSlabRef} className={styles.svgSlab}>
                      <polygon
                        points="300,202 504,250 300,298 96,250"
                        fill="#FFFFFF"
                        stroke="#1446A0"
                        strokeWidth="1.75"
                      />
                      <g ref={frontGridRef} className={styles.svgFrontGrid}>
                        <rect
                          x="182"
                          y="232"
                          width="236"
                          height="36"
                          fill="#F2F4F7"
                          stroke="#1446A0"
                          strokeWidth="1.25"
                        />
                        <line x1="258" y1="232" x2="258" y2="268" stroke="#68788C" strokeWidth="1" />
                        <line x1="342" y1="232" x2="342" y2="268" stroke="#68788C" strokeWidth="1" />
                        <text x="300" y="254" textAnchor="middle" className={styles.svgChipText}>
                          HTML, CSS, TS, Angular, Blade
                        </text>
                      </g>
                      <text x="108" y="292" className={styles.svgLayerLabelAccent}>
                        Interface Front-End
                      </text>
                    </g>

                    {/* 100% — Contorno contínuo de sistema publicado */}
                    <rect
                      ref={finalFrameRef}
                      x="58"
                      y="64"
                      width="484"
                      height="346"
                      pathLength={100}
                      fill="none"
                      stroke="#1446A0"
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />
                  </svg>
                </div>

                <div className={styles.stageFooter}>
                  <span className={styles.stageFooterNote}>
                    {activeStage ? activeStage.label : "Planeamento"}
                  </span>
                  <span className={styles.stageFooterStatus}>
                    {isReduced
                      ? "Modo estático (movimento reduzido)"
                      : isCompact
                        ? "Selecione uma camada acima"
                        : "Transformação ligada ao scroll"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
