import { ArchitectureWorkshop } from "../components/ArchitectureWorkshop";
import { DOCUMENTED_WORKS } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./ProjectsPage.module.css";

export function ProjectsPage() {
  useDocumentMeta({
    title: "Projetos — José Fernandes",
    description:
      "Estado atual de publicação dos projetos de José Pedro Fernandes, registo de trabalhos documentados e oficina interativa de arquitetura Full-Stack.",
    path: "/projetos",
  });

  return (
    <>
      <header className={styles.pageHead}>
        <div className="v1-container">
          <h1 className={styles.title}>Projetos</h1>

          <div className={styles.statusPanel} role="note" aria-label="Estado atual de publicação">
            <h2 className={styles.statusHeading}>Estado atual de publicação</h2>
            <p className={styles.statusPrimary}>
              Os meus projetos ainda não estão disponíveis online.
            </p>
            <p className={styles.statusSecondary}>
              Estou neste momento a configurar os servidores e domínios para os disponibilizar.
            </p>
          </div>
        </div>
      </header>

      <section className={styles.worksSection} aria-labelledby="obras-documentadas-heading">
        <div className="v1-container">
          <div className={styles.worksHead}>
            <h2 id="obras-documentadas-heading" className={styles.worksHeading}>
              Registo de trabalhos documentados
            </h2>
            <p className={styles.worksIntro}>
              Enquanto os ambientes públicos ficam prontos, ficam registados os trabalhos reais
              mencionados no meu percurso e o código aberto deste portfólio.
            </p>
          </div>

          <ol className={styles.worksList}>
            {DOCUMENTED_WORKS.map((work) => (
              <li key={work.title} className={styles.workRow}>
                <div className={`${styles.workPeriod} v1-tabular`}>{work.period}</div>
                <div className={styles.workBody}>
                  <h3 className={styles.workTitle}>{work.title}</h3>
                  <p className={styles.workSummary}>{work.summary}</p>
                  <p className={`${styles.workDetail} v1-tabular`}>{work.detail}</p>
                  {work.href && work.linkLabel && (
                    <a
                      href={work.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v1-link-architectural"
                    >
                      {work.linkLabel}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ArchitectureWorkshop />
    </>
  );
}
