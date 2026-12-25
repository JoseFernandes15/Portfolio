import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const CRITICAL_FONT_PATTERNS = [
  "bricolage-grotesque-latin-700",
  "ibm-plex-sans-latin-400",
] as const;

function preloadCriticalFonts(): Plugin {
  return {
    name: "v1-preload-critical-fonts",
    enforce: "post",
    transformIndexHtml(_html, ctx) {
      if (!ctx.bundle) return [];
      const tags: {
        tag: string;
        attrs: Record<string, string | boolean>;
        injectTo: "head";
      }[] = [];

      for (const fileName of Object.keys(ctx.bundle)) {
        if (!fileName.endsWith(".woff2")) continue;
        if (CRITICAL_FONT_PATTERNS.some((pattern) => fileName.includes(pattern))) {
          tags.push({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: `/${fileName}`,
              crossorigin: "",
            },
            injectTo: "head",
          });
        }
      }
      return tags;
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), preloadCriticalFonts()],
  css: {
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router") ||
            id.includes("node_modules/scheduler/")
          ) {
            return "vendor-react";
          }
          return undefined;
        },
      },
    },
  },
});
