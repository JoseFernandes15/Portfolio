import { useMemo } from "react";
import { Link } from "react-router-dom";
import { HeroAxonometricSvg } from "../components/HeroAxonometricSvg";
import { TimelineSection } from "../components/TimelineSection";
import { SITE_IDENTITY, SKILL_DOMAINS } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import {
  ScrollDrivenCssBand,
  type BandDisciplineItem,
} from "../motion/ScrollDrivenCssBand";
import { StickyChapterMorph } from "../motion/StickyChapterMorph";
import { getProfileMetrics } from "../utils/profileMetrics";
import styles from "./HomePage.module.css";

export function HomePage() {
  useDocumentMeta({
    title: "José Fernandes — Desenvolvedor Full-Stack",
    description:
      "Portfólio de José Pedro Sampaio Fernandes, desenvolvedor Full-Stack em Guimarães, Portugal. Bases de dados relacionais, lógica Back-End e interfaces web.",
    path: "/",
  });

  const { idade, experienciaAnos } = useMemo(() => getProfileMetrics(), []);

  const coreDisciplines: readonly BandDisciplineItem[] = useMemo(
    () =>
      SKILL_DOMAINS.slice(0, 3).map((domain) => ({
        id: domain.id,
        title: domain.title,
        summary: domain.description,
        stack: domain.groups.flatMap((g) => g.items).join(", "),
        to: `/competencias#${domain.anchor}`,
        linkLabel: domain.homeLinkLabel,
      })),
    [],
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-nome">
        <div className="v1-container">
          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <h1 id="hero-nome" className={styles.heroTitle}>
                {SITE_IDENTITY.displayName}
              </h1>

              <p className={styles.heroLead}>
                Desenvolvedor Full-Stack em Guimarães, com{" "}
                <span className="v1-tabular">{experienciaAnos}</span> anos de experiência no
                desenvolvimento de páginas e aplicações web. Tenho como objetivo criar soluções
                funcionais e eficientes que tenham um impacto positivo na vida das pessoas.
              </p>

              <p className={styles.heroSub}>
                Envolvo-me em todo o processo de desenvolvimento, desde o planeamento e a base
                de dados até à publicação do website.
              </p>

              <div className={styles.heroActions}>
                <Link to="/competencias" className="v1-btn-primary">
                  Explorar competências
                </Link>
                <Link to="/contacto" className="v1-link-architectural">
                  Entrar em contacto
                </Link>
              </div>
            </div>

            <div className={styles.heroDiagram}>
              <HeroAxonometricSvg />
            </div>

            <dl className={styles.specSheet}>
              <div className={styles.specCol}>
                <dt className={styles.specTerm}>Localização</dt>
                <dd className={styles.specValue}>{SITE_IDENTITY.location}</dd>
              </div>
              <div className={styles.specCol}>
                <dt className={styles.specTerm}>Experiência</dt>
                <dd className={`${styles.specValue} v1-tabular`}>
                  {experienciaAnos} anos (desde abril de 2022)
                </dd>
              </div>
              <div className={styles.specCol}>
                <dt className={styles.specTerm}>Formação atual</dt>
                <dd className={styles.specValue}>
                  CTeSP em Desenvolvimento Web e Multimédia, IPCA
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <StickyChapterMorph />

      <ScrollDrivenCssBand
        heading="Competências"
        intro="Como desenvolvedor Full-Stack, posso estar envolvido em todo o processo de desenvolvimento, desde o planeamento até à publicação do website."
        items={coreDisciplines}
      />

      <TimelineSection idade={idade} />

      <section className={styles.closing} aria-labelledby="encerramento-heading">
        <div className={`v1-container ${styles.closingGrid}`}>
          <div>
            <h2 id="encerramento-heading" className={styles.closingHeading}>
              Projetos e contacto direto
            </h2>
            <p className={styles.closingText}>
              Consulte o estado atual de publicação dos projetos e o registo técnico do
              percurso, ou envie uma mensagem direta para conversar sobre desenvolvimento web.
            </p>
          </div>
          <div className={styles.closingActions}>
            <Link to="/projetos" className="v1-btn-secondary">
              Ver projetos e oficina
            </Link>
            <Link to="/contacto" className="v1-btn-primary">
              Falar por email ou formulário
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
