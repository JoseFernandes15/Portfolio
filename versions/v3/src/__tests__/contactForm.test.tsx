import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactPage } from "../pages/ContactPage";

describe("ContactPage — validação, foco automático e fallback mailto:", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("apresenta erros role=alert e foca automaticamente o 1.º campo inválido (email)", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    const alerts = screen.getAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(2);
    const emailInput = screen.getByLabelText("Endereço de email");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(document.activeElement).toBe(emailInput);
  });

  it("foca automaticamente a textarea da mensagem quando apenas a mensagem é inválida", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByLabelText("Endereço de email"),
      "visitante@exemplo.pt",
    );
    await user.type(screen.getByLabelText("Mensagem"), "Curta");
    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    const messageArea = screen.getByLabelText("Mensagem");
    expect(messageArea).toHaveAttribute("aria-invalid", "true");
    expect(document.activeElement).toBe(messageArea);
  });

  it("preserva a mensagem e oferece fallback mailto: quando /api/contact devolve 501", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: false,
          mode: "mailto_fallback",
          email: "geral@josefernandes.dev",
        }),
        { status: 501, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    const texto = "Olá José, gostaria de conversar sobre um projeto web.";
    await user.type(
      screen.getByLabelText("Endereço de email"),
      "cliente@empresa.pt",
    );
    await user.type(screen.getByLabelText("Mensagem"), texto);
    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    const mailtoLink = await screen.findByRole("link", {
      name: "Abrir no cliente de email",
    });
    expect(mailtoLink.getAttribute("href")).toContain(
      "mailto:geral@josefernandes.dev?",
    );
    expect(screen.getByLabelText("Mensagem")).toHaveValue(texto);
  });

  it("limpa o formulário e mostra sucesso quando /api/contact devolve 200", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByLabelText("Endereço de email"),
      "cliente@empresa.pt",
    );
    await user.type(
      screen.getByLabelText("Mensagem"),
      "Mensagem de teste válida com mais de dez caracteres.",
    );
    await user.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(
      await screen.findByText("A sua mensagem foi enviada com sucesso!"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Endereço de email")).toHaveValue("");
    expect(screen.getByLabelText("Mensagem")).toHaveValue("");
  });

  it("copia geral@josefernandes.dev e anuncia confirmação em role=status", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Copiar endereço" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("geral@josefernandes.dev");
      expect(
        screen.getByText("Endereço geral@josefernandes.dev copiado."),
      ).toBeInTheDocument();
    });
  });
});
