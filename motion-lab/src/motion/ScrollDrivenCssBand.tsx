import { useCallback, useEffect, useMemo, useRef } from "react";
import { clamp01, easeOutCubic, lerp } from "./math";
import { supportsScrollDrivenCss } from "./supportsScrollDrivenCss";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./ScrollDrivenCssBand.css";

export interface BandPillarItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  stack: string;
}

export interface ScrollDrivenCssBandProps {
  heading?: string;
  items?: readonly BandPillarItem[];
  /** Permite forçar o motor JS em browsers com suporte CSS para fins de auditoria. */
  forceJsFallback?: boolean;
  /** Mostra ou oculta o indicador de motor ativo. */
  showEngineBadge?: boolean;
  reducedMotion?: boolean | null;
  className?: string;
}

const DEFAULT_ITEMS: readonly BandPillarItem[] = [
  {
    id: "db",
    index: "Persistência",
    title: "Base de dados",
    summary:
      "Desenho relacional à medida dos requisitos recolhidos em reunião, priorizando integridade e consultas diretas.",
    stack: "MySQL, MariaDB, PostgreSQL",
  },
  {
    id: "backend",
    index: "Servidor",
    title: "Desenvolvimento Back-End",
    summary:
      "Lógica interna robusta, APIs RESTful e validação de domínio adaptadas à pilha tecnológica mais adequada ao projeto.",
    stack: "PHP, Laravel, Node.js, ExpressJS, Jest",
  },
  {
    id: "frontend",
    index: "Cliente",
    title: "Desenvolvimento Front-End",
    summary:
      "Interfaces legíveis e responsivas construídas com código limpo, foco em acessibilidade e fluidez em qualquer ecrã.",
    stack: "HTML, CSS, JavaScript, TypeScript, Angular",
  },
];

export function ScrollDrivenCssBand({
  heading = "Três pilares técnicos em movimento contínuo",
  items = DEFAULT_ITEMS,
  forceJsFallback = false,
  showEngineBadge = true,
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
    const parallax = lerp(-1, 1, clamp01(progress));
    node.style.setProperty("--sdcb-reveal", reveal.toFixed(4));
    node.style.setProperty("--sdcb-parallax", parallax.toFixed(4));
  }, []);

  // Quando o motor nativo CSS está ativo ou em movimento reduzido, zero listeners JS são registados.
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
      node.style.removeProperty("--sdcb-reveal");
      node.style.removeProperty("--sdcb-parallax");
    }
  }, [isReduced, useNative]);

  const engineAttr = useNative ? "css-native" : "js-fallback";
  const badgeLabel = isReduced
    ? "Estático (movimento reduzido)"
    : useNative
      ? "CSS animation-timeline: view()"
      : "Fallback JS (rAF + IntersectionObserver)";

  return (
    <section
      ref={rootRef}
      className={className ? `sdcb-root ${className}` : "sdcb-root"}
      data-engine={engineAttr}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div className="sdcb-header">
        <h3 className="sdcb-heading">{heading}</h3>
        {showEngineBadge && <span className="sdcb-engine-badge">{badgeLabel}</span>}
      </div>

      <div className="sdcb-horizon" aria-hidden="true" />

      <div className="sdcb-cards">
        {items.map((item) => (
          <article key={item.id} className="sdcb-card">
            <div className="sdcb-card-inner">
              <span className="sdcb-card-index">{item.index}</span>
              <h4 className="sdcb-card-title">{item.title}</h4>
              <p className="sdcb-card-summary">{item.summary}</p>
              <div className="sdcb-card-stack">{item.stack}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
