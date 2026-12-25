import { Link } from "react-router-dom";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  useDocumentMeta({
    title: "Página não encontrada — José Fernandes",
    description: "O caminho pedido não existe neste portfólio.",
    canonicalPath: "/404",
    robots: "noindex, nofollow",
  });

  return (
    <section className={styles.page} aria-labelledby="not-found-heading">
      <div className="v3-container">
        <div className={styles.card}>
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <h1 id="not-found-heading" className={styles.title}>
            Página não encontrada
          </h1>
          <p className={styles.message}>
            O caminho pedido não existe neste portfólio. Utilize um dos atalhos
            abaixo para continuar a navegação.
          </p>
          <div className={styles.actions}>
            <Link to="/" className={styles.primaryAction}>
              Voltar à página inicial
            </Link>
            <Link to="/competencias" className={styles.secondaryAction}>
              Ver competências
            </Link>
            <Link to="/contacto" className={styles.secondaryAction}>
              Ir para contacto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
