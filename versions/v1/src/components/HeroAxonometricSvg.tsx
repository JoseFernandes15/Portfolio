import styles from "./HeroAxonometricSvg.module.css";

export function HeroAxonometricSvg() {
  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox="0 0 420 440"
        role="img"
        aria-label="Corte axonométrico técnico das três camadas de engenharia Full-Stack: Interface Front-End, Lógica Back-End e Base de Dados"
      >
        {/* Fundo de folha técnica */}
        <rect x="12" y="12" width="396" height="416" fill="#FFFFFF" stroke="#CBD4DF" strokeWidth="1" />

        {/* Eixos verticais de dados ligando as três lajes */}
        <line
          x1="210"
          y1="62"
          x2="210"
          y2="378"
          stroke="#CBD4DF"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <line
          x1="120"
          y1="112"
          x2="120"
          y2="328"
          stroke="#CBD4DF"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="300"
          y1="112"
          x2="300"
          y2="328"
          stroke="#CBD4DF"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Laje inferior: Base de Dados */}
        <g className={styles.slabGroup}>
          <path
            d="M 210 272 L 352 324 L 210 376 L 68 324 Z"
            pathLength={100}
            fill="#E4E9F0"
            stroke="#121C27"
            strokeWidth="1.5"
            className={styles.drawPath}
          />
          <line x1="146" y1="324" x2="274" y2="324" stroke="#68788C" strokeWidth="1" />
          <circle cx="210" cy="324" r="3.5" fill="#121C27" />
          <text x="64" y="396" className={styles.slabLabel}>
            Base de Dados
          </text>
          <text x="356" y="396" textAnchor="end" className={styles.slabSub}>
            MySQL, MariaDB, PostgreSQL
          </text>
        </g>

        {/* Laje intermédia: Lógica Back-End */}
        <g className={styles.slabGroup}>
          <path
            d="M 210 174 L 352 226 L 210 278 L 68 226 Z"
            pathLength={100}
            fill="#F2F4F7"
            stroke="#121C27"
            strokeWidth="1.5"
            className={`${styles.drawPath} ${styles.delayMid}`}
          />
          <polyline
            points="146,226 184,212 236,240 274,226"
            fill="none"
            stroke="#1446A0"
            strokeWidth="1.5"
          />
          <circle cx="210" cy="226" r="3.5" fill="#1446A0" />
          <text x="64" y="294" className={styles.slabLabel}>
            Lógica Back-End
          </text>
          <text x="356" y="294" textAnchor="end" className={styles.slabSub}>
            PHP, Laravel, Node.js, ExpressJS
          </text>
        </g>

        {/* Laje superior ativa: Interface Front-End */}
        <g className={styles.slabGroup}>
          <path
            d="M 210 76 L 352 128 L 210 180 L 68 128 Z"
            pathLength={100}
            fill="#FFFFFF"
            stroke="#1446A0"
            strokeWidth="1.75"
            className={`${styles.drawPath} ${styles.delayTop}`}
          />
          <polygon
            points="210,98 296,128 210,158 124,128"
            fill="#E9EFF9"
            stroke="#1446A0"
            strokeWidth="1"
          />
          <circle cx="210" cy="128" r="4.5" fill="#1446A0" />
          <text x="64" y="54" className={styles.slabLabelAccent}>
            Interface Front-End
          </text>
          <text x="356" y="54" textAnchor="end" className={styles.slabSub}>
            HTML, CSS, TS, Angular, Blade
          </text>
        </g>

        {/* Eixo central ativo em cobalto */}
        <line
          x1="210"
          y1="128"
          x2="210"
          y2="324"
          pathLength={100}
          stroke="#1446A0"
          strokeWidth="1.5"
          className={`${styles.drawPath} ${styles.delayTop}`}
        />
      </svg>
    </figure>
  );
}
