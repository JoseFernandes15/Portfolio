import { useEffect, useRef, useState, type RefObject } from "react";
import { clamp01 } from "./math";

export type ScrollProgressMode = "sticky" | "viewport" | "reveal";

export interface UseScrollProgressOptions {
  /**
   * Estratégia de cálculo:
   * - `sticky`: 0 quando o topo do contentor toca o topo da viewport; 1 quando o fundo toca o fundo.
   * - `viewport`: 0 quando o topo entra pela base da viewport; 1 quando o fundo sai pelo topo.
   * - `reveal`: 0 quando o topo entra pela base da viewport; 1 quando atinge ~22% do topo.
   */
  mode?: ScrollProgressMode;
  /**
   * Desativa totalmente a interpolação (ex.: `prefers-reduced-motion: reduce`),
   * aplicando de imediato `fallbackProgress` via `onProgress` e estado.
   */
  disabled?: boolean;
  /**
   * Pausa os listeners de scroll/resize e cancela `rAF` (ex.: elemento fora da viewport
   * ou modo compacto manual) SEM sobrescrever o progresso atual nem invocar `onProgress(fallbackProgress)`.
   */
  paused?: boolean;
  /** Progresso devolvido enquanto `disabled` está ativo. Por omissão: `1`. */
  fallbackProgress?: number;
  /** Diferença mínima para atualizar o estado React e evitar re-renders redundantes. */
  epsilon?: number;
  /**
   * Quando `false`, não chama `setState` durante o scroll (apenas invoca `onProgress`),
   * permitindo atualizar CSS custom properties ou Canvas a 60fps sem reconciliação React.
   */
  emitState?: boolean;
  /** Callback executado dentro do frame de `requestAnimationFrame` sempre que o progresso muda. */
  onProgress?: (progress: number) => void;
}

function computeProgress(rect: DOMRect, vh: number, mode: ScrollProgressMode): number {
  switch (mode) {
    case "sticky": {
      const scrollable = rect.height - vh;
      if (scrollable > 1) {
        return clamp01(-rect.top / scrollable);
      }
      const total = vh + rect.height;
      return total > 0 ? clamp01((vh - rect.top) / total) : 0;
    }
    case "viewport": {
      const total = vh + rect.height;
      return total > 0 ? clamp01((vh - rect.top) / total) : 0;
    }
    case "reveal": {
      const start = vh;
      const end = vh * 0.22;
      const span = Math.max(1, start - end);
      return clamp01((start - rect.top) / span);
    }
    default: {
      const _exhaustive: never = mode;
      return _exhaustive;
    }
  }
}

/**
 * Calcula o progresso determinístico [0..1] de um elemento face ao scroll,
 * limitado a um único `requestAnimationFrame` por frame, com listener passivo
 * e limpeza rigorosa em `useEffect`.
 */
export function useScrollProgress<T extends Element>(
  ref: RefObject<T | null>,
  options: UseScrollProgressOptions = {},
): number {
  const {
    mode = "viewport",
    disabled = false,
    paused = false,
    fallbackProgress = 1,
    epsilon = 0.0005,
    emitState = true,
    onProgress,
  } = options;

  const [progress, setProgress] = useState<number>(() =>
    disabled ? clamp01(fallbackProgress) : 0,
  );

  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  const lastValueRef = useRef<number>(-1);

  useEffect(() => {
    if (disabled) {
      const target = clamp01(fallbackProgress);
      lastValueRef.current = target;
      onProgressRef.current?.(target);
      if (emitState) {
        setProgress(target);
      }
      return;
    }

    if (paused || typeof window === "undefined") {
      return;
    }

    let rafId: number | null = null;
    let disposed = false;

    const measure = () => {
      rafId = null;
      if (disposed) return;

      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const next = computeProgress(rect, vh, mode);

      if (
        lastValueRef.current < 0 ||
        Math.abs(next - lastValueRef.current) >= epsilon ||
        ((next === 0 || next === 1) && next !== lastValueRef.current)
      ) {
        lastValueRef.current = next;
        onProgressRef.current?.(next);
        if (emitState) {
          setProgress(next);
        }
      }
    };

    const schedule = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(measure);
    };

    // Medição inicial imediata para sincronizar reloads a meio da página.
    schedule();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      disposed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode, disabled, paused, fallbackProgress, epsilon, emitState]);

  return progress;
}
