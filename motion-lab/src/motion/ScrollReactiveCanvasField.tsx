import { useCallback, useEffect, useRef } from "react";
import { clamp01, lerp } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./ScrollReactiveCanvasField.css";

export interface ScrollReactiveCanvasFieldProps {
  heading?: string;
  caption?: string;
  reducedMotion?: boolean | null;
  className?: string;
}

const STATIC_PROGRESS = 0.52;

function drawTopographicField(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
): void {
  const p = clamp01(progress);
  ctx.clearRect(0, 0, width, height);

  // Fundo subtil com gradiente arquitetónico
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#0b1524");
  bg.addColorStop(1, "#10233b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Grelha vetorial reativa ao foco de scroll
  const cols = width < 480 ? 10 : 18;
  const rows = width < 480 ? 6 : 9;
  const stepX = width / cols;
  const stepY = height / rows;

  const focusX = lerp(width * 0.18, width * 0.82, p);
  const focusY = height * (0.5 + Math.sin(p * Math.PI * 2) * 0.16);

  ctx.lineWidth = 1.1;
  for (let row = 1; row < rows; row += 1) {
    for (let col = 1; col < cols; col += 1) {
      const cx = col * stepX;
      const cy = row * stepY;
      const dx = focusX - cx;
      const dy = focusY - cy;
      const dist = Math.hypot(dx, dy);
      const maxDist = Math.hypot(width, height) * 0.55;
      const influence = clamp01(1 - dist / maxDist);
      const angle = Math.atan2(dy, dx);
      const halfLen = lerp(4, 11, influence);

      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.14 + influence * 0.48).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(angle) * halfLen, cy - Math.sin(angle) * halfLen);
      ctx.lineTo(cx + Math.cos(angle) * halfLen, cy + Math.sin(angle) * halfLen);
      ctx.stroke();
    }
  }

  // Curvas topográficas contínuas guiadas pelo progresso de scroll
  const contourCount = 6;
  const phase = p * Math.PI * 2.4;
  const stepPx = width < 480 ? 10 : 8;

  for (let i = 0; i < contourCount; i += 1) {
    const ratio = i / (contourCount - 1);
    const baseY = lerp(height * 0.24, height * 0.82, ratio);
    const amplitude = lerp(10, 26, Math.sin(p * Math.PI) * 0.6 + 0.4) * (0.7 + ratio * 0.5);

    ctx.beginPath();
    ctx.lineWidth = i === 2 ? 1.8 : 1.1;
    ctx.strokeStyle =
      i === 2
        ? "rgba(56, 189, 248, 0.72)"
        : `rgba(148, 163, 184, ${(0.18 + ratio * 0.22).toFixed(3)})`;

    for (let x = 0; x <= width + stepPx; x += stepPx) {
      const nx = x / width;
      const y =
        baseY +
        Math.sin(nx * Math.PI * 2.6 + phase + i * 0.55) * amplitude +
        Math.cos(nx * Math.PI * 4.2 - phase * 0.6) * (amplitude * 0.32);

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Ponto focal geométrico
  ctx.beginPath();
  ctx.arc(focusX, focusY, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#38bdf8";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(focusX, focusY, 15, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

export function ScrollReactiveCanvasField({
  heading = "Campo topográfico e vetorial em Canvas 2D",
  caption = "Desenho sob procura com DPR limitado a 2x, ResizeObserver e pausa automática fora da viewport.",
  reducedMotion,
  className,
}: ScrollReactiveCanvasFieldProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);

  const progressRef = useRef<number>(isReduced ? STATIC_PROGRESS : 0);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  const inViewport = useInViewport(rootRef, {
    rootMargin: "120px 0px",
    threshold: 0,
  });

  const renderFrame = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    if (width <= 0 || height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawTopographicField(ctx, width, height, progress);
  }, []);

  // ResizeObserver mantém resolução nítida com DPR <= 2 e limpeza rigorosa.
  useEffect(() => {
    const box = boxRef.current;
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
      renderFrame(isReduced ? STATIC_PROGRESS : progressRef.current);
    };

    syncSize();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncSize, { passive: true });
      return () => {
        window.removeEventListener("resize", syncSize);
      };
    }

    const observer = new ResizeObserver(syncSize);
    observer.observe(box);

    return () => {
      observer.disconnect();
    };
  }, [isReduced, renderFrame]);

  const handleScroll = useCallback(
    (progress: number) => {
      progressRef.current = progress;
      renderFrame(progress);
      if (statusRef.current) {
        statusRef.current.textContent = `Ativo na viewport (${Math.round(progress * 100)}%)`;
      }
    },
    [renderFrame],
  );

  useScrollProgress(rootRef, {
    mode: "viewport",
    disabled: isReduced,
    paused: !inViewport,
    fallbackProgress: STATIC_PROGRESS,
    emitState: false,
    onProgress: handleScroll,
  });

  useEffect(() => {
    if (isReduced) {
      progressRef.current = STATIC_PROGRESS;
      renderFrame(STATIC_PROGRESS);
      if (statusRef.current) {
        statusRef.current.textContent = "Frame estático (movimento reduzido)";
      }
    } else if (!inViewport && statusRef.current) {
      statusRef.current.textContent = "Em pausa fora da viewport";
    }
  }, [isReduced, inViewport, renderFrame]);

  return (
    <section
      ref={rootRef}
      className={className ? `srcf-root ${className}` : "srcf-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div ref={boxRef} className="srcf-canvas-box">
        <canvas ref={canvasRef} className="srcf-canvas" aria-hidden="true" />
        <div className="srcf-overlay">
          <div className="srcf-top">
            <h3 className="srcf-title">{heading}</h3>
            <span ref={statusRef} className="srcf-status">
              {isReduced
                ? "Frame estático (movimento reduzido)"
                : inViewport
                  ? "Ativo na viewport"
                  : "Em pausa fora da viewport"}
            </span>
          </div>
          <div className="srcf-bottom">
            <p className="srcf-caption">{caption}</p>
            <span className="srcf-coords">Guimarães, PT (41.44° N, 8.29° W)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
