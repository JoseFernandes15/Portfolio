import { INTERNSHIP_NOTE, SKILL_CATEGORIES } from "../data/portfolio";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import styles from "./SkillsPage.module.css";

export function SkillsPage() {
  useDocumentMeta({
    title: "Competências — José Fernandes",
    description:
      "Stack técnica real de José Pedro Fernandes: Base de Dados SQL (MySQL, MariaDB, PostgreSQL), Front-End, Back-End (PHP, Laravel, Node.js, ExpressJS, Jest) e ferramentas.",
    canonicalPath: "/competencias",
  });

  return (
    <div className={styles.page}>
      <section className={styles.introBand} aria-labelledby="skills-heading">
        <div className="v3-container">
          <h1 id="skills-heading" className={styles.pageTitle}>
            Competências técnicas
          </h1>
          <p className={styles.pageLead}>
            Como desenvolvedor Full-Stack, posso estar envolvido em todo o
            processo de desenvolvimento, desde o planeamento até à publicação do
            website.
          </p>

          <nav className={styles.anchorNav} aria-label="Índice de competências">
            {SKILL_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.anchor}`}
                className={styles.anchorLink}
              >
                {category.shortLabel}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="v3-container">
        <div className={styles.plates}>
          {SKILL_CATEGORIES.map((category, index) => (
            <section
              key={category.id}
              id={category.anchor}
              aria-labelledby={`heading-${category.id}`}
              className={
                index === SKILL_CATEGORIES.length - 1
                  ? `${styles.plate} ${styles.plateRecessed}`
                  : index % 2 === 0
                    ? `${styles.plate} ${styles.platePaper}`
                    : `${styles.plate} ${styles.plateStone}`
              }
            >
              <div className={styles.plateHeadingCol}>
                <h2 id={`heading-${category.id}`} className={styles.plateTitle}>
                  {category.title.split(" ").map((word, wordIdx, words) => (
                    <span
                      key={`${category.id}-${word}-${wordIdx}`}
                      className={word.includes("-") ? styles.noWrap : undefined}
                    >
                      {word}
                      {wordIdx < words.length - 1 ? " " : ""}
                    </span>
                  ))}
                </h2>
              </div>

              <div className={styles.plateBodyCol}>
                <p className={styles.plateDescription}>{category.description}</p>
                <div className={styles.groups}>
                  {category.groups.map((group) => (
                    <div key={group.label} className={styles.group}>
                      <h3 className={styles.groupLabel}>{group.label}</h3>
                      <ul className={styles.itemList}>
                        {group.items.map((item) => (
                          <li key={item} className={styles.itemChip}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <aside
          className={styles.internshipBand}
          aria-labelledby="internship-note-heading"
        >
          <div className={styles.plateHeadingCol}>
            <h2 id="internship-note-heading" className={styles.internshipTitle}>
              {INTERNSHIP_NOTE.title}
            </h2>
          </div>
          <div className={styles.plateBodyCol}>
            <p className={styles.plateDescription}>{INTERNSHIP_NOTE.body}</p>
            <ul className={styles.itemList}>
              {INTERNSHIP_NOTE.tags.map((tag) => (
                <li key={tag} className={styles.itemChip}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
