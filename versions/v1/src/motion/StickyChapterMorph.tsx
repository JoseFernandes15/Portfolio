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

const STAGE_PROGRESS_TARGETS = [0.14, 0.4, 0.68, 1] as const;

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
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  // Refs diretas para mutação SVG/CSSOM em rAF (zero re-render a 60Hz)
  const outlineRef = useRef<SVGPathElement | null>(null);
  const planReticleRef = useRef<SVGGElement | null>(null);
  const dbSlabRef = useRef<SVGGElement | null>(null);
  const dbKeysRef = useRef<SVGPathElement | null>(null);
  const connDbToBackRef = useRef<SVGPathElement | null>(null);
  const backSlabRef = useRef<SVGGElement | null>(null);
  const backRoutesRef = useRef<SVGPathElement | null>(null);
  const connBackToFrontRef = useRef<SVGPathElement | null>(null);
  const frontSlabRef = useRef<SVGGElement | null>(null);
  const frontGridRef = useRef<SVGGElement | null>(null);
  const finalFrameRef = useRef<SVGRectElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    isReduced ? stages.length - 1 : 0,
  );

  const applyBlueprintProgress = useCallback(
    (rawProgress: number, syncActiveFromViewport: boolean, compactStepIndex?: number) => {
      const p = clamp01(rawProgress);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (readoutRef.current) {
        if (isReduced) {
          readoutRef.current.textContent = "Sistema completo";
        } else if (isCompact) {
          const idx = compactStepIndex ?? activeIndex;
          readoutRef.current.textContent = `Etapa ${idx + 1}/${stages.length}`;
        } else {
          readoutRef.current.textContent = `${Math.round(p * 100)}%`;
        }
      }

      // 0% -> 10%: Contorno ortogonal da planta-base e retícula de requisitos
      const planT = smoothstep(0, 0.1, p);
      if (outlineRef.current) {
        outlineRef.current.style.strokeDashoffset = `${((1 - planT) * 100).toFixed(2)}`;
      }
      // Retícula de planeamento visível apenas na fase inicial, desvanece antes da laje de dados
      if (planReticleRef.current) {
        const fadeOut = 1 - smoothstep(0.06, 0.12, p);
        planReticleRef.current.style.opacity = isReduced ? "0" : fadeOut.toFixed(3);
      }

      // 8% -> 18%: Laje Base de Dados (opacity: 1 nítida já aos 19% em home-1440-25.png)
      const dbT = smoothstep(0.08, 0.18, p);
      if (dbSlabRef.current) {
        const y = lerp(14, 0, dbT);
        dbSlabRef.current.style.opacity = dbT <= 0.005 ? "0" : dbT.toFixed(3);
        dbSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
      }
      if (dbKeysRef.current) {
        const keyDraw = segmentProgress(p, 0.1, 0.18);
        dbKeysRef.current.style.strokeDashoffset = `${((1 - keyDraw) * 100).toFixed(2)}`;
      }

      // 34% -> 50%: Conectores + Laje Lógica Back-End
      const conn1T = segmentProgress(p, 0.34, 0.44);
      if (connDbToBackRef.current) {
        connDbToBackRef.current.style.strokeDashoffset = `${((1 - conn1T) * 100).toFixed(2)}`;
        connDbToBackRef.current.style.opacity = conn1T <= 0.01 ? "0" : "1";
      }
      const backT = smoothstep(0.38, 0.5, p);
      if (backSlabRef.current) {
        const y = lerp(14, 0, backT);
        backSlabRef.current.style.opacity = backT <= 0.005 ? "0" : backT.toFixed(3);
        backSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
      }
      if (backRoutesRef.current) {
        const routeDraw = segmentProgress(p, 0.42, 0.54);
        backRoutesRef.current.style.strokeDashoffset = `${((1 - routeDraw) * 100).toFixed(2)}`;
      }

      // 58% -> 74%: Conectores + Laje Interface Front-End
      const conn2T = segmentProgress(p, 0.58, 0.68);
      if (connBackToFrontRef.current) {
        connBackToFrontRef.current.style.strokeDashoffset = `${((1 - conn2T) * 100).toFixed(2)}`;
        connBackToFrontRef.current.style.opacity = conn2T <= 0.01 ? "0" : "1";
      }
      const frontT = smoothstep(0.62, 0.74, p);
      if (frontSlabRef.current) {
        const y = lerp(14, 0, frontT);
        frontSlabRef.current.style.opacity = frontT <= 0.005 ? "0" : frontT.toFixed(3);
        frontSlabRef.current.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
      }
      if (frontGridRef.current) {
        const insetRight = ((1 - frontT) * 100).toFixed(1);
        frontGridRef.current.style.clipPath = `inset(0% ${insetRight}% 0% 0%)`;
        frontGridRef.current.style.opacity = frontT <= 0.005 ? "0" : "1";
      }

      // 84% -> 100%: Enquadramento contínuo cobalto #1446A0 (sistema publicado)
      const publishT = smoothstep(0.84, 1, p);
      if (finalFrameRef.current) {
        finalFrameRef.current.style.strokeDashoffset = `${((1 - publishT) * 100).toFixed(2)}`;
        finalFrameRef.current.style.opacity = publishT > 0.02 ? "1" : "0";
      }

      if (syncActiveFromViewport && typeof window !== "undefined") {
        // Sincroniza o capítulo ativo com o capítulo fisicamente mais próximo do centro da viewport
        const vh = window.innerHeight || 1;
        const focusY = vh * 0.46;
        let closestIdx = -1;
        let minDist = Number.POSITIVE_INFINITY;

        for (let i = 0; i < stages.length; i += 1) {
          const el = chapterRefs.current[i];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.height <= 0) continue;
          const centerY = rect.top + rect.height / 2;
          const dist = Math.abs(centerY - focusY);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = i;
          }
        }

        const resolvedIdx =
          closestIdx >= 0
            ? closestIdx
            : Math.min(stages.length - 1, Math.floor(p * stages.length * 0.9999));

        setActiveIndex((prev) => (prev === resolvedIdx ? prev : resolvedIdx));
      }
    },
    [isReduced, isCompact, activeIndex, stages.length],
  );

  const handleScrollProgress = useCallback(
    (progress: number) => {
      applyBlueprintProgress(progress, true);
    },
    [applyBlueprintProgress],
  );

  useScrollProgress(trackRef, {
    mode: "sticky",
    disabled: isReduced,
    paused: isCompact,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleScrollProgress,
  });

  useEffect(() => {
    if (isReduced) {
      setActiveIndex(stages.length - 1);
      applyBlueprintProgress(1, false);
      return;
    }
    if (isCompact) {
      const targetProgress = STAGE_PROGRESS_TARGETS[activeIndex] ?? 1;
      applyBlueprintProgress(targetProgress, false, activeIndex);
    }
  }, [isReduced, isCompact, activeIndex, stages.length, applyBlueprintProgress]);

  const activeStage = stages[activeIndex] ?? stages[0];

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    if (!isReduced) {
      const targetProgress = STAGE_PROGRESS_TARGETS[index] ?? 1;
      applyBlueprintProgress(targetProgress, false, index);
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
            role="group"
            aria-label="Selecionar camada da arquitetura"
          >
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                aria-pressed={index === activeIndex}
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
                    ref={(el) => {
                      chapterRefs.current[index] = el;
                    }}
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

            <div className={styles.stickyCol}>
              <div className={styles.stagePanel}>
                <div className={styles.stageHeader}>
                  <span className={styles.stageTitle}>
                    {activeStage ? activeStage.title : "Planta em Camadas"}
                  </span>
                  <span ref={readoutRef} className={`${styles.stageReadout} v1-tabular`}>
                    {isReduced
                      ? "Sistema completo"
                      : isCompact
                        ? `Etapa ${activeIndex + 1}/${stages.length}`
                        : "0%"}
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
                    {/* Eixos estruturais e cotas subtis de elevação */}
                    <g>
                      <line x1="36" y1="444" x2="564" y2="444" stroke="#CBD4DF" strokeWidth="1" />
                      <line x1="36" y1="34" x2="36" y2="444" stroke="#CBD4DF" strokeWidth="1" />
                      <line
                        x1="300"
                        y1="48"
                        x2="300"
                        y2="436"
                        stroke="#E4E9F0"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      {/* Cotas de nível das 3 lajes no eixo esquerdo */}
                      <line x1="32" y1="125" x2="42" y2="125" stroke="#68788C" strokeWidth="1.25" />
                      <line x1="32" y1="252" x2="42" y2="252" stroke="#68788C" strokeWidth="1.25" />
                      <line x1="32" y1="374" x2="42" y2="374" stroke="#68788C" strokeWidth="1.25" />
                      {/* Guias subtis de reserva para as lajes superiores (sem texto sobreposto) */}
                      <rect
                        x="76"
                        y="82"
                        width="448"
                        height="86"
                        fill="none"
                        stroke="#E4E9F0"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <rect
                        x="76"
                        y="212"
                        width="448"
                        height="80"
                        fill="none"
                        stroke="#E4E9F0"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <text x="48" y="464" className={styles.svgCoord}>
                        Eixo estrutural Full-Stack
                      </text>
                      <text x="556" y="464" textAnchor="end" className={styles.svgCoord}>
                        Escala modular
                      </text>
                    </g>

                    {/* 0% — Perímetro ortogonal da planta-base */}
                    <path
                      ref={outlineRef}
                      d="M 56 426 L 544 426 L 544 54 L 56 54 Z"
                      pathLength={100}
                      fill="none"
                      stroke="#68788C"
                      strokeWidth="1.25"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />

                    {/* Retícula exclusiva da fase Planeamento (0%..18%, desaparece antes das lajes) */}
                    <g ref={planReticleRef} className={styles.svgPlanReticle}>
                      <rect
                        x="140"
                        y="174"
                        width="320"
                        height="124"
                        fill="#F2F4F7"
                        stroke="#1446A0"
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                      />
                      <line x1="300" y1="194" x2="300" y2="278" stroke="#CBD4DF" strokeWidth="1" />
                      <line x1="164" y1="236" x2="436" y2="236" stroke="#CBD4DF" strokeWidth="1" />
                      <text x="300" y="226" textAnchor="middle" className={styles.svgLayerLabelAccent}>
                        Planeamento e requisitos
                      </text>
                      <text x="300" y="252" textAnchor="middle" className={styles.svgCoord}>
                        Definição de entidades, regras e interface
                      </text>
                    </g>

                    {/* Conectores verticais estritamente nas folgas entre lajes (zero cruzamento com texto) */}
                    <path
                      ref={connDbToBackRef}
                      d="M 180 336 L 180 292 M 300 336 L 300 292 M 420 336 L 420 292"
                      pathLength={100}
                      fill="none"
                      stroke="#1446A0"
                      strokeWidth="1.75"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />
                    <path
                      ref={connBackToFrontRef}
                      d="M 180 212 L 180 168 M 300 212 L 300 168 M 420 212 L 420 168"
                      pathLength={100}
                      fill="none"
                      stroke="#1446A0"
                      strokeWidth="1.75"
                      strokeDasharray="100"
                      strokeDashoffset={isReduced ? 0 : 100}
                    />

                    {/* 25% — Laje Base de Dados (banda y = 336..412) */}
                    <g ref={dbSlabRef} className={styles.svgSlab}>
                      <rect
                        x="76"
                        y="336"
                        width="448"
                        height="76"
                        fill="#E4E9F0"
                        stroke="#121C27"
                        strokeWidth="1.5"
                      />
                      <text x="94" y="356" className={styles.svgLayerLabel}>
                        Base de Dados
                      </text>
                      <rect
                        x="94"
                        y="368"
                        width="116"
                        height="30"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <rect
                        x="242"
                        y="368"
                        width="116"
                        height="30"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <rect
                        x="390"
                        y="368"
                        width="116"
                        height="30"
                        fill="#FFFFFF"
                        stroke="#121C27"
                        strokeWidth="1.25"
                      />
                      <path
                        ref={dbKeysRef}
                        d="M 210 383 L 242 383 M 358 383 L 390 383"
                        pathLength={100}
                        fill="none"
                        stroke="#1446A0"
                        strokeWidth="2.25"
                        strokeDasharray="100"
                        strokeDashoffset={isReduced ? 0 : 100}
                      />
                      <text x="152" y="387" textAnchor="middle" className={styles.svgChipText}>
                        MySQL
                      </text>
                      <text x="300" y="387" textAnchor="middle" className={styles.svgChipText}>
                        MariaDB
                      </text>
                      <text x="448" y="387" textAnchor="middle" className={styles.svgChipText}>
                        PostgreSQL
                      </text>
                    </g>

                    {/* 50% — Laje Lógica Back-End (banda y = 212..292) */}
                    <g ref={backSlabRef} className={styles.svgSlab}>
                      <rect
                        x="76"
                        y="212"
                        width="448"
                        height="80"
                        fill="#F2F4F7"
                        stroke="#121C27"
                        strokeWidth="1.5"
                      />
                      <text x="94" y="233" className={styles.svgLayerLabel}>
                        Lógica Back-End e APIs
                      </text>
                      <path
                        ref={backRoutesRef}
                        d="M 110 254 L 220 254 L 248 242 L 352 242 L 380 254 L 490 254"
                        pathLength={100}
                        fill="none"
                        stroke="#1446A0"
                        strokeWidth="2"
                        strokeDasharray="100"
                        strokeDashoffset={isReduced ? 0 : 100}
                      />
                      <circle cx="180" cy="254" r="4" fill="#1446A0" />
                      <circle cx="300" cy="242" r="4.5" fill="#1446A0" />
                      <circle cx="420" cy="254" r="4" fill="#121C27" />
                      <text x="300" y="278" textAnchor="middle" className={styles.svgChipText}>
                        PHP, Laravel, Node.js, ExpressJS, Jest
                      </text>
                    </g>

                    {/* 75% — Laje Interface Front-End (banda y = 82..168) */}
                    <g ref={frontSlabRef} className={styles.svgSlab}>
                      <rect
                        x="76"
                        y="82"
                        width="448"
                        height="86"
                        fill="#FFFFFF"
                        stroke="#1446A0"
                        strokeWidth="1.75"
                      />
                      <text x="94" y="103" className={styles.svgLayerLabelAccent}>
                        Interface Front-End
                      </text>
                      <g ref={frontGridRef} className={styles.svgFrontGrid}>
                        <rect
                          x="94"
                          y="114"
                          width="412"
                          height="40"
                          fill="#E9EFF9"
                          stroke="#1446A0"
                          strokeWidth="1.25"
                        />
                        <line x1="232" y1="114" x2="232" y2="154" stroke="#68788C" strokeWidth="1" />
                        <line x1="368" y1="114" x2="368" y2="154" stroke="#68788C" strokeWidth="1" />
                        <text x="163" y="138" textAnchor="middle" className={styles.svgChipText}>
                          HTML, CSS
                        </text>
                        <text x="300" y="138" textAnchor="middle" className={styles.svgChipText}>
                          JavaScript, TypeScript
                        </text>
                        <text x="437" y="138" textAnchor="middle" className={styles.svgChipText}>
                          Angular, Blade
                        </text>
                      </g>
                    </g>

                    {/* 100% — Contorno contínuo de sistema publicado */}
                    <rect
                      ref={finalFrameRef}
                      x="46"
                      y="44"
                      width="508"
                      height="392"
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
