import { useEffect, useState, type RefObject } from "react";

export interface UseInViewportOptions {
  /** Margem do IntersectionObserver (ex.: "0px 0px -10% 0px"). */
  rootMargin?: string;
  /** Limiar de visibilidade (0..1 ou lista de limiares). */
  threshold?: number | number[];
  /** Se verdadeiro, mantém-se `true` após a primeira interseção e desliga o observer. */
  once?: boolean;
  /** Valor inicial antes da primeira medição. */
  initialValue?: boolean;
}

/**
 * Observa a visibilidade de um elemento na viewport via `IntersectionObserver`,
 * garantindo desconexão rigorosa no cleanup de `useEffect`.
 */
export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  options: UseInViewportOptions = {},
): boolean {
  const {
    rootMargin = "0px",
    threshold = 0,
    once = false,
    initialValue = false,
  } = options;

  const [inViewport, setInViewport] = useState<boolean>(initialValue);
  const thresholdKey = Array.isArray(threshold)
    ? threshold.join(",")
    : String(threshold);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setInViewport(true);
      return;
    }

    const parsedThreshold: number | number[] = thresholdKey.includes(",")
      ? thresholdKey.split(",").map(Number)
      : Number(thresholdKey);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setInViewport(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setInViewport(false);
        }
      },
      {
        rootMargin,
        threshold: parsedThreshold,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [ref, rootMargin, thresholdKey, once]);

  return inViewport;
}
