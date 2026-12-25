import styles from "./HeroAxonometricSvg.module.css";

export function HeroAxonometricSvg() {
  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox="0 0 468 396"
        role="img"
        aria-label="Corte axonométrico técnico das três camadas de engenharia Full-Stack: Interface Front-End, Lógica Back-End e Base de Dados"
      >
        {/* Folha técnica */}
        <rect x="8" y="8" width="452" height="380" fill="#FFFFFF" stroke="#CBD4DF" strokeWidth="1" />

        {/* Guias verticais de alinhamento axonométrico */}
        <line
          x1="152"
          y1="42"
          x2="152"
          y2="356"
          stroke="#E4E9F0"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <line
          x1="84"
          y1="96"
          x2="84"
          y2="304"
          stroke="#E4E9F0"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="220"
          y1="96"
          x2="220"
          y2="304"
          stroke="#E4E9F0"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Laje inferior: Base de Dados (cy = 304) */}
        <g>
          <path
            d="M 152 258 L 256 304 L 152 350 L 48 304 Z"
            pathLength={100}
            fill="#E4E9F0"
            stroke="#121C27"
            strokeWidth="1.5"
            className={styles.drawPath}
          />
          <line x1="108" y1="304" x2="196" y2="304" stroke="#68788C" strokeWidth="1.25" />
          <circle cx="152" cy="304" r="3.5" fill="#121C27" />
          {/* Linha de chamada e legenda sem cruzamento */}
          <line x1="256" y1="304" x2="282" y2="304" stroke="#68788C" strokeWidth="1.25" />
          <circle cx="256" cy="304" r="2.75" fill="#121C27" />
          <text x="292" y="298" className={styles.slabLabel}>
            Base de Dados
          </text>
          <text x="292" y="316" className={styles.slabSub}>
            MySQL, MariaDB
          </text>
          <text x="292" y="331" className={styles.slabSub}>
            PostgreSQL
          </text>
        </g>

        {/* Laje intermédia: Lógica Back-End (cy = 200) */}
        <g>
          <path
            d="M 152 154 L 256 200 L 152 246 L 48 200 Z"
            pathLength={100}
            fill="#F2F4F7"
            stroke="#121C27"
            strokeWidth="1.5"
            className={`${styles.drawPath} ${styles.delayMid}`}
          />
          <polyline
            points="106,200 134,188 170,212 198,200"
            fill="none"
            stroke="#1446A0"
            strokeWidth="1.5"
          />
          <circle cx="152" cy="200" r="3.5" fill="#1446A0" />
          {/* Linha de chamada e legenda sem cruzamento */}
          <line x1="256" y1="200" x2="282" y2="200" stroke="#68788C" strokeWidth="1.25" />
          <circle cx="256" cy="200" r="2.75" fill="#121C27" />
          <text x="292" y="194" className={styles.slabLabel}>
            Lógica Back-End
          </text>
          <text x="292" y="212" className={styles.slabSub}>
            PHP, Laravel, Node.js
          </text>
          <text x="292" y="227" className={styles.slabSub}>
            ExpressJS, Jest
          </text>
        </g>

        {/* Laje superior ativa: Interface Front-End (cy = 96) */}
        <g>
          <path
            d="M 152 50 L 256 96 L 152 142 L 48 96 Z"
            pathLength={100}
            fill="#FFFFFF"
            stroke="#1446A0"
            strokeWidth="1.75"
            className={`${styles.drawPath} ${styles.delayTop}`}
          />
          <polygon
            points="152,69 216,96 152,123 88,96"
            fill="#E9EFF9"
            stroke="#1446A0"
            strokeWidth="1"
          />
          <circle cx="152" cy="96" r="4.25" fill="#1446A0" />
          {/* Linha de chamada e legenda sem cruzamento */}
          <line x1="256" y1="96" x2="282" y2="96" stroke="#1446A0" strokeWidth="1.5" />
          <circle cx="256" cy="96" r="3" fill="#1446A0" />
          <text x="292" y="90" className={styles.slabLabelAccent}>
            Interface Front-End
          </text>
          <text x="292" y="108" className={styles.slabSub}>
            HTML, CSS, JS, TS
          </text>
          <text x="292" y="123" className={styles.slabSub}>
            Angular, Laravel (Blade)
          </text>
        </g>

        {/* Eixo vertical central em cobalto */}
        <line
          x1="152"
          y1="96"
          x2="152"
          y2="304"
          pathLength={100}
          stroke="#1446A0"
          strokeWidth="1.5"
          className={`${styles.drawPath} ${styles.delayTop}`}
        />
      </svg>
    </figure>
  );
}
