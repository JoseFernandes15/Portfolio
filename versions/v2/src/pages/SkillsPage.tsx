import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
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

export function SkillsPage() {
  useDocumentMeta(ROUTE_META.skills);
  const { hash } = useLocation();
  const [selected, setSelected] = useState<DomainFilter>(() =>
    parseHashFilter(hash),
  );

  useEffect(() => {
    if (hash) {
      setSelected(parseHashFilter(hash));
    }
  }, [hash]);

  const visibleDomains =
    selected === "todas"
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === selected);

  const handleSelect = (next: DomainFilter) => {
    setSelected(next);
    if (typeof window !== "undefined" && typeof window.history?.replaceState === "function") {
      const nextUrl =
        next === "todas" ? window.location.pathname : `${window.location.pathname}#${next}`;
      window.history.replaceState(null, "", nextUrl);
    }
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
                  {domain.title}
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
      <section className={styles.noteSection} aria-labelledby="nota-estagio-titulo">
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
