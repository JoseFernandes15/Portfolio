import { Link } from "react-router-dom";
import { ROUTE_META } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { ScrollReactiveCanvasField } from "../motion";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  useDocumentMeta(ROUTE_META.notFound);

  return (
    <section className={styles.chamber} aria-labelledby="erro-404-titulo">
      <div className={styles.canvasLayer}>
        <ScrollReactiveCanvasField
          variant="ambient"
          staticOnly
          staticProgress={0.35}
        />
      </div>

      <div className={styles.content}>
        <p className={`${styles.code} v2-tabular`} aria-hidden="true">
          404
        </p>
        <h1 id="erro-404-titulo" className={styles.title}>
          Página não encontrada
        </h1>
        <p className={styles.body}>
          O caminho pedido não existe neste portfólio. Utilize os atalhos abaixo
          para regressar à página inicial ou entrar em contacto.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryButton}>
            Voltar ao início
          </Link>
          <Link to="/competencias" className={styles.secondaryButton}>
            Ver competências
          </Link>
          <Link to="/contacto" className={styles.secondaryButton}>
            Ir para contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
