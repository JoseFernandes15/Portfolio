import { useCallback, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { clamp01, easeOutCubic, lerp } from "./math";
import { supportsScrollDrivenCss } from "./supportsScrollDrivenCss";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import styles from "./ScrollDrivenCssBand.module.css";

export interface BandDisciplineItem {
  id: string;
  discipline: string;
  title: string;
  summary: string;
  stack: string;
  to: string;
  linkLabel: string;
}

export interface ScrollDrivenCssBandProps {
  heading?: string;
  intro?: string;
  items: readonly BandDisciplineItem[];
  reducedMotion?: boolean | null;
  className?: string;
}

export function ScrollDrivenCssBand({
  heading = "Competências",
  intro,
  items,
  reducedMotion,
  className,
}: ScrollDrivenCssBandProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);

  const hasNativeCss = useMemo(() => supportsScrollDrivenCss(), []);

  const inViewport = useInViewport(rootRef, {
    rootMargin: "120px 0px",
    threshold: 0,
  });

  const handleFallbackProgress = useCallback((progress: number) => {
    const node = rootRef.current;
    if (!node) return;
    const reveal = easeOutCubic(clamp01(progress / 0.42));
    const parallax = lerp(-1, 1, clamp01(progress));
    node.style.setProperty("--sdcb-reveal", reveal.toFixed(4));
    node.style.setProperty("--sdcb-parallax", parallax.toFixed(4));
  }, []);

  const jsDisabled = isReduced || hasNativeCss || !inViewport;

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
    if (isReduced || hasNativeCss) {
      node.style.removeProperty("--sdcb-reveal");
      node.style.removeProperty("--sdcb-parallax");
    }
  }, [isReduced, hasNativeCss]);

  const engineAttr = hasNativeCss ? "css-native" : "js-fallback";

  return (
    <section
      ref={rootRef}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-engine={engineAttr}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-labelledby="competencias-resumo-heading"
    >
      <div className="v1-container">
        <div className={styles.header}>
          <h2 id="competencias-resumo-heading" className={styles.heading}>
            {heading}
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
        </div>

        <div className={styles.horizon} aria-hidden="true" />

        <div className={styles.strips}>
          {items.map((item) => (
            <article key={item.id} className={styles.strip}>
              <div className={styles.stripInner}>
                <div className={styles.stripLeft}>
                  <span className={styles.discipline}>{item.discipline}</span>
                  <h3 className={styles.stripTitle}>{item.title}</h3>
                </div>
                <div className={styles.stripRight}>
                  <p className={styles.stripSummary}>{item.summary}</p>
                  <p className={styles.stripStack}>{item.stack}</p>
                  <Link to={item.to} className="v1-link-architectural">
                    {item.linkLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
