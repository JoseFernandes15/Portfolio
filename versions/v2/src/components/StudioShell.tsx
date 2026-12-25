import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { IDENTITY, NAV_DESTINATIONS } from "../data/portfolio";
import { obterMetricasPerfil } from "../utils/profileMetrics";
import styles from "./StudioShell.module.css";

export interface StudioShellProps {
  children: ReactNode;
}

export function StudioShell({ children }: StudioShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerId = useId();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement | null>(null);
  const { pathname } = useLocation();
  const { anoAtual } = obterMetricasPerfil();

  // Fecha o drawer automaticamente ao navegar para nova rota
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Gestão de foco e fecho por tecla Escape
  useEffect(() => {
    if (!drawerOpen) return;

    firstDrawerLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <div className={styles.shell}>
      <a href="#conteudo-principal" className="v2-skip-link">
        Saltar para o conteúdo principal
      </a>

      {/* Barra superior compacta (< 1100px) */}
      <header className={styles.mobileBar}>
        <Link to="/" className={styles.mobileBrand}>
          {IDENTITY.shortName}
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={drawerOpen}
          aria-controls={drawerId}
          aria-label={drawerOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          {drawerOpen ? "Fechar" : "Menu"}
        </button>
      </header>

      {/* Painel de navegação mobile/tablet (< 1100px) */}
      <div
        id={drawerId}
        className={drawerOpen ? `${styles.drawer} ${styles.drawerOpen}` : styles.drawer}
        hidden={!drawerOpen}
      >
        <nav className={styles.drawerNav} aria-label="Navegação principal móvel">
          <ul className={styles.drawerList}>
            {NAV_DESTINATIONS.map((item, idx) => (
              <li key={item.to}>
                <NavLink
                  ref={idx === 0 ? firstDrawerLinkRef : undefined}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.drawerLink} ${styles.drawerLinkActive}`
                      : styles.drawerLink
                  }
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className={styles.drawerFooter}>
            <a href={IDENTITY.mailtoHref} className={styles.drawerEmail}>
              {IDENTITY.email}
            </a>
            <div className={styles.drawerSocials}>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                LinkedIn
              </a>
              <a
                href={IDENTITY.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                GitHub
              </a>
            </div>
          </div>
        </nav>
      </div>

      {/* Calha lateral esquerda fixa em desktop (>= 1100px) */}
      <aside className={styles.rail} aria-label="Navegação lateral do estúdio">
        <div className={styles.railTop}>
          <Link to="/" className={styles.railBrand}>
            <span className={styles.railBrandPrimary}>José</span>
            <span className={styles.railBrandSecondary}>Fernandes</span>
          </Link>
          <p className={styles.railRole}>{IDENTITY.role}</p>
        </div>

        <nav className={styles.railNav} aria-label="Navegação principal">
          <ul className={styles.railList}>
            {NAV_DESTINATIONS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.railLink} ${styles.railLinkActive}`
                      : styles.railLink
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.railBottom}>
          <span className={styles.railLocation}>{IDENTITY.location}</span>
          <a href={IDENTITY.mailtoHref} className={styles.railEmail}>
            {IDENTITY.email}
          </a>
        </div>
      </aside>

      {/* Coluna principal de conteúdo + rodapé */}
      <div className={styles.viewportColumn}>
        <main
          id="conteudo-principal"
          tabIndex={-1}
          className={styles.main}
        >
          {children}
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerIdentity}>
            <span className={styles.footerName}>{IDENTITY.displayName}</span>
            <span className={`${styles.footerMeta} ${styles.mobileOnly}`}>
              {IDENTITY.location}
            </span>
            <span className={`${styles.footerMeta} v2-tabular`}>
              {anoAtual}
            </span>
          </div>

          <div className={styles.footerLinks}>
            <a
              href={IDENTITY.mailtoHref}
              className={`${styles.footerLink} ${styles.mobileOnly}`}
            >
              {IDENTITY.email}
            </a>
            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
              aria-label="Perfil no LinkedIn de José Pedro Fernandes"
            >
              LinkedIn
            </a>
            <a
              href={IDENTITY.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
              aria-label="Repositório GitHub deste portfólio"
            >
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
