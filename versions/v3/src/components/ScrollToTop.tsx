import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function scrollToElement(el: HTMLElement): void {
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof el.scrollIntoView === "function") {
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    // Nunca roubar o foco no carregamento inicial (1.º Tab -> skip link).
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (!hash) {
        return;
      }
    }

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const existing = document.getElementById(targetId);
      if (existing) {
        scrollToElement(existing);
        return;
      }

      // Aguarda montagem de rota lazy via MutationObserver
      let resolved = false;
      const observer = new MutationObserver(() => {
        const candidate = document.getElementById(targetId);
        if (candidate) {
          resolved = true;
          observer.disconnect();
          scrollToElement(candidate);
        }
      });

      observer.observe(document.body, { childList: true, subtree: true });
      const timeoutId = window.setTimeout(() => {
        if (!resolved) {
          observer.disconnect();
        }
      }, 3000);

      return () => {
        window.clearTimeout(timeoutId);
        observer.disconnect();
      };
    }

    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return null;
}
