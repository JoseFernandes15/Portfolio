import { afterEach, describe, expect, it, vi } from "vitest";
import worker, { type WorkerEnv } from "../worker";

function createEnv(overrides: Partial<WorkerEnv> = {}): WorkerEnv {
  return {
    ASSETS: {
      fetch: vi.fn(
        async () => new Response("asset-ok", { status: 200 }),
      ),
    },
    ...overrides,
  };
}

describe("Cloudflare Worker (/api/contact + ASSETS)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("devolve 405 com cabeçalho Allow: POST para GET /api/contact", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", { method: "GET" }),
      createEnv(),
    );
    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toBe("POST");
  });

  it("devolve 403 para Origin não autorizada", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://evil.example",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "a@b.pt",
          message: "Mensagem suficientemente longa.",
        }),
      }),
      createEnv(),
    );
    expect(res.status).toBe(403);
  });

  it("devolve 415 quando Content-Type não é application/json", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://josefernandes.dev",
          "Content-Type": "text/plain",
        },
        body: "texto",
      }),
      createEnv(),
    );
    expect(res.status).toBe(415);
  });

  it("devolve 400 para payload inválido", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://josefernandes.dev",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: "invalido", message: "curta" }),
      }),
      createEnv(),
    );
    expect(res.status).toBe(400);
  });

  it("aceita silenciosamente com 200 quando o honeypot website está preenchido", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://www.josefernandes.dev",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "bot@spam.example",
          message: "Mensagem de spam suficientemente longa.",
          website: "https://spam.example",
        }),
      }),
      createEnv(),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("devolve 501 com mode mailto_fallback quando RESEND_API_KEY não está configurado", async () => {
    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://josefernandes.dev",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "cliente@empresa.pt",
          message: "Mensagem válida com mais de dez caracteres.",
        }),
      }),
      createEnv(),
    );
    expect(res.status).toBe(501);
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.mode).toBe("mailto_fallback");
    expect(body.email).toBe("geral@josefernandes.dev");
  });

  it("devolve 502 com mode mailto_fallback quando o serviço externo falha", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("upstream error", { status: 500 }),
    );

    const res = await worker.fetch(
      new Request("https://josefernandes.dev/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://josefernandes.dev",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "cliente@empresa.pt",
          message: "Mensagem válida com mais de dez caracteres.",
        }),
      }),
      createEnv({ RESEND_API_KEY: "re_test_key" }),
    );
    expect(res.status).toBe(502);
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.mode).toBe("mailto_fallback");
  });

  it("encaminha rotas não-API para env.ASSETS.fetch", async () => {
    const env = createEnv();
    const req = new Request("https://josefernandes.dev/competencias");
    const res = await worker.fetch(req, env);
    expect(env.ASSETS.fetch).toHaveBeenCalledWith(req);
    expect(await res.text()).toBe("asset-ok");
  });
});
