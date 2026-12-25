import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, lerp, segmentProgress, smoothstep } from "./math";
import { useInViewport } from "./useInViewport";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import styles from "./BlueprintPathDiagram.module.css";

export interface BlueprintPathDiagramProps {
  heading?: string;
  reducedMotion?: boolean | null;
  className?: string;
}

interface LayerSummary {
  id: string;
  title: string;
  description: string;
}

const LAYERS: readonly LayerSummary[] = [
  {
    id: "dados",
    title: "Base de Dados",
    description:
      "Persistência relacional em MySQL, MariaDB e PostgreSQL desenhada a partir dos requisitos.",
  },
  {
    id: "logica",
    title: "Lógica Back-End",
    description:
      "Regras de negócio, APIs RESTful e validação em PHP, Laravel, Node.js, ExpressJS e Jest.",
  },
  {
    id: "interface",
    title: "Interface Front-End",
    description:
      "Interfaces legíveis em HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade).",
  },
];

// Três polígonos fechados de 8 vértices em torno de (420, 168) para morphing contínuo.
const MORPH_SHAPES: readonly (readonly [number, number][])[] = [
  [
    [364, 140],
    [420, 128],
    [476, 140],
    [484, 168],
    [476, 196],
    [420, 208],
    [364, 196],
    [356, 168],
  ],
  [
    [392, 128],
    [420, 114],
    [448, 128],
    [478, 168],
    [448, 208],
    [420, 222],
    [392, 208],
    [362, 168],
  ],
  [
    [352, 130],
    [420, 130],
    [488, 130],
    [488, 168],
    [488, 206],
    [420, 206],
    [352, 206],
    [352, 168],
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
  heading = "Fluxo entre camadas técnicas",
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
    rootMargin: "140px 0px",
    threshold: 0,
  });

  const applySvgState = useCallback((rawProgress: number) => {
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
    if (packet1Ref.current) {
      const x1 = lerp(214, 352, seg1);
      packet1Ref.current.setAttribute("transform", `translate(${x1.toFixed(1)}, 168)`);
      packet1Ref.current.style.opacity = seg1 > 0.02 ? "1" : "0";
    }
    if (packet2Ref.current) {
      const x2 = lerp(488, 626, seg2);
      packet2Ref.current.setAttribute("transform", `translate(${x2.toFixed(1)}, 168)`);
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
    disabled: isReduced || !inViewport,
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
      className={className ? `${styles.root} ${className}` : styles.root}
      data-reduced-motion={isReduced ? "true" : "false"}
      aria-label={heading}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>{heading}</h2>
        <span ref={metricRef} className={`${styles.metric} v1-tabular`}>
          {isReduced ? "Diagrama completo" : "Traçado 0%"}
        </span>
      </div>

      <div className={styles.canvasWrap}>
        <svg
          className={styles.svg}
          viewBox="0 0 840 300"
          role="img"
          aria-label="Diagrama técnico ligando Base de Dados, Lógica Back-End e Interface Front-End"
        >
          <rect
            x="16"
            y="16"
            width="808"
            height="268"
            fill="none"
            stroke="#CBD4DF"
            strokeWidth="1"
          />

          {/* Trilhos guia */}
          <path
            d="M 214 168 L 352 168"
            fill="none"
            stroke="#CBD4DF"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M 488 168 L 626 168"
            fill="none"
            stroke="#CBD4DF"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M 712 112 L 712 60 L 128 60 L 128 112"
            fill="none"
            stroke="#CBD4DF"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />

          {/* Caminhos ativos em cobalto e ardósia */}
          <path
            ref={lineDbToApiRef}
            d="M 214 168 L 352 168"
            pathLength={100}
            fill="none"
            stroke="#1446A0"
            strokeWidth="2.5"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />
          <path
            ref={lineApiToUiRef}
            d="M 488 168 L 626 168"
            pathLength={100}
            fill="none"
            stroke="#1446A0"
            strokeWidth="2.5"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />
          <path
            ref={lineFeedbackRef}
            d="M 712 112 L 712 60 L 128 60 L 128 112"
            pathLength={100}
            fill="none"
            stroke="#121C27"
            strokeWidth="1.75"
            strokeDasharray="100"
            strokeDashoffset={isReduced ? 0 : 100}
          />

          {/* Nó Base de Dados */}
          <g>
            <rect
              x="44"
              y="112"
              width="170"
              height="112"
              fill="#FFFFFF"
              stroke="#121C27"
              strokeWidth="1.5"
            />
            <text x="129" y="156" textAnchor="middle" className={styles.nodeLabel}>
              Base de Dados
            </text>
            <text x="129" y="180" textAnchor="middle" className={styles.nodeSub}>
              MySQL, MariaDB
            </text>
            <text x="129" y="198" textAnchor="middle" className={styles.nodeSub}>
              PostgreSQL
            </text>
          </g>

          {/* Nó Central com morphing contínuo */}
          <g>
            <path
              ref={morphPathRef}
              d={initialMorph}
              fill="#E9EFF9"
              stroke="#1446A0"
              strokeWidth="2"
            />
            <text x="420" y="162" textAnchor="middle" className={styles.nodeLabelAccent}>
              Lógica Back-End
            </text>
            <text x="420" y="184" textAnchor="middle" className={styles.nodeSub}>
              Laravel, Node.js, ExpressJS
            </text>
          </g>

          {/* Nó Interface Front-End */}
          <g>
            <rect
              x="626"
              y="112"
              width="170"
              height="112"
              fill="#FFFFFF"
              stroke="#121C27"
              strokeWidth="1.5"
            />
            <text x="711" y="156" textAnchor="middle" className={styles.nodeLabel}>
              Interface Web
            </text>
            <text x="711" y="180" textAnchor="middle" className={styles.nodeSub}>
              HTML, CSS, JS, TS
            </text>
            <text x="711" y="198" textAnchor="middle" className={styles.nodeSub}>
              Angular, Blade
            </text>
          </g>

          <text x="420" y="48" textAnchor="middle" className={styles.nodeSub}>
            Ciclo completo: pedido HTTP, validação, persistência e resposta
          </text>

          <circle
            ref={packet1Ref}
            r="5"
            fill="#1446A0"
            stroke="#FFFFFF"
            strokeWidth="2"
            transform={isReduced ? "translate(352, 168)" : "translate(214, 168)"}
          />
          <circle
            ref={packet2Ref}
            r="5"
            fill="#121C27"
            stroke="#FFFFFF"
            strokeWidth="2"
            transform={isReduced ? "translate(626, 168)" : "translate(488, 168)"}
          />
        </svg>
      </div>

      <div className={styles.layers}>
        {LAYERS.map((layer, index) => (
          <div
            key={layer.id}
            className={styles.layerItem}
            data-active={isReduced || index <= activeLayer ? "true" : "false"}
          >
            <h3 className={styles.layerTitle}>{layer.title}</h3>
            <p className={styles.layerDesc}>{layer.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
