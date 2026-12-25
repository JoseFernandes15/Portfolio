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
  line1: string;
  line2: string;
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
    line1: "MySQL, MariaDB",
    line2: "PostgreSQL",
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
    line1: "PHP, Laravel, Node.js",
    line2: "ExpressJS, Jest",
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
    line1: "HTML, CSS, JS, TS",
    line2: "Angular, Laravel (Blade)",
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
  layoutTitle: string;
  layoutNote: string;
}

const VIEWPORT_SPECS: readonly ViewportSpec[] = [
  {
    width: 390,
    label: "390px",
    layoutTitle: "1 coluna fluida",
    layoutNote:
      "Telemóvel: coluna única fluida, menu compacto e alvos táteis amplos sem scroll horizontal.",
  },
  {
    width: 768,
    label: "768px",
    layoutTitle: "Grelha intermédia de 2 colunas",
    layoutNote:
      "Tablet: composição em 2 colunas com leitura confortável abaixo de 64ch.",
  },
  {
    width: 1280,
    label: "1280px",
    layoutTitle: "Grelha larga (58/42 + base em 3 colunas)",
    layoutNote:
      "Ecrã largo: composição assimétrica em 2 colunas no topo, ficha técnica em 3 colunas na base e margens laterais generosas.",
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
            <div className={styles.buttonGrid}>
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
            <div className={styles.buttonGrid}>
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
            {/* Esquema horizontal desktop/tablet */}
            <svg
              className={`${styles.svg} ${styles.desktopSvg}`}
              viewBox="0 0 580 364"
              role="img"
              aria-label={`Esquema técnico da camada ${layer.label} na largura ${viewport.label}`}
            >
              <rect x="8" y="8" width="564" height="348" fill="#FFFFFF" stroke="#CBD4DF" strokeWidth="1" />

              {/* Camadas técnicas à esquerda com stack completa */}
              <g>
                <rect
                  x="26"
                  y="34"
                  width="206"
                  height="80"
                  fill={selectedLayer === "front-end" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "front-end" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "front-end" ? "2" : "1.25"}
                />
                <text
                  x="129"
                  y="60"
                  textAnchor="middle"
                  className={selectedLayer === "front-end" ? styles.svgTitleActive : styles.svgTitle}
                >
                  Interface Front-End
                </text>
                <text x="129" y="80" textAnchor="middle" className={styles.svgMeta}>
                  HTML, CSS, JS, TS
                </text>
                <text x="129" y="98" textAnchor="middle" className={styles.svgMeta}>
                  Angular, Laravel (Blade)
                </text>

                <line x1="129" y1="114" x2="129" y2="142" stroke="#1446A0" strokeWidth="1.5" />

                <rect
                  x="26"
                  y="142"
                  width="206"
                  height="80"
                  fill={selectedLayer === "back-end" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "back-end" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "back-end" ? "2" : "1.25"}
                />
                <text
                  x="129"
                  y="168"
                  textAnchor="middle"
                  className={selectedLayer === "back-end" ? styles.svgTitleActive : styles.svgTitle}
                >
                  Lógica Back-End
                </text>
                <text x="129" y="188" textAnchor="middle" className={styles.svgMeta}>
                  PHP, Laravel, Node.js
                </text>
                <text x="129" y="206" textAnchor="middle" className={styles.svgMeta}>
                  ExpressJS, Jest
                </text>

                <line x1="129" y1="222" x2="129" y2="250" stroke="#1446A0" strokeWidth="1.5" />

                <rect
                  x="26"
                  y="250"
                  width="206"
                  height="80"
                  fill={selectedLayer === "base-de-dados" ? "#E9EFF9" : "#F2F4F7"}
                  stroke={selectedLayer === "base-de-dados" ? "#1446A0" : "#68788C"}
                  strokeWidth={selectedLayer === "base-de-dados" ? "2" : "1.25"}
                />
                <text
                  x="129"
                  y="276"
                  textAnchor="middle"
                  className={
                    selectedLayer === "base-de-dados" ? styles.svgTitleActive : styles.svgTitle
                  }
                >
                  Base de Dados
                </text>
                <text x="129" y="296" textAnchor="middle" className={styles.svgMeta}>
                  MySQL, MariaDB
                </text>
                <text x="129" y="314" textAnchor="middle" className={styles.svgMeta}>
                  PostgreSQL
                </text>
              </g>

              {/* Pré-visualização esquemática da largura selecionada à direita */}
              <g>
                <text x="404" y="34" textAnchor="middle" className={styles.svgMeta}>
                  Esquema responsivo ({viewport.label})
                </text>

                {selectedWidth === 390 && (
                  <g transform="translate(344, 52)">
                    <rect width="120" height="278" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="12" y="14" width="96" height="18" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="12" y="44" width="96" height="68" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="12" y="124" width="96" height="62" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="12" y="198" width="96" height="64" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}

                {selectedWidth === 768 && (
                  <g transform="translate(296, 60)">
                    <rect width="216" height="258" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="14" y="14" width="188" height="20" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="14" y="46" width="106" height="86" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="130" y="46" width="72" height="86" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="14" y="146" width="88" height="96" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="114" y="146" width="88" height="96" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}

                {selectedWidth === 1280 && (
                  <g transform="translate(262, 66)">
                    <rect width="284" height="244" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                    <rect x="14" y="14" width="256" height="20" fill="#FFFFFF" stroke="#CBD4DF" />
                    <rect x="14" y="46" width="144" height="98" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                    <rect x="168" y="46" width="102" height="98" fill="#FFFFFF" stroke="#1446A0" />
                    <rect x="14" y="158" width="78" height="70" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="103" y="158" width="78" height="70" fill="#FFFFFF" stroke="#68788C" />
                    <rect x="192" y="158" width="78" height="70" fill="#E4E9F0" stroke="#68788C" />
                  </g>
                )}
              </g>
            </svg>

            {/* Vista vertical nativa de alta legibilidade para mobile <= 640px */}
            <div className={styles.mobileVisual} aria-hidden="true">
              <div className={styles.mobileStack}>
                {[LAYER_SPECS[2]!, LAYER_SPECS[1]!, LAYER_SPECS[0]!].map((item) => (
                  <div
                    key={item.id}
                    className={
                      selectedLayer === item.id
                        ? `${styles.mobileLayerBox} ${styles.mobileLayerBoxActive}`
                        : styles.mobileLayerBox
                    }
                  >
                    <p className={styles.mobileLayerTitle}>{item.label}</p>
                    <p className={styles.mobileLayerStack}>{item.stack}</p>
                  </div>
                ))}
              </div>

              <div className={styles.mobileViewportBox}>
                <p className={styles.mobileViewportCaption}>
                  Esquema responsivo ({viewport.label})
                </p>
                <svg className={styles.mobileViewportSvg} viewBox="0 0 280 156">
                  {selectedWidth === 390 && (
                    <g transform="translate(94, 8)">
                      <rect width="92" height="140" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                      <rect x="10" y="10" width="72" height="12" fill="#FFFFFF" stroke="#CBD4DF" />
                      <rect x="10" y="30" width="72" height="36" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                      <rect x="10" y="74" width="72" height="24" fill="#FFFFFF" stroke="#68788C" />
                      <rect x="10" y="106" width="72" height="24" fill="#E4E9F0" stroke="#68788C" />
                    </g>
                  )}
                  {selectedWidth === 768 && (
                    <g transform="translate(46, 12)">
                      <rect width="188" height="132" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                      <rect x="12" y="10" width="164" height="14" fill="#FFFFFF" stroke="#CBD4DF" />
                      <rect x="12" y="32" width="92" height="44" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                      <rect x="112" y="32" width="64" height="44" fill="#FFFFFF" stroke="#68788C" />
                      <rect x="12" y="84" width="78" height="38" fill="#FFFFFF" stroke="#68788C" />
                      <rect x="98" y="84" width="78" height="38" fill="#E4E9F0" stroke="#68788C" />
                    </g>
                  )}
                  {selectedWidth === 1280 && (
                    <g transform="translate(18, 12)">
                      <rect width="244" height="132" fill="#F2F4F7" stroke="#121C27" strokeWidth="1.5" />
                      <rect x="12" y="10" width="220" height="14" fill="#FFFFFF" stroke="#CBD4DF" />
                      <rect x="12" y="32" width="124" height="48" fill="#E9EFF9" stroke="#1446A0" strokeWidth="1.5" />
                      <rect x="144" y="32" width="88" height="48" fill="#FFFFFF" stroke="#1446A0" />
                      <rect x="12" y="88" width="68" height="34" fill="#FFFFFF" stroke="#68788C" />
                      <rect x="88" y="88" width="68" height="34" fill="#FFFFFF" stroke="#68788C" />
                      <rect x="164" y="88" width="68" height="34" fill="#E4E9F0" stroke="#68788C" />
                    </g>
                  )}
                </svg>
              </div>
            </div>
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
                Comportamento a <span className="v1-tabular">{viewport.label}</span> —{" "}
                {viewport.layoutTitle}
              </span>
              <p className={styles.metaDesc}>{viewport.layoutNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
