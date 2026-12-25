import { describe, expect, it, vi } from "vitest";
import worker, { type WorkerEnv } from "../worker";

function createEnv(overrides: Partial<WorkerEnv> = {}): WorkerEnv {
  return {
    ASSETS: {
      fetch: vi.fn(async () => new Response("asset-ok", { status: 200 })),
    },
    ...overrides,
  };
}

describe("Cloudflare Worker (src/worker.ts)", () => {
  it("encaminha rotas normais para env.ASSETS.fetch", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/competencias");
    const response = await worker.fetch(request, env);

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("asset-ok");
    expect(env.ASSETS.fetch).toHaveBeenCalledTimes(1);
  });

  it("devolve 405 com cabeçalho Allow: POST para métodos não suportados em /api/contact", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/api/contact", {
      method: "GET",
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("POST");
  });

  it("rejeita Content-Type diferente de application/json com HTTP 415", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Origin: "https://josefernandes.dev",
      },
      body: "email=teste@exemplo.pt",
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(415);
    const data = (await response.json()) as { ok: boolean; error: string };
    expect(data.ok).toBe(false);
    expect(data.error).toContain("application/json");
  });

  it("rejeita email ou mensagem inválidos em POST /api/contact com 400", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://josefernandes.dev",
      },
      body: JSON.stringify({ email: "invalido", mensagem: "curta" }),
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(400);
    const data = (await response.json()) as { ok: boolean; error: string };
    expect(data.ok).toBe(false);
    expect(data.error).toContain("email");
  });

  it("ignora silenciosamente submissões com campo honeypot preenchido devolvendo 200", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://josefernandes.dev",
      },
      body: JSON.stringify({
        email: "bot@exemplo.com",
        mensagem: "Mensagem automatizada.",
        website: "https://spam.example",
      }),
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(200);
    const data = (await response.json()) as { ok: boolean };
    expect(data.ok).toBe(true);
  });

  it("devolve 501 mailto_fallback honesto quando não há chave de envio configurada", async () => {
    const env = createEnv();
    const request = new Request("https://www.josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://www.josefernandes.dev",
      },
      body: JSON.stringify({
        email: "pessoa@exemplo.pt",
        mensagem: "Mensagem válida com mais de dez caracteres para teste.",
      }),
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(501);
    const data = (await response.json()) as { ok: boolean; mode: string; email: string };
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("mailto_fallback");
    expect(data.email).toBe("geral@josefernandes.dev");
  });

  it("bloqueia origens externas não autorizadas com 403", async () => {
    const env = createEnv();
    const request = new Request("https://josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://site-terceiro.example",
      },
      body: JSON.stringify({
        email: "pessoa@exemplo.pt",
        mensagem: "Mensagem de teste de origem externa.",
      }),
    });

    const response = await worker.fetch(request, env);
    expect(response.status).toBe(403);
  });
});
