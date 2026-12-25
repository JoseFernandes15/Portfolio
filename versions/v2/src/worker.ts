/**
 * Cloudflare Worker para Static Assets + endpoint /api/contact da V2.
 * Utiliza tipos leves próprios para manter compatibilidade total com DOM/jsdom no tsc.
 */

export interface WorkerAssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: WorkerAssetsBinding;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

export interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface ContactRequestBody {
  email?: unknown;
  mensagem?: unknown;
  website?: unknown;
}

const PUBLIC_CONTACT_EMAIL = "geral@josefernandes.dev";
const DEFAULT_FROM_EMAIL = "contacto@josefernandes.dev";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LEN = 254;
const MIN_MSG_LEN = 10;
const MAX_MSG_LEN = 2000;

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

function isAllowedOrigin(originHeader: string | null): boolean {
  if (!originHeader) {
    return true;
  }

  try {
    const parsed = new URL(originHeader);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === "https:" &&
      (host === "josefernandes.dev" || host === "www.josefernandes.dev")
    ) {
      return true;
    }
    if (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      (host === "localhost" || host === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function handleContactPost(
  request: Request,
  env: WorkerEnv,
): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (!isAllowedOrigin(origin)) {
    return jsonResponse(
      {
        ok: false,
        message: "Origem do pedido não autorizada.",
      },
      403,
    );
  }

  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      {
        ok: false,
        message: "O pedido deve ser enviado em formato JSON.",
      },
      415,
    );
  }

  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: "Corpo JSON inválido.",
      },
      400,
    );
  }

  // Honeypot anti-spam: responde sem expor o filtro
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: true,
        message: "A sua mensagem foi recebida.",
      },
      200,
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const mensagem =
    typeof body.mensagem === "string" ? body.mensagem.trim() : "";

  if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_PATTERN.test(email)) {
    return jsonResponse(
      {
        ok: false,
        message: "Por favor, introduza um endereço de email válido.",
      },
      400,
    );
  }

  if (mensagem.length < MIN_MSG_LEN || mensagem.length > MAX_MSG_LEN) {
    return jsonResponse(
      {
        ok: false,
        message: `A mensagem deve ter entre ${MIN_MSG_LEN} e ${MAX_MSG_LEN} caracteres.`,
      },
      400,
    );
  }

  // Modo sem binding/segredo de envio configurado: resposta honesta para fallback mailto
  if (!env.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_CONTACT_EMAIL,
        message:
          "O serviço de envio automático não está configurado neste ambiente. Utilize o endereço geral@josefernandes.dev.",
      },
      501,
    );
  }

  const toEmail = env.CONTACT_TO_EMAIL || PUBLIC_CONTACT_EMAIL;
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
        subject: "Contacto — Portfólio",
        text: `Remetente: ${email}\n\nMensagem:\n${mensagem}`,
      }),
    });

    if (!providerResponse.ok) {
      return jsonResponse(
        {
          ok: false,
          mode: "mailto_fallback",
          email: PUBLIC_CONTACT_EMAIL,
          message:
            "Não foi possível concluir o envio neste momento. Pode utilizar o cliente de email para geral@josefernandes.dev.",
        },
        502,
      );
    }

    return jsonResponse(
      {
        ok: true,
        message: "A sua mensagem foi enviada com sucesso.",
      },
      200,
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        mode: "mailto_fallback",
        email: PUBLIC_CONTACT_EMAIL,
        message:
          "Erro temporário de ligação ao serviço de email. Pode utilizar o cliente de email para geral@josefernandes.dev.",
      },
      502,
    );
  }
}

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    _ctx?: WorkerExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method === "POST") {
        return handleContactPost(request, env);
      }
      return jsonResponse(
        {
          ok: false,
          message: "Método não permitido.",
        },
        405,
        { Allow: "POST" },
      );
    }

    return env.ASSETS.fetch(request);
  },
};
