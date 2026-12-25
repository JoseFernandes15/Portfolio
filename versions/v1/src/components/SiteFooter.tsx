import { Link } from "react-router-dom";
import { NAV_ITEMS, SITE_IDENTITY } from "../data/portfolio";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`v1-container ${styles.grid}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{SITE_IDENTITY.displayName}</p>
          <p className={styles.role}>
            {SITE_IDENTITY.role}, {SITE_IDENTITY.location}
          </p>
        </div>

        <nav aria-label="Navegação do rodapé" className={styles.col}>
          <h2 className={styles.colHeading}>Secções</h2>
          <ul className={styles.list}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.colHeading}>Contacto e perfis</h2>
          <ul className={styles.list}>
            <li>
              <a href={`mailto:${SITE_IDENTITY.email}`} className={styles.link}>
                {SITE_IDENTITY.email}
              </a>
            </li>
            <li>
              <a
                href={SITE_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Perfil no LinkedIn
              </a>
            </li>
            <li>
              <a
                href={SITE_IDENTITY.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Repositório no GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`v1-container ${styles.bottom}`}>
        <p className={styles.copyright}>
          {SITE_IDENTITY.fullName}, Guimarães, Portugal.
        </p>
      </div>
    </footer>
  );
}
