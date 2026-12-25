# DESIGN_V1.md — Identidade V1: «Planta & Cantaria» (Polo Claro Arquitetónico)

> Especificação criativa, tipográfica, cromática, espacial e interativa para `versions/v1/`.
> **Polaridade**: Claro mineral, arquitetónico, editorial-cinético.
> **Referência factual vinculativa**: `CONTENT.md` e `DECISIONS.md`. Nenhum facto, projeto, fotografia ou métrica pode ser inventado.

---

## PASSO 1 — Plano Completo de Identidade e Arquitetura

### 1. Conceito, Ponto de Vista Visual e Assinatura do Hero

#### Conceito e ponto de vista
V1 parte da matéria física de **Guimarães** — a clareza mineral da cantaria de granito lavado e da arquitetura civil contemporânea portuguesa — cruzada com o rigor de uma **planta técnica de engenharia Full-Stack**. O resultado é um espaço claro, seco e luminoso onde a estrutura comunica por **diferença de plano tonal** (alabastro frio `#F2F4F7`, cal pura `#FFFFFF` e granito lavado `#E4E9F0`), proporção assimétrica e tipografia em escala construtiva — recusando tanto o papel creme quente editorial com serifa como o kit genérico de cartões arredondados SaaS.

O azul-cobalto técnico (`#1446A0`) presta homenagem discreta à linhagem azul do portfólio original (`#00204a` / `#00bbf0`), mas depurado num único tom sóbrio de cianótipo arquitetónico, reservado a ações, foco e traços ativos de engenharia.

#### Assinatura do Hero («Alçado & Corte Técnico»)
Nada de caixas genéricas de estatísticas («22 anos | 4 anos exp | 19/20») nem gradientes decorativos de fundo.
- **Composição assimétrica 62 / 38 (desktop ≥ 1024px)**:
  - **Plano esquerdo (62%)**: Nome escultórico em `Bricolage Grotesque 700` a escala monumental (`clamp(2.85rem, 6.2vw, 5.4rem)`, `line-height: 0.96`, alinhado à esquerda), seguido de duas frases diretas em `IBM Plex Sans 400` (`max-width: 50ch`) onde os valores dinâmicos calculados no cliente em `Europe/Lisbon` (experiência desde `2022-04-01` e idade desde `2004-09-15`) entram naturalmente na prosa. Abaixo, duas ações distintas sem setas decorativas: botão primário sólido cobalto (`Explorar competências`) e ligação arquitetónica sublinhada (`Entrar em contacto`).
  - **Plano direito (38%)**: **Corte Axonométrico Full-Stack em SVG inline** (`viewBox="0 0 420 440"`), desenhado com traço nítido (`1.5px` em `#121C27` e plano ativo em `#1446A0`), exibindo três lajes estruturais sobrepostas em perspetiva limpa — **Base de Dados**, **Lógica Back-End** e **Interface Front-End** — ligadas por eixos verticais de dados. Na entrada inicial (única coreografia de página), o contorno das três lajes desenha-se em `450ms` (`stroke-dashoffset`); em `prefers-reduced-motion`, surge imediatamente completo.
  - **Base estrutural do Hero (ficha técnica de planta em 3 colunas)**: em vez de estatísticas em cartões ou metadados ligados por pontos médios, uma linha arquitetónica inferior organiza três campos reais alinhados à grelha — *Localização* (`Guimarães, Portugal`), *Experiência ativa* (`Desde abril de 2022`) e *Formação em curso* (`CTeSP no IPCA`) — em tipo normal de frase (zero maiúsculas espaçadas).

---

### 2. Sistema de Tokens Cromáticos e Auditoria Real WCAG AA

#### Paleta base (6 cores hex nomeadas)
| Token CSS | Nome | Hex | Papel no sistema |
| --- | --- | --- | --- |
| `--v1-bg` | Alabastro Frio | `#F2F4F7` | Fundo global mineral (tom frio azulado, oposto ao creme quente) |
| `--v1-surface` | Cal Pura | `#FFFFFF` | Planos elevados, painéis técnicos e fichas de conteúdo |
| `--v1-surface-alt` | Granito Lavado | `#E4E9F0` | Faixas rebaixadas, áreas de especificação e fundo de inputs |
| `--v1-ink` | Ardósia Profunda | `#121C27` | Texto principal, títulos e traço geométrico SVG |
| `--v1-ink-muted` | Xisto Técnico | `#465567` | Prosa secundária, legendas e metadados |
| `--v1-accent` | Cobalto Cianótipo | `#1446A0` | Ação primária, estado ativo, links e destaque arquitetónico |

#### Derivados funcionais (interação, bordas UI e feedback)
| Token CSS | Nome | Hex | Papel |
| --- | --- | --- | --- |
| `--v1-accent-hover` | Cobalto Profundo | `#0E347A` | Estado hover/active de controlos primários |
| `--v1-border-ui` | Junta Interativa | `#68788C` | Bordas de `<input>`, `<textarea>`, botões secundários e divisórias de controlo |
| `--v1-rule` | Linha de Planta | `#CBD4DF` | Linhas estruturais de secção (apenas separação visual não essencial) |
| `--v1-error` | Carmim de Erro | `#B3261E` | Mensagens e contornos de validação de erro |
| `--v1-success` | Verdete Mineral | `#176B45` | Confirmação de envio e cópia de email |

#### Matriz de Contraste WCAG 2.1 (cálculo real verificado por fórmula de luminância relativa)
| Elemento / Texto (Foreground) | Fundo (Background) | Rácio real | Norma WCAG 2.1 |
| --- | --- | --- | --- |
| `#121C27` (Ardósia Profunda) | `#F2F4F7` (Alabastro Frio) | **15.61 : 1** | AAA (≥ 7:1) |
| `#465567` (Xisto Técnico) | `#F2F4F7` (Alabastro Frio) | **6.92 : 1** | AA (≥ 4.5:1) |
| `#1446A0` (Cobalto Cianótipo) | `#F2F4F7` (Alabastro Frio) | **7.90 : 1** | AAA (≥ 7:1) |
| `#0E347A` (Cobalto Profundo) | `#F2F4F7` (Alabastro Frio) | **10.64 : 1** | AAA (≥ 7:1) |
| `#68788C` (Junta Interativa — borda UI) | `#F2F4F7` (Alabastro Frio) | **4.10 : 1** | AA UI (≥ 3:1) |
| `#B3261E` (Carmim de Erro) | `#F2F4F7` (Alabastro Frio) | **5.93 : 1** | AA (≥ 4.5:1) |
| `#176B45` (Verdete Mineral) | `#F2F4F7` (Alabastro Frio) | **5.91 : 1** | AA (≥ 4.5:1) |
| `#121C27` (Ardósia Profunda) | `#FFFFFF` (Cal Pura) | **17.20 : 1** | AAA (≥ 7:1) |
| `#465567` (Xisto Técnico) | `#FFFFFF` (Cal Pura) | **7.62 : 1** | AAA (≥ 7:1) |
| `#1446A0` (Cobalto Cianótipo) | `#FFFFFF` (Cal Pura) | **8.70 : 1** | AAA (≥ 7:1) |
| `#68788C` (Junta Interativa — borda UI) | `#FFFFFF` (Cal Pura) | **4.51 : 1** | AA (≥ 4.5:1) |
| `#B3261E` (Carmim de Erro) | `#FFFFFF` (Cal Pura) | **6.54 : 1** | AA (≥ 4.5:1) |
| `#176B45` (Verdete Mineral) | `#FFFFFF` (Cal Pura) | **6.51 : 1** | AA (≥ 4.5:1) |
| `#121C27` (Ardósia Profunda) | `#E4E9F0` (Granito Lavado) | **14.10 : 1** | AAA (≥ 7:1) |
| `#465567` (Xisto Técnico) | `#E4E9F0` (Granito Lavado) | **6.25 : 1** | AA (≥ 4.5:1) |
| `#1446A0` (Cobalto Cianótipo) | `#E4E9F0` (Granito Lavado) | **7.13 : 1** | AAA (≥ 7:1) |
| `#68788C` (Junta Interativa — borda UI) | `#E4E9F0` (Granito Lavado) | **3.70 : 1** | AA UI (≥ 3:1) |
| `#B3261E` (Carmim de Erro) | `#E4E9F0` (Granito Lavado) | **5.36 : 1** | AA (≥ 4.5:1) |
| `#176B45` (Verdete Mineral) | `#E4E9F0` (Granito Lavado) | **5.34 : 1** | AA (≥ 4.5:1) |
| `#FFFFFF` (Texto sobre CTA) | `#1446A0` (Cobalto Cianótipo) | **8.70 : 1** | AAA (≥ 7:1) |
| `#FFFFFF` (Texto sobre CTA hover) | `#0E347A` (Cobalto Profundo) | **11.73 : 1** | AAA (≥ 7:1) |

Todos os pares de texto superam com larga folga **4.5:1** e todas as bordas de controlo UI superam **3.7:1** em todas as superfícies.

---

### 3. Tipografia (2 Famílias `@fontsource/*` Verificadas)

Pacotes verificados via `npm view` com suporte `latin` (`U+0000-00FF`) + `latin-ext` (`U+0100-02BA`) para todos os diacríticos PT-PT (`áàâãçéêíóôõúÁÀÂÃÇÉÊÍÓÔÕÚ`):

1. **Display e Cabeçalhos (`--v1-font-display`)**:
   - Pacote: `@fontsource/bricolage-grotesque` (`v5.3.2`)
   - Imports obrigatórios (com `unicode-range` preservado):
     - `import "@fontsource/bricolage-grotesque/600.css";`
     - `import "@fontsource/bricolage-grotesque/700.css";`
   - Stack CSS: `'Bricolage Grotesque', system-ui, -apple-system, sans-serif`
   - Caráter: grotesca contemporânea com cortes arquitetónicos expressivos e ótimo ritmo em PT-PT sem recorrer a serifas editoriais clichés.

2. **Corpo, Navegação e Dados (`--v1-font-body`)**:
   - Pacote: `@fontsource/ibm-plex-sans` (`v5.3.1`)
   - Imports obrigatórios (com `unicode-range` preservado):
     - `import "@fontsource/ibm-plex-sans/400.css";`
     - `import "@fontsource/ibm-plex-sans/500.css";`
     - `import "@fontsource/ibm-plex-sans/600.css";`
   - Stack CSS: `'IBM Plex Sans', system-ui, -apple-system, sans-serif`
   - Caráter: engenharia clara, algarismos tabulares (`font-variant-numeric: tabular-nums` em anos `2019–2023+` e classificações `19/20`, `18/20`, `16/20`), zero necessidade de terceira família ou fonte monospace decorativa.

#### Escala Tipográfica Fluida (`clamp()`) e Medida de Leitura
| Papel | Família & Peso | Tamanho fluido (`clamp`) | Line-height | Tracking | Medida máxima |
| --- | --- | --- | --- | --- | --- |
| Display Hero (`h1` em `/`) | Bricolage Grotesque 700 | `clamp(2.85rem, 6.2vw, 5.4rem)` | `0.96` | `-0.035em` | `14ch` |
| Título de página (`h1` interno) | Bricolage Grotesque 700 | `clamp(2.2rem, 4.4vw, 3.6rem)` | `1.04` | `-0.03em` | `22ch` |
| Título de secção (`h2`) | Bricolage Grotesque 600 | `clamp(1.65rem, 2.8vw, 2.35rem)` | `1.12` | `-0.025em` | `30ch` |
| Subtítulo (`h3`) | Bricolage Grotesque 600 | `clamp(1.2rem, 1.4vw, 1.45rem)` | `1.22` | `-0.015em` | `40ch` |
| Parágrafo de destaque (`lead`) | IBM Plex Sans 400 | `clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)` | `1.58` | `0` | `54ch` |
| Corpo corrido (`body`) | IBM Plex Sans 400 | `clamp(1rem, 0.96rem + 0.18vw, 1.0625rem)` | `1.62` | `0` | **`64ch`** (`<= 72ch`) |
| Meta / Etiqueta técnica | IBM Plex Sans 500 | `0.875rem` (14px) | `1.45` | `0` | `45ch` |

---

### 4. Estratégia de Styling Isolada

- **Arquitetura**: `src/styles/tokens.css` (`:root` exclusivamente com prefixo `--v1-*`) + `src/styles/global.css` estruturado com `@layer reset, tokens, base, layout, components, utilities` + **CSS Modules (`*.module.css`)** por página e componente.
- **Geometria e superfície**:
  - Planos estruturais e secções: **`border-radius: 0px`** (cantaria limpa).
  - Controlos interativos (`button`, `input`, `textarea`): **`border-radius: 2px`** (precisão tátil sem aspeto de cartão SaaS).
  - **Zero `box-shadow` cinza difuso** (`rgba(0,0,0,.1)` proibido); toda a separação visual provém de contraste de planos (`#F2F4F7` / `#FFFFFF` / `#E4E9F0`) e de arestas limpas.
- **Alinhamento**: alinhamento rigorosamente à esquerda em toda a prosa, cabeçalhos e listas (`text-align: left`); largura máxima de grelha `max-width: 78rem` (`1248px`) com margens laterais fluidas `clamp(1.25rem, 4vw, 3.5rem)`.

---

### 5. Mapa de Rotas React, Reset de Scroll e Metadados

1. **`/` — Início e Percurso**: Hero «Alçado & Corte Técnico» → Elemento central no scroll (*Planta em Camadas: Do Planeamento à Publicação*) → Síntese das 3 áreas principais de engenharia com âncoras diretas para `/competencias#...` → Cronologia real `2019–2023+` (usando os anos reais, nunca `01/02/03`) → Bloco final de orientação para `/projetos` e `/contacto`.
2. **`/competencias` — Competências**: Navegação de âncoras internas (`#base-de-dados`, `#front-end`, `#back-end`, `#extra`) + matriz arquitetónica aberta em 4 blocos assimétricos (sem cartões idênticos) com as subcategorias exatas (`SQL`, `Linguagens`, `Frameworks`, `Conhecimentos extra`) e nota técnica clara sobre `AngularJS` (estágio 2022) vs `Angular` e `APIs RESTful`.
3. **`/projetos` — Projetos e Oficina**: Estado honesto de publicação em primeiro plano → Registo factual das 3 referências reais (PAP Casual Design 2022 — 19/20; Primeira aplicação web 2021; Repositório GitHub deste Portfólio) → **Oficina Interativa de Arquitetura Full-Stack** (inspetor interativo de camadas + pré-visualização esquemática de 3 larguras `390px` / `768px` / `1280px` em SVG/CSS puro, zero `<iframe>`).
4. **`/contacto` — Contacto**: Duas colunas assimétricas — canais diretos à esquerda (`geral@josefernandes.dev` com cópia rápida + `mailto:`, LinkedIn, GitHub, Guimarães) e formulário acessível à direita (`POST /api/contact` + fallback estático `mailto:` honesto).
5. **`*` — 404 (Página não encontrada)**: Composição limpa com código `404` em `Bricolage Grotesque 700`, frase objetiva de orientação e ligações diretas para `/`, `/competencias` e `/contacto`.

**Infraestrutura de navegação obrigatória**:
- `<ScrollToTop />`: em cada mudança de `pathname`, repõe `window.scrollTo(0, 0)` (ou faz scroll para `#hash` quando presente, respeitando `prefers-reduced-motion`) e move foco programático suave para o `<main tabIndex={-1}>` sem anel visual indesejado.
- `useDocumentMeta({ title, description, path, noindex })`: atualiza `document.title`, `<meta name="description">`, `<link rel="canonical" href="https://josefernandes.dev{path}">` e `<meta name="robots">`.

---

### 6. Wireframes ASCII por Rota (Desktop 1280px+ e Mobile 390px)

#### Rota `/` — Início e Percurso
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| José Fernandes      Início Competências Projetos Contacto |  | José Fernandes   [Menu]|
+-----------------------------------------------------+  +-----------------------+
|                                                     |  |                       |
| José Pedro                        +---------------+ |  | José Pedro            |
| Fernandes                         | [Front-End]   | |  | Fernandes             |
|                                   |   \           | |  |                       |
| Desenvolvedor Full-Stack em       |  [Back-End]   | |  | Desenvolvedor Full-   |
| Guimarães, com 4 anos de          |    \          | |  | Stack em Guimarães,   |
| experiência em páginas e          | [Base Dados]  | |  | com 4 anos de exp...  |
| aplicações web...                 +---------------+ |  |                       |
| [Explorar competências]  Entrar em contacto         |  | [Explorar competências]|
| --------------------------------------------------- |  | Entrar em contacto    |
| Localização       Experiência      Formação         |  | +-------------------+ |
| Guimarães, PT     Desde abril 2022 CTeSP no IPCA    |  | | Corte SVG compacto| |
+-----------------------------------------------------+  | +-------------------+ |
| DO PLANEAMENTO À PUBLICAÇÃO (Sticky Scroll 260vh)   |  | Localização: Guimarães|
| +-----------------------+ +-----------------------+ |  | Experiência: 4 anos   |
| | Etapa ativa (Prosa)   | | [STICKY SVG 600x480]  | |  +-----------------------+
| | Planeamento           | | Evolução contínua     | |  | Do planeamento à      |
| | Base de Dados         | | 0% -> 25% -> 50% ->   | |  | publicação            |
| | Lógica Back-End       | | 75% -> 100%           | |  | [SVG compacto / tabs] |
| | Interface Front-End   | |                       | |  | - Planeamento         |
| +-----------------------+ +-----------------------+ |  | - Base de Dados       |
+-----------------------------------------------------+  | - Lógica Back-End     |
| COMPETÊNCIAS (3 faixas horizontais + link âncora)   |  | - Interface Front-End |
| Base de Dados       | Requisitos SQL (MySQL...)     |  +-----------------------+
| Front-End           | Interfaces (HTML, TS...)      |  | Competências          |
| Back-End            | Lógica interna (PHP, Node...) |  | [Base de Dados]       |
+-----------------------------------------------------+  | [Front-End]           |
| PERCURSO (Eixo Cronológico Real 2019–2023+)         |  | [Back-End]            |
| 2019   | Escola Secundária Francisco de Holanda...  |  +-----------------------+
| 2020   | Estudo web: HTML, CSS e JavaScript...      |  | Percurso              |
| 2021   | Primeira aplicação web completa...         |  | 2019 - ESFH...        |
| 2022   | PAP Casual Design (19/20) + Estágio (18/20)|  | 2020 - HTML/CSS/JS... |
|        | Conclusão: média 16/20, Nível 4 QNQ/QEQ    |  | 2021 - 1.ª app web... |
| 2023+  | CTeSP Desenvolvimento Web e Multimédia IPCA|  | 2022 - PAP 19/20...   |
+-----------------------------------------------------+  | 2023+ - CTeSP IPCA... |
| Rodapé: geral@josefernandes.dev | LinkedIn | GitHub |  +-----------------------+
+-----------------------------------------------------+  | Rodapé empilhado      |
                                                         +-----------------------+
```

#### Rota `/competencias` — Competências
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| Cabeçalho (Competências ativo com barra 2px cobalto)|  | José Fernandes   [Menu]|
+-----------------------------------------------------+  +-----------------------+
| Competências técnicas                               |  | Competências técnicas |
| Envolvimento em todo o processo...                  |  | Envolvimento em...    |
| [Base de Dados] [Front-End] [Back-End] [Extra]      |  | [BD] [Front] [Back]   |
+-----------------------------------------------------+  | [Extra]               |
| #base-de-dados (Plano Cal Pura #FFFFFF)             |  +-----------------------+
| Base de Dados          | Descrição PT-PT corrigida  |  | Base de Dados         |
|                        | SQL: MySQL, MariaDB,       |  | Descrição...          |
|                        |      PostgreSQL            |  | SQL: MySQL, MariaDB,  |
| -----------------------+--------------------------- |  | PostgreSQL            |
| #front-end (Plano Alabastro #F2F4F7)                |  +-----------------------+
| Desenvolvimento        | Descrição PT-PT corrigida  |  | Desenvolvimento       |
| Front-End              | Linguagens: HTML, CSS,     |  | Front-End             |
|                        |             JS, TypeScript |  | Linguagens: ...       |
|                        | Frameworks: Angular,       |  | Frameworks: ...       |
|                        |             Laravel (Blade)|  +-----------------------+
| -----------------------+--------------------------- |  | Desenvolvimento       |
| #back-end (Plano Cal Pura #FFFFFF)                  |  | Back-End              |
| Desenvolvimento        | Descrição PT-PT corrigida  |  | Linguagens: ...       |
| Back-End               | Linguagens: PHP, JavaScript|  | Frameworks: ...       |
|                        | Frameworks: Laravel,       |  +-----------------------+
|                        |   Node.js, ExpressJS, Jest |  | Extra                 |
| -----------------------+--------------------------- |  | Figma, GitHub, GitLab |
| #extra (Plano Granito Lavado #E4E9F0)               |  | Scrum                 |
| Extra                  | Figma, GitHub, GitLab,     |  +-----------------------+
|                        | Metodologia ágil Scrum     |  | Nota estágio 2022     |
| Nota factual: AngularJS e APIs RESTful (estágio 22) |  | AngularJS / RESTful   |
+-----------------------------------------------------+  +-----------------------+
```

#### Rota `/projetos` — Projetos e Oficina
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| Cabeçalho (Projetos ativo)                          |  | José Fernandes   [Menu]|
+-----------------------------------------------------+  +-----------------------+
| Projetos                                            |  | Projetos              |
| +-------------------------------------------------+ |  | +-------------------+ |
| | [Filete 4px cobalto] Estado atual de publicação | |  | | Estado atual      | |
| | Os meus projetos ainda não estão disponíveis    | |  | | Projetos ainda não| |
| | online. Estou neste momento a configurar os     | |  | | estão online...   | |
| | servidores e domínios para os disponibilizar.   | |  | +-------------------+ |
| +-------------------------------------------------+ |  | Registo documentado   |
| Registo de trabalhos documentados                   |  | 2022 - PAP Casual     |
| 2022   | PAP — Casual Design (19/20 valores)        |  | Design (19/20)        |
|        | Página web institucional + app gestão int. |  | 2021 - 1.ª app web    |
| 2021   | Primeira aplicação web                     |  | Código aberto -       |
|        | Base de dados, interface e lógica interna  |  | Repositório GitHub    |
| Atual  | Código-fonte deste portfólio               |  +-----------------------+
|        | github.com/JoseFernandes15/Portfolio       |  | Oficina interativa    |
+-----------------------------------------------------+  | [BD] [Back] [Front]   |
| Oficina de Arquitetura & Leitura Responsiva         |  | [Esquema SVG ativo]   |
| [Base de Dados] [Back-End] [Front-End] | [390][768][1280] | [390] [768] [1280] |
| +------------------------+ +----------------------+ |  | Explicação técnica    |
| | Esquema SVG interativo | | Notas de engenharia  | |  +-----------------------+
| +------------------------+ +----------------------+ |
+-----------------------------------------------------+
```

#### Rota `/contacto` — Contacto
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| Cabeçalho (Contacto ativo)                          |  | José Fernandes   [Menu]|
+-----------------------------------------------------+  +-----------------------+
| Contacto                                            |  | Contacto              |
| +-----------------------+ +-----------------------+ |  | Email direto          |
| | Canais diretos        | | Enviar mensagem       | |  | geral@josefernandes.dev|
| |                       | |                       | |  | [Copiar endereço]     |
| | Email                 | | Endereço de email     | |  | LinkedIn / GitHub     |
| | geral@josefernandes.dev| | [___________________] | |  +-----------------------+
| | [Copiar] [Abrir email]| |                       | |  | Enviar mensagem       |
| |                       | | Mensagem (0 / 2000)   | |  | Endereço de email     |
| | Perfis                | | [___________________] | |  | [___________________] |
| | LinkedIn              | | [___________________] | |  | Mensagem              |
| | GitHub (Portfolio)    | |                       | |  | [___________________] |
| |                       | | [Enviar mensagem]     | |  | [Enviar mensagem]     |
| | Localização           | | (Feedback acessível / | |  | (Feedback acessível)  |
| | Guimarães, Portugal   | |  fallback mailto)     | |  +-----------------------+
| +-----------------------+ +-----------------------+ |
+-----------------------------------------------------+
```

#### Rota `*` — 404 (Página não encontrada)
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| Cabeçalho                                           |  | José Fernandes   [Menu]|
+-----------------------------------------------------+  +-----------------------+
| 404 (Bricolage 700, 6rem)   +---------------------+ |  | 404                   |
| Página não encontrada       | Esquema SVG planta  | |  | Página não encontrada |
| O endereço pedido não       | interrompida        | |  | O endereço pedido não |
| existe neste portfólio.     +---------------------+ |  | existe neste portfólio.|
| [Voltar à página inicial]   Ver competências        |  | [Voltar ao início]    |
+-----------------------------------------------------+  | Ver competências      |
                                                         +-----------------------+
```

---

### 7. Elemento Central Transformável Ligado ao Scroll («Planta em Camadas»)

- **Módulos recomendados de `motion-lab/src/motion/`**: hooks base (`useScrollProgress` com `emitState: false`, `usePrefersReducedMotion`, `useInViewport`, `math.ts`, `supportsScrollDrivenCss.ts`) + **`StickyChapterMorph`** e **`BlueprintPathDiagram`** (personalizados via CSS custom properties para a paleta mineral clara `#F2F4F7` / `#121C27` / `#1446A0`), complementáveis por **`ScrollDrivenCssBand`** em `/competencias` ou **`KineticTypeMask`** numa declaração editorial (evitar `ScrollReactiveCanvasField` na V1 para preservar contraste radical com a V2).
- **Estrutura DOM e CSS**:
  - Secção em `/` com `min-height: 250vh` em desktop (`>= 960px`). **Obrigatório**: `html`, `body` e contentores ascendentes usam `overflow-x: clip` (nunca `overflow: hidden`), para não neutralizar `position: sticky`.
  - Grelha de 2 colunas: coluna esquerda percorre os 4 capítulos de texto real (altura ~`55vh` cada); coluna direita contém o palco SVG (`viewBox="0 0 600 480"`) ancorado com `position: sticky; top: 5.5rem`.
  - Progresso contínuo `p ∈ [0, 1]` calculado em `requestAnimationFrame` com listener `scroll` passivo e `emitState: false` (atualizando CSS custom properties e atributos SVG via refs sem re-renders React a 60Hz). Todas as transformações usam exclusivamente `transform: translate3d(...) scale(...)`, `opacity`, `clip-path` e `stroke-dashoffset` com `pathLength={100}` (zero `getTotalLength()`, zero layout thrashing, 60fps constantes).
- **Transformação contínua em 5 marcos**:
  - **0% — Planeamento e requisitos**: Contorno ortogonal da planta-base desenha-se via `stroke-dashoffset` (`1 → 0`), definindo os eixos de coordenadas e o perímetro do sistema.
  - **25% — Base de Dados (`MySQL`, `MariaDB`, `PostgreSQL`)**: O plano-base projeta-se em perspetiva limpa (`scaleY` + translação GPU) e revela 3 módulos tabulares ligados por relações de chave em cobalto `#1446A0`.
  - **50% — Lógica Back-End (`PHP`, `Laravel`, `Node.js`, `ExpressJS`, `Jest`)**: Emerge a laje intermédia (`translate3d(0, -44px, 0)`) com traços de encaminhamento RESTful e marcação de testes automatizados; conectores verticais iluminam-se proporcionalmente a `p`.
  - **75% — Interface Front-End (`HTML`, `CSS`, `JavaScript`, `TypeScript`, `Angular`, `Blade`)**: Encaixa a laje superior (`translate3d(0, -88px, 0)`) revelando a grelha responsiva da interface por `clip-path: inset(...)` controlado por `p`.
  - **100% — Sistema publicado**: As três lajes convergem numa elevação sólida alinhada com contorno contínuo em cobalto `#1446A0`, sintetizando o trabalho completo «desde o planeamento até à publicação».
- **Degradação Mobile (`390px`)**:
  - Abaixo de `960px`, o contentor deixa de ter `250vh` (`min-height: auto`) para evitar scroll aprisionado. Um diagrama SVG compacto (`height: 210px`) acompanha o utilizador com seleção interativa por botão (`Planeamento`, `Base de Dados`, `Back-End`, `Front-End`) sincronizada opcionalmente ao passo visível via `IntersectionObserver`, garantindo leitura natural e zero overflow horizontal.
- **Fallback `prefers-reduced-motion: reduce`**:
  - Desliga interpolação de scroll e altura estendida (`height: auto`), apresenta imediatamente o diagrama SVG no estado completo (100%) e mantém os botões de camada clicáveis para troca instantânea de destaque sem animação.

---

### 8. Estratégia Visual sem Fotografia Pessoal e Tratamento Editorial de Projetos

- **Zero fotografia fictícia / zero ilustrações AI**: as ilustrações pesadas legadas (`slider-img.webp`, `OIG3.webp`, `OIG4.webp` = 1,89 MiB) são totalmente abandonadas. Toda a presença visual assenta em:
  1. **Tipografia monumental** (`Bricolage Grotesque 700` como peça gráfica de abertura).
  2. **Desenho técnico SVG inline** coerente em traço `1.5px` (corte axonométrico no Hero, Planta em Camadas no scroll, esquema de 3 larguras na Oficina de `/projetos`, silhueta de planta interrompida na `404`).
  3. **Ritmo de superfícies minerais** (`#F2F4F7` / `#FFFFFF` / `#E4E9F0`) e espaço negativo generoso.
- **Projetos com franqueza editorial**: em `/projetos`, o estado «ainda não publicados online» surge sem desculpa nem dramatização, num bloco técnico com filete esquerdo de `4px` em cobalto `#1446A0`, seguido imediatamente pelo registo factual dos marcos comprováveis (PAP Casual Design 19/20, primeira aplicação web 2021, código-fonte público deste portfólio) e pela Oficina Interativa.

---

### 9. Micro-Interações Distintas por Componente

Recusa total de *fade-and-slide-up* repetido em cada secção e de hover uniforme (`translateY(-4px)` + sombra) em todos os blocos:

1. **Links da barra de navegação**: filete inferior de `2px` em `#1446A0` que expande da esquerda para a direita via `transform: scaleX()` (`160ms ease-out`); rota ativa mantém o filete fixo e `aria-current="page"`.
2. **Botão primário (`Explorar competências`, `Enviar mensagem`)**: preenchimento de contraste profundo (`#0E347A`) desliza lateralmente por `::before` com `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` (`180ms`), mantendo altura e posição imóveis.
3. **Faixas de competências (`/competencias`)**: ao focar ou passar o cursor sobre uma disciplina, acende uma junta vertical esquerda de `3px` em `#1446A0` (`transform: scaleY()`) enquanto o fundo transita suavemente de `#F2F4F7` para `#FFFFFF` — sem deslocamento vertical.
4. **Marcos cronológicos (`2019–2023+` em `/`)**: o ano em `Bricolage Grotesque 700` transita de `#465567` para `#1446A0` quando o bloco entra na faixa central da viewport (`IntersectionObserver`), servindo de marcador de leitura sem mover parágrafos.
5. **Seletor da Oficina de Arquitetura (`/projetos`)**: mudança imediata de traço ativo no diagrama SVG (`opacity` + cor de contorno) com atualização de painel descritivo em `aria-live="polite"`.
6. **Botão «Copiar endereço» (`/contacto`)**: troca determinística de rótulo (`Copiar endereço` → `Endereço copiado`) com contorno em `#176B45` durante 2,5 segundos e anúncio acessível.

---

### 10. Inventário de Copy PT-PT Base por Secção (Sem Gralhas, Sem Clichés)

- **Hero (`/`)**:
  - `h1`: `José Pedro Fernandes`
  - Lead: `Desenvolvedor Full-Stack em Guimarães, com {experiencia} anos de experiência no desenvolvimento de páginas e aplicações web. Trabalho em todo o processo, desde o planeamento e a base de dados até à interface publicada.`
  - CTA 1: `Explorar competências` | CTA 2: `Entrar em contacto`
  - Ficha de base: `Localização: Guimarães, Portugal` | `Experiência: {experiencia} anos (desde abril de 2022)` | `Formação atual: CTeSP em Desenvolvimento Web e Multimédia, IPCA`
- **Secção Scroll (`/`)**:
  - `h2`: `Do planeamento até à publicação`
  - Etapa 1 (*Planeamento*): `Levantamento de requisitos em conjunto com o cliente para estruturar o sistema antes da primeira linha de código.`
  - Etapa 2 (*Base de Dados*): `Modelação de bases de dados relacionais personalizadas em MySQL, MariaDB e PostgreSQL, ajustadas às regras de cada aplicação.`
  - Etapa 3 (*Lógica Back-End*): `Implementação da lógica interna e de APIs RESTful em PHP, Laravel, Node.js e ExpressJS, com validação e testes em Jest.`
  - Etapa 4 (*Interface Front-End*): `Construção de interfaces claras e responsivas em HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade), preparadas para publicação.`
- **Resumo de Competências (`/`)**:
  - `h2`: `Competências`
  - Introdução: `Como desenvolvedor Full-Stack, posso estar envolvido em todo o processo de desenvolvimento, desde o planeamento até à publicação do website.`
  - Links por categoria (sem `→`): `Ver detalhe de Base de Dados`, `Ver detalhe de Front-End`, `Ver detalhe de Back-End`.
- **Percurso (`/`)**:
  - `h2`: `Percurso`
  - Introdução: `Chamo-me José Pedro Sampaio Fernandes. Tenho {idade} anos e nasci e vivo em Guimarães, Portugal.`
  - `2019`: `Iniciei o Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda.`
  - `2020`: `Comecei a estudar programação web e a desenvolver páginas com HTML, CSS e JavaScript.`
  - `2021`: `Concluí a minha primeira aplicação web, onde desenvolvi a base de dados, a interface de utilizador e a lógica interna da aplicação.`
  - `2022`: `No último ano do curso, realizei a Prova de Aptidão Profissional (PAP) em acordo com a empresa Casual Design — uma página web institucional e uma aplicação web de gestão interna, avaliada em 19 valores (em 20). No mesmo ano, completei o estágio em contexto de trabalho, onde aprendi AngularJS, Node.js e APIs RESTful, obtendo 18 valores (em 20). Concluí o curso com média de 16 valores (em 20) e qualificação de Nível 4 do QNQ e QEQ.`
  - `2023+`: `Comecei a frequentar o Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA). Desde então, tenho aprendido e posto em prática vários conceitos, metodologias e frameworks.`
- **Competências (`/competencias`)**:
  - `h1`: `Competências`
  - Base de Dados: `Consigo desenvolver bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.` (`SQL`: `MySQL`, `MariaDB`, `PostgreSQL`)
  - Desenvolvimento Front-End: `Consigo desenvolver a interface do utilizador em várias linguagens, podendo escolher a mais indicada para cada projeto.` (`Linguagens`: `HTML`, `CSS`, `JavaScript`, `TypeScript`; `Frameworks`: `Angular`, `Laravel (Blade)`)
  - Desenvolvimento Back-End: `Consigo desenvolver a lógica interna da aplicação em várias linguagens, podendo escolher a mais indicada para cada projeto.` (`Linguagens`: `PHP`, `JavaScript`; `Frameworks`: `Laravel`, `Node.js`, `ExpressJS`, `Jest`)
  - Extra: `Alguns conhecimentos complementares, como design de UI, repositórios Git e metodologia ágil.` (`Conhecimentos extra`: `Figma`, `GitHub`, `GitLab`, `Metodologia ágil Scrum`)
  - Nota técnica: `Durante o estágio de 2022 (formação em contexto de trabalho), trabalhei também com AngularJS e APIs RESTful.`
- **Projetos (`/projetos`)**:
  - `h1`: `Projetos`
  - Estado real: `Os meus projetos ainda não estão disponíveis online. Estou neste momento a configurar os servidores e domínios para os disponibilizar.`
  - Registo de obras:
    - `PAP — Casual Design (2022)`: `Página web com informações da empresa e aplicação web de gestão interna, desenvolvida no âmbito da Prova de Aptidão Profissional (19/20 valores).`
    - `Primeira aplicação web (2021)`: `Aplicação web própria integrando base de dados, interface de utilizador e lógica interna.`
    - `Código-fonte deste portfólio`: `Repositório público disponível no GitHub para consulta técnica.` (`Ver repositório no GitHub`)
- **Contacto (`/contacto`)**:
  - `h1`: `Contacto`
  - Introdução: `Para conversar sobre desenvolvimento web, estágios ou colaboração num projeto, utilize o email direto ou o formulário abaixo.`
  - Campos: `Endereço de email`, `Mensagem`, botão `Enviar mensagem`.
  - Ações diretas: `geral@josefernandes.dev`, `Copiar endereço`, `Perfil no LinkedIn`, `Repositório no GitHub`.
- **404 (`*`)**:
  - `h1`: `Página não encontrada`
  - Texto: `O endereço pedido não corresponde a nenhuma secção deste portfólio.`
  - Ação: `Voltar à página inicial`

---

## Auto-Crítica Anti-Cliché (Passo 2): O Que Mudou e Porquê

Antes de libertar `DESIGN_V1.md` para `@builder-v1`, o plano inicial foi revisto criticamente face a todos os padrões de templates genéricos de IA:

1. **Risco detetado — Aproximação ao cliché «broadsheet com hairlines em excesso»**:
   - *Problema no rascunho inicial*: ao combinar fundo claro, cantos a `0px` e divisórias `1px` em torno de todos os blocos, a página arriscava parecer um jornal denso de linhas finas gerado em massa.
   - *O que mudou*: eliminámos grelhas de linhas finas em volta de cartões. A hierarquia espacial em V1 passou a assentar em **planos tonais amplos** (`#F2F4F7` vs `#FFFFFF` vs `#E4E9F0`) e espaço negativo generoso, limitando linhas `1px` às grandes fronteiras de secção e contornos de controlo UI (`#68788C`).
2. **Risco detetado — Barra inferior do Hero parecida com faixa de metadados separados por símbolos (`·` ou `|`)**:
   - *Problema no rascunho inicial*: uma linha condensada `Guimarães, Portugal | Full-Stack desde 2022 | CTeSP IPCA` aproximava-se visualmente do padrão cliché `A · B · C`.
   - *O que mudou*: convertemos o rodapé do Hero numa **ficha de especificação em 3 colunas alinhadas à grelha** com rótulo em minúsculas normais (`Localização`, `Experiência`, `Formação atual`), sem pontos médios `·`, sem barras verticais `|` e sem `ALL-CAPS`.
3. **Risco detetado — Etiquetas ALL-CAPS («eyebrows») acima dos títulos**:
   - *Problema no rascunho inicial*: a tentação de colocar `PERCURSO` ou `COMPETÊNCIAS` em caixa alta espaçada acima de cada `<h2>`.
   - *O que mudou*: **banidos 100% os eyebrows acima de cabeçalhos**. Cada `<h2>` em `Bricolage Grotesque 600` abre diretamente a secção em formato de frase normal.
4. **Risco detetado — Fonte monospace para etiquetas de tecnologias**:
   - *Problema no rascunho inicial*: usar uma 3.ª fonte monospace nos nomes `MySQL`, `Laravel`, `ExpressJS` é um indicador típico de templates de IA e excedia o limite de 2 famílias.
   - *O que mudou*: mantivemos estritamente **2 famílias** (`Bricolage Grotesque` + `IBM Plex Sans`), aplicando `IBM Plex Sans 500` com `tabular-nums` em anos, notas e listas técnicas agrupadas sob as subcategorias reais.
5. **Risco detetado — Numeração decorativa (`01 / 02 / 03`) em competências**:
   - *Problema no rascunho inicial*: numerar Base de Dados, Front-End, Back-End e Extra implicaria uma ordem falsa.
   - *O que mudou*: **zero numeração decorativa** em competências, projetos ou contactos. A única sequência numérica da interface são os **anos reais** da biografia (`2019`, `2020`, `2021`, `2022`, `2023+`).
6. **Risco detetado — Setas `→` em botões e itálicos isolados em títulos**:
   - *O que mudou*: removidas todas as setas `→` de botões e links, e proibida qualquer palavra isolada em itálico ou cor diferente no meio dos cabeçalhos.

### Checklist Auditável Final — Estado V1

| Critério | Verificação | Estado |
| --- | --- | --- |
| Polo claro genuíno (zero `#F4F1EA` creme quente, zero serifa cliché, zero `#D97757` terracota) | `#F2F4F7` + `#FFFFFF` + `#121C27` + `#1446A0` | PASSA |
| Contraste WCAG AA calculado para todos os pares (≥ 4.5:1 texto, ≥ 3:1 UI) | Mínimo texto `5.34:1`, mínimo borda UI `3.70:1` | PASSA |
| Máximo 2 famílias `@fontsource/*` verificadas com `latin-ext` | `Bricolage Grotesque@5.3.2` + `IBM Plex Sans@5.3.1` | PASSA |
| Medida de leitura `<= 72ch` | `max-width: 64ch` em prosa | PASSA |
| Zero eyebrows ALL-CAPS, zero `·`, zero `→` em botões, zero `01/02/03` falso | Confirmado em todas as rotas e copy | PASSA |
| Zero cartões SaaS arredondados idênticos e zero fade-slide-up repetido | Planos tonais + 6 micro-interações distintas | PASSA |
| Elemento central transformável no scroll (0%→100% + mobile 390px + reduced-motion) | «Planta em Camadas» SVG `sticky` especificada | PASSA |
| 100% fiel a `CONTENT.md` (zero foto falsa, zero projeto inventado, PT-PT limpo) | Verificado item a item | PASSA |

**VEREDITO: APROVADO PARA BUILDERS (`@builder-v1`).**
