import { useEffect, useMemo, useRef, useState } from "react";
import {
  BlueprintPathDiagram,
  HorizontalEditorialTrack,
  KineticTypeMask,
  MotionOverrideProvider,
  ScrollDrivenCssBand,
  ScrollReactiveCanvasField,
  SplitDepthCurtain,
  StickyChapterMorph,
  supportsScrollDrivenCss,
  useSystemPrefersReducedMotion,
} from "./motion";

type PrototypeView =
  | "overview"
  | "sticky"
  | "css-band"
  | "blueprint"
  | "canvas"
  | "kinetic-type"
  | "horizontal-track"
  | "split-curtain";

interface PrototypeMeta {
  id: Exclude<PrototypeView, "overview">;
  code: string;
  label: string;
  title: string;
  summary: string;
}

const PROTOTYPES: readonly PrototypeMeta[] = [
  {
    id: "sticky",
    code: "01",
    label: "StickyChapterMorph",
    title: "Capítulos fixos com morfologia geométrica",
    summary:
      "Contentor com position: sticky onde um artefacto arquitetónico interpola escala, rotação, camadas em translate3d e clip-path poligonal de 0% a 100%.",
  },
  {
    id: "css-band",
    code: "02",
    label: "ScrollDrivenCssBand",
    title: "Faixa com CSS animation-timeline: view() e fallback JS",
    summary:
      "Usa animações nativas guiadas pelo compositor dentro de @supports (animation-timeline: view()), com recuo automático para requestAnimationFrame e IntersectionObserver.",
  },
  {
    id: "blueprint",
    code: "03",
    label: "BlueprintPathDiagram",
    title: "Diagrama vetorial SVG Full-Stack",
    summary:
      "Traçado progressivo via stroke-dashoffset (pathLength normalizado) e morphing de polígono SVG entre Base de Dados, Lógica Back-End e Interface Web.",
  },
  {
    id: "canvas",
    code: "04",
    label: "ScrollReactiveCanvasField",
    title: "Campo topográfico em Canvas 2D",
    summary:
      "Curvas topográficas e grelha vetorial desenhadas apenas quando o scroll muda, com DPR limitado a 2x, ResizeObserver e pausa automática fora da viewport.",
  },
  {
    id: "kinetic-type",
    code: "05",
    label: "KineticTypeMask",
    title: "Máscara tipográfica cinética",
    summary:
      "Revelação escalonada de frases editoriais com clip-path e deslocação lateral contida em overflow: hidden, sem provocar scroll horizontal.",
  },
  {
    id: "horizontal-track",
    code: "06",
    label: "HorizontalEditorialTrack",
    title: "Fólio cronológico horizontal (V3)",
    summary:
      "Pista sticky (260vh desktop) com ResizeObserver que traduz scroll vertical em translação horizontal GPU das 5 pranchas cronológicas reais (2019–2023+), colapsando em < 900px e movimento reduzido.",
  },
  {
    id: "split-curtain",
    code: "07",
    label: "SplitDepthCurtain",
    title: "Cortina duotone positivo/negativo (V3)",
    summary:
      "Inversão ótica Pedra-Sabão (#EDF1EC) / Pinho (#10261F) com clip-path no scroll, camada negativa aria-hidden e presets interativos (>= 44×44px) com estado estático a 50%.",
  },
];

function useDocumentScrollReadout(
  fillRef: React.RefObject<HTMLDivElement | null>,
  textRef: React.RefObject<HTMLSpanElement | null>,
  viewKey: PrototypeView,
): void {
  useEffect(() => {
    let rafId: number | null = null;
    let disposed = false;

    const update = () => {
      rafId = null;
      if (disposed) return;

      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      if (fillRef.current) {
        fillRef.current.style.setProperty("--lab-scroll-p", ratio.toFixed(4));
      }
      if (textRef.current) {
        textRef.current.textContent = `Scroll ${Math.round(ratio * 100)}%`;
      }
    };

    const schedule = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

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
  }, [fillRef, textRef, viewKey]);
}

function useLightweightFps(paused: boolean): number | null {
  const [fps, setFps] = useState<number | null>(null);

  useEffect(() => {
    if (paused) {
      setFps(null);
      return;
    }

    let rafId: number | null = null;
    let frames = 0;
    let lastSample = performance.now();
    let disposed = false;

    const tick = (now: number) => {
      if (disposed) return;
      frames += 1;
      const elapsed = now - lastSample;
      if (elapsed >= 500) {
        setFps(Math.round((frames * 1000) / elapsed));
        frames = 0;
        lastSample = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (disposed || rafId !== null || document.hidden) return;
      frames = 0;
      lastSample = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    start();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      disposed = true;
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [paused]);

  return fps;
}

export function App() {
  const [activeView, setActiveView] = useState<PrototypeView>("overview");
  const [simulateReducedMotion, setSimulateReducedMotion] = useState<boolean>(false);
  const [fpsPaused, setFpsPaused] = useState<boolean>(true);
  const [forceCssBandFallback, setForceCssBandFallback] = useState<boolean>(false);

  const systemReduced = useSystemPrefersReducedMotion();
  const hasNativeScrollTimeline = useMemo(() => supportsScrollDrivenCss(), []);
  const fps = useLightweightFps(fpsPaused);

  const scrollFillRef = useRef<HTMLDivElement | null>(null);
  const scrollTextRef = useRef<HTMLSpanElement | null>(null);
  useDocumentScrollReadout(scrollFillRef, scrollTextRef, activeView);

  const effectiveReduced = simulateReducedMotion || systemReduced;

  const handleSelectView = (view: PrototypeView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: effectiveReduced ? "auto" : "smooth" });
  };

  const renderPrototype = (meta: PrototypeMeta) => {
    switch (meta.id) {
      case "sticky":
        return <StickyChapterMorph />;
      case "css-band":
        return <ScrollDrivenCssBand forceJsFallback={forceCssBandFallback} />;
      case "blueprint":
        return <BlueprintPathDiagram />;
      case "canvas":
        return <ScrollReactiveCanvasField />;
      case "kinetic-type":
        return <KineticTypeMask />;
      case "horizontal-track":
        return <HorizontalEditorialTrack />;
      case "split-curtain":
        return <SplitDepthCurtain />;
      default: {
        const _exhaustive: never = meta.id;
        return _exhaustive;
      }
    }
  };

  const visiblePrototypes =
    activeView === "overview"
      ? PROTOTYPES
      : PROTOTYPES.filter((item) => item.id === activeView);

  return (
    <MotionOverrideProvider reducedMotion={simulateReducedMotion ? true : null}>
      <header className="lab-topbar">
        <div className="lab-topbar-inner">
          <div className="lab-brand">
            <h1 className="lab-brand-title">Laboratório de Movimento</h1>
            <span className="lab-brand-sub">Portfólio José Fernandes</span>
          </div>

          <div className="lab-telemetry" aria-label="Telemetria em tempo real">
            <span ref={scrollTextRef} className="lab-pill">
              Scroll 0%
            </span>
            <span
              className={`lab-pill ${hasNativeScrollTimeline ? "lab-pill--ok" : "lab-pill--warn"}`}
              title="Resultado de CSS.supports('animation-timeline', 'view()')"
            >
              {hasNativeScrollTimeline
                ? "view() CSS suportado"
                : "view() CSS em fallback JS"}
            </span>
            <button
              type="button"
              className="lab-pill lab-pill-btn"
              onClick={() => setFpsPaused((prev) => !prev)}
              aria-pressed={!fpsPaused}
              title={fpsPaused ? "Ativar contador de FPS" : "Pausar contador de FPS"}
            >
              {fpsPaused ? "FPS em pausa" : `FPS ${fps ?? "--"}`}
            </button>
          </div>
        </div>
        <div className="lab-scroll-bar" aria-hidden="true">
          <div ref={scrollFillRef} className="lab-scroll-fill" />
        </div>
      </header>

      <main className="lab-main">
        <section className="lab-intro" aria-label="Resumo do laboratório">
          <div>
            <h2 className="lab-intro-title">
              Protótipos leves de animação ligada ao scroll
            </h2>
            <p className="lab-intro-desc">
              Sete módulos independentes e copiáveis em CSS nativo, SVG, Canvas 2D e hooks
              React sem dependências externas de animação. Use a navegação abaixo para testar
              todos em sequência ou isolar um módulo específico.
            </p>
          </div>

          <div className="lab-controls-card">
            <button
              type="button"
              className="lab-toggle-btn"
              aria-pressed={simulateReducedMotion}
              onClick={() => setSimulateReducedMotion((prev) => !prev)}
            >
              <span>Simular movimento reduzido (prefers-reduced-motion)</span>
              <span className="lab-toggle-indicator">
                {simulateReducedMotion ? "Ativo" : "Desligado"}
              </span>
            </button>
            <p className="lab-control-hint">
              Preferência do sistema operativo:{" "}
              <strong>{systemReduced ? "Movimento reduzido ativo" : "Normal"}</strong>. Quando
              ativo, todos os protótipos mudam de imediato para o estado estático sem listeners
              de scroll.
            </p>
          </div>
        </section>

        <nav className="lab-nav" aria-label="Selecionar protótipo">
          <button
            type="button"
            className="lab-nav-btn"
            aria-current={activeView === "overview" ? "page" : undefined}
            onClick={() => handleSelectView("overview")}
          >
            Vista geral
          </button>
          {PROTOTYPES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="lab-nav-btn"
              aria-current={activeView === item.id ? "page" : undefined}
              onClick={() => handleSelectView(item.id)}
            >
              {item.code}. {item.label}
            </button>
          ))}
        </nav>

        {activeView !== "overview" &&
          activeView !== "sticky" &&
          activeView !== "horizontal-track" && (
          <div className="lab-runway" aria-hidden="true">
            Deslize para baixo para observar a entrada do módulo na viewport de 0% a 100%.
          </div>
        )}

        <div className="lab-stack">
          {visiblePrototypes.map((meta) => (
            <div key={meta.id} className="lab-section">
              <div className="lab-section-head">
                <div className="lab-section-meta">
                  <span className="lab-section-num">
                    Protótipo {meta.code} ({meta.label})
                  </span>
                  <h2 className="lab-section-title">{meta.title}</h2>
                  <p className="lab-section-desc">{meta.summary}</p>
                </div>

                {meta.id === "css-band" && hasNativeScrollTimeline && (
                  <button
                    type="button"
                    className="lab-inline-btn"
                    aria-pressed={forceCssBandFallback}
                    onClick={() => setForceCssBandFallback((prev) => !prev)}
                  >
                    {forceCssBandFallback ? "Voltar a CSS nativo" : "Testar fallback JS"}
                  </button>
                )}
              </div>

              {renderPrototype(meta)}
            </div>
          ))}
        </div>

        {activeView !== "overview" && (
          <div className="lab-runway lab-runway--end" aria-hidden="true">
            Fim do percurso de teste para o protótipo selecionado.
          </div>
        )}

        <footer className="lab-footer">
          <span>Módulos autocontidos em motion-lab/src/motion/</span>
          <span>Zero bibliotecas externas de animação</span>
        </footer>
      </main>
    </MotionOverrideProvider>
  );
}
