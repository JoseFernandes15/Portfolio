import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, lerp, smoothstep } from "./math";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./StickyChapterMorph.css";

export interface StickyChapterItem {
  id: string;
  /** Etiqueta curta opcional (ex.: anos reais "2019–2020"). Omitida por defeito para evitar numeração decorativa. */
  code?: string;
  title: string;
  description: string;
  tags: readonly string[];
}

export interface StickyChapterMorphProps {
  heading?: string;
  chapters?: readonly StickyChapterItem[];
  /** Override opcional para forçar o modo estático. */
  reducedMotion?: boolean | null;
  className?: string;
}

const DEFAULT_CHAPTERS: readonly StickyChapterItem[] = [
  {
    id: "planeamento",
    title: "Planeamento e requisitos",
    description:
      "Levantamento de requisitos com o cliente, definição de fluxos e desenho da estrutura antes da primeira linha de código.",
    tags: ["Requisitos", "Arquitetura", "UI"],
  },
  {
    id: "base-de-dados",
    title: "Base de dados relacional",
    description:
      "Modelação personalizada com relações íntegras e consultas previsíveis para suportar o crescimento da aplicação.",
    tags: ["MySQL", "MariaDB", "PostgreSQL"],
  },
  {
    id: "backend",
    title: "Lógica Back-End e APIs",
    description:
      "Regras de negócio, endpoints RESTful e testes automatizados para garantir estabilidade entre servidor e cliente.",
    tags: ["PHP", "Laravel", "Node.js", "ExpressJS", "Jest"],
  },
  {
    id: "frontend",
    title: "Interface Front-End e publicação",
    description:
      "Interfaces responsivas e rápidas, ligadas à API e publicadas em produção com atenção ao detalhe visual.",
    tags: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular"],
  },
];

// Quatro formas geométricas (4 vértices em percentagem [x, y]) interpoladas de 0% a 100%.
const POLYGON_KEYFRAMES: readonly (readonly [number, number][])[] = [
  // 01 Planeamento: bloco vertical de esboço
  [
    [18, 6],
    [82, 6],
    [82, 94],
    [18, 94],
  ],
  // 02 Base de dados: prisma horizontal sólido
  [
    [6, 22],
    [94, 22],
    [88, 78],
    [12, 78],
  ],
  // 03 Back-End: losango de encaminhamento lógico
  [
    [50, 4],
    [96, 50],
    [50, 96],
    [4, 50],
  ],
  // 04 Front-End: moldura panorâmica de viewport
  [
    [6, 12],
    [94, 12],
    [94, 88],
    [6, 88],
  ],
];

function interpolatePolygon(progress: number): string {
  const count = POLYGON_KEYFRAMES.length - 1;
  const scaled = clamp01(progress) * count;
  const lowerIdx = Math.min(Math.floor(scaled), count - 1);
  const upperIdx = lowerIdx + 1;
  const localT = smoothstep(0, 1, scaled - lowerIdx);

  const from = POLYGON_KEYFRAMES[lowerIdx];
  const to = POLYGON_KEYFRAMES[upperIdx];
  if (!from || !to) {
    return "polygon(6% 12%, 94% 12%, 94% 88%, 6% 88%)";
  }

  const vertices = from.map((pt, idx) => {
    const target = to[idx] ?? pt;
    const x = lerp(pt[0], target[0], localT).toFixed(2);
    const y = lerp(pt[1], target[1], localT).toFixed(2);
    return `${x}% ${y}%`;
  });

  return `polygon(${vertices.join(", ")})`;
}

function applyStageTransforms(stageRoot: HTMLElement, progress: number): void {
  const p = clamp01(progress);
  const s = stageRoot.style;

  s.setProperty("--scm-p", p.toFixed(4));
  s.setProperty("--scm-grid-y", `${lerp(18, -18, p).toFixed(2)}px`);
  s.setProperty("--scm-grid-rot", `${lerp(-4, 4, p).toFixed(2)}deg`);

  const coreScale = lerp(0.88, 1.04, Math.sin(p * Math.PI) * 0.65 + p * 0.35);
  const coreRot = lerp(-10, 8, p);
  const coreY = lerp(12, -8, p);

  s.setProperty("--scm-core-scale", coreScale.toFixed(4));
  s.setProperty("--scm-core-rot", `${coreRot.toFixed(2)}deg`);
  s.setProperty("--scm-core-y", `${coreY.toFixed(2)}px`);
  s.setProperty("--scm-clip", interpolatePolygon(p));

  // Camada de Dados: emerge forte no capítulo 2 (p ~ 0.33) e estabiliza na base
  const p1Focus = smoothstep(0.12, 0.38, p);
  s.setProperty("--scm-p1-x", `${lerp(-18, 0, p1Focus).toFixed(1)}px`);
  s.setProperty("--scm-p1-y", `${lerp(66, 48, p1Focus).toFixed(1)}px`);
  s.setProperty("--scm-p1-scale", lerp(0.92, 1, p1Focus).toFixed(3));
  s.setProperty("--scm-p1-op", lerp(0.76, 1, p1Focus).toFixed(3));

  // Camada Back-End: emerge no capítulo 3 (p ~ 0.66) ao centro
  const p2Focus = smoothstep(0.42, 0.7, p);
  s.setProperty("--scm-p2-x", `${lerp(20, 0, p2Focus).toFixed(1)}px`);
  s.setProperty("--scm-p2-y", `${lerp(10, 0, p2Focus).toFixed(1)}px`);
  s.setProperty("--scm-p2-scale", lerp(0.92, 1.02, p2Focus).toFixed(3));
  s.setProperty("--scm-p2-op", lerp(0.74, 1, p2Focus).toFixed(3));

  // Camada Front-End: completa a pilha no capítulo 4 (p ~ 0.95) no topo
  const p3Focus = smoothstep(0.7, 0.96, p);
  s.setProperty("--scm-p3-x", `${lerp(-16, 0, p3Focus).toFixed(1)}px`);
  s.setProperty("--scm-p3-y", `${lerp(-66, -48, p3Focus).toFixed(1)}px`);
  s.setProperty("--scm-p3-scale", lerp(0.92, 1, p3Focus).toFixed(3));
  s.setProperty("--scm-p3-op", lerp(0.72, 1, p3Focus).toFixed(3));
}

export function StickyChapterMorph({
  heading = "Do planeamento à publicação",
  chapters = DEFAULT_CHAPTERS,
  reducedMotion,
  className,
}: StickyChapterMorphProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleProgress = useCallback(
    (progress: number) => {
      if (stickyRef.current) {
        applyStageTransforms(stickyRef.current, progress);
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(progress * 100)}%`;
      }
      const nextIdx = Math.min(
        chapters.length - 1,
        Math.floor(progress * chapters.length * 0.9999),
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    },
    [chapters.length],
  );

  useScrollProgress(trackRef, {
    mode: "sticky",
    disabled: isReduced,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleProgress,
  });

  useEffect(() => {
    if (isReduced && stickyRef.current) {
      applyStageTransforms(stickyRef.current, 1);
      if (percentRef.current) {
        percentRef.current.textContent = "Estático";
      }
      setActiveIndex(chapters.length - 1);
    }
  }, [isReduced, chapters.length]);

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <section
      ref={trackRef}
      className={className ? `scm-root ${className}` : "scm-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div ref={stickyRef} className="scm-sticky">
        <div className="scm-header">
          <h3 className="scm-title">{heading}</h3>
          <span ref={percentRef} className="scm-progress-readout">
            {isReduced ? "Estático" : "0%"}
          </span>
        </div>

        <div className="scm-track-bar" aria-hidden="true">
          <div className="scm-track-fill" />
        </div>

        <div className="scm-grid">
          <ol className="scm-chapters">
            {chapters.map((chapter, index) => (
              <li
                key={chapter.id}
                className="scm-chapter"
                data-active={!isReduced && index === activeIndex ? "true" : "false"}
              >
                <div className="scm-chapter-top">
                  {chapter.code ? (
                    <span className="scm-chapter-index">{chapter.code}</span>
                  ) : null}
                  <h4 className="scm-chapter-title">{chapter.title}</h4>
                </div>
                <p className="scm-chapter-desc">{chapter.description}</p>
                <div className="scm-chapter-tags">
                  {chapter.tags.map((tag) => (
                    <span key={tag} className="scm-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="scm-stage" aria-hidden="true">
            <div className="scm-stage-grid" />
            <div className="scm-aperture" />

            <div className="scm-plate scm-plate--ui">
              <span>Interface Web</span>
              <span className="scm-plate-dot" />
            </div>
            <div className="scm-plate scm-plate--logic">
              <span>Lógica e API</span>
              <span className="scm-plate-dot" />
            </div>
            <div className="scm-plate scm-plate--data">
              <span>Base de Dados</span>
              <span className="scm-plate-dot" />
            </div>

            <div className="scm-stage-caption">
              <span>{activeChapter?.code ?? "Etapa ativa"}</span>
              <span>{activeChapter?.title ?? ""}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
