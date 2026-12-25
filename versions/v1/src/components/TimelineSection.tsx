import { useRef } from "react";
import { TIMELINE_ENTRIES, type TimelineEntry } from "../data/portfolio";
import { useInViewport } from "../motion/useInViewport";
import { usePrefersReducedMotion } from "../motion/usePrefersReducedMotion";
import styles from "./TimelineSection.module.css";

interface TimelineRowProps {
  entry: TimelineEntry;
  reducedMotion: boolean;
}

function TimelineRow({ entry, reducedMotion }: TimelineRowProps) {
  const rowRef = useRef<HTMLLIElement | null>(null);
  const inFocusBand = useInViewport(rowRef, {
    rootMargin: "-25% 0px -35% 0px",
    threshold: 0.1,
  });

  const isHighlighted = reducedMotion || inFocusBand;

  return (
    <li
      ref={rowRef}
      className={styles.row}
      data-highlighted={isHighlighted ? "true" : "false"}
    >
      <div className={`${styles.period} v1-tabular`}>{entry.period}</div>
      <div className={styles.content}>
        <h3 className={styles.rowHeading}>{entry.heading}</h3>
        <p className={styles.rowBody}>{entry.body}</p>
        {entry.highlight && (
          <p className={`${styles.rowHighlight} v1-tabular`}>{entry.highlight}</p>
        )}
      </div>
    </li>
  );
}

export interface TimelineSectionProps {
  idade: number;
}

export function TimelineSection({ idade }: TimelineSectionProps) {
  const isReduced = usePrefersReducedMotion();

  return (
    <section className={styles.section} aria-labelledby="percurso-heading">
      <div className="v1-container">
        <div className={styles.head}>
          <h2 id="percurso-heading" className={styles.heading}>
            Percurso
          </h2>
          <p className={styles.intro}>
            Chamo-me José Pedro Sampaio Fernandes. Tenho{" "}
            <span className="v1-tabular">{idade}</span> anos e nasci e vivo em Guimarães,
            Portugal.
          </p>
        </div>

        <ol className={styles.list}>
          {TIMELINE_ENTRIES.map((entry) => (
            <TimelineRow
              key={entry.period}
              entry={entry}
              reducedMotion={isReduced}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
