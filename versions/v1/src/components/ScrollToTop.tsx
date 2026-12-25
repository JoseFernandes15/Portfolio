import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Repõe o scroll ao mudar de rota ou navega para âncoras #id (inclusive em rotas React.lazy),
 * preservando o foco inicial do documento no 1.º carregamento para que o 1.º Tab atinja o skip-link.
 */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation();
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    const isInitialLoad = isFirstRenderRef.current;
    isFirstRenderRef.current = false;

    const behavior: ScrollBehavior = prefersReducedMotionNow() ? "auto" : "smooth";

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const scrollToTarget = (): boolean => {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return false;
        if (typeof targetEl.scrollIntoView === "function") {
          targetEl.scrollIntoView({ behavior, block: "start" });
        }
        return true;
      };

      if (scrollToTarget()) {
        return;
      }

      // Em rotas React.lazy, aguarda a montagem do nó alvo com cleanup rigoroso.
      if (typeof MutationObserver !== "undefined" && document.body) {
        let settled = false;
        const observer = new MutationObserver(() => {
          if (!settled && scrollToTarget()) {
            settled = true;
            observer.disconnect();
            window.clearTimeout(timeoutId);
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        const timeoutId = window.setTimeout(() => {
          settled = true;
          observer.disconnect();
        }, 4000);

        return () => {
          settled = true;
          observer.disconnect();
          window.clearTimeout(timeoutId);
        };
      }
      return;
    }

    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    // Nunca roubar o foco no carregamento inicial (preserva skip-link + navbar no 1.º Tab).
    if (!isInitialLoad) {
      const mainEl = document.getElementById("conteudo-principal");
      if (mainEl && typeof mainEl.focus === "function") {
        mainEl.focus({ preventScroll: true });
      }
    }
  }, [pathname, hash]);

  return null;
}
