import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactPage } from "../pages/ContactPage";

function renderContact() {
  return render(
    <MemoryRouter initialEntries={["/contacto"]}>
      <ContactPage />
    </MemoryRouter>,
  );
}

describe("Formulário de contacto (/contacto)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("assinala erros de validação em PT-PT com aria-invalid e foca o campo de email quando inválido", () => {
    renderContact();

    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    const emailInput = screen.getByLabelText("Endereço de email");
    const msgInput = screen.getByLabelText("Mensagem");

    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(msgInput).toHaveAttribute("aria-invalid", "true");
    expect(document.activeElement).toBe(emailInput);
    expect(
      screen.getByText("Por favor, introduza um endereço de email válido."),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Por favor, introduza uma mensagem com pelo menos 10 caracteres/i),
    ).toBeInTheDocument();
  });

  it("move foco automaticamente para a mensagem quando o email é válido e apenas a mensagem falha", () => {
    renderContact();

    const emailInput = screen.getByLabelText("Endereço de email");
    const msgInput = screen.getByLabelText("Mensagem");

    fireEvent.change(emailInput, { target: { value: "recrutamento@empresa.pt" } });
    fireEvent.change(msgInput, { target: { value: "curta" } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    expect(emailInput).toHaveAttribute("aria-invalid", "false");
    expect(msgInput).toHaveAttribute("aria-invalid", "true");
    expect(document.activeElement).toBe(msgInput);
  });

  it("apresenta fallback estático honesto com mailto preenchido quando /api/contact devolve 501", async () => {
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
      target: { value: "recrutamento@empresa.pt" },
    });
    fireEvent.change(screen.getByLabelText("Mensagem"), {
      target: { value: "Olá José, gostaríamos de conversar sobre uma colaboração." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    await waitFor(() => {
      expect(
        screen.getByText(/O envio automático por servidor não está ativo neste ambiente/i),
      ).toBeInTheDocument();
    });

    const mailtoFallback = screen.getByRole("link", { name: "Abrir no cliente de email" });
    expect(mailtoFallback.getAttribute("href")).toContain(
      "mailto:geral@josefernandes.dev?subject=",
    );
    // Mantém o texto escrito pelo utilizador
    expect(screen.getByLabelText("Mensagem")).toHaveValue(
      "Olá José, gostaríamos de conversar sobre uma colaboração.",
    );
  });

  it("mostra confirmação e limpa o formulário quando /api/contact responde 200 ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ ok: true, message: "A sua mensagem foi enviada com sucesso." }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      ),
    );

    renderContact();

    fireEvent.change(screen.getByLabelText("Endereço de email"), {
      target: { value: "cliente@exemplo.pt" },
    });
    fireEvent.change(screen.getByLabelText("Mensagem"), {
      target: { value: "Gostaria de discutir o desenvolvimento de uma aplicação web." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Enviar mensagem" }));

    await waitFor(() => {
      expect(
        screen.getByText("A sua mensagem foi enviada com sucesso."),
      ).toBeInTheDocument();
    });

    expect(screen.getByLabelText("Endereço de email")).toHaveValue("");
    expect(screen.getByLabelText("Mensagem")).toHaveValue("");
  });
});
