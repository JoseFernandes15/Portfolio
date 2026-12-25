import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactPage } from "../pages/ContactPage";
import worker from "../worker";

function renderContact() {
  return render(
    <MemoryRouter initialEntries={["/contacto"]}>
      <ContactPage />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Formulário de contacto e Worker /api/contact", () => {
  it("valida campos obrigatórios, formato de email e comprimento mínimo da mensagem", () => {
    renderContact();

    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(
      screen.getByText("Por favor, introduza o seu endereço de email."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Por favor, introduza uma mensagem."),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Endereço de email"), {
      target: { value: "email-invalido" },
    });
    fireEvent.change(screen.getByLabelText("Mensagem"), {
      target: { value: "Curta" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(
      screen.getByText("Por favor, introduza um endereço de email válido."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("A mensagem deve ter pelo menos 10 caracteres."),
    ).toBeInTheDocument();
  });

  it("apresenta fallback estático honesto com mailto preenchido quando /api/contact responde 501", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: false,
          mode: "mailto_fallback",
          email: "geral@josefernandes.dev",
        }),
        {
          status: 501,
          headers: { "Content-Type": "application/json" },
        },
      ),
    );

    renderContact();

    fireEvent.change(screen.getByLabelText("Endereço de email"), {
      target: { value: "visitante@exemplo.pt" },
    });
    fireEvent.change(screen.getByLabelText("Mensagem"), {
      target: {
        value: "Olá José, gostaria de conversar sobre um projeto web.",
      },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    await waitFor(() => {
      expect(
        screen.getByRole("link", { name: "Abrir no cliente de email" }),
      ).toBeInTheDocument();
    });

    const mailtoLink = screen.getByRole("link", {
      name: "Abrir no cliente de email",
    });
    expect(mailtoLink.getAttribute("href")).toContain(
      "mailto:geral@josefernandes.dev?subject=",
    );
    expect(mailtoLink.getAttribute("href")).toContain("visitante%40exemplo.pt");
  });

  it("confirma envio real quando /api/contact responde 200 ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          message: "A sua mensagem foi enviada com sucesso.",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      ),
    );

    renderContact();

    const emailInput = screen.getByLabelText("Endereço de email") as HTMLInputElement;
    const msgInput = screen.getByLabelText("Mensagem") as HTMLTextAreaElement;

    fireEvent.change(emailInput, { target: { value: "cliente@exemplo.pt" } });
    fireEvent.change(msgInput, {
      target: { value: "Mensagem de teste válida com comprimento suficiente." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    await waitFor(() => {
      expect(
        screen.getByText("A sua mensagem foi enviada com sucesso."),
      ).toBeInTheDocument();
    });

    expect(emailInput.value).toBe("");
    expect(msgInput.value).toBe("");
  });

  it("Worker devolve 501 mailto_fallback sem segredos configurados e delega outras rotas para ASSETS", async () => {
    const assetsFetch = vi
      .fn()
      .mockResolvedValue(new Response("<html>ok</html>", { status: 200 }));
    const env = { ASSETS: { fetch: assetsFetch } };

    const contactReq = new Request("https://josefernandes.dev/api/contact", {
      method: "POST",
      headers: {
        Origin: "https://www.josefernandes.dev",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "teste@exemplo.pt",
        mensagem: "Pedido de contacto válido para teste do Worker.",
      }),
    });

    const contactRes = await worker.fetch(contactReq, env);
    expect(contactRes.status).toBe(501);
    const body = (await contactRes.json()) as { mode?: string; email?: string };
    expect(body.mode).toBe("mailto_fallback");
    expect(body.email).toBe("geral@josefernandes.dev");

    const assetReq = new Request("https://josefernandes.dev/competencias");
    const assetRes = await worker.fetch(assetReq, env);
    expect(assetRes.status).toBe(200);
    expect(assetsFetch).toHaveBeenCalledTimes(1);
  });

  it("move o foco automaticamente para o 1.º campo inválido (email e, depois, mensagem)", () => {
    renderContact();

    const emailInput = screen.getByLabelText("Endereço de email");
    const msgInput = screen.getByLabelText("Mensagem");
    const submitBtn = screen.getByRole("button", { name: "Enviar mensagem" });

    // Ambos inválidos → foco no campo de email
    fireEvent.click(submitBtn);
    expect(document.activeElement).toBe(emailInput);

    // Email válido, mensagem curta → foco no campo de mensagem
    fireEvent.change(emailInput, { target: { value: "teste@exemplo.pt" } });
    fireEvent.change(msgInput, { target: { value: "Curta" } });
    fireEvent.click(submitBtn);
    expect(document.activeElement).toBe(msgInput);
  });
});
