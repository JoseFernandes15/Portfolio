import { afterEach, describe, expect, it, vi } from "vitest";
import worker, { type WorkerEnv } from "../worker";

function createEnv(overrides: Partial<WorkerEnv> = {}) {
  const assetsFetch = vi
    .fn()
    .mockResolvedValue(new Response("<html>ok</html>", { status: 200 }));
  const env: WorkerEnv = {
    ASSETS: { fetch: assetsFetch },
    ...overrides,
  };
  return { env, assetsFetch };
}

function makeContactRequest(
  body: unknown,
  options: {
    method?: string;
    origin?: string | null;
    contentType?: string;
    rawBody?: string;
  } = {},
): Request {
  const headers = new Headers();
  if (options.origin !== null) {
    headers.set("Origin", options.origin ?? "https://josefernandes.dev");
  }
  if (options.contentType !== undefined) {
    headers.set("Content-Type", options.contentType);
  } else {
    headers.set("Content-Type", "application/json");
  }

  return new Request("https://josefernandes.dev/api/contact", {
    method: options.method ?? "POST",
    headers,
    body:
      options.method === "GET"
        ? undefined
        : (options.rawBody ?? JSON.stringify(body)),
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Cloudflare Worker (/api/contact + ASSETS)", () => {
  it("devolve 405 com cabeçalho Allow: POST em métodos não permitidos", async () => {
    const { env } = createEnv();
    const res = await worker.fetch(
      makeContactRequest(undefined, { method: "GET" }),
      env,
    );

    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toBe("POST");
  });

  it("rejeita Origem não autorizada com 403", async () => {
    const { env } = createEnv();
    const res = await worker.fetch(
      makeContactRequest(
        { email: "a@b.pt", mensagem: "Mensagem de teste válida." },
        { origin: "https://origem-nao-autorizada.example" },
      ),
      env,
    );

    expect(res.status).toBe(403);
  });

  it("rejeita Content-Type não JSON com 415", async () => {
    const { env } = createEnv();
    const res = await worker.fetch(
      makeContactRequest(
        { email: "a@b.pt", mensagem: "Mensagem de teste válida." },
        { contentType: "text/plain" },
      ),
      env,
    );

    expect(res.status).toBe(415);
  });

  it("devolve 400 para JSON malformado, email inválido ou mensagem demasiado curta", async () => {
    const { env } = createEnv();

    const badJsonRes = await worker.fetch(
      makeContactRequest(null, { rawBody: "{invalido" }),
      env,
    );
    expect(badJsonRes.status).toBe(400);

    const badEmailRes = await worker.fetch(
      makeContactRequest({
        email: "sem-arroba",
        mensagem: "Mensagem com comprimento suficiente.",
      }),
      env,
    );
    expect(badEmailRes.status).toBe(400);

    const shortMsgRes = await worker.fetch(
      makeContactRequest({
        email: "teste@exemplo.pt",
        mensagem: "Curta",
      }),
      env,
    );
    expect(shortMsgRes.status).toBe(400);
  });

  it("aceita silenciosamente honeypot preenchido com 200 sem disparar envio externo", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { env } = createEnv({ RESEND_API_KEY: "test-key" });

    const res = await worker.fetch(
      makeContactRequest({
        email: "bot@exemplo.com",
        mensagem: "Spam automatizado com comprimento suficiente.",
        website: "https://spam.invalid",
      }),
      env,
    );

    expect(res.status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("devolve 501 com mode mailto_fallback quando não há RESEND_API_KEY", async () => {
    const { env } = createEnv();
    const res = await worker.fetch(
      makeContactRequest(
        {
          email: "visitante@exemplo.pt",
          mensagem: "Mensagem legítima de contacto sobre projeto.",
        },
        { origin: "https://www.josefernandes.dev" },
      ),
      env,
    );

    expect(res.status).toBe(501);
    const body = (await res.json()) as { mode?: string; email?: string };
    expect(body.mode).toBe("mailto_fallback");
    expect(body.email).toBe("geral@josefernandes.dev");
  });

  it("devolve 502 com mode mailto_fallback e email quando o fornecedor falha ou lança erro de rede", async () => {
    const { env } = createEnv({ RESEND_API_KEY: "test-key" });

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("upstream error", { status: 500 }),
    );
    const resHttpFail = await worker.fetch(
      makeContactRequest({
        email: "cliente@exemplo.pt",
        mensagem: "Mensagem válida para teste de erro 502 upstream.",
      }),
      env,
    );
    expect(resHttpFail.status).toBe(502);
    const body1 = (await resHttpFail.json()) as {
      mode?: string;
      email?: string;
    };
    expect(body1.mode).toBe("mailto_fallback");
    expect(body1.email).toBe("geral@josefernandes.dev");

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("network"));
    const resNetFail = await worker.fetch(
      makeContactRequest({
        email: "cliente@exemplo.pt",
        mensagem: "Mensagem válida para teste de falha de rede.",
      }),
      env,
    );
    expect(resNetFail.status).toBe(502);
    const body2 = (await resNetFail.json()) as {
      mode?: string;
      email?: string;
    };
    expect(body2.mode).toBe("mailto_fallback");
    expect(body2.email).toBe("geral@josefernandes.dev");
  });

  it("devolve 200 ok quando o fornecedor entrega com sucesso", async () => {
    const { env } = createEnv({ RESEND_API_KEY: "test-key" });
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "msg_123" }), { status: 200 }),
    );

    const res = await worker.fetch(
      makeContactRequest({
        email: "cliente@exemplo.pt",
        mensagem: "Mensagem válida entregue com sucesso.",
      }),
      env,
    );

    expect(res.status).toBe(200);
    const body = (await res.json()) as { ok?: boolean };
    expect(body.ok).toBe(true);
  });

  it("delega outras rotas para env.ASSETS.fetch", async () => {
    const { env, assetsFetch } = createEnv();
    const assetReq = new Request("https://josefernandes.dev/competencias");
    const res = await worker.fetch(assetReq, env);

    expect(res.status).toBe(200);
    expect(assetsFetch).toHaveBeenCalledWith(assetReq);
  });
});
