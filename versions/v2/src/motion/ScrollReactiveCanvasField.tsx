import { useCallback, useEffect, useRef } from "react";
import { clamp01, lerp, smoothstep } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./ScrollReactiveCanvasField.css";

export interface TopographyDrawOptions {
  /** Modo ambiente (Hero / 404) com luminância contida ou modo topologia completo (Percurso). */
  variant?: "ambient" | "topology";
  /** Reduz densidade para manter 60fps em dispositivos móveis compactos. */
  compact?: boolean;
}

/**
 * Desenho Canvas 2D determinístico da identidade V2 («Estúdio de Precisão Abissal»).
 * Zero neon, zero gradientes decorativos: apenas superfícies #0A151B/#11222B,
 * malha ortogonal/topográfica em #1A313E/#233C4A e eixo técnico em latão #E0AB5E (<= 0.34).
 */
export function drawAbysmalTopography(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  options: TopographyDrawOptions = {},
): void {
  const { variant = "ambient", compact = false } = options;
  const p = clamp01(progress);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = variant === "topology" ? "#11222B" : "#0A151B";
  ctx.fillRect(0, 0, width, height);

  const isNarrow = compact || width < 480;

  if (variant === "ambient") {
    // Malha estrutural discreta + curvas topográficas serenas em #1A313E / #233C4A
    const contourCount = isNarrow ? 5 : 8;
    const stepPx = isNarrow ? 14 : 10;
    const phase = p * Math.PI * 1.4;

    // Linhas de referência verticais muito subtis
    const gridCols = isNarrow ? 5 : 9;
    ctx.strokeStyle = "rgba(35, 60, 74, 0.36)";
    ctx.lineWidth = 1;
    for (let c = 1; c < gridCols; c += 1) {
      const gx = Math.round((width / gridCols) * c) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }

    for (let i = 0; i < contourCount; i += 1) {
      const ratio = i / Math.max(1, contourCount - 1);
      const baseY = lerp(height * 0.14, height * 0.88, ratio);
      const amp = lerp(8, 22, 0.35 + ratio * 0.45);

      ctx.beginPath();
      ctx.lineWidth = i === Math.floor(contourCount / 2) ? 1.4 : 1;
      ctx.strokeStyle =
        i === Math.floor(contourCount / 2)
          ? "rgba(224, 171, 94, 0.22)"
          : ratio % 0.5 < 0.25
            ? "rgba(35, 60, 74, 0.82)"
            : "rgba(26, 49, 62, 0.95)";

      for (let x = 0; x <= width + stepPx; x += stepPx) {
        const nx = x / width;
        const y =
          baseY +
          Math.sin(nx * Math.PI * 2.1 + phase + i * 0.52) * amp +
          Math.cos(nx * Math.PI * 3.4 - phase * 0.45 + i * 0.28) * (amp * 0.28);

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }
    return;
  }

  // Modo "topology": 5 marcos contínuos de 0% a 100% conforme DESIGN_V2.md §7
  // 0% -> malha ortogonal regular
  // 25% -> curvas topográficas suaves
  // 50% -> feixes paralelos convergentes com eixo latão (#E0AB5E <= 0.34)
  // 75% -> ondas longas contínuas (integração Full-Stack)
  // 100% -> horizonte sereno de baixa frequência
  const gridFade = 1 - smoothstep(0.08, 0.45, p) * 0.55;
  const curveWeight = smoothstep(0.05, 0.32, p) * (1 - smoothstep(0.84, 1, p) * 0.65);
  const convergeWeight =
    smoothstep(0.32, 0.52, p) * (1 - smoothstep(0.58, 0.78, p));
  const waveWeight = smoothstep(0.6, 0.8, p) * (1 - smoothstep(0.88, 1, p) * 0.72);
  const calmHorizonWeight = smoothstep(0.82, 1, p);

  // 1. Malha ortogonal base (forte aos 0%, atenua ao avançar)
  const cols = isNarrow ? 6 : 10;
  const rows = isNarrow ? 5 : 10;
  ctx.strokeStyle = `rgba(35, 60, 74, ${(0.85 * gridFade).toFixed(3)})`;
  ctx.lineWidth = 1;

  for (let c = 1; c < cols; c += 1) {
    const x = Math.round((width / cols) * c) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r += 1) {
    const y = Math.round((height / rows) * r) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // 2. Curvas topográficas e convergência central
  const lineCount = isNarrow ? 6 : 12;
  const stepPx = isNarrow ? 12 : 8;
  const centerY = height * 0.5;
  const phase = p * Math.PI * 2.2;

  for (let i = 0; i < lineCount; i += 1) {
    const ratio = i / Math.max(1, lineCount - 1);
    const spreadY = lerp(height * 0.12, height * 0.88, ratio);
    const convergedY = lerp(height * 0.34, height * 0.66, ratio);
    const horizonY = lerp(height * 0.44, height * 0.56, ratio);

    let baseY = lerp(spreadY, convergedY, convergeWeight * 0.78);
    baseY = lerp(baseY, horizonY, calmHorizonWeight * 0.72);

    const amp =
      lerp(4, 24, curveWeight) * (1 - convergeWeight * 0.72) +
      waveWeight * 16 * (0.65 + ratio * 0.5);

    const isAxis = i === Math.floor(lineCount / 2);
    ctx.beginPath();
    ctx.lineWidth = isAxis ? 1.7 : 1.05;
    if (isAxis) {
      const brassAlpha = lerp(0.18, 0.34, Math.max(convergeWeight, waveWeight * 0.8));
      ctx.strokeStyle = `rgba(224, 171, 94, ${brassAlpha.toFixed(3)})`;
    } else {
      const slateAlpha = lerp(0.45, 0.85, 0.3 + ratio * 0.5);
      ctx.strokeStyle = `rgba(109, 140, 156, ${(slateAlpha * 0.42).toFixed(3)})`;
    }

    for (let x = 0; x <= width + stepPx; x += stepPx) {
      const nx = x / width;
      const distFromCenter = Math.abs(nx - 0.5) * 2;
      const pinch = 1 - convergeWeight * 0.55 * (1 - distFromCenter);
      const yOffset =
        (Math.sin(nx * Math.PI * 2.4 + phase + i * 0.48) * amp +
          Math.cos(nx * Math.PI * 4.0 - phase * 0.55) * (amp * 0.25)) *
        pinch *
        (1 - calmHorizonWeight * 0.82);
      const y = baseY + yOffset;

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // 3. Eixo de convergência em latão no marco 50% (opacidade <= 0.34)
  if (convergeWeight > 0.04) {
    ctx.strokeStyle = `rgba(224, 171, 94, ${(convergeWeight * 0.32).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(width * 0.1, centerY);
    ctx.lineTo(width * 0.9, centerY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width * 0.5, height * 0.16);
    ctx.lineTo(width * 0.5, height * 0.84);
    ctx.stroke();
  }

  // 4. Marcador de coordenadas discreto no ponto focal
  const focalX = lerp(width * 0.22, width * 0.78, p);
  const focalY =
    centerY + Math.sin(p * Math.PI * 2) * height * 0.12 * (1 - calmHorizonWeight);

  ctx.beginPath();
  ctx.arc(focalX, focalY, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(224, 171, 94, 0.78)";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(focalX, focalY, 12, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(224, 171, 94, 0.28)";
  ctx.lineWidth = 1;
  ctx.stroke();
}

export interface ScrollReactiveCanvasFieldProps {
  /** Modo visual do campo Canvas 2D. */
  variant?: "ambient" | "topology";
  /** Quando `true`, renderiza apenas um fotograma calmo sem listeners de scroll. */
  staticOnly?: boolean;
  /** Progresso inicial/estático (0..1). */
  staticProgress?: number;
  /** Override opcional de movimento reduzido. */
  reducedMotion?: boolean | null;
  className?: string;
}

const DEFAULT_STATIC_PROGRESS = 0.5;

export function ScrollReactiveCanvasField({
  variant = "ambient",
  staticOnly = false,
  staticProgress = DEFAULT_STATIC_PROGRESS,
  reducedMotion,
  className,
}: ScrollReactiveCanvasFieldProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const progressRef = useRef<number>(
    isReduced || staticOnly ? staticProgress : 0,
  );
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const inViewport = useInViewport(boxRef, {
    rootMargin: "120px 0px",
    threshold: 0,
    initialValue: true,
  });

  const renderFrame = useCallback(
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
        variant,
        compact: width < 480,
      });
    },
    [variant],
  );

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
      renderFrame(
        isReduced || staticOnly ? staticProgress : progressRef.current,
      );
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
  }, [isReduced, staticOnly, staticProgress, renderFrame]);

  const handleScroll = useCallback(
    (progress: number) => {
      progressRef.current = progress;
      renderFrame(progress);
    },
    [renderFrame],
  );

  useScrollProgress(boxRef, {
    mode: "viewport",
    disabled: isReduced || staticOnly || !inViewport,
    fallbackProgress: staticProgress,
    emitState: false,
    onProgress: handleScroll,
  });

  useEffect(() => {
    if (isReduced || staticOnly) {
      progressRef.current = staticProgress;
      renderFrame(staticProgress);
    }
  }, [isReduced, staticOnly, staticProgress, renderFrame]);

  return (
    <div
      ref={boxRef}
      className={className ? `v2-canvas-field ${className}` : "v2-canvas-field"}
      data-reduced-motion={isReduced || staticOnly ? "true" : "false"}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="v2-canvas-field__canvas" />
    </div>
  );
}
