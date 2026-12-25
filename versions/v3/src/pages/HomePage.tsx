import { useMemo } from "react";
import { Link } from "react-router-dom";
import { HeroElevationSvg } from "../components/HeroElevationSvg";
import { SKILL_CATEGORIES, SITE_META, TIMELINE_ITEMS } from "../data/portfolio";
import { HorizontalEditorialTrack, SplitDepthCurtain } from "../motion";
import { getProfileMetrics } from "../utils/profileMetrics";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import styles from "./HomePage.module.css";

const CORE_AREAS = SKILL_CATEGORIES.slice(0, 3);

export function HomePage() {
  useDocumentMeta({
    title: "José Fernandes — Desenvolvedor Full-Stack",
    description:
      "Portfólio de José Pedro Sampaio Fernandes, Desenvolvedor Full-Stack em Guimarães, Portugal. Base de dados SQL, Back-End (PHP, Laravel, Node.js) e Front-End.",
    canonicalPath: "/",
  });

  const { age, experienceYears } = useMemo(() => getProfileMetrics(), []);

  return (
    <div className={styles.page}>
      {/* Díptico Hero 50/50 Duotone */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroPine}>
          <div className={styles.heroPineInner}>
            <h1 id="hero-heading" className={styles.heroTitle}>
              {SITE_META.displayName}
            </h1>
            <p className={styles.heroLead}>
              Desenvolvedor Full-Stack em Guimarães, Portugal. Com {age} anos e{" "}
              {experienceYears} anos de experiência no desenvolvimento de páginas
              e aplicações web, acompanho cada projeto desde o planeamento e a
              base de dados até à publicação.
            </p>
            <p className={styles.heroGoal}>
              Tenho como objetivo criar soluções funcionais e eficientes que
              tenham um impacto positivo na vida das pessoas.
            </p>
            <div className={styles.heroActions}>
              <Link to="/competencias" className={styles.primaryCta}>
                Explorar competências
              </Link>
              <Link to="/contacto" className={styles.secondaryCta}>
                Entrar em contacto
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.heroStone}>
          <div className={styles.heroStoneInner}>
            <HeroElevationSvg />
          </div>
        </div>
      </section>

      {/* Protótipo #6 — Fólio Cronológico 2019–2023+ */}
      <div className={styles.sectionBand}>
        <div className="v3-container">
          <HorizontalEditorialTrack
            heading="Percurso"
            headingAs="h2"
            subtitle="Cronologia real da formação técnica e do início de atividade em desenvolvimento web (2019–2023+)."
            items={TIMELINE_ITEMS}
          />
        </div>
      </div>

      {/* Protótipo #7 — Cortina Duotone Positivo/Negativo */}
      <div className={styles.sectionBand}>
        <div className="v3-container">
          <SplitDepthCurtain
            heading="Do planeamento até à publicação"
            headingAs="h2"
            description="Bases de dados relacionais, lógica interna no servidor e interfaces claras para o utilizador — trabalhadas como um único sistema coerente."
            mode="scroll"
          />
        </div>
      </div>

      {/* Índice rápido das 3 áreas centrais */}
      <section className={styles.areasSection} aria-labelledby="areas-heading">
        <div className="v3-container">
          <div className={styles.areasHeader}>
            <h2 id="areas-heading" className={styles.sectionTitle}>
              Áreas de intervenção
            </h2>
            <p className={styles.sectionIntro}>
              Como desenvolvedor Full-Stack, posso estar envolvido em todo o
              processo de desenvolvimento, desde o planeamento até à publicação
              do website.
            </p>
          </div>

          <div className={styles.areasGrid}>
            {CORE_AREAS.map((area) => (
              <article key={area.id} className={styles.areaCard}>
                <h3 className={styles.areaTitle}>{area.title}</h3>
                <p className={styles.areaDesc}>{area.description}</p>
                <p className={styles.areaStack}>
                  {area.groups.flatMap((g) => g.items).join(", ")}
                </p>
                <Link
                  to={`/competencias#${area.anchor}`}
                  className={styles.areaLink}
                >
                  Consultar {area.shortLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Encerramento em Pinho para Projetos e Contacto */}
      <section className={styles.closingBand} aria-labelledby="closing-heading">
        <div className="v3-container">
          <div className={styles.closingBox}>
            <div className={styles.closingCopy}>
              <h2 id="closing-heading" className={styles.closingTitle}>
                Projetos e contacto direto
              </h2>
              <p className={styles.closingText}>
                Consulte o registo factual dos trabalhos documentados ou envie
                uma mensagem direta para {SITE_META.email}.
              </p>
            </div>
            <div className={styles.closingActions}>
              <Link to="/projetos" className={styles.primaryCta}>
                Ver projetos
              </Link>
              <Link to="/contacto" className={styles.secondaryCta}>
                Ir para contacto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
