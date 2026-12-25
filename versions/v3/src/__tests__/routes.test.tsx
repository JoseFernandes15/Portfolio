import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../App";

describe("Rotas, 404, foco inicial e âncoras lazy", () => {
  it("renderiza a rota inicial / com h1, percurso e cortina duotone", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "José Pedro Fernandes" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Percurso" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Do planeamento até à publicação",
      }),
    ).toBeInTheDocument();
  });

  it("não rouba o foco no carregamento inicial (1.º Tab vai para o skip link)", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(document.activeElement).toBe(document.body);
  });

  it("carrega /competencias em lazy com as 4 categorias reais e sem React/Vite como competência", async () => {
    render(
      <MemoryRouter initialEntries={["/competencias"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Competências técnicas",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("MySQL")).toBeInTheDocument();
    expect(screen.getByText("Laravel (Blade)")).toBeInTheDocument();
    expect(screen.getByText("ExpressJS")).toBeInTheDocument();
    expect(screen.getByText("Metodologia ágil Scrum")).toBeInTheDocument();
    expect(screen.getByText("AngularJS")).toBeInTheDocument();

    expect(screen.queryByText(/^React$/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/^Vite$/i)).not.toBeInTheDocument();
  });

  it("carrega /projetos em lazy com estado honesto, obras documentadas e seletor responsivo sem iframe", async () => {
    render(
      <MemoryRouter initialEntries={["/projetos"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: "Projetos" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Os meus projetos ainda não estão disponíveis online."),
    ).toBeInTheDocument();
    expect(screen.getByText("PAP — Casual Design")).toBeInTheDocument();
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("renderiza rota 404 dedicada com meta robots noindex, nofollow", async () => {
    render(
      <MemoryRouter initialEntries={["/caminho-inexistente"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Página não encontrada",
      }),
    ).toBeInTheDocument();

    const robots = document.head.querySelector('meta[name="robots"]');
    expect(robots?.getAttribute("content")).toBe("noindex, nofollow");
    expect(
      screen.getByRole("link", { name: "Voltar à página inicial" }),
    ).toBeInTheDocument();
  });

  it("resolve âncora #back-end em rota lazy /competencias#back-end via MutationObserver", async () => {
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    render(
      <MemoryRouter initialEntries={["/competencias#back-end"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById("back-end")).not.toBeNull();
      expect(scrollIntoViewMock).toHaveBeenCalled();
    });
  });
});
