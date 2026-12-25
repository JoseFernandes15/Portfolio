import styles from "./HeroElevationSvg.module.css";

export function HeroElevationSvg() {
  return (
    <figure className={styles.plate}>
      <svg
        className={styles.svg}
        viewBox="0 0 540 340"
        role="img"
        aria-label="Alçado técnico Full-Stack: Interface Front-End, Lógica Back-End e Base de Dados SQL"
      >
        {/* Grelha ortogonal subtil */}
        <path
          d="M0 68H540M0 136H540M0 204H540M0 272H540M90 0V340M180 0V340M270 0V340M360 0V340M450 0V340"
          className={styles.gridLine}
        />

        {/* Moldura de desenho técnico */}
        <rect x="20" y="20" width="500" height="300" rx="2" className={styles.frame} />

        {/* Cota vertical esquerda em Borgonha-Lacre */}
        <line x1="56" y1="54" x2="56" y2="286" className={styles.dimensionLine} />
        <line x1="48" y1="54" x2="64" y2="54" className={styles.dimensionLine} />
        <line x1="48" y1="170" x2="64" y2="170" className={styles.dimensionLine} />
        <line x1="48" y1="286" x2="64" y2="286" className={styles.dimensionLine} />

        {/* Estrato 1: Interface Front-End */}
        <rect x="92" y="48" width="396" height="68" rx="2" className={styles.stratumPaper} />
        <line x1="92" y1="48" x2="488" y2="48" className={styles.stratumAccentRule} />
        <text x="112" y="76" className={styles.stratumTitle}>
          Interface Front-End
        </text>
        <text x="112" y="99" className={styles.stratumMeta}>
          HTML, CSS, JavaScript, TypeScript, Angular, Laravel Blade
        </text>

        {/* Ligação vertical 1 -> 2 */}
        <line x1="290" y1="116" x2="290" y2="136" className={styles.connector} />

        {/* Estrato 2: Lógica Back-End */}
        <rect x="92" y="136" width="396" height="68" rx="2" className={styles.stratumRecessed} />
        <text x="112" y="164" className={styles.stratumTitle}>
          Lógica Back-End
        </text>
        <text x="112" y="187" className={styles.stratumMeta}>
          PHP, Laravel, Node.js, ExpressJS, Jest, APIs RESTful
        </text>

        {/* Ligação vertical 2 -> 3 */}
        <line x1="290" y1="204" x2="290" y2="224" className={styles.connector} />

        {/* Estrato 3: Base de Dados SQL */}
        <rect x="92" y="224" width="396" height="68" rx="2" className={styles.stratumPine} />
        <text x="112" y="252" className={styles.stratumTitleLight}>
          Base de Dados SQL
        </text>
        <text x="112" y="275" className={styles.stratumMetaLight}>
          MySQL, MariaDB, PostgreSQL
        </text>
      </svg>

      <figcaption className={styles.caption}>
        <div className={styles.captionRow}>
          <span className={styles.captionTerm}>Formação atual</span>
          <span className={styles.captionValue}>
            CTeSP em Desenvolvimento Web e Multimédia, IPCA
          </span>
        </div>
        <div className={styles.captionRow}>
          <span className={styles.captionTerm}>Qualificação</span>
          <span className={styles.captionValue}>
            Nível 4 QNQ e QEQ (Escola Secundária Francisco de Holanda)
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
