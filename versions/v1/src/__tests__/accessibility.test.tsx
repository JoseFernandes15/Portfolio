import { fireEvent, render, screen } from "@testing-library/react";
import indexHtmlRaw from "../../index.html?raw";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "../App";
import { ArchitectureWorkshop } from "../components/ArchitectureWorkshop";
import { SiteHeader } from "../components/SiteHeader";
import { StickyChapterMorph } from "../motion/StickyChapterMorph";

describe("Acessibilidade, interações e metadados sociais (V1)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("SiteHeader abre o menu móvel e restaura foco no botão Menu ao premir Escape", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <SiteHeader />
      </MemoryRouter>,
    );

    const toggle = screen.getByRole("button", { hidden: true });
    // Simula viewport móvel (<= 720px) onde o botão Menu está visível e focável
    toggle.style.display = "inline-flex";
    expect(toggle).toHaveAttribute("aria-label", "Abrir menu de navegação");
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAttribute("aria-label", "Fechar menu de navegação");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(toggle);
  });

  it("ArchitectureWorkshop alterna camadas e larguras atualizando aria-pressed e painel descritivo", () => {
    render(<ArchitectureWorkshop />);

    const frontBtn = screen.getByRole("button", { name: "Front-End" });
    const backBtn = screen.getByRole("button", { name: "Back-End" });
    const dbBtn = screen.getByRole("button", { name: "Base de Dados" });
    const w390 = screen.getByRole("button", { name: "390px" });
    const w1280 = screen.getByRole("button", { name: "1280px" });

    expect(frontBtn).toHaveAttribute("aria-pressed", "true");
    expect(w1280).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(backBtn);
    expect(backBtn).toHaveAttribute("aria-pressed", "true");
    expect(frontBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Camada de lógica interna e APIs")).toBeInTheDocument();

    fireEvent.click(dbBtn);
    expect(dbBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Camada de persistência relacional")).toBeInTheDocument();

    fireEvent.click(w390);
    expect(w390).toHaveAttribute("aria-pressed", "true");
    expect(w1280).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/1 coluna fluida/i)).toBeInTheDocument();
  });

  it("StickyChapterMorph exibe 'Etapa 1/4' em viewport compacto e 'Sistema completo' em reduced-motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query.includes("max-width: 959px"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { rerender } = render(<StickyChapterMorph reducedMotion={false} />);

    expect(screen.getByText("Etapa 1/4")).toBeInTheDocument();
    const dbTab = screen.getByRole("button", { name: "Base de Dados" });
    fireEvent.click(dbTab);
    expect(dbTab).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Etapa 2/4")).toBeInTheDocument();

    rerender(<StickyChapterMorph reducedMotion={true} />);
    expect(screen.getByText("Sistema completo")).toBeInTheDocument();
  });

  it("sincroniza og:image:type, og:image:alt e twitter:image:alt nas rotas", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    const ogType = document.head.querySelector('meta[property="og:image:type"]');
    const ogAlt = document.head.querySelector('meta[property="og:image:alt"]');
    const twAlt = document.head.querySelector('meta[name="twitter:image:alt"]');

    expect(ogType).toHaveAttribute("content", "image/png");
    expect(ogAlt?.getAttribute("content")).toContain("José Pedro Fernandes");
    expect(twAlt?.getAttribute("content")).toContain("José Pedro Fernandes");
  });

  it("index.html contém JSON-LD @graph válido com Person (knowsAbout) e WebSite em pt-PT", () => {
    const match = indexHtmlRaw.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match?.[1]).toBeTruthy();

    const parsed = JSON.parse(match![1]!) as {
      "@graph": Array<{
        "@type": string;
        inLanguage?: string;
        knowsAbout?: string[];
      }>;
    };

    const person = parsed["@graph"].find((item) => item["@type"] === "Person");
    const website = parsed["@graph"].find((item) => item["@type"] === "WebSite");

    expect(person).toBeDefined();
    expect(person?.knowsAbout).toContain("PostgreSQL");
    expect(person?.knowsAbout).toContain("Laravel");
    expect(website).toBeDefined();
    expect(website?.inLanguage).toBe("pt-PT");
  });
});
