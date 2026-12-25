import { validateContactPayload } from "./utils/contactValidation";

export interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetsBinding;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

const PUBLIC_EMAIL = "geral@josefernandes.dev";
const DEFAULT_FROM_EMAIL = "contacto@josefernandes.dev";

const ALLOWED_ORIGINS = new Set<string>([
  "https://josefernandes.dev",
  "https://www.josefernandes.dev",
]);

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const parsed = new URL(origin);
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

async function handleContactPost(
  request: Request,
  env: WorkerEnv,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse(
      { ok: false, error: "Método não permitido." },
      405,
      { Allow: "POST" },
    );
  }

  const origin = request.headers.get("Origin");
  if (!isAllowedOrigin(origin)) {
    return jsonResponse({ ok: false, error: "Origem não autorizada." }, 403);
  }

  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      { ok: false, error: "Tipo de conteúdo não suportado. Utilize application/json." },
      415,
    );
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Corpo JSON inválido." }, 400);
  }

  if (!parsed || typeof parsed !== "object") {
    return jsonResponse({ ok: false, error: "Pedido inválido." }, 400);
  }

  const record = parsed as Record<string, unknown>;
  const email = typeof record.email === "string" ? record.email : "";
  const message = typeof record.message === "string" ? record.message : "";
  const website = typeof record.website === "string" ? record.website : "";

  // Honeypot preenchido: rejeição silenciosa com 200
  if (website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const errors = validateContactPayload({ email, message, website });
  if (errors.email || errors.message) {
    return jsonResponse(
      {
        ok: false,
        error: errors.email ?? errors.message ?? "Dados inválidos.",
        errors,
      },
      400,
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_EMAIL,
        error: "Envio automático indisponível neste ambiente.",
      },
      501,
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL?.trim() || PUBLIC_EMAIL],
        reply_to: email.trim(),
        subject: "Contacto — Portfólio",
        text: `Remetente: ${email.trim()}\n\n${message.trim()}`,
      }),
    });

    if (!response.ok) {
      return jsonResponse(
        {
          ok: false,
          mode: "mailto_fallback",
          email: PUBLIC_EMAIL,
          error: "Não foi possível entregar a mensagem neste momento.",
        },
        502,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_EMAIL,
        error: "Erro de ligação ao serviço de envio.",
      },
      502,
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return handleContactPost(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
