import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../App";

function renderApp(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Acessibilidade, navegação móvel e metadados sociais V2", () => {
  it("abre o drawer móvel de StudioShell, foca o 1.º link e fecha com Escape restaurando foco no botão Menu", () => {
    renderApp("/");

    const menuButton = screen.getByRole("button", {
      name: "Abrir menu de navegação",
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const mobileNav = screen.getByRole("navigation", {
      name: "Navegação principal móvel",
    });
    const firstLink = mobileNav.querySelector("a");
    expect(firstLink).not.toBeNull();
    expect(document.activeElement).toBe(firstLink);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(menuButton);
  });

  it("não move o foco para <main> no carregamento inicial de / (preserva skip-link no 1.º Tab)", () => {
    renderApp("/");

    const mainEl = document.getElementById("conteudo-principal");
    expect(mainEl).not.toBeNull();
    expect(document.activeElement).not.toBe(mainEl);
  });

  it("resolve a âncora #back-end ao navegar de / para /competencias#back-end em rota React.lazy", async () => {
    const scrollIntoViewMock = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      writable: true,
      value: scrollIntoViewMock,
    });

    renderApp("/");

    const backEndLink = screen.getByRole("link", {
      name: /Desenvolvimento Back-End/i,
    });
    fireEvent.click(backEndLink);

    expect(
      await screen.findByRole("heading", { level: 1, name: "Competências" }),
    ).toBeInTheDocument();

    await waitFor(() => {
      const target = document.getElementById("back-end");
      expect(target).not.toBeNull();
      expect(scrollIntoViewMock).toHaveBeenCalled();
    });
  });

  it("sincroniza og:image:type, og:image:alt e twitter:image:alt em todas as rotas", async () => {
    renderApp("/projetos");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Projetos" }),
    ).toBeInTheDocument();

    expect(
      document.head
        .querySelector('meta[property="og:image:type"]')
        ?.getAttribute("content"),
    ).toBe("image/png");
    expect(
      document.head
        .querySelector('meta[property="og:image:alt"]')
        ?.getAttribute("content"),
    ).toContain("José Pedro Fernandes");
    expect(
      document.head
        .querySelector('meta[name="twitter:image:alt"]')
        ?.getAttribute("content"),
    ).toContain("José Pedro Fernandes");
  });
});
