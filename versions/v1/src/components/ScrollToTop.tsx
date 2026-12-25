import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Repõe o scroll ao mudar de rota ou navega para âncoras #id,
 * respeitando `prefers-reduced-motion` e movendo o foco para `<main>`.
 */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const behavior: ScrollBehavior = prefersReducedMotionNow() ? "auto" : "smooth";

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (typeof targetEl.scrollIntoView === "function") {
          targetEl.scrollIntoView({ behavior, block: "start" });
        }
        return;
      }
    }

    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    const mainEl = document.getElementById("conteudo-principal");
    if (mainEl && typeof mainEl.focus === "function") {
      mainEl.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
}
