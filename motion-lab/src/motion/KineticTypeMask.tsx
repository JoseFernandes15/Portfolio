import { useCallback, useEffect, useRef } from "react";
import { clamp01, easeOutCubic, lerp, segmentProgress } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./KineticTypeMask.css";

export interface KineticTypeMaskProps {
  lines?: readonly [string, string, string];
  note?: string;
  reducedMotion?: boolean | null;
  className?: string;
}

const DEFAULT_LINES: readonly [string, string, string] = [
  "Do planeamento à publicação.",
  "Soluções funcionais e eficientes.",
  "Base de dados, lógica e interface.",
];

export function KineticTypeMask({
  lines = DEFAULT_LINES,
  note = "Máscara tipográfica com clip-path e translação horizontal contida em overflow: hidden, sem provocar scroll lateral em 390px.",
  reducedMotion,
  className,
}: KineticTypeMaskProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);

  const inViewport = useInViewport(rootRef, {
    rootMargin: "120px 0px",
    threshold: 0,
  });

  const handleProgress = useCallback((progress: number) => {
    const node = rootRef.current;
    if (!node) return;
    const p = clamp01(progress);

    // Revelação escalonada nas primeiras metades da passagem pela viewport
    const r1 = easeOutCubic(segmentProgress(p, 0.04, 0.34));
    const r2 = easeOutCubic(segmentProgress(p, 0.12, 0.44));
    const r3 = easeOutCubic(segmentProgress(p, 0.2, 0.54));

    // Deslocação lateral subtil (mais contida em ecrãs estreitos)
    const amplitude = window.innerWidth < 640 ? 8 : 20;
    const drift = lerp(-amplitude, amplitude, p);

    node.style.setProperty("--ktm-r1", r1.toFixed(4));
    node.style.setProperty("--ktm-r2", r2.toFixed(4));
    node.style.setProperty("--ktm-r3", r3.toFixed(4));
    node.style.setProperty("--ktm-x1", `${drift.toFixed(1)}px`);
    node.style.setProperty("--ktm-x2", `${(-drift * 0.85).toFixed(1)}px`);
    node.style.setProperty("--ktm-x3", `${(drift * 0.65).toFixed(1)}px`);
  }, []);

  useScrollProgress(rootRef, {
    mode: "viewport",
    disabled: isReduced,
    paused: !inViewport,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleProgress,
  });

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !isReduced) return;
    node.style.setProperty("--ktm-r1", "1");
    node.style.setProperty("--ktm-r2", "1");
    node.style.setProperty("--ktm-r3", "1");
    node.style.setProperty("--ktm-x1", "0px");
    node.style.setProperty("--ktm-x2", "0px");
    node.style.setProperty("--ktm-x3", "0px");
  }, [isReduced]);

  return (
    <section
      ref={rootRef}
      className={className ? `ktm-root ${className}` : "ktm-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label="Demonstração de máscara tipográfica ligada ao scroll"
    >
      <div className="ktm-lines">
        <div className="ktm-line-clip">
          <p className="ktm-line ktm-line--1">{lines[0]}</p>
        </div>
        <div className="ktm-line-clip">
          <p className="ktm-line ktm-line--2 ktm-line--accent">{lines[1]}</p>
        </div>
        <div className="ktm-line-clip">
          <p className="ktm-line ktm-line--3">{lines[2]}</p>
        </div>
      </div>
      {note && <p className="ktm-note">{note}</p>}
    </section>
  );
}
