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

  return (
    <section
      className={styles.lab}
      aria-labelledby="laboratorio-titulo"
    >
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
          <svg
            viewBox="0 0 640 240"
            className={styles.svg}
            role="img"
            aria-label={`Diagrama de fluxo Full-Stack com foco em ${activeLayer?.label ?? "Back-End"}`}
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

            {/* Ligações horizontais de fluxo de dados */}
            <line
              x1="196"
              y1="120"
              x2="236"
              y2="120"
              stroke={
                activeLayerId === "database" || activeLayerId === "backend"
                  ? "#E0AB5E"
                  : "#6D8C9C"
              }
              strokeWidth="2"
            />
            <line
              x1="404"
              y1="120"
              x2="444"
              y2="120"
              stroke={
                activeLayerId === "backend" || activeLayerId === "frontend"
                  ? "#E0AB5E"
                  : "#6D8C9C"
              }
              strokeWidth="2"
            />

            {/* Nó Base de Dados */}
            <g>
              <rect
                x="28"
                y="56"
                width="168"
                height="128"
                rx="4"
                fill={activeLayerId === "database" ? "#1A313E" : "#11222B"}
                stroke={activeLayerId === "database" ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth={activeLayerId === "database" ? "2" : "1"}
              />
              <text
                x="44"
                y="92"
                fill={activeLayerId === "database" ? "#E0AB5E" : "#ECF0EC"}
                fontSize="15"
                fontWeight="600"
              >
                Base de Dados
              </text>
              <text x="44" y="122" fill="#9BB1BC" fontSize="12">
                MySQL
              </text>
              <text x="44" y="142" fill="#9BB1BC" fontSize="12">
                MariaDB
              </text>
              <text x="44" y="162" fill="#9BB1BC" fontSize="12">
                PostgreSQL
              </text>
            </g>

            {/* Nó Back-End */}
            <g>
              <rect
                x="236"
                y="56"
                width="168"
                height="128"
                rx="4"
                fill={activeLayerId === "backend" ? "#1A313E" : "#11222B"}
                stroke={activeLayerId === "backend" ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth={activeLayerId === "backend" ? "2" : "1"}
              />
              <text
                x="252"
                y="92"
                fill={activeLayerId === "backend" ? "#E0AB5E" : "#ECF0EC"}
                fontSize="15"
                fontWeight="600"
              >
                Back-End
              </text>
              <text x="252" y="122" fill="#9BB1BC" fontSize="12">
                PHP e Laravel
              </text>
              <text x="252" y="142" fill="#9BB1BC" fontSize="12">
                Node.js e ExpressJS
              </text>
              <text x="252" y="162" fill="#9BB1BC" fontSize="12">
                APIs RESTful e Jest
              </text>
            </g>

            {/* Nó Front-End */}
            <g>
              <rect
                x="444"
                y="56"
                width="168"
                height="128"
                rx="4"
                fill={activeLayerId === "frontend" ? "#1A313E" : "#11222B"}
                stroke={activeLayerId === "frontend" ? "#E0AB5E" : "#6D8C9C"}
                strokeWidth={activeLayerId === "frontend" ? "2" : "1"}
              />
              <text
                x="460"
                y="92"
                fill={activeLayerId === "frontend" ? "#E0AB5E" : "#ECF0EC"}
                fontSize="15"
                fontWeight="600"
              >
                Front-End
              </text>
              <text x="460" y="122" fill="#9BB1BC" fontSize="12">
                HTML, CSS, JS, TS
              </text>
              <text x="460" y="142" fill="#9BB1BC" fontSize="12">
                Angular
              </text>
              <text x="460" y="162" fill="#9BB1BC" fontSize="12">
                Laravel (Blade)
              </text>
            </g>
          </svg>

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
