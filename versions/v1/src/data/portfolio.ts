/**
 * Fonte única de verdade de conteúdo PT-PT para V1 («Planta & Cantaria»).
 * 100% fiel a CONTENT.md, DECISIONS.md e DESIGN_V1.md.
 */

export const SITE_IDENTITY = {
  fullName: "José Pedro Sampaio Fernandes",
  displayName: "José Pedro Fernandes",
  shortName: "José Fernandes",
  role: "Desenvolvedor Full-Stack",
  location: "Guimarães, Portugal",
  domain: "https://josefernandes.dev",
  email: "geral@josefernandes.dev",
  linkedinUrl: "https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes",
  githubRepoUrl: "https://github.com/JoseFernandes15/Portfolio",
  githubProfileUrl: "https://github.com/JoseFernandes15",
} as const;

export interface NavItem {
  to: string;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: "/", label: "Início" },
  { to: "/competencias", label: "Competências" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contacto", label: "Contacto" },
];

export interface ProcessStage {
  id: string;
  label: string;
  title: string;
  description: string;
  technologies: readonly string[];
}

export const PROCESS_STAGES: readonly ProcessStage[] = [
  {
    id: "planeamento",
    label: "Planeamento",
    title: "Planeamento e requisitos",
    description:
      "Levantamento de requisitos em conjunto com o cliente para estruturar o sistema antes da primeira linha de código.",
    technologies: ["Requisitos funcionais", "Arquitetura", "Figma"],
  },
  {
    id: "base-de-dados",
    label: "Base de Dados",
    title: "Base de Dados relacional",
    description:
      "Modelação de bases de dados relacionais personalizadas em MySQL, MariaDB e PostgreSQL, ajustadas às regras de cada aplicação.",
    technologies: ["MySQL", "MariaDB", "PostgreSQL"],
  },
  {
    id: "back-end",
    label: "Back-End",
    title: "Lógica Back-End",
    description:
      "Implementação da lógica interna e de APIs RESTful em PHP, Laravel, Node.js e ExpressJS, com validação e testes em Jest.",
    technologies: ["PHP", "Laravel", "Node.js", "ExpressJS", "Jest"],
  },
  {
    id: "front-end",
    label: "Front-End",
    title: "Interface Front-End e publicação",
    description:
      "Construção de interfaces claras e responsivas em HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade), preparadas para publicação.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "Laravel (Blade)"],
  },
];

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export interface SkillDomain {
  id: string;
  anchor: string;
  title: string;
  shortTitle: string;
  description: string;
  homeLinkLabel: string;
  surface: "surface" | "bg" | "surface-alt";
  groups: readonly SkillGroup[];
}

export const SKILL_DOMAINS: readonly SkillDomain[] = [
  {
    id: "base-de-dados",
    anchor: "base-de-dados",
    title: "Base de Dados",
    shortTitle: "Base de Dados",
    description:
      "Consigo desenvolver bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.",
    homeLinkLabel: "Ver detalhe de Base de Dados",
    surface: "surface",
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
    shortTitle: "Front-End",
    description:
      "Consigo desenvolver a interface do utilizador em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    homeLinkLabel: "Ver detalhe de Front-End",
    surface: "bg",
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
    shortTitle: "Back-End",
    description:
      "Consigo desenvolver a lógica interna da aplicação em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    homeLinkLabel: "Ver detalhe de Back-End",
    surface: "surface",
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
    shortTitle: "Extra",
    description:
      "Alguns conhecimentos complementares, como design de UI, repositórios Git e metodologia ágil.",
    homeLinkLabel: "Ver detalhe de Conhecimentos extra",
    surface: "surface-alt",
    groups: [
      {
        label: "Conhecimentos extra",
        items: ["Figma", "GitHub", "GitLab", "Metodologia ágil Scrum"],
      },
    ],
  },
];

export const INTERNSHIP_TECHNICAL_NOTE =
  "Durante o estágio de 2022 (formação em contexto de trabalho), trabalhei também com AngularJS e APIs RESTful.";

export interface TimelineEntry {
  period: string;
  heading: string;
  body: string;
  highlight?: string;
}

export const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    period: "2019",
    heading: "Ensino Secundário Profissional",
    body: "Iniciei o Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda.",
  },
  {
    period: "2020",
    heading: "Primeiros passos em desenvolvimento web",
    body: "Comecei a estudar programação web e a desenvolver páginas com HTML, CSS e JavaScript.",
  },
  {
    period: "2021",
    heading: "Primeira aplicação web completa",
    body: "Concluí a minha primeira aplicação web, onde desenvolvi a base de dados, a interface de utilizador e a lógica interna da aplicação.",
  },
  {
    period: "2022",
    heading: "PAP na Casual Design, estágio e conclusão do curso",
    body: "No último ano do curso, realizei a Prova de Aptidão Profissional (PAP) em acordo com a empresa Casual Design — uma página web institucional e uma aplicação web de gestão interna, avaliada em 19 valores (em 20). No mesmo ano, completei o estágio em contexto de trabalho, onde aprendi AngularJS, Node.js e APIs RESTful, obtendo 18 valores (em 20). Concluí o curso com média de 16 valores (em 20) e qualificação de Nível 4 do QNQ e QEQ.",
    highlight: "PAP 19/20, Estágio 18/20, Média final 16/20 (Nível 4 QNQ/QEQ)",
  },
  {
    period: "2023+",
    heading: "Ensino Superior Politécnico (CTeSP no IPCA)",
    body: "Comecei a frequentar o Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA). Desde então, tenho aprendido e posto em prática vários conceitos, metodologias e frameworks.",
  },
];

export interface DocumentedWork {
  period: string;
  title: string;
  summary: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export const DOCUMENTED_WORKS: readonly DocumentedWork[] = [
  {
    period: "2022",
    title: "PAP — Casual Design",
    summary:
      "Página web com informações da empresa e aplicação web de gestão interna, desenvolvida no âmbito da Prova de Aptidão Profissional.",
    detail: "Avaliação final: 19/20 valores.",
  },
  {
    period: "2021",
    title: "Primeira aplicação web",
    summary:
      "Aplicação web própria integrando base de dados, interface de utilizador e lógica interna.",
    detail:
      "Concluída em 2021 no âmbito do Curso Técnico de Programação e Gestão de Sistemas Informáticos.",
  },
  {
    period: "Código aberto",
    title: "Código-fonte deste portfólio",
    summary:
      "Repositório público disponível no GitHub para consulta técnica.",
    detail: "Versionamento contínuo em github.com/JoseFernandes15/Portfolio.",
    href: SITE_IDENTITY.githubRepoUrl,
    linkLabel: "Ver repositório no GitHub",
  },
];
