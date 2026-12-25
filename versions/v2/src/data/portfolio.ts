export interface NavDestination {
  to: string;
  label: string;
  end?: boolean;
}

export interface TimelineChapter {
  id: string;
  period: string;
  title: string;
  body: string;
  highlights: readonly string[];
  stageCoordinate: string;
}

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export interface SkillDomain {
  id: "base-de-dados" | "front-end" | "back-end" | "extra";
  filterLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  homeSummary: string;
  groups: readonly SkillGroup[];
  surfaceVariant: "surface" | "base" | "alt";
}

export interface DocumentedWork {
  id: string;
  period: string;
  title: string;
  context: string;
  description: string;
  evaluation?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface ArchitectureLayerSpec {
  id: "database" | "backend" | "frontend";
  label: string;
  title: string;
  role: string;
  technologies: readonly string[];
  responsibilities: readonly string[];
  flowCaption: string;
}

export const IDENTITY = {
  fullName: "José Pedro Sampaio Fernandes",
  displayName: "José Pedro Fernandes",
  shortName: "José Fernandes",
  heroLine1: "José Pedro",
  heroLine2: "Fernandes",
  role: "Desenvolvedor Full-Stack",
  location: "Guimarães, Portugal",
  timezone: "Europe/Lisbon",
  domain: "https://josefernandes.dev",
  email: "geral@josefernandes.dev",
  mailtoHref: "mailto:geral@josefernandes.dev",
  githubProfileUrl: "https://github.com/JoseFernandes15",
  githubRepoUrl: "https://github.com/JoseFernandes15/Portfolio",
  linkedinUrl: "https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes",
  goalStatement:
    "Tenho como objetivo criar soluções funcionais e eficientes que tenham um impacto positivo na vida das pessoas.",
  fullCycleStatement:
    "Como desenvolvedor Full-Stack, acompanho todo o ciclo de desenvolvimento, desde o planeamento até à publicação do website.",
} as const;

export const NAV_DESTINATIONS: readonly NavDestination[] = [
  { to: "/", label: "Início", end: true },
  { to: "/competencias", label: "Competências" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contacto", label: "Contacto" },
];

export const TIMELINE_CHAPTERS: readonly TimelineChapter[] = [
  {
    id: "2019-2020",
    period: "2019–2020",
    title: "Fundamentos na ESFH e programação web",
    body: "Iniciei o Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda, em Guimarães. Em 2020, comecei a estudar programação web e a desenvolver páginas com HTML, CSS e JavaScript.",
    highlights: ["Escola Secundária Francisco de Holanda", "HTML", "CSS", "JavaScript"],
    stageCoordinate: "Base estrutural",
  },
  {
    id: "2021",
    period: "2021",
    title: "Primeira aplicação web completa",
    body: "Concluí a minha primeira aplicação web própria, integrando base de dados, interface de utilizador e lógica interna da aplicação.",
    highlights: ["Base de dados", "Interface de utilizador", "Lógica interna"],
    stageCoordinate: "Integração de 3 camadas",
  },
  {
    id: "2022",
    period: "2022",
    title: "PAP na Casual Design, estágio e conclusão do curso",
    body: "Para a Prova de Aptidão Profissional (PAP), desenvolvi em acordo com a empresa Casual Design uma página web institucional e uma aplicação web de gestão interna, avaliada em 19/20 valores. No estágio em contexto de trabalho, aprendi AngularJS, Node.js e APIs RESTful (18/20 valores). Concluí o curso com média de 16/20 valores e Nível 4 QNQ e QEQ.",
    highlights: [
      "PAP Casual Design (19/20)",
      "Estágio FCT (18/20)",
      "Média final 16/20",
      "Nível 4 QNQ e QEQ",
    ],
    stageCoordinate: "Convergência profissional",
  },
  {
    id: "2023+",
    period: "2023+",
    title: "CTeSP no IPCA e prática contínua Full-Stack",
    body: "Comecei a frequentar o Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA). Desde então, tenho aprendido e posto em prática vários conceitos, metodologias e frameworks.",
    highlights: [
      "IPCA",
      "CTeSP Desenvolvimento Web e Multimédia",
      "Aprendizagem contínua",
    ],
    stageCoordinate: "Evolução contínua",
  },
];

export const SKILL_DOMAINS: readonly SkillDomain[] = [
  {
    id: "base-de-dados",
    filterLabel: "Base de Dados",
    title: "Base de Dados",
    shortTitle: "Base de Dados",
    summary:
      "Consigo desenvolver bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.",
    homeSummary:
      "Bases de dados relacionais personalizadas a partir dos requisitos levantados com o cliente: MySQL, MariaDB e PostgreSQL.",
    groups: [
      {
        label: "SQL",
        items: ["MySQL", "MariaDB", "PostgreSQL"],
      },
    ],
    surfaceVariant: "surface",
  },
  {
    id: "front-end",
    filterLabel: "Front-End",
    title: "Desenvolvimento Front-End",
    shortTitle: "Front-End",
    summary:
      "Consigo desenvolver a interface do utilizador em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    homeSummary:
      "Interfaces de utilizador em HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade), escolhendo a abordagem certa para cada projeto.",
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
    surfaceVariant: "base",
  },
  {
    id: "back-end",
    filterLabel: "Back-End",
    title: "Desenvolvimento Back-End",
    shortTitle: "Back-End",
    summary:
      "Consigo desenvolver a lógica interna da aplicação em várias linguagens, podendo escolher a mais indicada para cada projeto.",
    homeSummary:
      "Lógica interna da aplicação e APIs em PHP, Laravel, Node.js, ExpressJS e testes com Jest.",
    groups: [
      {
        label: "Linguagens",
        items: ["PHP", "JavaScript"],
      },
      {
        label: "Frameworks e ferramentas",
        items: ["Laravel", "Node.js", "ExpressJS", "Jest"],
      },
    ],
    surfaceVariant: "surface",
  },
  {
    id: "extra",
    filterLabel: "Extra",
    title: "Conhecimentos extra",
    shortTitle: "Extra",
    summary:
      "Alguns conhecimentos complementares, como design de UI, repositórios Git e metodologia ágil.",
    homeSummary:
      "Design de interfaces, controlo de versões em repositórios Git e trabalho com metodologia ágil Scrum.",
    groups: [
      {
        label: "Conhecimentos extra",
        items: ["Figma", "GitHub", "GitLab", "Metodologia ágil Scrum"],
      },
    ],
    surfaceVariant: "alt",
  },
];

export const INTERNSHIP_STACK_NOTE = {
  title: "Experiência adicional em estágio (2022)",
  body: "Durante a formação em contexto de trabalho de 2022 (avaliada em 18/20 valores), trabalhei diretamente com AngularJS, Node.js e APIs RESTful — experiência complementar que distingue o trabalho em AngularJS do uso de Angular listado em Front-End.",
} as const;

export const PROJECTS_STATUS = {
  title: "Estado de publicação",
  line1: "Os meus projetos ainda não estão disponíveis online.",
  line2:
    "Estou neste momento a configurar os servidores e domínios para os disponibilizar.",
} as const;

export const DOCUMENTED_WORKS: readonly DocumentedWork[] = [
  {
    id: "pap-casual-design",
    period: "2022",
    title: "PAP na Casual Design",
    context: "Prova de Aptidão Profissional",
    evaluation: "19/20 valores",
    description:
      "Em acordo com a empresa Casual Design, desenvolvi uma página web institucional com informações da empresa e uma aplicação web de gestão interna. O projeto foi bem recebido pela empresa e obteve 19/20 valores na apresentação da PAP.",
  },
  {
    id: "primeira-app-web",
    period: "2021",
    title: "Primeira aplicação web",
    context: "Projeto próprio de formação",
    description:
      "Primeira aplicação web completa que concluí, reunindo numa só solução o desenho de base de dados, a interface do utilizador e a lógica interna da aplicação.",
  },
  {
    id: "repositorio-portfolio",
    period: "Código aberto",
    title: "Repositório deste portfólio",
    context: "GitHub público",
    description:
      "Código-fonte aberto deste portfólio pessoal, mantido no GitHub para inspeção direta da estrutura e da evolução técnica.",
    externalUrl: IDENTITY.githubRepoUrl,
    externalLabel: "Abrir repositório no GitHub",
  },
];

export const ARCHITECTURE_LAYERS: readonly ArchitectureLayerSpec[] = [
  {
    id: "database",
    label: "Base de Dados",
    title: "Camada de persistência relacional",
    role: "Modelação de entidades, chaves estrangeiras e integridade dos dados a partir dos requisitos levantados com o cliente.",
    technologies: ["MySQL", "MariaDB", "PostgreSQL"],
    responsibilities: [
      "Esquemas relacionais normalizados",
      "Consultas SQL previsíveis e estruturadas",
      "Suporte a operações de gestão interna",
    ],
    flowCaption: "Persistência SQL estruturada que alimenta a camada de negócio.",
  },
  {
    id: "backend",
    label: "Back-End",
    title: "Lógica interna, APIs RESTful e validação",
    role: "Regras de negócio, exposição de endpoints RESTful, autenticação de fluxos e testes unitários da lógica aplicacional.",
    technologies: ["PHP", "Laravel", "JavaScript", "Node.js", "ExpressJS", "Jest"],
    responsibilities: [
      "Processamento de pedidos e regras de domínio",
      "Integração segura entre interface e base de dados",
      "Verificação automatizada de comportamento com Jest",
    ],
    flowCaption: "Orquestra pedidos entre a interface e as consultas SQL.",
  },
  {
    id: "frontend",
    label: "Front-End",
    title: "Interface do utilizador e leitura responsiva",
    role: "Construção da interface em HTML, CSS, JavaScript, TypeScript, Angular ou Laravel (Blade), adaptada a cada largura de ecrã.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "Laravel (Blade)"],
    responsibilities: [
      "Hierarquia tipográfica clara em telemóvel, tablet e desktop",
      "Navegação acessível por teclado e estados claros de formulário",
      "Escolha da tecnologia certa conforme o objetivo do projeto",
    ],
    flowCaption: "Apresenta os dados e devolve ações validadas ao servidor.",
  },
];

export const ROUTE_META = {
  home: {
    title: "José Fernandes — Desenvolvedor Full-Stack",
    description:
      "Portfólio de José Pedro Sampaio Fernandes, desenvolvedor Full-Stack em Guimarães, Portugal. Percurso, competências técnicas e contacto direto.",
    path: "/",
  },
  skills: {
    title: "Competências — José Fernandes",
    description:
      "Competências técnicas de José Pedro Fernandes em bases de dados SQL (MySQL, MariaDB, PostgreSQL), desenvolvimento Front-End, Back-End e ferramentas complementares.",
    path: "/competencias",
  },
  projects: {
    title: "Projetos — José Fernandes",
    description:
      "Estado atual dos projetos online, obras documentadas (PAP Casual Design 19/20, primeira aplicação web e código aberto) e laboratório interativo de camadas.",
    path: "/projetos",
  },
  contact: {
    title: "Contacto — José Fernandes",
    description:
      "Contacte José Pedro Fernandes diretamente através de geral@josefernandes.dev, LinkedIn, GitHub ou formulário de mensagem.",
    path: "/contacto",
  },
  notFound: {
    title: "Página não encontrada — José Fernandes",
    description: "O endereço pedido não existe neste portfólio.",
    path: "/404",
    noindex: true,
  },
} as const;
