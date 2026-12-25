import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01 } from "./math";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useScrollProgress } from "./useScrollProgress";
import "./HorizontalEditorialTrack.css";

export interface EditorialSlideItem {
  id: string;
  year: string;
  title: string;
  description: string;
  badge?: string;
}

export interface HorizontalEditorialTrackProps {
  heading?: string;
  headingAs?: "h2" | "h3";
  subtitle?: string;
  items?: readonly EditorialSlideItem[];
  /** Override opcional para forçar o modo estático. */
  reducedMotion?: boolean | null;
  className?: string;
}

const DEFAULT_ITEMS: readonly EditorialSlideItem[] = [
  {
    id: "2019",
    year: "2019",
    title: "Ensino Secundário Profissional",
    description:
      "Início do Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda, em Guimarães.",
    badge: "ESFH, Guimarães",
  },
  {
    id: "2020",
    year: "2020",
    title: "Fundamentos de desenvolvimento web",
    description:
      "Estudo de programação web e desenvolvimento de páginas com HTML, CSS e JavaScript.",
    badge: "HTML, CSS, JS",
  },
  {
    id: "2021",
    year: "2021",
    title: "Primeira aplicação web própria",
    description:
      "Conclusão da primeira aplicação web completa, integrando base de dados, interface de utilizador e lógica interna.",
    badge: "Full-Stack",
  },
  {
    id: "2022",
    year: "2022",
    title: "PAP na Casual Design e Estágio",
    description:
      "Página web institucional e aplicação de gestão interna na Casual Design (19/20). Estágio com AngularJS, Node.js e APIs RESTful (18/20). Média final de 16/20.",
    badge: "Nível 4 QNQ/QEQ",
  },
  {
    id: "2023-plus",
    year: "2023+",
    title: "CTeSP no IPCA e prática contínua",
    description:
      "Início do CTeSP em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave, aprofundando metodologias e frameworks.",
    badge: "IPCA",
  },
];

const COMPACT_QUERY = "(max-width: 899px)";

function readIsCompact(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(COMPACT_QUERY).matches;
}

export function HorizontalEditorialTrack({
  heading = "Percurso",
  headingAs = "h2",
  subtitle,
  items = DEFAULT_ITEMS,
  reducedMotion,
  className,
}: HorizontalEditorialTrackProps) {
  const HeadingTag = headingAs;
  const CardHeadingTag = headingAs === "h2" ? "h3" : "h4";
  const isReduced = usePrefersReducedMotion(reducedMotion);
  const rootRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const maxShiftRef = useRef<number>(0);
  const progressRef = useRef<number>(0);

  const [isCompact, setIsCompact] = useState<boolean>(readIsCompact);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Deteta breakpoint compacto (< 900px) de forma reativa com cleanup rigoroso.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia(COMPACT_QUERY);
    setIsCompact(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setIsCompact(event.matches);
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const syncShift = useCallback((progress: number) => {
    const p = clamp01(progress);
    progressRef.current = p;
    const sticky = stickyRef.current;
    if (!sticky) return;

    const travelP = clamp01(p / 0.88);
    const shiftPx = maxShiftRef.current * travelP;
    sticky.style.setProperty("--het-p", p.toFixed(4));
    sticky.style.setProperty("--het-shift", shiftPx.toFixed(2));
  }, []);

  // ResizeObserver mede a distância real de deslocamento horizontal sem reflow no scroll.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      if (isReduced || isCompact) {
        maxShiftRef.current = 0;
        if (stickyRef.current) {
          stickyRef.current.style.setProperty("--het-shift", "0");
          stickyRef.current.style.setProperty("--het-p", "1");
        }
        return;
      }
      maxShiftRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
      syncShift(progressRef.current);
    };

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure, { passive: true });
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);

    return () => {
      observer.disconnect();
    };
  }, [isReduced, isCompact, items.length, syncShift]);

  const handleProgress = useCallback(
    (progress: number) => {
      if (isReduced || isCompact) return;
      syncShift(progress);

      const nextIdx = Math.min(
        items.length - 1,
        Math.floor(clamp01(progress) * items.length * 0.9999),
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));

      if (readoutRef.current) {
        const current = items[nextIdx];
        readoutRef.current.textContent = current
          ? `${current.year} (${Math.round(progress * 100)}%)`
          : `${Math.round(progress * 100)}%`;
      }
    },
    [isReduced, isCompact, items, syncShift],
  );

  useScrollProgress(rootRef, {
    mode: "sticky",
    disabled: isReduced,
    paused: isCompact,
    fallbackProgress: 1,
    emitState: false,
    onProgress: handleProgress,
  });

  useEffect(() => {
    if (!readoutRef.current) return;
    if (isReduced) {
      readoutRef.current.textContent = "Estático";
    } else if (isCompact) {
      const current = items[activeIndex];
      readoutRef.current.textContent = current
        ? `${current.year} (${activeIndex + 1}/${items.length})`
        : `1/${items.length}`;
    }
  }, [isReduced, isCompact, activeIndex, items]);

  return (
    <section
      ref={rootRef}
      className={className ? `het-root ${className}` : "het-root"}
      data-reduced-motion={isReduced ? "true" : "false"}
      data-compact={isCompact ? "true" : "false"}
      aria-label={heading}
    >
      <div ref={stickyRef} className="het-sticky">
        <div className="het-header">
          <div className="het-title-group">
            <HeadingTag className="het-heading">{heading}</HeadingTag>
            {subtitle && <p className="het-subtitle">{subtitle}</p>}
          </div>
          <span ref={readoutRef} className="het-readout">
            {isReduced
              ? "Estático"
              : isCompact
                ? `${items[activeIndex]?.year ?? "2019"} (${activeIndex + 1}/${items.length})`
                : `${items[0]?.year ?? "2019"} (0%)`}
          </span>
        </div>

        <div className="het-ruler" aria-hidden="true">
          <div className="het-ruler-fill" />
        </div>

        <div className="het-year-nav" role="group" aria-label="Selecionar ano do percurso">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="het-year-btn"
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            >
              {item.year}
            </button>
          ))}
        </div>

        <div ref={viewportRef} className="het-viewport">
          <ol ref={trackRef} className="het-track">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="het-card"
                data-active={!isReduced && idx === activeIndex ? "true" : "false"}
              >
                <div className="het-card-top">
                  <span className="het-card-year">{item.year}</span>
                  {item.badge ? <span className="het-card-badge">{item.badge}</span> : null}
                </div>
                <CardHeadingTag className="het-card-title">{item.title}</CardHeadingTag>
                <p className="het-card-desc">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
