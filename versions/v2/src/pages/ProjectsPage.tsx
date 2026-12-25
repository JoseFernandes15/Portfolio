import { ArchitectureViewportLab } from "../components/ArchitectureViewportLab";
import {
  DOCUMENTED_WORKS,
  PROJECTS_STATUS,
  ROUTE_META,
} from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./ProjectsPage.module.css";

export function ProjectsPage() {
  useDocumentMeta(ROUTE_META.projects);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Projetos</h1>

        <div className={styles.statusPanel} role="note" aria-labelledby="estado-projetos-titulo">
          <h2 id="estado-projetos-titulo" className={styles.statusTitle}>
            {PROJECTS_STATUS.title}
          </h2>
          <p className={styles.statusLead}>{PROJECTS_STATUS.line1}</p>
          <p className={styles.statusBody}>{PROJECTS_STATUS.line2}</p>
        </div>
      </header>

      <section
        className={styles.dossierSection}
        aria-labelledby="obras-documentadas-titulo"
      >
        <h2 id="obras-documentadas-titulo" className={styles.sectionTitle}>
          Trabalhos documentados
        </h2>

        <ol className={styles.dossierList}>
          {DOCUMENTED_WORKS.map((work) => (
            <li key={work.id} className={styles.dossierRow} tabIndex={0}>
              <div className={styles.periodCol}>
                <span className={`${styles.periodValue} v2-tabular`}>
                  {work.period}
                </span>
                <span className={styles.contextLabel}>{work.context}</span>
              </div>

              <div className={styles.detailCol}>
                <div className={styles.detailHeader}>
                  <h3 className={styles.workTitle}>{work.title}</h3>
                  {work.evaluation && (
                    <span className={`${styles.evaluationBadge} v2-tabular`}>
                      {work.evaluation}
                    </span>
                  )}
                </div>

                <p className={styles.workDescription}>{work.description}</p>

                {work.externalUrl && work.externalLabel && (
                  <a
                    href={work.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.externalLink}
                  >
                    {work.externalLabel}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <ArchitectureViewportLab />
      </section>
    </div>
  );
}
