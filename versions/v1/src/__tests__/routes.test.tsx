import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { App } from "../App";
import { getProfileMetrics } from "../utils/profileMetrics";

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Rotas principais, foco inicial, âncoras lazy e 404 (V1)", () => {
  it("renderiza a rota / com um único h1, métricas dinâmicas e preserva foco inicial fora de <main>", () => {
    renderRoute("/");
    const { idade, experienciaAnos } = getProfileMetrics();

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("José Pedro Fernandes");

    // Na carga inicial, <main> não rouba o foco ao skip-link nem à navbar
    const main = screen.getByRole("main");
    expect(document.activeElement).not.toBe(main);

    expect(main).toHaveTextContent(new RegExp(`${experienciaAnos}\\s+anos de experiência`, "i"));
    expect(main).toHaveTextContent(new RegExp(`Tenho\\s+${idade}\\s+anos`, "i"));
    expect(screen.getByText("2019")).toBeInTheDocument();
    expect(screen.getByText("2023+")).toBeInTheDocument();
    expect(document.title).toBe("José Fernandes — Desenvolvedor Full-Stack");
  });

  it("resolve âncoras #hash ao navegar de / para a rota lazy /competencias#back-end", async () => {
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    renderRoute("/");
    const backEndLink = screen.getByRole("link", { name: "Ver detalhe de Back-End" });
    fireEvent.click(backEndLink);

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings[0]).toHaveTextContent("Competências");

    await waitFor(() => {
      expect(document.getElementById("back-end")).toBeInTheDocument();
      expect(scrollIntoViewMock).toHaveBeenCalled();
    });
  });

  it("renderiza /competencias com as 4 áreas reais e a nota de estágio", async () => {
    renderRoute("/competencias");

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Competências");

    expect(document.getElementById("base-de-dados")).toBeInTheDocument();
    expect(document.getElementById("front-end")).toBeInTheDocument();
    expect(document.getElementById("back-end")).toBeInTheDocument();
    expect(document.getElementById("extra")).toBeInTheDocument();
    expect(screen.getAllByText("PostgreSQL").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Laravel (Blade)").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Metodologia ágil Scrum")).toBeInTheDocument();
    expect(screen.getByText(/AngularJS e APIs RESTful/i)).toBeInTheDocument();
    expect(document.title).toBe("Competências — José Fernandes");
  });

  it("renderiza /projetos com estado honesto, obras documentadas e oficina interativa", async () => {
    renderRoute("/projetos");

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Projetos");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Os meus projetos ainda não estão disponíveis online.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("PAP — Casual Design")).toBeInTheDocument();
    expect(screen.getByText("Primeira aplicação web")).toBeInTheDocument();
    expect(
      screen.getByText("Oficina de Arquitetura e Leitura Responsiva"),
    ).toBeInTheDocument();
    expect(document.title).toBe("Projetos — José Fernandes");
  });

  it("renderiza /contacto com o email único geral@josefernandes.dev e formulário", async () => {
    renderRoute("/contacto");

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Contacto");

    const emailLinks = screen.getAllByRole("link", { name: "geral@josefernandes.dev" });
    expect(emailLinks.length).toBeGreaterThanOrEqual(1);
    expect(emailLinks[0]).toHaveAttribute("href", "mailto:geral@josefernandes.dev");
    expect(screen.getByLabelText("Endereço de email")).toBeInTheDocument();
    expect(screen.getByLabelText("Mensagem")).toBeInTheDocument();
    expect(document.title).toBe("Contacto — José Fernandes");
  });

  it("renderiza a página 404 para rotas inexistentes com meta robots noindex", async () => {
    renderRoute("/rota-que-nao-existe");

    const headings = await screen.findAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Página não encontrada");
    expect(document.title).toBe("Página não encontrada — José Fernandes");

    const robotsMeta = document.head.querySelector('meta[name="robots"]');
    expect(robotsMeta).toHaveAttribute("content", "noindex, nofollow");
  });
});
