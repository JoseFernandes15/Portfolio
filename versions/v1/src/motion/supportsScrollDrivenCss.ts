/**
 * Deteta de forma segura se o navegador suporta CSS Scroll-Driven Animations
 * (`animation-timeline: view()`).
 */
export function supportsScrollDrivenCss(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") {
    return false;
  }
  return CSS.supports("animation-timeline", "view()");
}
