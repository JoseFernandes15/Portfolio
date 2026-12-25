import { useEffect, useState } from "react";
import { useMotionOverride } from "./motionContext";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readSystemPreference(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Lê diretamente a preferência do sistema operativo sem aplicar overrides da sandbox.
 */
export function useSystemPrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(readSystemPreference);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setPrefersReduced(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }

    mediaQuery.addListener(handleChange);
    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

  return prefersReduced;
}

/**
 * Deteta `prefers-reduced-motion: reduce` de forma reativa, com suporte opcional
 * a override por prop ou via `MotionOverrideProvider`.
 */
export function usePrefersReducedMotion(override?: boolean | null): boolean {
  const systemPreference = useSystemPrefersReducedMotion();
  const contextOverride = useMotionOverride();

  if (typeof override === "boolean") {
    return override;
  }
  if (typeof contextOverride === "boolean") {
    return contextOverride;
  }
  return systemPreference;
}
