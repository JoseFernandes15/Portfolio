import { useState } from "react";
import {
  ARCHITECTURE_LAYERS,
  type ArchitectureLayerSpec,
} from "../data/portfolio";
import styles from "./ArchitectureViewportLab.module.css";

type ViewportWidth = "390" | "768" | "1280";

const VIEWPORT_OPTIONS: readonly {
  value: ViewportWidth;
  label: string;
  description: string;
  columns: string;
}[] = [
  {
    value: "390",
    label: "390px",
    description:
      "Telemóvel compacto: pilha vertical de coluna única, barra superior de 56px e leitura sem deslocação horizontal.",
    columns: "1 coluna contínua",
  },
  {
    value: "768",
    label: "768px",
    description:
      "Tablet: grelha intermédia de duas colunas em blocos de detalhe, preservando medida de leitura confortável.",
    columns: "2 colunas equilibradas",
  },
  {
    value: "1280",
    label: "1280px",
    description:
      "Desktop de estúdio: calha lateral fixa de 210px e câmaras horizontais largas com leitura máxima de 62ch.",
    columns: "Calha 210px + câmara larga",
  },
];

export function ArchitectureViewportLab() {
  const [activeLayerId, setActiveLayerId] =
    useState<ArchitectureLayerSpec["id"]>("backend");
  const [viewport, setViewport] = useState<ViewportWidth>("1280");

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeLayerId) ??
    ARCHITECTURE_LAYERS[0];
  const activeViewport =
    VIEWPORT_OPTIONS.find((opt) => opt.value === viewport) ??
    VIEWPORT_OPTIONS[2];

  const dbActive = activeLayerId === "database";
  const backActive = activeLayerId === "backend";
  const frontActive = activeLayerId === "frontend";
  const diagramLabel = `Diagrama de fluxo Full-Stack com foco em ${activeLayer?.label ?? "Back-End"}`;

  return (
    <section className={styles.lab} aria-labelledby="laboratorio-titulo">
      <div className={styles.header}>
        <h2 id="laboratorio-titulo" className={styles.heading}>
          Laboratório de arquitetura e responsividade
        </h2>
        <p className={styles.lead}>
          Inspecione as camadas da pilha Full-Stack e simule a adaptação
          estrutural em diferentes larguras de ecrã sem recorrer a iframes.
        </p>
      </div>

      <div className={styles.controlsBar}>
        <div
          className={styles.controlGroup}
          role="group"
          aria-label="Selecionar camada Full-Stack"
        >
          <span className={styles.controlLabel}>Camada ativa</span>
          <div className={styles.buttonRow}>
            {ARCHITECTURE_LAYERS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                className={styles.controlBtn}
                aria-pressed={activeLayerId === layer.id}
                onClick={() => setActiveLayerId(layer.id)}
              >
                {layer.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={styles.controlGroup}
          role="group"
          aria-label="Simular largura de ecrã"
        >
          <span className={styles.controlLabel}>Simulação de ecrã</span>
          <div className={styles.buttonRow}>
            {VIEWPORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`${styles.controlBtn} v2-tabular`}
                aria-pressed={viewport === option.value}
                onClick={() => setViewport(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.workspace}>
        {/* Esquema vetorial interativo de fluxo entre camadas */}
        <div className={styles.diagramPanel}>
          <div role="img" aria-label={diagramLabel} className={styles.diagramWrap}>
            {/* Variante horizontal para desktop e tablet (> 640px) */}
            <svg
              viewBox="0 0 640 240"
              className={`${styles.svg} ${styles.svgDesktop}`}
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="638"
                height="238"
                rx="4"
                fill="#0A151B"
                stroke="#233C4A"
              />

              <line
                x1="196"
                y1="120"
                x2="236"
                y2="120"
                stroke={dbActive || backActive ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth="2"
              />
              <line
                x1="404"
                y1="120"
                x2="444"
                y2="120"
                stroke={backActive || frontActive ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth="2"
              />

              <g>
                <rect
                  x="28"
                  y="56"
                  width="168"
                  height="128"
                  rx="4"
                  fill={dbActive ? "#1A313E" : "#11222B"}
                  stroke={dbActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={dbActive ? "2" : "1"}
                />
                <text
                  x="44"
                  y="92"
                  fill={dbActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="15"
                  fontWeight="600"
                >
                  Base de Dados
                </text>
                <text x="44" y="122" fill="#9BB1BC" fontSize="12.5">
                  MySQL
                </text>
                <text x="44" y="142" fill="#9BB1BC" fontSize="12.5">
                  MariaDB
                </text>
                <text x="44" y="162" fill="#9BB1BC" fontSize="12.5">
                  PostgreSQL
                </text>
              </g>

              <g>
                <rect
                  x="236"
                  y="56"
                  width="168"
                  height="128"
                  rx="4"
                  fill={backActive ? "#1A313E" : "#11222B"}
                  stroke={backActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={backActive ? "2" : "1"}
                />
                <text
                  x="252"
                  y="92"
                  fill={backActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="15"
                  fontWeight="600"
                >
                  Back-End
                </text>
                <text x="252" y="122" fill="#9BB1BC" fontSize="12.5">
                  PHP e Laravel
                </text>
                <text x="252" y="142" fill="#9BB1BC" fontSize="12.5">
                  Node.js e ExpressJS
                </text>
                <text x="252" y="162" fill="#9BB1BC" fontSize="12.5">
                  APIs RESTful e Jest
                </text>
              </g>

              <g>
                <rect
                  x="444"
                  y="56"
                  width="168"
                  height="128"
                  rx="4"
                  fill={frontActive ? "#1A313E" : "#11222B"}
                  stroke={frontActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={frontActive ? "2" : "1"}
                />
                <text
                  x="460"
                  y="92"
                  fill={frontActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="15"
                  fontWeight="600"
                >
                  Front-End
                </text>
                <text x="460" y="122" fill="#9BB1BC" fontSize="12.5">
                  HTML, CSS, JS, TS
                </text>
                <text x="460" y="142" fill="#9BB1BC" fontSize="12.5">
                  Angular
                </text>
                <text x="460" y="162" fill="#9BB1BC" fontSize="12.5">
                  Laravel (Blade)
                </text>
              </g>
            </svg>

            {/* Variante vertical legível para mobile (<= 640px, texto efetivo >= 13px a 390px) */}
            <svg
              viewBox="0 0 320 388"
              className={`${styles.svg} ${styles.svgMobile}`}
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="318"
                height="386"
                rx="4"
                fill="#0A151B"
                stroke="#233C4A"
              />

              <line
                x1="160"
                y1="112"
                x2="160"
                y2="144"
                stroke={dbActive || backActive ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth="2"
              />
              <line
                x1="160"
                y1="240"
                x2="160"
                y2="272"
                stroke={backActive || frontActive ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth="2"
              />

              <g>
                <rect
                  x="16"
                  y="16"
                  width="288"
                  height="96"
                  rx="4"
                  fill={dbActive ? "#1A313E" : "#11222B"}
                  stroke={dbActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={dbActive ? "2" : "1"}
                />
                <text
                  x="32"
                  y="46"
                  fill={dbActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="16"
                  fontWeight="600"
                >
                  Base de Dados
                </text>
                <text x="32" y="74" fill="#9BB1BC" fontSize="13.5">
                  MySQL, MariaDB, PostgreSQL
                </text>
                <text x="32" y="96" fill="#9BB1BC" fontSize="13">
                  Esquemas relacionais SQL
                </text>
              </g>

              <g>
                <rect
                  x="16"
                  y="144"
                  width="288"
                  height="96"
                  rx="4"
                  fill={backActive ? "#1A313E" : "#11222B"}
                  stroke={backActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={backActive ? "2" : "1"}
                />
                <text
                  x="32"
                  y="174"
                  fill={backActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="16"
                  fontWeight="600"
                >
                  Back-End
                </text>
                <text x="32" y="202" fill="#9BB1BC" fontSize="13.5">
                  PHP, Laravel, Node.js, ExpressJS
                </text>
                <text x="32" y="224" fill="#9BB1BC" fontSize="13">
                  APIs RESTful e testes com Jest
                </text>
              </g>

              <g>
                <rect
                  x="16"
                  y="272"
                  width="288"
                  height="96"
                  rx="4"
                  fill={frontActive ? "#1A313E" : "#11222B"}
                  stroke={frontActive ? "#E0AB5E" : "#6D8C9C"}
                  strokeWidth={frontActive ? "2" : "1"}
                />
                <text
                  x="32"
                  y="302"
                  fill={frontActive ? "#E0AB5E" : "#ECF0EC"}
                  fontSize="16"
                  fontWeight="600"
                >
                  Front-End
                </text>
                <text x="32" y="330" fill="#9BB1BC" fontSize="13.5">
                  HTML, CSS, JavaScript, TypeScript
                </text>
                <text x="32" y="352" fill="#9BB1BC" fontSize="13">
                  Angular e Laravel (Blade)
                </text>
              </g>
            </svg>
          </div>

          {activeLayer && (
            <div className={styles.layerDetail} aria-live="polite">
              <h3 className={styles.layerTitle}>{activeLayer.title}</h3>
              <p className={styles.layerRole}>{activeLayer.role}</p>
              <ul className={styles.respList}>
                {activeLayer.responsibilities.map((item) => (
                  <li key={item} className={styles.respItem}>
                    {item}
                  </li>
                ))}
              </ul>
              <p className={styles.flowCaption}>{activeLayer.flowCaption}</p>
            </div>
          )}
        </div>

        {/* Quadro esquemático de adaptação de viewport via scaleX */}
        <div className={styles.viewportPanel}>
          <div className={styles.viewportMeta}>
            <h3 className={styles.viewportTitle}>
              Adaptação estrutural ({activeViewport?.label})
            </h3>
            <span className={styles.viewportColumns}>
              {activeViewport?.columns}
            </span>
          </div>

          <div className={styles.viewportStage}>
            <div
              className={styles.viewportFrame}
              data-viewport={viewport}
              aria-hidden="true"
            >
              <div className={styles.frameChrome}>
                <span className={styles.frameBar} />
              </div>
              <div className={styles.frameBody}>
                <div className={styles.frameRail} />
                <div className={styles.frameContent}>
                  <span className={styles.frameBlockPrimary} />
                  <span className={styles.frameBlockSecondary} />
                  <span className={styles.frameBlockSecondary} />
                </div>
              </div>
            </div>
          </div>

          <p className={styles.viewportDesc} aria-live="polite">
            {activeViewport?.description}
          </p>
        </div>
      </div>
    </section>
  );
}
