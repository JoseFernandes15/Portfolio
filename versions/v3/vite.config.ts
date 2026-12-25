import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Injeta <link rel="preload" as="font" type="font/woff2" crossorigin>
 * apenas para as 2 fontes críticas acima da dobra (Bitter 700 e Instrument Sans 400).
 */
function criticalFontPreloadPlugin(): Plugin {
  return {
    name: "v3-critical-font-preload",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      const bundle = ctx.bundle;
      if (!bundle) return html;

      const preloadTargets = [
        /bitter-latin-700-normal.*\.woff2$/,
        /instrument-sans-latin-400-normal.*\.woff2$/,
      ];

      const matchedHrefs: string[] = [];
      for (const fileName of Object.keys(bundle)) {
        if (preloadTargets.some((pattern) => pattern.test(fileName))) {
          matchedHrefs.push(`/${fileName.replace(/^\/+/, "")}`);
        }
      }

      if (matchedHrefs.length === 0) return html;

      const tags = matchedHrefs
        .map(
          (href) =>
            `    <link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin />`,
        )
        .join("\n");

      return html.replace("</head>", `${tags}\n  </head>`);
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), criticalFontPreloadPlugin()],
  server: {
    port: 4174,
    strictPort: false,
  },
  preview: {
    port: 4174,
    strictPort: false,
  },
  build: {
    assetsInlineLimit: 0,
    target: "es2022",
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
