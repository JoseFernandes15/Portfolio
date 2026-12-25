import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  useDocumentMeta({
    title: "Página não encontrada — José Fernandes",
    description: "O endereço pedido não corresponde a nenhuma secção deste portfólio.",
    path: "/404",
    noindex: true,
  });

  return (
    <section className={styles.section} aria-labelledby="not-found-heading">
      <div className={`v1-container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.code} v1-tabular`} aria-hidden="true">
            404
          </p>
          <h1 id="not-found-heading" className={styles.title}>
            Página não encontrada
          </h1>
          <p className={styles.text}>
            O endereço pedido não corresponde a nenhuma secção deste portfólio.
          </p>

          <div className={styles.actions}>
            <Link to="/" className="v1-btn-primary">
              Voltar à página inicial
            </Link>
            <Link to="/competencias" className="v1-link-architectural">
              Ver competências
            </Link>
            <Link to="/contacto" className="v1-link-architectural">
              Contacto
            </Link>
          </div>
        </div>

        <figure className={styles.figure}>
          <svg
            className={styles.svg}
            viewBox="0 0 360 260"
            role="img"
            aria-label="Esquema técnico de planta interrompida indicando página não encontrada"
          >
            <rect x="12" y="12" width="336" height="236" fill="#FFFFFF" stroke="#CBD4DF" strokeWidth="1" />
            <path d="M 48 210 L 48 54 L 220 54" fill="none" stroke="#121C27" strokeWidth="1.75" />
            <path
              d="M 220 54 L 312 54 L 312 210 L 146 210"
              fill="none"
              stroke="#68788C"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line x1="48" y1="210" x2="124" y2="210" stroke="#1446A0" strokeWidth="2.5" />
            <circle cx="135" cy="210" r="5" fill="#FFFFFF" stroke="#1446A0" strokeWidth="2" />
            <line x1="158" y1="132" x2="202" y2="132" stroke="#1446A0" strokeWidth="1.5" />
            <line x1="180" y1="110" x2="180" y2="154" stroke="#1446A0" strokeWidth="1.5" />
            <text x="180" y="184" textAnchor="middle" className={styles.svgLabel}>
              Secção fora de planta
            </text>
          </svg>
        </figure>
      </div>
    </section>
  );
}
