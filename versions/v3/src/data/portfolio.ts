import type { EditorialSlideItem } from "../motion";

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export interface SkillCategory {
  id: string;
  anchor: string;
  title: string;
  shortLabel: string;
  description: string;
  groups: readonly SkillGroup[];
}

export interface DocumentedWork {
  id: string;
  period: string;
  title: string;
  summary: string;
  note: string;
  href?: string;
  hrefLabel?: string;
}

export const SITE_META = {
  fullName: "José Pedro Sampaio Fernandes",
  displayName: "José Pedro Fernandes",
  shortName: "José Fernandes",
  role: "Desenvolvedor Full-Stack",
  location: "Guimarães, Portugal",
  domain: "https://josefernandes.dev",
  email: "geral@josefernandes.dev",
  mailto: "mailto:geral@josefernandes.dev",
  linkedinUrl: "https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes",
  githubProfileUrl: "https://github.com/JoseFernandes15",
  githubRepoUrl: "https://github.com/JoseFernandes15/Portfolio",
  ogImageUrl: "https://josefernandes.dev/og-image.png",
  ogImageAlt:
    "Monografia Penha e Pinho — Portfólio de José Pedro Fernandes, Desenvolvedor Full-Stack em Guimarães, Portugal",
} as const;

export const NAV_ITEMS = [
  { to: "/", label: "Início" },
  { to: "/competencias", label: "Competências" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const TIMELINE_ITEMS: readonly EditorialSlideItem[] = [
  {
    id: "2019",
    year: "2019",
    title: "Ensino Secundário Profissional",
    description:
      "Início do Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda, em Guimarães.",
    badge: "ESFH, Guimarães",
  },
  {
    id: "2020",
    year: "2020",
    title: "Início em desenvolvimento web",
    description:
      "Estudo de programação web e desenvolvimento de páginas web com HTML, CSS e JavaScript.",
    badge: "HTML, CSS, JS",
  },
  {
    id: "2021",
    year: "2021",
    title: "Primeira aplicação web própria",
    description:
      "Conclusão da primeira aplicação web própria, integrando base de dados, interface de utilizador e lógica interna da aplicação.",
    badge: "Base de dados e lógica",
  },
  {
    id: "2022",
    year: "2022",
    title: "PAP na Casual Design e Estágio",
    description:
      "Prova de Aptidão Profissional (PAP) com a empresa Casual Design — página web institucional e aplicação web de gestão interna (19/20 valores). Estágio em contexto de trabalho com AngularJS, Node.js e APIs RESTful (18/20 valores). Conclusão do curso com média de 16/20 valores e Nível 4 QNQ e QEQ.",
    badge: "Nível 4 QNQ/QEQ",
  },
  {
    id: "2023-plus",
    year: "2023+",
    title: "Ensino Superior Politécnico no IPCA",
    description:
      "Início do Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA). Desde então, aprendizagem e prática contínua de vários conceitos, metodologias e frameworks.",
    badge: "CTeSP, IPCA",
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "base-de-dados",
    anchor: "base-de-dados",
    title: "Base de Dados",
    shortLabel: "Base de Dados",
    description:
      "Consigo desenvolver bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.",
    groups: [
      {
        label: "SQL",
        items: ["MySQL", "MariaDB", "PostgreSQL"],
      },
    ],
  },
  {
    id: "front-end",
    anchor: "front-end",
    title: "Desenvolvimento Front-End",
    shortLabel: "Front-End",
    description:
      "Consigo desenvolver a interface do utilizador em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    groups: [
      {
        label: "Linguagens",
        items: ["HTML", "CSS", "JavaScript", "TypeScript"],
      },
      {
        label: "Frameworks",
        items: ["Angular", "Laravel (Blade)"],
      },
    ],
  },
  {
    id: "back-end",
    anchor: "back-end",
    title: "Desenvolvimento Back-End",
    shortLabel: "Back-End",
    description:
      "Consigo desenvolver a lógica interna da aplicação em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    groups: [
      {
        label: "Linguagens",
        items: ["PHP", "JavaScript"],
      },
      {
        label: "Frameworks",
        items: ["Laravel", "Node.js", "ExpressJS", "Jest"],
      },
    ],
  },
  {
    id: "extra",
    anchor: "extra",
    title: "Extra",
    shortLabel: "Extra",
    description:
      "Alguns conhecimentos complementares, como design de UI, repositórios Git e metodologia ágil.",
    groups: [
      {
        label: "Conhecimentos extra",
        items: ["Figma", "GitHub", "GitLab", "Metodologia ágil Scrum"],
      },
    ],
  },
];

export const INTERNSHIP_NOTE = {
  title: "Nota de estágio (2022)",
  body: "Durante o estágio de formação em contexto de trabalho (18/20 valores), foram também praticadas a framework AngularJS, Node.js e APIs RESTful.",
  tags: ["AngularJS", "APIs RESTful"] as const,
};

export const DOCUMENTED_WORKS: readonly DocumentedWork[] = [
  {
    id: "pap-casual-design",
    period: "2022",
    title: "PAP — Casual Design",
    summary:
      "No âmbito da Prova de Aptidão Profissional, acordo com a empresa Casual Design para desenvolver uma página web com informações da empresa e uma aplicação web de gestão interna.",
    note: "Classificação de 19/20 valores na apresentação da PAP.",
  },
  {
    id: "primeira-app-web",
    period: "2021",
    title: "Primeira aplicação web",
    summary:
      "Desenvolvimento completo da primeira aplicação web própria, integrando base de dados, interface de utilizador e lógica interna da aplicação.",
    note: "Projeto formativo no Curso Técnico na Escola Secundária Francisco de Holanda.",
  },
  {
    id: "portfolio-github",
    period: "Atual",
    title: "Código-fonte deste portfólio",
    summary:
      "Repositório público onde se encontra o código-fonte e o histórico de desenvolvimento do portfólio pessoal.",
    note: "Disponível para consulta direta no GitHub.",
    href: SITE_META.githubRepoUrl,
    hrefLabel: "Consultar repositório no GitHub",
  },
];
