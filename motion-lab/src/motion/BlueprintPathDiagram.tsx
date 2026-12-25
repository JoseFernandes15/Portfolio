import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, lerp, segmentProgress, smoothstep } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./BlueprintPathDiagram.css";

export interface BlueprintPathDiagramProps {
  heading?: string;
  reducedMotion?: boolean | null;
  className?: string;
}

interface LayerNote {
  id: string;
  title: string;
  description: string;
}

const LAYERS: readonly LayerNote[] = [
  {
    id: "data",
    title: "Camada de Dados",
    description: "Persistência relacional em MySQL, MariaDB e PostgreSQL com esquemas normalizados.",
  },
  {
    id: "api",
    title: "Camada de Lógica e API",
    description: "Regras de negócio e rotas RESTful em PHP (Laravel), Node.js, ExpressJS e Jest.",
  },
  {
    id: "ui",
    title: "Camada de Interface Web",
    description: "Componentes reativos e acessíveis em HTML, CSS, JavaScript, TypeScript e Angular.",
  },
];

// Três polígonos fechados de 8 vértices em torno de (420, 175) para morphing contínuo em SVG.
const MORPH_SHAPES: readonly (readonly [number, number][])[] = [
  // Estado 0: Prisma de base de dados (largo e estável)
  [
    [364, 146],
    [420, 134],
    [476, 146],
    [484, 175],
    [476, 204],
    [420, 216],
    [364, 204],
    [356, 175],
  ],
  // Estado 1: Núcleo hexagonal/losango de lógica e encaminhamento API
  [
    [392, 134],
    [420, 118],
    [448, 134],
    [478, 175],
    [448, 216],
    [420, 232],
    [392, 216],
    [362, 175],
  ],
  // Estado 2: Moldura panorâmica de viewport web
  [
    [352, 136],
    [420, 136],
    [488, 136],
    [488, 175],
    [488, 214],
    [420, 214],
    [352, 214],
    [352, 175],
  ],
];

function buildMorphedPath(progress: number): string {
  const p = clamp01(progress);
  const scaled = p * (MORPH_SHAPES.length - 1);
  const idx = Math.min(Math.floor(scaled), MORPH_SHAPES.length - 2);
  const t = smoothstep(0, 1, scaled - idx);

  const from = MORPH_SHAPES[idx];
  const to = MORPH_SHAPES[idx + 1];
  if (!from || !to) return "";

  const commands = from.map((pt, i) => {
    const target = to[i] ?? pt;
    const x = lerp(pt[0], target[0], t).toFixed(2);
    const y = lerp(pt[1], target[1], t).toFixed(2);
    return `${i === 0 ? "M" : "L"}${x} ${y}`;
  });

  return `${commands.join(" ")} Z`;
}

export function BlueprintPathDiagram({
  heading = "Arquitetura Full-Stack em camadas",
  reducedMotion,
  className,
}: BlueprintPathDiagramProps) {
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);

  const lineDbToApiRef = useRef<SVGPathElement | null>(null);
  const lineApiToUiRef = useRef<SVGPathElement | null>(null);
  const lineFeedbackRef = useRef<SVGPathElement | null>(null);
  const morphPathRef = useRef<SVGPathElement | null>(null);
  const packet1Ref = useRef<SVGCircleElement | null>(null);
  const packet2Ref = useRef<SVGCircleElement | null>(null);
  const metricRef = useRef<HTMLSpanElement | null>(null);

  const [activeLayer, setActiveLayer] = useState<number>(2);

  const inViewport = useInViewport(rootRef, {
    rootMargin: "160px 0px",
    threshold: 0,
  });

  const applySvgState = useCallback((rawProgress: number) => {
    // Mapeia o progresso de passagem pela viewport para o intervalo útil [0.12 .. 0.78]
    const p = smoothstep(0.12, 0.78, clamp01(rawProgress));

    const seg1 = segmentProgress(p, 0, 0.45);
    const seg2 = segmentProgress(p, 0.35, 0.85);
    const seg3 = segmentProgress(p, 0.55, 1);

    if (lineDbToApiRef.current) {
      lineDbToApiRef.current.style.strokeDashoffset = `${(100 - seg1 * 100).toFixed(2)}`;
    }
    if (lineApiToUiRef.current) {
      lineApiToUiRef.current.style.strokeDashoffset = `${(100 - seg2 * 100).toFixed(2)}`;
    }
    if (lineFeedbackRef.current) {
      lineFeedbackRef.current.style.strokeDashoffset = `${(100 - seg3 * 100).toFixed(2)}`;
    }
    if (morphPathRef.current) {
      morphPathRef.current.setAttribute("d", buildMorphedPath(p));
    }

    // Pacote 1 desloca-se entre Base de Dados (x=214) e Núcleo API (x=352)
    if (packet1Ref.current) {
      const x1 = lerp(214, 352, seg1);
      packet1Ref.current.setAttribute("transform", `translate(${x1.toFixed(1)}, 175)`);
      packet1Ref.current.style.opacity = seg1 > 0.02 ? "1" : "0";
    }
    // Pacote 2 desloca-se entre Núcleo API (x=488) e Interface Web (x=626)
    if (packet2Ref.current) {
      const x2 = lerp(488, 626, seg2);
      packet2Ref.current.setAttribute("transform", `translate(${x2.toFixed(1)}, 175)`);
      packet2Ref.current.style.opacity = seg2 > 0.02 ? "1" : "0";
    }

    if (metricRef.current) {
      metricRef.current.textContent = `Traçado ${Math.round(p * 100)}%`;
    }

    const nextLayer = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
    setActiveLayer((prev) => (prev === nextLayer ? prev : nextLayer));
  }, []);

  useScrollProgress(rootRef, {
    mode: "viewport",
    disabled: isReduced,
    paused: !inViewport,
    fallbackProgress: 1,
    emitState: false,
    onProgress: applySvgState,
  });

  useEffect(() => {
    if (isReduced) {
      applySvgState(1);
      if (metricRef.current) {
        metricRef.current.textContent = "Diagrama completo";
      }
      setActiveLayer(2);
    }
  }, [isReduced, applySvgState]);

  const initialMorph = buildMorphedPath(isReduced ? 1 : 0);

  return (
    <section
      ref={rootRef}
      className={className ? `bpd-root ${className}` : "bpd-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div className="bpd-header">
        <h3 className="bpd-title">{heading}</h3>
        <span ref={metricRef} className="bpd-metric">
          {isReduced ? "Diagrama completo" : "Traçado 0%"}
        </span>
      </div>

      <div className="bpd-canvas-wrap">
        <svg
          className="bpd-svg"
          viewBox="0 0 840 320"
          role="img"
          aria-label="Diagrama vetorial das camadas Base de Dados, Lógica e API, e Interface Web"
        >
          {/* Moldura técnica de fundo */}
          <rect
            x="16"
            y="16"
            width="808"
            height="288"
            rx="10"
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeDasharray="4 6"
          />

          {/* Trilhos guia subtis (sempre visíveis como blueprint) */}
          <path
            d="M 214 175 L 352 175"
            fill="none"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M 488 175 L 626 175"
            fill="none"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M 718 118 L 718 64 L 122 64 L 122 118"
            fill="none"
            stroke="rgba(148,163,184,0.16)"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />

          {/* Caminhos ativos controlados por stroke-dashoffset com pathLength=100 */}
          <path
            ref={lineDbToApiRef}
            d="M 214 175 L 352 175"
            pathLength={100}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />
          <path
            ref={lineApiToUiRef}
            d="M 488 175 L 626 175"
            pathLength={100}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />
          <path
            ref={lineFeedbackRef}
            d="M 718 118 L 718 64 L 122 64 L 122 118"
            pathLength={100}
            fill="none"
            stroke="#818cf8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />

          {/* Nó 1: Base de Dados */}
          <g>
            <rect
              x="44"
              y="118"
              width="170"
              height="114"
              rx="12"
              fill="#0f1d30"
              stroke="rgba(56,189,248,0.5)"
              strokeWidth="1.5"
            />
            <text x="129" y="164" textAnchor="middle" className="bpd-node-label">
              Base de Dados
            </text>
            <text x="129" y="188" textAnchor="middle" className="bpd-node-sub">
              MySQL / PostgreSQL
            </text>
            <text x="129" y="206" textAnchor="middle" className="bpd-node-sub">
              MariaDB
            </text>
          </g>

          {/* Nó Central: Geometria SVG com morphing contínuo */}
          <g>
            <path
              ref={morphPathRef}
              d={initialMorph}
              fill="rgba(56,189,248,0.12)"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <text x="420" y="170" textAnchor="middle" className="bpd-node-label">
              Lógica e API
            </text>
            <text x="420" y="191" textAnchor="middle" className="bpd-node-sub">
              Laravel / Node / Express
            </text>
          </g>

          {/* Nó 3: Interface Web */}
          <g>
            <rect
              x="626"
              y="118"
              width="170"
              height="114"
              rx="12"
              fill="#0f1d30"
              stroke="rgba(129,140,248,0.55)"
              strokeWidth="1.5"
            />
            <text x="711" y="164" textAnchor="middle" className="bpd-node-label">
              Interface Web
            </text>
            <text x="711" y="188" textAnchor="middle" className="bpd-node-sub">
              TypeScript / Angular
            </text>
            <text x="711" y="206" textAnchor="middle" className="bpd-node-sub">
              HTML / CSS / JS
            </text>
          </g>

          {/* Etiqueta da ligação de retorno */}
          <text x="420" y="52" textAnchor="middle" className="bpd-node-sub">
            Ciclo pedido HTTP, validação e resposta estruturada
          </text>

          {/* Pacotes de sinal ligados ao scroll */}
          <circle
            ref={packet1Ref}
            r="5"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="2"
            transform={isReduced ? "translate(352, 175)" : "translate(214, 175)"}
          />
          <circle
            ref={packet2Ref}
            r="5"
            fill="#e0e7ff"
            stroke="#6366f1"
            strokeWidth="2"
            transform={isReduced ? "translate(626, 175)" : "translate(488, 175)"}
          />
        </svg>
      </div>

      <div className="bpd-layers">
        {LAYERS.map((layer, index) => (
          <div
            key={layer.id}
            className="bpd-layer-card"
            data-active={isReduced || index <= activeLayer ? "true" : "false"}
          >
            <h4 className="bpd-layer-title">{layer.title}</h4>
            <p className="bpd-layer-desc">{layer.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
