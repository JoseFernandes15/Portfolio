import { Link } from "react-router-dom";
import { INTERNSHIP_TECHNICAL_NOTE, SKILL_DOMAINS } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { BlueprintPathDiagram } from "../motion/BlueprintPathDiagram";
import styles from "./SkillsPage.module.css";

function renderUnbrokenTitle(title: string) {
  return title.split(" ").map((word, idx) => (
    <span key={`${word}-${idx}`}>
      {idx > 0 ? " " : ""}
      {word.includes("-") ? <span className={styles.noWrap}>{word}</span> : word}
    </span>
  ));
}

export function SkillsPage() {
  useDocumentMeta({
    title: "Competências — José Fernandes",
    description:
      "Stack técnica real de José Pedro Fernandes: Base de Dados SQL, Desenvolvimento Front-End, Desenvolvimento Back-End e conhecimentos complementares.",
    path: "/competencias",
  });

  return (
    <>
      <header className={styles.pageHead}>
        <div className="v1-container">
          <h1 className={styles.title}>Competências</h1>
          <p className={styles.lead}>
            Como desenvolvedor Full-Stack, posso estar envolvido em todo o processo de
            desenvolvimento, desde o planeamento até à publicação do website.
          </p>

          <nav aria-label="Navegação por área de competências" className={styles.anchorNav}>
            {SKILL_DOMAINS.map((domain) => (
              <a key={domain.id} href={`#${domain.anchor}`} className={styles.anchorLink}>
                {domain.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className={styles.domains}>
        {SKILL_DOMAINS.map((domain) => {
          const surfaceClass =
            domain.surface === "surface"
              ? styles.bandSurface
              : domain.surface === "surface-alt"
                ? styles.bandAlt
                : styles.bandBg;

          return (
            <section
              key={domain.id}
              id={domain.anchor}
              aria-labelledby={`heading-${domain.id}`}
              className={`${styles.band} ${surfaceClass}`}
            >
              <div className={`v1-container ${styles.bandGrid}`}>
                <div className={styles.bandTitleCol}>
                  <h2 id={`heading-${domain.id}`} className={styles.bandTitle}>
                    {renderUnbrokenTitle(domain.title)}
                  </h2>
                </div>

                <div className={styles.bandDetailCol}>
                  <p className={styles.bandDescription}>{domain.description}</p>

                  <div className={styles.groups}>
                    {domain.groups.map((group) => (
                      <div key={group.label} className={styles.groupBlock}>
                        <h3 className={styles.groupLabel}>{group.label}</h3>
                        <ul className={styles.techList}>
                          {group.items.map((tech) => (
                            <li key={tech} className={styles.techChip}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className={styles.noteSection} aria-labelledby="nota-estagio-heading">
        <div className="v1-container">
          <div className={styles.noteBox}>
            <h2 id="nota-estagio-heading" className={styles.noteHeading}>
              Nota de contexto formativo
            </h2>
            <p className={styles.noteText}>{INTERNSHIP_TECHNICAL_NOTE}</p>
          </div>
        </div>
      </section>

      <section className={styles.diagramSection} aria-label="Ligação entre camadas técnicas">
        <div className="v1-container">
          <BlueprintPathDiagram heading="Como as camadas se ligam num projeto" />
          <div className={styles.nextStep}>
            <Link to="/projetos" className="v1-btn-secondary">
              Ver estado dos projetos
            </Link>
            <Link to="/contacto" className="v1-btn-primary">
              Entrar em contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
