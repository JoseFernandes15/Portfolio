import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../App";

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("Rotas e metadados V2", () => {
  it("renderiza a rota inicial (/) com <h1> único, metadados PNG/Twitter e percurso real", () => {
    renderRoute("/");

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/José Pedro/i);
    expect(headings[0]).toHaveTextContent(/Fernandes/i);
    expect(screen.getAllByText(/Casual Design/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/Instituto Politécnico do Cávado e do Ave/i),
    ).toBeInTheDocument();
    expect(document.title).toBe("José Fernandes — Desenvolvedor Full-Stack");
    expect(
      document.head.querySelector('meta[name="robots"]')?.getAttribute("content"),
    ).toBe("index, follow");
    expect(
      document.head
        .querySelector('meta[property="og:image"]')
        ?.getAttribute("content"),
    ).toBe("https://josefernandes.dev/og-image.png");
    expect(
      document.head
        .querySelector('meta[name="twitter:title"]')
        ?.getAttribute("content"),
    ).toBe("José Fernandes — Desenvolvedor Full-Stack");
    expect(
      document.head
        .querySelector('meta[name="twitter:image"]')
        ?.getAttribute("content"),
    ).toBe("https://josefernandes.dev/og-image.png");
  });

  it("renderiza /competencias com filtro sincronizado por rota, título Extra sem duplicação e apenas stack real", async () => {
    renderRoute("/competencias#front-end");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Competências" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Front-End" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.queryByText("PostgreSQL")).not.toBeInTheDocument();

    // Repor para Todas e confirmar todas as bandas incluindo Extra sem duplicação
    fireEvent.click(screen.getByRole("button", { name: "Todas" }));
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    expect(screen.getByText("Laravel (Blade)")).toBeInTheDocument();
    expect(screen.getByText("ExpressJS")).toBeInTheDocument();
    expect(screen.getByText("Metodologia ágil Scrum")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Extra" }),
    ).toBeInTheDocument();
  });

  it("renderiza /projetos com estado honesto, obras sem tabIndex em <li> e laboratório interativo sem iframe", async () => {
    const { container } = renderRoute("/projetos");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Projetos" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Os meus projetos ainda não estão disponíveis online\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/PAP na Casual Design/i)).toBeInTheDocument();
    expect(screen.getAllByText(/19\/20 valores/i).length).toBeGreaterThan(0);
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("li[tabindex]")).toBeNull();

    // Interação no laboratório de camadas e viewport
    const dbButton = screen.getByRole("button", { name: "Base de Dados" });
    fireEvent.click(dbButton);
    expect(dbButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/Camada de persistência relacional/i),
    ).toBeInTheDocument();

    const mobileBtn = screen.getByRole("button", { name: "390px" });
    fireEvent.click(mobileBtn);
    expect(mobileBtn).toHaveAttribute("aria-pressed", "true");
  });

  it("renderiza /contacto com email padronizado geral@josefernandes.dev", async () => {
    renderRoute("/contacto");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Contacto" }),
    ).toBeInTheDocument();
    const mailLinks = screen.getAllByRole("link", {
      name: /geral@josefernandes\.dev/i,
    });
    expect(mailLinks.length).toBeGreaterThan(0);
    expect(mailLinks[0]).toHaveAttribute(
      "href",
      "mailto:geral@josefernandes.dev",
    );
  });

  it("renderiza a página 404 dedicada em rota desconhecida com meta robots noindex", async () => {
    renderRoute("/rota-inexistente-teste");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Página não encontrada",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Voltar ao início" }),
    ).toHaveAttribute("href", "/");
    expect(
      document.head.querySelector('meta[name="robots"]')?.getAttribute("content"),
    ).toBe("noindex, nofollow");
  });
});
