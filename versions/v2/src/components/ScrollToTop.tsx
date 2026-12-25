import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function scrollToTarget(el: HTMLElement, prefersReduced: boolean): void {
  if (typeof el.scrollIntoView === "function") {
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const immediateTarget = document.getElementById(targetId);

      if (immediateTarget) {
        scrollToTarget(immediateTarget, prefersReduced);
        isFirstRender.current = false;
        return;
      }

      // Em rotas React.lazy, aguarda a montagem do elemento alvo com cleanup seguro
      if (typeof MutationObserver !== "undefined" && document.body) {
        let settled = false;
        let timeoutId: number | null = null;

        const observer = new MutationObserver(() => {
          if (settled) return;
          const mountedTarget = document.getElementById(targetId);
          if (mountedTarget) {
            settled = true;
            observer.disconnect();
            if (timeoutId !== null) {
              window.clearTimeout(timeoutId);
              timeoutId = null;
            }
            scrollToTarget(mountedTarget, prefersReduced);
          }
        });

        observer.observe(document.body, { childList: true, subtree: true });
        timeoutId = window.setTimeout(() => {
          if (!settled) {
            settled = true;
            observer.disconnect();
          }
        }, 2500);

        isFirstRender.current = false;
        return () => {
          settled = true;
          observer.disconnect();
          if (timeoutId !== null) {
            window.clearTimeout(timeoutId);
          }
        };
      }
    }

    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const mainEl = document.getElementById("conteudo-principal");
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
}
