import { useState } from "react";
import styles from "./ArchitectureWorkshop.module.css";

type LayerId = "base-de-dados" | "back-end" | "front-end";
type ViewportWidth = 390 | 768 | 1280;

interface LayerSpec {
  id: LayerId;
  label: string;
  title: string;
  summary: string;
  stack: string;
  practices: readonly string[];
}

const LAYER_SPECS: readonly LayerSpec[] = [
  {
    id: "base-de-dados",
    label: "Base de Dados",
    title: "Camada de persistência relacional",
    summary:
      "Estruturação de entidades, relações e restrições com base nos requisitos definidos em reunião com o cliente.",
    stack: "MySQL, MariaDB, PostgreSQL",
    practices: [
      "Modelação relacional normalizada",
      "Integridade referencial entre tabelas",
      "Consultas SQL previsíveis e organizadas",
    ],
  },
  {
    id: "back-end",
    label: "Back-End",
    title: "Camada de lógica interna e APIs",
    summary:
      "Validação de regras de negócio, encaminhamento de pedidos e construção de APIs RESTful testadas.",
    stack: "PHP, Laravel, Node.js, ExpressJS, Jest",
    practices: [
      "Separação clara entre controladores e regras de domínio",
      "Endpoints RESTful com validação consistente",
      "Testes automatizados com Jest",
    ],
  },
  {
    id: "front-end",
    label: "Front-End",
    title: "Camada de interface e leitura responsiva",
    summary:
      "Interfaces semânticas que adaptam a grelha e a medida de leitura de telemóvel a ecrã largo sem quebras horizontais.",
    stack: "HTML, CSS, JavaScript, TypeScript, Angular, Laravel (Blade)",
    practices: [
      "HTML semântico com hierarquia de cabeçalhos limpa",
      "Composição fluida sem dependências de iframes",
      "Contraste legível e navegação completa por teclado",
    ],
  },
];

interface ViewportSpec {
  width: ViewportWidth;
  label: string;
  layoutNote: string;
  columns: number;
}

const VIEWPORT_SPECS: readonly ViewportSpec[] = [
  {
    width: 390,
    label: "390px",
    layoutNote: "Telemóvel: coluna única fluida, menu compacto e alvos táteis amplos.",
    columns: 1,
  },
  {
    width: 768,
    label: "768px",
    layoutNote: "Tablet: grelha intermédia equilibrada com leitura contida abaixo de 64ch.",
    columns: 2,
  },
  {
    width: 1280,
    label: "1280px",
    layoutNote: "Ecrã largo: composição assimétrica 62/38 com margens laterais generosas.",
    columns: 3,
  },
];

export function ArchitectureWorkshop() {
  const [selectedLayer, setSelectedLayer] = useState<LayerId>("front-end");
  const [selectedWidth, setSelectedWidth] = useState<ViewportWidth>(1280);

  const layer = LAYER_SPECS.find((l) => l.id === selectedLayer) ?? LAYER_SPECS[0]!;
  const viewport = VIEWPORT_SPECS.find((v) => v.width === selectedWidth) ?? VIEWPORT_SPECS[2]!;

  return (
    <section className={styles.section} aria-labelledby="oficina-heading">
      <div className="v1-container">
        <div className={styles.head}>
          <h2 id="oficina-heading" className={styles.heading}>
            Oficina de Arquitetura e Leitura Responsiva
          </h2>
          <p className={styles.lead}>
            Enquanto os projetos não ficam publicados online, esta oficina interativa ilustra
            como organizo cada camada Full-Stack e a adaptação da interface a três larguras de
            ecrã sem recorrer a iframes.
          </p>
        </div>

        <div className={styles.controlsBar}>
          <div className={styles.controlGroup} role="group" aria-label="Selecionar camada técnica">
            <span className={styles.controlLabel}>Camada</span>
            <div className={styles.buttonRow}>
              {LAYER_SPECS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selectedLayer === item.id}
                  className={
                    selectedLayer === item.id
                      ? `${styles.toggleBtn} ${styles.toggleBtnActive}`
                      : styles.toggleBtn
                  }
                  onClick={() => setSelectedLayer(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={styles.controlGroup}
            role="group"
            aria-label="Selecionar largura de pré-visualização"
          >
            <span className={styles.controlLabel}>Largura</span>
            <div className={styles.buttonRow}>
              {VIEWPORT_SPECS.map((item) => (
                <button
                  key={item.width}
                  type="button"
                  aria-pressed={selectedWidth === item.width}
                  className={
                    selectedWidth === item.width
                      ? `${styles.toggleBtn} ${styles.toggleBtnActive} v1-tabular`
                      : `${styles.toggleBtn} v1-tabular`
                  }
                  onClick={() => setSelectedWidth(item.width)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.workspace}>
          <div className={styles.diagramPanel}>
            <svg
              className={styles.svg}
              viewBox="0 0 560 340"
              role="img"
              aria-label={`Esquema técnico da camada ${layer.label} na largura ${viewport.label}`}
            >
              <rect x="10" y="10" width="540" height="320" fill="#FFFFFF" stroke="#CBD4DF" strokeWidth="1" />

              {/* Esquema das 3 camadas à esquerda */}
              <g>
                <rect
                  x="32"
                  y="44"
                  width="180"
                  height="68"
                  fill={selectedLayer === "front-end" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "front-end" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "front-end" ? "2" : "1.25"}
                />
                <text
                  x="122"
                  y="74"
                  textAnchor="middle"
                  className={selectedLayer === "front-end" ? styles.svgTitleActive : styles.svgTitle}
                >
                  Interface Front-End
                </text>
                <text x="122" y="94" textAnchor="middle" className={styles.svgMeta}>
                  HTML, CSS, TS, Angular
                </text>

                <line x1="122" y1="112" x2="122" y2="136" stroke="#1446A0" strokeWidth="1.5" />

                <rect
                  x="32"
                  y="136"
                  width="180"
                  height="68"
                  fill={selectedLayer === "back-end" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "back-end" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "back-end" ? "2" : "1.25"}
                />
                <text
                  x="122"
                  y="166"
                  textAnchor="middle"
                  className={selectedLayer === "back-end" ? styles.svgTitleActive : styles.svgTitle}
                >
                  Lógica Back-End
                </text>
                <text x="122" y="186" textAnchor="middle" className={styles.svgMeta}>
                  PHP, Laravel, Node.js
                </text>

                <line x1="122" y1="204" x2="122" y2="228" stroke="#1446A0" strokeWidth="1.5" />

                <rect
                  x="32"
                  y="228"
                  width="180"
                  height="68"
                  fill={selectedLayer === "base-de-dados" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "base-de-dados" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "base-de-dados" ? "2" : "1.25"}
                />
                <text
                  x="122"
                  y="258"
                  textAnchor="middle"
                  className={
                    selectedLayer === "base-de-dados" ? styles.svgTitleActive : styles.svgTitle
                  }
                >
                  Base de Dados
                </text>
                <text x="122" y="278" textAnchor="middle" className={styles.svgMeta}>
                  MySQL, MariaDB, PostgreSQL
                </text>
              </g>

              {/* Pré-visualização esquemática da largura selecionada à direita */}
              <g>
                <text x="382" y="34" textAnchor="middle" className={styles.svgMeta}>
                  Esquema responsivo ({viewport.label})
                </text>

                {selectedWidth === 390 && (
                  <g transform="translate(322, 48)">
                    <rect width="120" height="248" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="12" y="14" width="96" height="16" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="12" y="42" width="96" height="58" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="12" y="112" width="96" height="52" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="12" y="176" width="96" height="56" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}

                {selectedWidth === 768 && (
                  <g transform="translate(278, 56)">
                    <rect width="208" height="232" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="14" y="14" width="180" height="18" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="14" y="44" width="102" height="78" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="126" y="44" width="68" height="78" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="14" y="134" width="84" height="82" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="110" y="134" width="84" height="82" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}

                {selectedWidth === 1280 && (
                  <g transform="translate(246, 62)">
                    <rect width="276" height="218" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="14" y="14" width="248" height="18" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="14" y="44" width="150" height="84" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="174" y="44" width="88" height="84" fill="#FFFFFF" stroke="#1446A0" />
                    <rect x="14" y="140" width="76" height="62" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="100" y="140" width="76" height="62" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="186" y="140" width="76" height="62" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}
              </g>
            </svg>
          </div>

          <div className={styles.notesPanel} aria-live="polite">
            <h3 className={styles.notesTitle}>{layer.title}</h3>
            <p className={styles.notesSummary}>{layer.summary}</p>

            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Tecnologias reais</span>
              <p className={styles.metaValue}>{layer.stack}</p>
            </div>

            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Critérios de engenharia</span>
              <ul className={styles.practiceList}>
                {layer.practices.map((practice) => (
                  <li key={practice}>{practice}</li>
                ))}
              </ul>
            </div>

            <div className={styles.viewportNote}>
              <span className={styles.metaLabel}>
                Comportamento a <span className="v1-tabular">{viewport.label}</span> (
                {viewport.columns} {viewport.columns === 1 ? "coluna" : "colunas"})
              </span>
              <p className={styles.metaDesc}>{viewport.layoutNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
