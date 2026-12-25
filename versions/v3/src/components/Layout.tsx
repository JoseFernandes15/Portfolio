import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_ITEMS, SITE_META } from "../data/portfolio";
import styles from "./Layout.module.css";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#conteudo-principal">
        Saltar para o conteúdo principal
      </a>

      <header className={styles.topHeader}>
        <div className={styles.topHeaderInner}>
          <Link to="/" className={styles.brandLink}>
            {SITE_META.displayName}
          </Link>
          <span className={styles.locationText}>{SITE_META.location}</span>
        </div>
      </header>

      <nav className={styles.dock} aria-label="Navegação principal">
        <ul className={styles.dockList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to} className={styles.dockItem}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.dockLink} ${styles.dockLinkActive}`
                    : styles.dockLink
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main id="conteudo-principal" tabIndex={-1} className={styles.main}>
        <div key={pathname} className="v3-route-enter">
          {children}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerIdentity}>
            <p className={styles.footerName}>{SITE_META.fullName}</p>
            <p className={styles.footerMeta}>
              {SITE_META.role}, {SITE_META.location}
            </p>
          </div>

          <ul className={styles.footerLinks} aria-label="Ligações diretas">
            <li>
              <a className={styles.footerLink} href={SITE_META.mailto}>
                {SITE_META.email}
              </a>
            </li>
            <li>
              <a
                className={styles.footerLink}
                href={SITE_META.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className={styles.footerLink}
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
