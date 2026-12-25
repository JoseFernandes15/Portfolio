import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, lerp, smoothstep } from "./math";
import { drawAbysmalTopography } from "./ScrollReactiveCanvasField";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import type { TimelineChapter } from "../data/portfolio";
import "./StickyChapterMorph.css";

export interface StickyChapterMorphProps {
  heading: string;
  intro?: string;
  chapters: readonly TimelineChapter[];
  reducedMotion?: boolean | null;
  className?: string;
}

const COMPACT_MEDIA_QUERY = "(max-width: 959px)";
const STATIC_PROGRESS = 0.5;
const STAGE_PROGRESS_POINTS = [0, 0.28, 0.52, 0.82] as const;

// 4 formas geométricas de abertura (8 vértices para interpolação suave sem saltos)
const APERTURE_KEYFRAMES: readonly (readonly [number, number][])[] = [
  // 0% — Quadrado geométrico (inset 16%)
  [
    [16, 16],
    [84, 16],
    [84, 16],
    [84, 84],
    [84, 84],
    [16, 84],
    [16, 84],
    [16, 16],
  ],
  // 25% — Moldura estruturada para 3 camadas (inset 11%)
  [
    [11, 11],
    [89, 11],
    [89, 11],
    [89, 89],
    [89, 89],
    [11, 89],
    [11, 89],
    [11, 11],
  ],
  // 50% — Chanfro octogonal técnico (marco 2022)
  [
    [20, 8],
    [80, 8],
    [92, 20],
    [92, 80],
    [80, 92],
    [20, 92],
    [8, 80],
    [8, 20],
  ],
  // 75%–100% — Abertura alargada (inset 4%)
  [
    [4, 4],
    [96, 4],
    [96, 4],
    [96, 96],
    [96, 96],
    [4, 96],
    [4, 96],
    [4, 4],
  ],
];

function interpolateApertureClip(progress: number): string {
  const p = clamp01(progress);
  const segmentCount = APERTURE_KEYFRAMES.length - 1;
  const scaled = p * segmentCount;
  const lowerIdx = Math.min(Math.floor(scaled), segmentCount - 1);
  const upperIdx = lowerIdx + 1;
  const t = smoothstep(0, 1, scaled - lowerIdx);

  const from = APERTURE_KEYFRAMES[lowerIdx];
  const to = APERTURE_KEYFRAMES[upperIdx];
  if (!from || !to) {
    return "polygon(4% 4%, 96% 4%, 96% 4%, 96% 96%, 96% 96%, 4% 96%, 4% 96%, 4% 4%)";
  }

  const pts = from.map((pt, idx) => {
    const target = to[idx] ?? pt;
    const x = lerp(pt[0], target[0], t).toFixed(2);
    const y = lerp(pt[1], target[1], t).toFixed(2);
    return `${x}% ${y}%`;
  });

  return `polygon(${pts.join(", ")})`;
}

function applyChamberVars(
  chamber: HTMLElement,
  progress: number,
  isStatic: boolean,
): void {
  const p = clamp01(progress);
  const s = chamber.style;

  s.setProperty("--v2-topo-p", p.toFixed(4));
  s.setProperty(
    "--v2-topo-clip",
    isStatic
      ? "polygon(4% 4%, 96% 4%, 96% 4%, 96% 96%, 96% 96%, 4% 96%, 4% 96%, 4% 4%)"
      : interpolateApertureClip(p),
  );

  // Núcleo de 3 anéis concêntricos com nitidez clara desde 0%–25%
  const ringsPresence =
    smoothstep(0.05, 0.25, p) * (1 - smoothstep(0.72, 0.94, p) * 0.35);
  const ringRot = lerp(0, 22, smoothstep(0.12, 0.55, p));
  const ringScale = lerp(0.92, 1, smoothstep(0.12, 0.45, p));

  s.setProperty("--v2-rings-op", (0.58 + ringsPresence * 0.42).toFixed(3));
  s.setProperty("--v2-rings-rot", `${ringRot.toFixed(2)}deg`);
  s.setProperty("--v2-rings-scale", ringScale.toFixed(3));

  // Eixo de convergência 2022 (50%)
  const axisPresence =
    smoothstep(0.36, 0.52, p) * (1 - smoothstep(0.64, 0.84, p));
  s.setProperty("--v2-axis-op", (0.28 + axisPresence * 0.72).toFixed(3));
}

function useCompactViewport(): boolean {
  const [compact, setCompact] = useState<boolean>(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return false;
    }
    return window.matchMedia(COMPACT_MEDIA_QUERY).matches;
  });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mq = window.matchMedia(COMPACT_MEDIA_QUERY);
    setCompact(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setCompact(event.matches);
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return compact;
}

export function StickyChapterMorph({
  heading,
  intro,
  chapters,
  reducedMotion,
  className,
}: StickyChapterMorphProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const isCompact = useCompactViewport();

  const layoutRef = useRef<HTMLDivElement | null>(null);
  const chamberRef = useRef<HTMLDivElement | null>(null);
  const canvasBoxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const progressRef = useRef<number>(isReduced ? STATIC_PROGRESS : 0);
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const [activeIndex, setActiveIndex] = useState<number>(isReduced ? 2 : 0);

  const inViewport = useInViewport(layoutRef, {
    rootMargin: "160px 0px",
    threshold: 0,
    initialValue: true,
  });

  const renderCanvas = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = sizeRef.current;
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawAbysmalTopography(ctx, width, height, progress, {
        variant: "topology",
        compact: isCompact || width < 420,
      });
    },
    [isCompact],
  );

  // Sincronização de dimensão do Canvas com DPR <= 2 e ResizeObserver
  useEffect(() => {
    const box = canvasBoxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const syncSize = () => {
      const rect = box.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      renderCanvas(isReduced ? STATIC_PROGRESS : progressRef.current);
    };

    syncSize();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncSize, { passive: true });
      return () => window.removeEventListener("resize", syncSize);
    }

    const observer = new ResizeObserver(syncSize);
    observer.observe(box);

    return () => {
      observer.disconnect();
    };
  }, [isReduced, renderCanvas]);

  const applyVisualState = useCallback(
    (progress: number, isStatic: boolean, readoutLabel?: string) => {
      progressRef.current = progress;
      if (chamberRef.current) {
        applyChamberVars(chamberRef.current, progress, isStatic);
      }
      renderCanvas(progress);
      if (readoutRef.current) {
        readoutRef.current.textContent =
          readoutLabel ?? (isStatic ? "Estático" : `${Math.round(progress * 100)}%`);
      }
    },
    [renderCanvas],
  );

  const handleScrollProgress = useCallback(
    (progress: number) => {
      if (isReduced) return;
      applyVisualState(progress, false);
      const nextIdx = Math.min(
        chapters.length - 1,
        Math.floor(progress * chapters.length * 0.9999),
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    },
    [isReduced, applyVisualState, chapters.length],
  );

  // Separação rigorosa: `disabled` apenas para reduced-motion; `paused` para compacto/fora da viewport
  useScrollProgress(layoutRef, {
    mode: "sticky",
    disabled: isReduced,
    paused: isCompact || !inViewport,
    fallbackProgress: STATIC_PROGRESS,
    emitState: false,
    onProgress: handleScrollProgress,
  });

  // Em movimento reduzido: fotograma estático calibrado (50%) e abertura plena
  useEffect(() => {
    if (isReduced) {
      applyVisualState(STATIC_PROGRESS, true, "Estático");
      setActiveIndex(2);
    }
  }, [isReduced, applyVisualState]);

  // Em viewport compacta (< 960px): seleção manual controla a etapa do Canvas sem saltar a scrollY=0
  useEffect(() => {
    if (isCompact && !isReduced) {
      const targetProgress = STAGE_PROGRESS_POINTS[activeIndex] ?? 0;
      applyVisualState(
        targetProgress,
        false,
        `Etapa ${activeIndex + 1}/${chapters.length}`,
      );
    }
  }, [isCompact, isReduced, activeIndex, chapters.length, applyVisualState]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    const targetProgress = STAGE_PROGRESS_POINTS[index] ?? 0;
    applyVisualState(
      targetProgress,
      isReduced,
      isReduced ? "Estático" : `Etapa ${index + 1}/${chapters.length}`,
    );
  };

  const initialReadout = isReduced
    ? "Estático"
    : isCompact
      ? `Etapa ${activeIndex + 1}/${chapters.length}`
      : "0%";

  return (
    <section
      className={className ? `v2-topology ${className}` : "v2-topology"}
      data-reduced-motion={isReduced ? "true" : "false"}
      data-compact={isCompact ? "true" : "false"}
      aria-labelledby="percurso-titulo"
    >
      <div className="v2-topology__header">
        <div className="v2-topology__heading-group">
          <h2 id="percurso-titulo" className="v2-topology__title">
            {heading}
          </h2>
          {intro && <p className="v2-topology__intro">{intro}</p>}
        </div>
        <span ref={readoutRef} className="v2-topology__readout v2-tabular">
          {initialReadout}
        </span>
      </div>

      <div ref={layoutRef} className="v2-topology__layout">
        <div className="v2-topology__sticky-col">
          <div ref={chamberRef} className="v2-topology__chamber">
            <div ref={canvasBoxRef} className="v2-topology__canvas-box">
              <canvas
                ref={canvasRef}
                className="v2-topology__canvas"
                aria-hidden="true"
              />

              <div className="v2-topology__lens" aria-hidden="true">
                <div className="v2-topology__rings">
                  <span className="v2-topology__ring v2-topology__ring--outer" />
                  <span className="v2-topology__ring v2-topology__ring--mid" />
                  <span className="v2-topology__ring v2-topology__ring--inner" />
                </div>
                <div className="v2-topology__axis" />
              </div>

              <div className="v2-topology__chamber-meta">
                <span className="v2-topology__period-display v2-tabular">
                  {activeChapter?.period ?? "2019–2020"}
                </span>
                <span className="v2-topology__coordinate">
                  {activeChapter?.stageCoordinate ?? ""}
                </span>
              </div>
            </div>

            <div className="v2-topology__progress-bar" aria-hidden="true">
              <div className="v2-topology__progress-fill" />
            </div>
          </div>

          <div
            className="v2-topology__stage-controls"
            role="group"
            aria-label="Selecionar etapa do percurso"
          >
            {chapters.map((chapter, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className="v2-topology__stage-btn v2-tabular"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectStage(index)}
                >
                  {chapter.period}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="v2-topology__chapters">
          {chapters.map((chapter, index) => {
            const isActive = !isReduced && index === activeIndex;
            return (
              <li
                key={chapter.id}
                className="v2-topology__chapter"
                data-active={isActive ? "true" : "false"}
              >
                <div className="v2-topology__chapter-period v2-tabular">
                  {chapter.period}
                </div>
                <h3 className="v2-topology__chapter-title">{chapter.title}</h3>
                <p className="v2-topology__chapter-body">{chapter.body}</p>
                <ul className="v2-topology__highlights">
                  {chapter.highlights.map((item) => (
                    <li key={item} className="v2-topology__highlight">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
