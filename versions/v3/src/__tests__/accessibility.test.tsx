import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import { AppRoutes } from "../App";

describe("Acessibilidade, Dock inferior, metas sociais e JSON-LD @graph", () => {
  it("marca a rota ativa no Dock de Índice Inferior com aria-current=page e atualiza ao navegar", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const homeLink = nav.querySelector('a[href="/"]');
    const skillsLink = nav.querySelector('a[href="/competencias"]');

    expect(homeLink).toHaveAttribute("aria-current", "page");
    expect(skillsLink).not.toHaveAttribute("aria-current");

    await user.click(skillsLink!);
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Competências técnicas",
      }),
    ).toBeInTheDocument();
    expect(skillsLink).toHaveAttribute("aria-current", "page");
  });

  it("expõe o skip link como primeiro link do documento apontando para #conteudo-principal", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const skipLink = screen.getByRole("link", {
      name: "Saltar para o conteúdo principal",
    });
    expect(skipLink).toHaveAttribute("href", "#conteudo-principal");
    expect(document.getElementById("conteudo-principal")).toHaveAttribute(
      "tabindex",
      "-1",
    );
  });

  it("sincroniza metadados Open Graph e Twitter via useDocumentMeta", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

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
    expect(
      document.head
        .querySelector('link[rel="canonical"]')
        ?.getAttribute("href"),
    ).toBe("https://josefernandes.dev/");
  });

  it("index.html inclui JSON-LD @graph válido com Person (perfis pessoais e knowsAbout factual) e WebSite pt-PT", () => {
    const match = indexHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();

    const json = JSON.parse(match![1]!) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const person = json["@graph"].find((n) => n["@type"] === "Person");
    const website = json["@graph"].find((n) => n["@type"] === "WebSite");

    expect(person).toBeDefined();
    expect(website).toBeDefined();
    expect(website?.inLanguage).toBe("pt-PT");
    expect(person?.sameAs).toEqual([
      "https://github.com/JoseFernandes15",
      "https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes",
    ]);

    const knowsAbout = person?.knowsAbout as string[];
    expect(knowsAbout).toContain("MySQL");
    expect(knowsAbout).toContain("Laravel");
    expect(knowsAbout).not.toContain("React");
    expect(knowsAbout).not.toContain("Vite");
  });
});
