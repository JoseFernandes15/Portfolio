import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const HOST = process.env.COMPARE_HOST || "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const COMPARE_HTML_PATH = path.join(REPO_ROOT, "compare.html");
const SCREENSHOTS_ROOT = path.join(REPO_ROOT, "qa-screenshots");

const APPS = [
  {
    id: "v1",
    label: "V1 — Editorial Claro",
    port: 4171,
    distDir: path.join(REPO_ROOT, "versions", "v1", "dist"),
    required: true,
  },
  {
    id: "v2",
    label: "V2 — Dark Tecnológico",
    port: 4172,
    distDir: path.join(REPO_ROOT, "versions", "v2", "dist"),
    required: true,
  },
  {
    id: "motion-lab",
    label: "Motion Lab",
    port: 4173,
    distDir: path.join(REPO_ROOT, "motion-lab", "dist"),
    required: true,
  },
  {
    id: "v3",
    label: "V3 — Fusão / Iteração Final",
    port: 4174,
    distDir: path.join(REPO_ROOT, "versions", "v3", "dist"),
    required: false,
  },
];

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function safeResolve(baseDir, urlPath) {
  if (urlPath.includes("\0")) {
    return null;
  }
  const normalized = path.posix.normalize("/" + urlPath);
  if (normalized.includes("..")) {
    return null;
  }
  const relative = normalized.slice(1);
  const resolved = path.resolve(baseDir, relative);
  const baseWithSep = baseDir.endsWith(path.sep) ? baseDir : baseDir + path.sep;
  if (resolved !== baseDir && !resolved.startsWith(baseWithSep)) {
    return null;
  }
  return { resolved, posixPath: normalized };
}

function sendText(res, status, text, extraHeaders = {}) {
  const body = Buffer.from(text, "utf8");
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": body.length,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(payload, null, 2), "utf8");
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": body.length,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

function sendFile(req, res, filePath, cacheControl) {
  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendText(res, 404, "404 Not Found");
      return;
    }

    const mime = getMimeType(filePath);
    const headers = {
      "Content-Type": mime,
      "Content-Length": stats.size,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": cacheControl,
    };

    if (req.method === "HEAD") {
      res.writeHead(200, headers);
      res.end();
      return;
    }

    res.writeHead(200, headers);
    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
      if (!res.headersSent) {
        sendText(res, 500, "500 Internal Server Error");
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

function parsePathname(reqUrl) {
  try {
    const parsed = new URL(reqUrl || "/", "http://127.0.0.1");
    return decodeURIComponent(parsed.pathname);
  } catch {
    return null;
  }
}

function isDistAvailable(distDir) {
  try {
    return fs.statSync(path.join(distDir, "index.html")).isFile();
  } catch {
    return false;
  }
}

function createSpaServer(appConfig) {
  const indexHtmlPath = path.join(appConfig.distDir, "index.html");

  return http.createServer((req, res) => {
    const pathname = parsePathname(req.url);
    if (pathname === null) {
      sendText(res, 400, "400 Bad Request");
      return;
    }

    if (pathname === "/api/contact" || pathname.startsWith("/api/")) {
      sendJson(res, 404, {
        ok: false,
        mode: "static_preview",
        error: "Endpoint API indisponível no servidor estático local de QA.",
      });
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      sendText(res, 405, "405 Method Not Allowed", { Allow: "GET, HEAD" });
      return;
    }

    const safe = safeResolve(appConfig.distDir, pathname);
    if (!safe) {
      sendText(res, 403, "403 Forbidden");
      return;
    }

    const { resolved, posixPath } = safe;
    const isHashedAsset = posixPath.startsWith("/assets/");
    const assetCache = isHashedAsset
      ? "public, max-age=31536000, immutable"
      : "no-cache";

    // Tenta servir ficheiro estático existente diretamente
    try {
      const stats = fs.statSync(resolved);
      if (stats.isFile()) {
        const cache = posixPath === "/index.html" ? "no-cache" : assetCache;
        sendFile(req, res, resolved, cache);
        return;
      }
      if (stats.isDirectory()) {
        const dirIndex = path.join(resolved, "index.html");
        if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
          sendFile(req, res, dirIndex, "no-cache");
          return;
        }
      }
    } catch {
      // Continua para decisão de 404 vs fallback SPA
    }

    // Assets inexistentes com extensão retornam HTTP 404 real (nunca index.html)
    const ext = path.extname(posixPath);
    if (ext !== "") {
      sendText(res, 404, `404 Not Found: ${posixPath}`);
      return;
    }

    // Rotas SPA sem extensão recebem fallback para index.html
    sendFile(req, res, indexHtmlPath, "no-cache");
  });
}

function createCompareServer() {
  return http.createServer((req, res) => {
    const pathname = parsePathname(req.url);
    if (pathname === null) {
      sendText(res, 400, "400 Bad Request");
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      sendText(res, 405, "405 Method Not Allowed", { Allow: "GET, HEAD" });
      return;
    }

    if (pathname === "/" || pathname === "/compare.html") {
      sendFile(req, res, COMPARE_HTML_PATH, "no-cache");
      return;
    }

    if (pathname === "/status.json") {
      const appsStatus = APPS.map((app) => ({
        id: app.id,
        label: app.label,
        port: app.port,
        url: `http://localhost:${app.port}`,
        available: isDistAvailable(app.distDir),
      }));
      sendJson(res, 200, { apps: appsStatus }, { "Access-Control-Allow-Origin": "*" });
      return;
    }

    if (pathname.startsWith("/qa-screenshots/")) {
      const rel = pathname.slice("/qa-screenshots/".length);
      if (!rel || rel.includes("\0")) {
        sendText(res, 403, "403 Forbidden");
        return;
      }
      // Bloqueia segmentos com .. antes e depois de resolve
      const segments = rel.split("/");
      if (segments.some((seg) => seg === ".." || seg === "")) {
        if (segments.some((seg) => seg === "..")) {
          sendText(res, 403, "403 Forbidden");
          return;
        }
      }
      const safe = safeResolve(SCREENSHOTS_ROOT, rel);
      if (!safe) {
        sendText(res, 403, "403 Forbidden");
        return;
      }
      try {
        const realBase = fs.realpathSync(SCREENSHOTS_ROOT);
        const realTarget = fs.realpathSync(safe.resolved);
        const baseWithSep = realBase.endsWith(path.sep) ? realBase : realBase + path.sep;
        if (!realTarget.startsWith(baseWithSep)) {
          sendText(res, 403, "403 Forbidden");
          return;
        }
        sendFile(req, res, realTarget, "no-cache");
      } catch {
        sendText(res, 404, "404 Not Found");
      }
      return;
    }

    sendText(res, 404, "404 Not Found");
  });
}

function listenServer(server, port, label) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, HOST, () => {
      server.removeListener("error", reject);
      console.log(`[serve-compare] ${label} -> http://localhost:${port} (${HOST}:${port})`);
      resolve();
    });
  });
}

const activeServers = [];
let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  console.log(`\n[serve-compare] A encerrar servidores (${signal})...`);

  await Promise.allSettled(
    activeServers.map(
      (server) =>
        new Promise((resolve) => {
          if (typeof server.closeAllConnections === "function") {
            server.closeAllConnections();
          }
          server.close(() => resolve());
        }),
    ),
  );

  console.log("[serve-compare] Portas libertadas com sucesso.");
  process.exit(0);
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});
process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

async function main() {
  const compareServer = createCompareServer();
  activeServers.push(compareServer);
  await listenServer(compareServer, 4170, "Portal Compare");

  for (const app of APPS) {
    if (!isDistAvailable(app.distDir)) {
      if (app.required) {
        console.warn(`[serve-compare] AVISO: ${app.distDir}/index.html não encontrado; porta ${app.port} ignorada.`);
      } else {
        console.log(`[serve-compare] Slot opcional ${app.label} (${app.port}) inativo (${path.relative(REPO_ROOT, app.distDir)} ainda não existe).`);
      }
      continue;
    }

    const server = createSpaServer(app);
    activeServers.push(server);
    await listenServer(server, app.port, app.label);
  }
}

main().catch((err) => {
  console.error("[serve-compare] Erro fatal:", err);
  void shutdown("ERROR").finally(() => process.exit(1));
});
