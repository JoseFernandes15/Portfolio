import { useCallback, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { clamp01, easeOutCubic, lerp } from "./math";
import { supportsScrollDrivenCss } from "./supportsScrollDrivenCss";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./ScrollDrivenCssBand.css";

export interface CraftBandItem {
  id: string;
  title: string;
  summary: string;
  stack: string;
  to: string;
}

export interface ScrollDrivenCssBandProps {
  heading: string;
  items: readonly CraftBandItem[];
  footerLinkTo?: string;
  footerLinkLabel?: string;
  forceJsFallback?: boolean;
  reducedMotion?: boolean | null;
  className?: string;
}

export function ScrollDrivenCssBand({
  heading,
  items,
  footerLinkTo,
  footerLinkLabel,
  forceJsFallback = false,
  reducedMotion,
  className,
}: ScrollDrivenCssBandProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);

  const hasNativeCss = useMemo(() => supportsScrollDrivenCss(), []);
  const useNative = hasNativeCss && !forceJsFallback;

  const inViewport = useInViewport(rootRef, {
    rootMargin: "120px 0px",
    threshold: 0,
  });

  const handleFallbackProgress = useCallback((progress: number) => {
    const node = rootRef.current;
    if (!node) return;
    const reveal = easeOutCubic(clamp01(progress / 0.42));
    const shift = lerp(-1, 1, clamp01(progress));
    node.style.setProperty("--v2-band-reveal", reveal.toFixed(4));
    node.style.setProperty("--v2-band-shift", shift.toFixed(4));
  }, []);

  const jsDisabled = isReduced || useNative || !inViewport;

  useScrollProgress(rootRef, {
    mode: "viewport",
    disabled: jsDisabled,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleFallbackProgress,
  });

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (isReduced || useNative) {
      node.style.removeProperty("--v2-band-reveal");
      node.style.removeProperty("--v2-band-shift");
    }
  }, [isReduced, useNative]);

  const engineAttr = useNative ? "css-native" : "js-fallback";

  return (
    <section
      ref={rootRef}
      className={className ? `v2-craft-band ${className}` : "v2-craft-band"}
      data-engine={engineAttr}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-labelledby="oficio-titulo"
    >
      <div className="v2-craft-band__header">
        <h2 id="oficio-titulo" className="v2-craft-band__heading">
          {heading}
        </h2>
        {footerLinkTo && footerLinkLabel && (
          <Link to={footerLinkTo} className="v2-craft-band__all-link">
            {footerLinkLabel}
          </Link>
        )}
      </div>

      <div className="v2-craft-band__horizon" aria-hidden="true" />

      <ul className="v2-craft-band__rows">
        {items.map((item) => (
          <li key={item.id} className="v2-craft-band__row">
            <Link to={item.to} className="v2-craft-band__link">
              <div className="v2-craft-band__title-col">
                <h3 className="v2-craft-band__item-title">{item.title}</h3>
              </div>
              <div className="v2-craft-band__body-col">
                <p className="v2-craft-band__summary">{item.summary}</p>
                <span className="v2-craft-band__stack">{item.stack}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
