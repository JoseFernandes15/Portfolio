import { Fragment, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  IDENTITY,
  INTERNSHIP_STACK_NOTE,
  ROUTE_META,
  SKILL_DOMAINS,
  type SkillDomain,
} from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./SkillsPage.module.css";

type DomainFilter = "todas" | SkillDomain["id"];

const VALID_FILTERS: readonly DomainFilter[] = [
  "todas",
  "base-de-dados",
  "front-end",
  "back-end",
  "extra",
];

function parseHashFilter(hash: string): DomainFilter {
  const clean = hash.replace(/^#/, "") as DomainFilter;
  return VALID_FILTERS.includes(clean) ? clean : "todas";
}

/** Mantém compostos com hífen (ex.: Front-End, Back-End) inteiros sem partir a meio. */
function renderUnbrokenCompounds(text: string) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 ? " " : null}
      {word.includes("-") ? (
        <span className={styles.noWrap}>{word}</span>
      ) : (
        word
      )}
    </Fragment>
  ));
}

export function SkillsPage() {
  useDocumentMeta(ROUTE_META.skills);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<DomainFilter>(() =>
    parseHashFilter(hash),
  );

  // Sincroniza sempre com location.hash, incluindo regresso a hash vazio ("todas")
  useEffect(() => {
    setSelected(parseHashFilter(hash));
  }, [hash]);

  const visibleDomains =
    selected === "todas"
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === selected);

  const handleSelect = (next: DomainFilter) => {
    setSelected(next);
    navigate(
      {
        pathname,
        hash: next === "todas" ? "" : `#${next}`,
      },
      { replace: true },
    );
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Competências</h1>
        <p className={styles.lead}>{IDENTITY.fullCycleStatement}</p>

        <div
          className={styles.filterBar}
          role="group"
          aria-label="Filtrar competências por domínio"
        >
          <button
            type="button"
            className={styles.filterPill}
            aria-pressed={selected === "todas"}
            onClick={() => handleSelect("todas")}
          >
            Todas
          </button>
          {SKILL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              className={styles.filterPill}
              aria-pressed={selected === domain.id}
              onClick={() => handleSelect(domain.id)}
            >
              {domain.filterLabel}
            </button>
          ))}
        </div>
      </header>

      <div className={styles.bands} aria-live="polite">
        {visibleDomains.map((domain) => (
          <section
            key={domain.id}
            id={domain.id}
            className={`${styles.band} ${styles[domain.surfaceVariant]}`}
            aria-labelledby={`dominio-${domain.id}`}
          >
            <div className={styles.bandInner}>
              <div className={styles.bandDescriptionCol}>
                <h2 id={`dominio-${domain.id}`} className={styles.bandTitle}>
                  {renderUnbrokenCompounds(domain.title)}
                </h2>
                <p className={styles.bandSummary}>{domain.summary}</p>
              </div>

              <div className={styles.bandGroupsCol}>
                {domain.groups.map((group) => (
                  <div key={group.label} className={styles.skillGroup}>
                    <h3 className={styles.groupLabel}>{group.label}</h3>
                    <ul className={styles.itemList}>
                      {group.items.map((item) => (
                        <li key={item} className={styles.itemToken}>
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

      {/* Nota factual sobre AngularJS e APIs RESTful no estágio de 2022 */}
      <section
        className={styles.noteSection}
        aria-labelledby="nota-estagio-titulo"
      >
        <div className={styles.notePanel}>
          <h2 id="nota-estagio-titulo" className={styles.noteTitle}>
            {INTERNSHIP_STACK_NOTE.title}
          </h2>
          <p className={styles.noteBody}>{INTERNSHIP_STACK_NOTE.body}</p>
        </div>
      </section>
    </div>
  );
}
