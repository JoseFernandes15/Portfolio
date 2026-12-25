/**
 * Cloudflare Worker para Static Assets + endpoint POST /api/contact.
 * Usa tipos leves locais para evitar conflitos com DOM/jsdom no TypeScript.
 */

export interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetsFetcher;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

export interface ContactPayload {
  email?: unknown;
  mensagem?: unknown;
  website?: unknown;
}

const PUBLIC_EMAIL = "geral@josefernandes.dev";
const DEFAULT_FROM_EMAIL = "contacto@josefernandes.dev";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;

const ALLOWED_ORIGINS = new Set<string>([
  "https://josefernandes.dev",
  "https://www.josefernandes.dev",
]);

function isAllowedOrigin(originHeader: string | null): boolean {
  if (!originHeader) {
    return true;
  }
  if (ALLOWED_ORIGINS.has(originHeader)) {
    return true;
  }
  try {
    const parsed = new URL(originHeader);
    const isLocalHost =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    return isLocalHost && (parsed.protocol === "http:" || parsed.protocol === "https:");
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

async function handleContact(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse(
      { ok: false, error: "Método não permitido. Utilize POST." },
      405,
      { Allow: "POST" },
    );
  }

  const origin = request.headers.get("Origin");
  if (!isAllowedOrigin(origin)) {
    return jsonResponse(
      { ok: false, error: "Origem do pedido não autorizada." },
      403,
    );
  }

  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      {
        ok: false,
        error: "Tipo de conteúdo não suportado. Utilize application/json.",
      },
      415,
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse(
      { ok: false, error: "Corpo do pedido inválido. Envie JSON válido." },
      400,
    );
  }

  // Honeypot silencioso: ignora submissões automatizadas sem revelar deteção.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const mensagem = typeof payload.mensagem === "string" ? payload.mensagem.trim() : "";

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return jsonResponse(
      { ok: false, error: "Por favor, introduza um endereço de email válido." },
      400,
    );
  }

  if (mensagem.length < MIN_MESSAGE_LENGTH) {
    return jsonResponse(
      {
        ok: false,
        error: `Por favor, escreva uma mensagem com pelo menos ${MIN_MESSAGE_LENGTH} caracteres.`,
      },
      400,
    );
  }

  if (mensagem.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse(
      {
        ok: false,
        error: `A mensagem não pode exceder ${MAX_MESSAGE_LENGTH} caracteres.`,
      },
      400,
    );
  }

  if (!env.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_EMAIL,
        error:
          "O serviço de envio automático não está configurado neste ambiente. Utilize o email direto abaixo.",
      },
      501,
    );
  }

  const toEmail = env.CONTACT_TO_EMAIL || PUBLIC_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Portfólio José Fernandes <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: "Contacto - Portfólio",
        text: `Remetente: ${email}\n\n${mensagem}`,
      }),
    });

    if (!providerResponse.ok) {
      return jsonResponse(
        {
          ok: false,
          mode: "mailto_fallback",
          email: PUBLIC_EMAIL,
          error:
            "Não foi possível concluir o envio automático neste momento. Utilize o email direto abaixo.",
        },
        502,
      );
    }

    return jsonResponse(
      { ok: true, message: "A sua mensagem foi enviada com sucesso." },
      200,
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_EMAIL,
        error:
          "Falha temporária na ligação ao serviço de envio. Utilize o email direto abaixo.",
      },
      502,
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
