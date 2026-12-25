import { Link } from "react-router-dom";
import {
  IDENTITY,
  ROUTE_META,
  SKILL_DOMAINS,
  TIMELINE_CHAPTERS,
} from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import {
  ScrollDrivenCssBand,
  ScrollReactiveCanvasField,
  StickyChapterMorph,
  type CraftBandItem,
} from "../motion";
import { obterMetricasPerfil } from "../utils/profileMetrics";
import styles from "./HomePage.module.css";

const HOME_CRAFT_ITEMS: readonly CraftBandItem[] = SKILL_DOMAINS.filter(
  (domain) => domain.id !== "extra",
).map((domain) => ({
  id: domain.id,
  title: domain.title,
  summary: domain.homeSummary,
  stack: domain.groups.flatMap((group) => group.items).join(", "),
  to: `/competencias#${domain.id}`,
}));

export function HomePage() {
  useDocumentMeta(ROUTE_META.home);
  const { idade, experiencia } = obterMetricasPerfil();

  return (
    <div className={styles.page}>
      {/* Câmara Hero Monumental & Campo Topográfico */}
      <section className={styles.hero} aria-labelledby="hero-nome">
        <div className={styles.heroCanvasLayer}>
          <ScrollReactiveCanvasField variant="ambient" staticProgress={0.25} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroHeadingWrap}>
            <h1 id="hero-nome" className={styles.heroTitle}>
              <span className={styles.heroLine}>{IDENTITY.heroLine1}</span>
              <span className={styles.heroLine}>{IDENTITY.heroLine2}</span>
            </h1>
          </div>

          <div className={styles.heroPanel}>
            <p className={styles.heroSummary}>
              Desenvolvedor Full-Stack em Guimarães, Portugal. Tenho{" "}
              <span className="v2-tabular">{idade}</span> anos e{" "}
              <span className="v2-tabular">{experiencia}</span> anos de
              experiência a desenvolver páginas e aplicações web — do
              planeamento e da base de dados até à publicação.
            </p>
            <p className={styles.heroGoal}>{IDENTITY.goalStatement}</p>
            <div className={styles.heroActions}>
              <Link to="/competencias" className={styles.primaryButton}>
                Ver competências
              </Link>
              <Link to="/contacto" className={styles.secondaryButton}>
                Enviar mensagem
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Elemento central transformável ligado ao scroll: Topologia de Engenharia */}
      <StickyChapterMorph
        heading="Percurso"
        intro={`Chamo-me ${IDENTITY.fullName}. Evolução técnica entre 2019 e o presente, desde o ensino profissional em Guimarães até ao CTeSP no IPCA.`}
        chapters={TIMELINE_CHAPTERS}
      />

      {/* Ofício Full-Stack em 3 bandas horizontais com CSS Scroll-Driven Animations */}
      <ScrollDrivenCssBand
        heading="O que desenvolvo"
        items={HOME_CRAFT_ITEMS}
        footerLinkTo="/competencias"
        footerLinkLabel="Ver todas as competências"
      />

      {/* Encerramento direto para Projetos e Contacto */}
      <section className={styles.closing} aria-labelledby="encerramento-titulo">
        <div className={styles.closingGrid}>
          <div className={styles.closingIntro}>
            <h2 id="encerramento-titulo" className={styles.closingHeading}>
              Projetos e contacto direto
            </h2>
            <p className={styles.closingText}>
              Consulte o estado real dos projetos e das obras documentadas no
              meu percurso ou envie uma mensagem diretamente para{" "}
              <a href={IDENTITY.mailtoHref} className={styles.inlineLink}>
                {IDENTITY.email}
              </a>
              .
            </p>
          </div>

          <div className={styles.closingActions}>
            <Link to="/projetos" className={styles.secondaryButton}>
              Explorar projetos
            </Link>
            <Link to="/contacto" className={styles.primaryButton}>
              Abrir contacto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
