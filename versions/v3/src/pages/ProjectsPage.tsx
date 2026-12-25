import { useState } from "react";
import { DOCUMENTED_WORKS } from "../data/portfolio";
import { SplitDepthCurtain } from "../motion";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import styles from "./ProjectsPage.module.css";

type ViewportFrame = "390" | "768" | "1280";

const VIEWPORT_OPTIONS: readonly {
  id: ViewportFrame;
  label: string;
  note: string;
}[] = [
  {
    id: "390",
    label: "390 px",
    note: "Leitura compacta para telemóvel: coluna única, controlos de 44 px mínimos e zero deslocamento horizontal.",
  },
  {
    id: "768",
    label: "768 px",
    note: "Formato intermédio para tablet: composição equilibrada mantendo medida de leitura até 62 caracteres.",
  },
  {
    id: "1280",
    label: "1280 px",
    note: "Largura de secretária: prancha técnica expandida em grelha duotone sem recorrer a iframes.",
  },
];

export function ProjectsPage() {
  useDocumentMeta({
    title: "Projetos — José Fernandes",
    description:
      "Estado atual de publicação dos projetos de José Pedro Fernandes, registo factual das obras documentadas (PAP Casual Design 19/20, primeira aplicação web e portfólio) e explorador técnico duotone.",
    canonicalPath: "/projetos",
  });

  const [viewportFrame, setViewportFrame] = useState<ViewportFrame>("1280");
  const currentViewport =
    VIEWPORT_OPTIONS.find((option) => option.id === viewportFrame) ??
    VIEWPORT_OPTIONS[2]!;

  return (
    <div className={styles.page}>
      <section className={styles.statusBand} aria-labelledby="projects-heading">
        <div className="v3-container">
          <div className={styles.statusBox}>
            <h1 id="projects-heading" className={styles.pageTitle}>
              Projetos
            </h1>
            <p className={styles.statusLead}>
              Os meus projetos ainda não estão disponíveis online.
            </p>
            <p className={styles.statusText}>
              Estou neste momento a configurar os servidores e domínios para os
              disponibilizar. Entretanto, reuni abaixo o registo factual dos
              trabalhos documentados no meu percurso e uma prancha interativa de
              arquitetura Full-Stack.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.worksSection} aria-labelledby="works-heading">
        <div className="v3-container">
          <h2 id="works-heading" className={styles.sectionTitle}>
            Registo de obras documentadas
          </h2>

          <ol className={styles.worksList}>
            {DOCUMENTED_WORKS.map((work) => (
              <li key={work.id} className={styles.workRow}>
                <div className={styles.workPeriodCol}>
                  <span className={styles.workPeriod}>{work.period}</span>
                </div>
                <div className={styles.workBodyCol}>
                  <h3 className={styles.workTitle}>{work.title}</h3>
                  <p className={styles.workSummary}>{work.summary}</p>
                  <p className={styles.workNote}>{work.note}</p>
                  {work.href && work.hrefLabel ? (
                    <a
                      href={work.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.workLink}
                    >
                      {work.hrefLabel}
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.explorerSection}
        aria-labelledby="explorer-heading"
      >
        <div className="v3-container">
          <div className={styles.explorerHeader}>
            <div>
              <h2 id="explorer-heading" className={styles.sectionTitle}>
                Explorador técnico duotone e leitura responsiva
              </h2>
              <p className={styles.explorerIntro}>
                Compare o corte entre camadas Full-Stack e simule o
                enquadramento de leitura em três larguras de referência sem
                recorrer a iframes.
              </p>
            </div>

            <div
              className={styles.viewportGroup}
              role="group"
              aria-label="Selecionar largura de leitura"
            >
              {VIEWPORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={styles.viewportBtn}
                  aria-pressed={viewportFrame === option.id}
                  onClick={() => setViewportFrame(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.viewportNote} role="status" aria-live="polite">
            {currentViewport.note}
          </p>

          <div
            className={styles.explorerStage}
            data-viewport-frame={viewportFrame}
          >
            <SplitDepthCurtain
              heading="Prancha interativa Full-Stack"
              headingAs="h3"
              description="Alterne entre Base de Dados, Ligação Full-Stack e Interface para inspecionar a estrutura em contraste positivo e negativo."
              mode="interactive"
              initialPreset="fullstack"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
