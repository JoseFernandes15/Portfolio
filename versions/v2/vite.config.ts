import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";

const CRITICAL_PRELOAD_FONTS = [
  "syne-latin-800-normal",
  "hanken-grotesk-latin-400-normal",
];

/**
 * Injeta <link rel="preload" as="font" type="font/woff2" crossorigin> em dist/index.html
 * para as fontes LCP críticas (Syne 800 e Hanken Grotesk 400), quebrando a cascata HTML→CSS→WOFF2.
 */
function preloadCriticalFontsPlugin(): Plugin {
  return {
    name: "v2-preload-critical-fonts",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        if (!ctx.bundle) return [];

        const tags = Object.keys(ctx.bundle)
          .filter(
            (fileName) =>
              fileName.endsWith(".woff2") &&
              CRITICAL_PRELOAD_FONTS.some((prefix) =>
                fileName.includes(prefix),
              ),
          )
          .sort()
          .map((fileName) => ({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              crossorigin: "",
              href: `/${fileName}`,
            },
            injectTo: "head" as const,
          }));

        return tags;
      },
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), preloadCriticalFontsPlugin()],
  css: {
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
    cssCodeSplit: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("/node_modules/react/") ||
            id.includes("/node_modules/react-dom/") ||
            id.includes("/node_modules/react-router/") ||
            id.includes("/node_modules/react-router-dom/") ||
            id.includes("/node_modules/scheduler/")
          ) {
            return "vendor-react";
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/__tests__/setup.ts",
    css: true,
  },
});
