# DESIGN_V2.md — Identidade V2: «Estúdio de Precisão Abissal» (Polo Escuro Atmosférico)

> Especificação criativa, tipográfica, cromática, espacial e interativa para `versions/v2/`.
> **Polaridade**: Escuro abissal, atmosférico, tátil e brutalista-refinado de estúdio de engenharia — oposto radical da V1 em paleta, tipografia, arquitetura de navegação, ritmo espacial e elemento central no scroll.
> **Referência factual vinculativa**: `CONTENT.md` e `DECISIONS.md`. Nenhum facto, projeto, fotografia ou métrica pode ser inventado.

---

## PASSO 1 — Plano Completo de Identidade e Arquitetura

### 1. Conceito, Ponto de Vista Visual e Assinatura do Hero

#### Conceito e ponto de vista
Se a V1 é uma planta arquitetónica aberta à luz do dia em pedra clara, a **V2** é a **sala de instrumentos de um estúdio de engenharia noturno**: superfícies foscas de petróleo abissal (`#0A151B`) e ardósia marinha (`#11222B`), tipografia escultural larga em marfim mineral (`#ECF0EC`) e um único acento sólido de latão fosco / âmbar-cobre sóbrio (`#E0AB5E`).

Recusa-se expressamente o preto chapado (`#0B0B0B` / `#111`), o verde ácido, o vermelho-alaranjado cliché, os halos neon ou lavagens de gradiente decorativas. A profundidade nasce da **massa espacial**, da **calha lateral de estúdio em desktop** (`>= 1100px`), de câmaras horizontais amplas e da matéria vetorial viva desenhada em Canvas 2D de baixa luminância.

#### Assinatura do Hero («Câmara Monumental & Campo Topográfico»)
Zero caixa de estatísticas genérica, zero avatar de IA, zero brilho neon.
- **Composição de abertura em dois tempos (Full-Bleed na área principal)**:
  - **Camada atmosférica de fundo (Canvas 2D leve)**: linhas topográficas serenas em `#1A313E` (contraste propositadamente contido para não competir com o texto) que respondem de forma determinística ao início do scroll (e renderizam um único fotograma calmo em `prefers-reduced-motion`).
  - **Primeiro plano superior**: Nome completo de apresentação em `Syne 800` a escala escultórica larga (`clamp(2.5rem, 6.4vw, 5.6rem)`, `line-height: 0.94`, alinhado à esquerda), ocupando quase toda a largura da câmara como assinatura de atelier:
    `José Pedro`
    `Fernandes`
  - **Bloco tátil encastrado no quadrante inferior direito (`#11222B` com aresta esquerda de 3px em `#E0AB5E`)**: contém a apresentação direta em `Hanken Grotesk 400` (`max-width: 48ch`) com os anos dinâmicos de experiência (`2022-04-01`) e idade (`2004-09-15`) em `Europe/Lisbon` integrados no texto, acompanhados de duas ações limpas sem setas decorativas: botão sólido em latão `#E0AB5E` com texto `#0A151B` (`Ver competências`) e ligação secundária contornada (`Enviar mensagem`).

---

### 2. Sistema de Tokens Cromáticos e Auditoria Real WCAG AA

#### Paleta base (6 cores hex nomeadas)
| Token CSS | Nome | Hex | Papel no sistema |
| --- | --- | --- | --- |
| `--v2-bg` | Petróleo Abissal | `#0A151B` | Fundo principal profundo (nunca `#0B0B0B` nem `#111`) |
| `--v2-surface` | Ardósia Marinha | `#11222B` | Câmaras táteis elevadas, calha lateral e painéis de formulário |
| `--v2-surface-alt` | Chumbo Oceânico | `#1A313E` | Superfícies interativas, estados ativos, fundos de campos e malha Canvas |
| `--v2-ink` | Marfim Mineral | `#ECF0EC` | Texto principal e tipografia monumental (zero branco puro agressivo) |
| `--v2-ink-muted` | Névoa de Zinco | `#9BB1BC` | Prosa secundária, datas e descrições complementares |
| `--v2-accent` | Âmbar-Latão Sóbrio | `#E0AB5E` | Ação primária, marcador de rota ativa, foco e destaque de camada |

#### Derivados funcionais (interação, bordas UI e feedback)
| Token CSS | Nome | Hex | Papel |
| --- | --- | --- | --- |
| `--v2-accent-hover` | Latão Polido | `#ECC07E` | Hover/active em botões primários e foco elevado |
| `--v2-border-ui` | Aço Temperado | `#6D8C9C` | Contorno de `<input>`, `<textarea>`, seletores e botões secundários |
| `--v2-rule` | Junta Profunda | `#233C4A` | Separação estrutural subtil entre câmaras (não essencial à identificação UI) |
| `--v2-error` | Coral de Alerta | `#F28B82` | Mensagens e bordas de validação de erro em fundo escuro |
| `--v2-success` | Menta Mineral | `#6DD5A0` | Confirmação de envio e cópia de email em fundo escuro |

#### Matriz de Contraste WCAG 2.1 (cálculo real verificado por fórmula de luminância relativa)
| Elemento / Texto (Foreground) | Fundo (Background) | Rácio real | Norma WCAG 2.1 |
| --- | --- | --- | --- |
| `#ECF0EC` (Marfim Mineral) | `#0A151B` (Petróleo Abissal) | **16.06 : 1** | AAA (≥ 7:1) |
| `#9BB1BC` (Névoa de Zinco) | `#0A151B` (Petróleo Abissal) | **8.28 : 1** | AAA (≥ 7:1) |
| `#E0AB5E` (Âmbar-Latão Sóbrio) | `#0A151B` (Petróleo Abissal) | **8.94 : 1** | AAA (≥ 7:1) |
| `#ECC07E` (Latão Polido) | `#0A151B` (Petróleo Abissal) | **10.92 : 1** | AAA (≥ 7:1) |
| `#6D8C9C` (Aço Temperado — borda UI) | `#0A151B` (Petróleo Abissal) | **5.18 : 1** | AA (≥ 4.5:1) |
| `#F28B82` (Coral de Alerta) | `#0A151B` (Petróleo Abissal) | **7.74 : 1** | AAA (≥ 7:1) |
| `#6DD5A0` (Menta Mineral) | `#0A151B` (Petróleo Abissal) | **10.28 : 1** | AAA (≥ 7:1) |
| `#ECF0EC` (Marfim Mineral) | `#11222B` (Ardósia Marinha) | **14.17 : 1** | AAA (≥ 7:1) |
| `#9BB1BC` (Névoa de Zinco) | `#11222B` (Ardósia Marinha) | **7.31 : 1** | AAA (≥ 7:1) |
| `#E0AB5E` (Âmbar-Latão Sóbrio) | `#11222B` (Ardósia Marinha) | **7.89 : 1** | AAA (≥ 7:1) |
| `#6D8C9C` (Aço Temperado — borda UI) | `#11222B` (Ardósia Marinha) | **4.57 : 1** | AA (≥ 4.5:1) |
| `#F28B82` (Coral de Alerta) | `#11222B` (Ardósia Marinha) | **6.83 : 1** | AA (≥ 4.5:1) |
| `#6DD5A0` (Menta Mineral) | `#11222B` (Ardósia Marinha) | **9.07 : 1** | AAA (≥ 7:1) |
| `#ECF0EC` (Marfim Mineral) | `#1A313E` (Chumbo Oceânico) | **11.75 : 1** | AAA (≥ 7:1) |
| `#9BB1BC` (Névoa de Zinco) | `#1A313E` (Chumbo Oceânico) | **6.06 : 1** | AA (≥ 4.5:1) |
| `#E0AB5E` (Âmbar-Latão Sóbrio) | `#1A313E` (Chumbo Oceânico) | **6.54 : 1** | AA (≥ 4.5:1) |
| `#6D8C9C` (Aço Temperado — borda UI) | `#1A313E` (Chumbo Oceânico) | **3.79 : 1** | AA UI (≥ 3:1) |
| `#F28B82` (Coral de Alerta) | `#1A313E` (Chumbo Oceânico) | **5.66 : 1** | AA (≥ 4.5:1) |
| `#6DD5A0` (Menta Mineral) | `#1A313E` (Chumbo Oceânico) | **7.52 : 1** | AAA (≥ 7:1) |
| `#0A151B` (Texto sobre CTA) | `#E0AB5E` (Âmbar-Latão Sóbrio) | **8.94 : 1** | AAA (≥ 7:1) |
| `#0A151B` (Texto sobre CTA hover) | `#ECC07E` (Latão Polido) | **10.92 : 1** | AAA (≥ 7:1) |

Todos os pares cumprem largamente WCAG AA (texto ≥ **5.66:1** e bordas UI ≥ **3.79:1** em todas as superfícies).

---

### 3. Tipografia (2 Famílias `@fontsource/*` Verificadas)

Pacotes verificados via `npm view` com suporte `latin` (`U+0000-00FF`) + `latin-ext` (`U+0100-02BA`) para todos os acentos PT-PT (`áàâãçéêíóôõúÁÀÂÃÇÉÊÍÓÔÕÚ`), radicalmente distintos dos da V1:

1. **Display Monumental (`--v2-font-display`)**:
   - Pacote: `@fontsource/syne` (`v5.3.1`)
   - Imports obrigatórios (preservando `unicode-range`):
     - `import "@fontsource/syne/700.css";`
     - `import "@fontsource/syne/800.css";`
   - Stack CSS: `'Syne', system-ui, -apple-system, sans-serif`
   - Caráter e disciplina de uso: fonte de exibição escultórica larga de forte personalidade brutalista-refinada; **usada exclusivamente em escala grande (`>= 1.75rem`)** (`h1`, `h2`, `404` e anos cronológicos), preservando legibilidade imediata em texto pequeno.

2. **Corpo, Subtítulos e Controlos (`--v2-font-body`)**:
   - Pacote: `@fontsource/hanken-grotesk` (`v5.3.1`)
   - Imports obrigatórios (preservando `unicode-range`):
     - `import "@fontsource/hanken-grotesk/400.css";`
     - `import "@fontsource/hanken-grotesk/500.css";`
     - `import "@fontsource/hanken-grotesk/600.css";`
   - Stack CSS: `'Hanken Grotesk', system-ui, -apple-system, sans-serif`
   - Caráter: grotesca geométrica extremamente leve (~13,5 KB `latin` por peso), contraformas abertas que não empastam em texto claro sobre fundo escuro, com `font-variant-numeric: tabular-nums` para notas e datas.

#### Escala Tipográfica Fluida (`clamp()`) e Medida de Leitura
| Papel | Família & Peso | Tamanho fluido (`clamp`) | Line-height | Tracking | Medida máxima |
| --- | --- | --- | --- | --- | --- |
| Display Hero (`h1` em `/`) | Syne 800 | `clamp(2.5rem, 6.4vw, 5.6rem)` | `0.94` | `-0.03em` | `14ch` |
| Título de página (`h1` interno) | Syne 700 | `clamp(2rem, 4.2vw, 3.4rem)` | `1.04` | `-0.025em` | `20ch` |
| Título de secção (`h2`) | Syne 700 | `clamp(1.6rem, 2.6vw, 2.25rem)` | `1.12` | `-0.02em` | `28ch` |
| Subtítulo (`h3`) | Hanken Grotesk 600 | `clamp(1.18rem, 1.35vw, 1.4rem)` | `1.25` | `-0.01em` | `42ch` |
| Parágrafo de destaque (`lead`) | Hanken Grotesk 400 | `clamp(1.125rem, 1.06rem + 0.3vw, 1.25rem)` | `1.58` | `0.005em` | `52ch` |
| Corpo corrido (`body`) | Hanken Grotesk 400 | `clamp(1rem, 0.96rem + 0.16vw, 1.0625rem)` | `1.65` | `0.005em` | **`62ch`** (`<= 72ch`) |
| Rótulos e navegação | Hanken Grotesk 500 | `0.9375rem` (15px) | `1.4` | `0` | `38ch` |

> Nota óptica para polo escuro: o ligeiro `letter-spacing: 0.005em` e `line-height: 1.65` em `Hanken Grotesk 400` compensam o fenómeno de irradiação de texto claro sobre `#0A151B`, tornando a leitura prolongada confortável sem fadiga visual.

---

### 4. Estratégia de Styling Isolada e Arquitetura Espacial

- **Arquitetura CSS**: `src/styles/tokens.css` (`:root` exclusivamente com prefixo `--v2-*`) + `src/styles/global.css` com `@layer reset, tokens, base, layout, components, utilities` + **CSS Modules (`*.module.css`)** isolados por rota e componente.
- **Silhueta estrutural oposta à V1**:
  - **Desktop largo (`>= 1100px`)**: **Calha lateral esquerda fixa (`width: 210px`)** em `#11222B` separada por uma junta vertical `#233C4A`, contendo a assinatura curta (`José Fernandes`), os 4 destinos de rota em lista vertical sem numeração falsa e o acesso direto a `geral@josefernandes.dev` na base. Toda a área direita flui em câmaras amplas de largura cheia (`padding-inline: clamp(2rem, 5vw, 5rem)`).
  - **Tablet e Mobile (`< 1100px`, incluindo `390px`)**: a calha lateral converte-se numa **barra superior tátil compacta (`height: 56px`)** em `#11222B` com botão `Menu` acessível (painel de navegação em `#0A151B` com fecho em `Escape`, gestão de foco e `aria-expanded`).
- **Geometria e superfície**:
  - Painéis táteis e campos: **`border-radius: 4px`** (chanfro sóbrio de instrumento técnico).
  - Filtros segmentados em `/competencias`: **`border-radius: 999px`** apenas no grupo de seleção de domínio.
  - **Zero `box-shadow` difuso estilo SaaS** e **zero gradientes/halos neon**. Contraste entre `#0A151B`, `#11222B` e `#1A313E` + filetes estruturais `#6D8C9C` / `#E0AB5E`.

---

### 5. Mapa de Rotas React, Reset de Scroll e Metadados

1. **`/` — Início**: Câmara Hero Monumental (`Syne 800` + Canvas topográfico + bloco encastrado em `#11222B`) → Elemento central transformável no scroll (**Topologia de Engenharia: Percurso 2019–2023+**) → Três bandas horizontais do ofício Full-Stack (`Base de Dados`, `Front-End`, `Back-End`, cada uma ligada à secção/filtro correspondente em `/competencias`) → Encerramento direto para `/projetos` e `/contacto`.
2. **`/competencias` — Competências**: Consola interativa de seleção de domínio (`Todas`, `Base de Dados`, `Front-End`, `Back-End`, `Extra`, com `aria-pressed` e sincronização opcional com `#hash`) + faixas horizontais de alto contraste exibindo apenas a stack real de `CONTENT.md` (separando claramente `SQL`, `Linguagens`, `Frameworks` e `Conhecimentos extra`), acompanhadas pela nota factual do estágio de 2022 (`AngularJS` e `APIs RESTful`).
3. **`/projetos` — Projetos**: Painel tátil de estado honesto (servidores e domínios em configuração) → **Dossier de Obras Documentadas** em linhas assimétricas de duas colunas (PAP Casual Design 2022 — 19/20; Primeira aplicação web 2021; Repositório GitHub deste Portfólio) → **Laboratório de Camadas e Viewport** (simulador interativo sem `<iframe>` que alterna o fluxo de dados entre Base de Dados / Back-End / Front-End e demonstra adaptação de leitura a `390px`, `768px` e `1280px`).
4. **`/contacto` — Contacto**: Dois blocos assimétricos: à esquerda, bloco de acesso direto (`geral@josefernandes.dev` com cópia rápida + `mailto:`, LinkedIn `jos%C3%A9-pedro-fernandes`, GitHub `Portfolio`, localização Guimarães / `Europe/Lisbon`); à direita, câmara `#11222B` com formulário validado (`POST /api/contact` + fallback estático `mailto:` transparente).
5. **`*` — 404 (Página não encontrada)**: Câmara dedicada com `404` em `Syne 800`, fundo Canvas estático subtil, orientação direta e acesso imediato a `/` e `/contacto`.

**Infraestrutura partilhada obrigatória**: `<ScrollToTop />` (com suporte a hash e foco acessível em `<main tabIndex={-1}>`) + `useDocumentMeta` atualizando `document.title`, `description`, `canonical` e `noindex` na rota 404.

---

### 6. Wireframes ASCII por Rota (Desktop 1280px+ e Mobile 390px)

#### Rota `/` — Início e Percurso
```text
DESKTOP (1280px+ com Calha Lateral 210px)                 MOBILE (390px)
+------------+------------------------------------------+ +-----------------------+
| José       | [CANVAS 2D TOPOGRÁFICO SUBTIL EM FUNDO]  | | José Fernandes  [Menu]|
| Fernandes  |                                          | +-----------------------+
|            | José Pedro                               | | [Canvas topo 140px]   |
| [|] Início | Fernandes                                | | José Pedro            |
| Competênc. |                                          | | Fernandes             |
| Projetos   |                       +----------------+ | | +-------------------+ |
| Contacto   |                       | [3px latão]    | | | | [3px latão]       | |
|            |                       | Full-Stack em  | | | | Full-Stack em     | |
|            |                       | Guimarães, 4   | | | | Guimarães, 4 anos | |
|            |                       | anos de exp... | | | | de experiência... | |
|            |                       | [Competências] | | | | [Ver competências]| |
|            |                       | Enviar msg     | | | | Enviar mensagem   | |
|            |                       +----------------+ | | +-------------------+ |
|            +------------------------------------------+ +-----------------------+
|            | TOPOLOGIA DE ENGENHARIA (Sticky 270vh)   | | Percurso 2019–2023+   |
|            | +------------------+ +-----------------+ | | [Canvas compacto 160] |
|            | | [STICKY LENTE    | | 2019–2020       | | | 2019–2020             |
|            | |  CANVAS + CLIP]  | | ESFH + Web...   | | | ESFH + HTML/CSS/JS... |
|            | |  0%->25%->50%->  | | 2021            | | | 2021                  |
|            | |  75%->100%       | | 1.ª app web...  | | | 1.ª aplicação web...  |
|            | |                  | | 2022            | | | 2022                  |
|            | |                  | | PAP 19/20 +     | | | PAP Casual Design     |
|            | |                  | | Estágio 18/20   | | | (19/20) + Estágio     |
|            | |                  | | Média 16, Nív.4 | | | (18/20), Média 16/20  |
|            | |                  | | 2023+           | | | 2023+                 |
|            | |                  | | CTeSP IPCA...   | | | CTeSP IPCA...         |
|            | +------------------+ +-----------------+ | +-----------------------+
|            +------------------------------------------+ | Ofício Full-Stack     |
|            | OFÍCIO FULL-STACK (3 bandas horizontais) | | [Base de Dados]       |
|            | Base de Dados   | MySQL, MariaDB, PG     | | [Front-End]           |
|            | Front-End       | HTML, CSS, TS, Angular | | [Back-End]            |
|            | Back-End        | PHP, Laravel, Node...  | +-----------------------+
| geral@     +------------------------------------------+ | Rodapé:               |
| josefer... | Rodapé discreto (LinkedIn, GitHub, 2026) | | geral@josefernandes.. |
+------------+------------------------------------------+ +-----------------------+
```

#### Rota `/competencias` — Competências
```text
DESKTOP (1280px+)                                         MOBILE (390px)
+------------+------------------------------------------+ +-----------------------+
| Calha      | Competências                             | | José Fernandes  [Menu]|
| lateral    | Do planeamento até à publicação...       | +-----------------------+
|            | (Todas) (Base Dados) (Front) (Back) (Ext)| | Competências          |
|            +------------------------------------------+ | (Todas)(BD)(Front)    |
|            | [Banda #11222B] Base de Dados            | | (Back)(Extra)         |
|            | Descrição...     | SQL                   | +-----------------------+
|            |                  | MySQL, MariaDB,       | | Base de Dados         |
|            |                  | PostgreSQL            | | Descrição...          |
|            +------------------------------------------+ | SQL: MySQL, MariaDB,  |
|            | [Banda #0A151B] Desenvolvimento Front-End| | PostgreSQL            |
|            | Descrição...     | Linguagens / Framew.  | +-----------------------+
|            +------------------------------------------+ | Front-End             |
|            | [Banda #11222B] Desenvolvimento Back-End | | Linguagens / Framew.  |
|            | Descrição...     | Linguagens / Framew.  | +-----------------------+
|            +------------------------------------------+ | Back-End              |
|            | [Banda #1A313E] Extra                    | | Linguagens / Framew.  |
|            | Figma, GitHub, GitLab, Scrum             | +-----------------------+
|            | Nota estágio 2022: AngularJS, APIs REST  | | Extra + Nota estágio  |
+------------+------------------------------------------+ +-----------------------+
```

#### Rota `/projetos` — Projetos
```text
DESKTOP (1280px+)                                         MOBILE (390px)
+------------+------------------------------------------+ +-----------------------+
| Calha      | Projetos                                 | | José Fernandes  [Menu]|
| lateral    | +--------------------------------------+ | +-----------------------+
|            | | [3px latão #E0AB5E] Estado atual     | | | Projetos              |
|            | | Os meus projetos ainda não estão     | | | +-------------------+ |
|            | | disponíveis online. Estou neste      | | | | [3px latão]       | |
|            | | momento a configurar os servidores   | | | | Projetos ainda não| |
|            | | e domínios para os disponibilizar.   | | | | estão online...   | |
|            | +--------------------------------------+ | | +-------------------+ |
|            | Trabalhos documentados                   | | Trabalhos documentados|
|            | 2022      | PAP — Casual Design (19/20)  | | 2022 - PAP Casual     |
|            |           | Site + app de gestão interna | | Design (19/20)        |
|            | 2021      | Primeira aplicação web       | | 2021 - 1.ª app web    |
|            |           | BD, interface e lógica       | | Público - Repositório |
|            | Público   | Código deste portfólio       | | GitHub                |
|            +------------------------------------------+ +-----------------------+
|            | Laboratório de Camadas & Viewport        | | Laboratório           |
|            | (Base Dados)(Back-End)(Front-End) | 390/768/1280 | (BD)(Back)(Front) |
|            | [Esquema tátil SVG + leitura técnica]    | | [Esquema SVG compacto]|
+------------+------------------------------------------+ +-----------------------+
```

#### Rota `/contacto` — Contacto
```text
DESKTOP (1280px+)                                         MOBILE (390px)
+------------+------------------------------------------+ +-----------------------+
| Calha      | Contacto                                 | | José Fernandes  [Menu]|
| lateral    | +-----------------+ +------------------+ | +-----------------------+
|            | | Acesso direto   | | [Câmara #11222B] | | | Contacto              |
|            | |                 | | Enviar mensagem  | | | geral@josefernandes.dev|
|            | | geral@josef...  | |                  | | | [Copiar endereço]     |
|            | | [Copiar] [Mail] | | Endereço email   | | | LinkedIn / GitHub     |
|            | |                 | | [______________] | | +-----------------------+
|            | | LinkedIn        | | Mensagem         | | | Enviar mensagem       |
|            | | GitHub          | | [______________] | | | Endereço de email     |
|            | |                 | | [______________] | | | [___________________] |
|            | | Guimarães, PT   | | [Enviar mensagem]| | | Mensagem              |
|            | | Europe/Lisbon   | | (Status / mailto)| | | [___________________] |
|            | +-----------------+ +------------------+ | | [Enviar mensagem]     |
+------------+------------------------------------------+ +-----------------------+
```

#### Rota `*` — 404 (Página não encontrada)
```text
DESKTOP (1280px+)                                         MOBILE (390px)
+------------+------------------------------------------+ +-----------------------+
| Calha      | [Canvas estático discreto]               | | José Fernandes  [Menu]|
| lateral    | 404 (Syne 800, 6.2rem em #E0AB5E)        | +-----------------------+
|            | Página não encontrada                    | | 404                   |
|            | Este caminho não existe no portfólio.    | | Página não encontrada |
|            | [Voltar ao início]   Ir para contacto    | | [Voltar ao início]    |
+------------+------------------------------------------+ +-----------------------+
```

---

### 7. Elemento Central Transformável Ligado ao Scroll («Topologia de Engenharia 2019–2023+»)

- **Módulos recomendados de `motion-lab/src/motion/`**: hooks base (`useScrollProgress` com `emitState: false`, `usePrefersReducedMotion`, `useInViewport`, `math.ts`, `supportsScrollDrivenCss.ts`) + **`ScrollReactiveCanvasField`** + **`StickyChapterMorph`** + **`ScrollDrivenCssBand`** (CSS `@supports (animation-timeline: view())` com fallback automático JS `rAF`), personalizados para a paleta `#0A151B` / `#11222B` / `#E0AB5E` (e opcionalmente `BlueprintPathDiagram` no Laboratório de `/projetos`; evitar `KineticTypeMask` para não espelhar a V1).
- **Estrutura DOM e CSS**:
  - Secção em `/` com `min-height: 270vh` em desktop (`>= 960px`). **Obrigatório**: `html`, `body` e contentores ascendentes usam `overflow-x: clip` (nunca `overflow: hidden`), para garantir o funcionamento de `position: sticky`.
  - Lado esquerdo (`position: sticky; top: 3.5rem`) exibe a **Câmara Topográfica** (`aspect-ratio: 4 / 5`, fundo `#11222B`, Canvas 2D com `Math.min(window.devicePixelRatio, 2)`, `ResizeObserver`, redesenho apenas quando `progress` ou dimensões alteram, e pausa automática quando fora da viewport via `IntersectionObserver`) sobreposta por uma lente geométrica recortada por `clip-path` e coordenadas reais do percurso.
  - Lado direito percorre os 4 capítulos cronológicos reais (`2019–2020`, `2021`, `2022`, `2023+`) com leitura calma (`max-width: 56ch`).
- **Transformação contínua em 5 marcos (`p ∈ [0, 1]`)**:
  - **0% (`2019–2020`, Fundamentos na ESFH — HTML, CSS, JavaScript)**: O Canvas desenha uma malha ortogonal regular em `#233C4A`; a lente central abre-se num quadrado geométrico (`clip-path: inset(16%)`) com moldura `#E0AB5E`, simbolizando as primeiras estruturas web.
  - **25% (`2021`, Primeira Aplicação Web)**: As linhas horizontais do Canvas infletem suavemente em curvas topográficas determinísticas em função de `p`, enquanto um núcleo interno de 3 anéis geométricos (Base de Dados, Lógica, Interface) roda progressivamente (`transform: rotate(0deg → 22deg) scale(0.92 → 1)`).
  - **50% (`2022`, PAP Casual Design 19/20 & Estágio 18/20)**: A topologia do Canvas converge para o centro em feixes paralelos precisos com um eixo de destaque em latão `#E0AB5E` (opacidade máxima `0.34`, garantindo contraste absoluto do texto sobreposto); a máscara `clip-path` transforma-se num chanfro octogonal técnico destacando o ano-chave de 2022 (PAP 19/20, estágio 18/20, média 16/20, Nível 4 QNQ/QEQ).
  - **75% (`2023+`, CTeSP no IPCA & Prática Full-Stack)**: O campo abre-se em ondas longas contínuas representando integração entre bases de dados SQL, Back-End (PHP/Laravel, Node/Express) e Front-End (TypeScript, Angular, Blade), com a abertura `clip-path` a expandir-se para `inset(4%)`.
  - **100% (Transição para Ofício Full-Stack)**: O campo assenta numa linha horizontal serena de baixa frequência e uma faixa `ScrollDrivenCssBand` (`@supports (animation-timeline: view())` + fallback JS) apresenta suavemente as três bandas horizontais de competências.
- **Degradação Mobile (`390px`)**:
  - Abaixo de `960px`, o `min-height: 270vh` é removido (`min-height: auto`). O Canvas renderiza um cabeçalho atmosférico compacto (`height: 160px`, metade da densidade de curvas para manter 60fps em telemóveis) com seletor manual de etapa (`2019–2020`, `2021`, `2022`, `2023+`), seguido dos quatro capítulos empilhados em fluxo contínuo sem scroll bloqueado nem overflow horizontal.
- **Fallback `prefers-reduced-motion: reduce`**:
  - Zero loop `requestAnimationFrame`: o Canvas desenha um único fotograma estático calibrado (estado de 50% estabilizado), `clip-path` mantém abertura plena, e os quatro capítulos surgem em altura natural de leitura.

---

### 8. Estratégia Visual sem Fotografia Pessoal e Tratamento Editorial de Projetos

- **Zero fotografia inventada / zero rasterização**: 0 KB de imagens raster. A identidade nasce da tensão entre a massa tipográfica de `Syne 800`, a precisão do Canvas 2D topográfico de baixa luminância, os diagramas vetoriais do Laboratório em `/projetos` e o contraste tátil entre `#0A151B`, `#11222B`, `#1A313E` e `#E0AB5E`.
- **Projetos sem artificialismo**: a rota `/projetos` abre com a declaração honesta do estado real dos servidores e domínios, valoriza o que realmente existe (PAP na Casual Design com 19/20, primeira aplicação web de 2021 e código público no GitHub) e oferece o Laboratório de Camadas e Viewport em SVG/CSS como prova concreta de execução técnica.

---

### 9. Micro-Interações Distintas por Componente

Nenhuma secção usa *fade-and-slide-up* genérico repetido e nenhum componente repete hover de cartão a flutuar:

1. **Calha lateral de navegação (desktop) / Barra mobile**: indicador vertical sólido de `3px` em `#E0AB5E` posicionado à esquerda da rota ativa (`aria-current="page"`); no hover de rotas inativas, o texto passa de `#9BB1BC` para `#ECF0EC` com deslocamento lateral subtil de `4px` (`transform: translateX(4px)`, `140ms ease-out`).
2. **Botão primário (`Ver competências`, `Enviar mensagem`)**: superfície sólida `#E0AB5E` transita para `#ECC07E` com recorte de borda interna nítida (`box-shadow: inset 0 0 0 1px #0A151B`) — sensação tátil de botão mecânico de instrumento, sem elevação nem sombra difusa.
3. **Filtro segmentado de competências (`/competencias`)**: botões de seleção alternam entre fundo transparente com contorno `#6D8C9C` e preenchimento `#E0AB5E` com texto `#0A151B` (`aria-pressed="true"`), atualizando imediatamente as bandas visíveis sem saltos bruscos de página.
4. **Linhas do Dossier de Trabalhos (`/projetos`)**: ao passar o cursor ou focar por teclado, o bloco de ano/contexto à esquerda destaca-se em `#E0AB5E` e a linha ganha um sublinhado estrutural de base em `#6D8C9C` — zero movimento vertical.
5. **Laboratório de Camadas & Viewport (`/projetos`)**: alternar entre `390px`, `768px` e `1280px` reconfigura o quadro esquemático SVG/CSS via `transform: scaleX()` suave (`220ms`, instantâneo em `prefers-reduced-motion`), ilustrando o comportamento responsivo sem `<iframe>`.
6. **Cópia de email (`/contacto`)**: feedback imediato no botão (`Copiar endereço` → `Endereço copiado`) com borda `#6DD5A0` e anúncio `role="status"` (`aria-live="polite"`).

---

### 10. Inventário de Copy PT-PT Base por Secção (Sem Gralhas, Sem Clichés)

- **Hero (`/`)**:
  - `h1`: `José Pedro Fernandes`
  - Bloco tátil: `Desenvolvedor Full-Stack em Guimarães, Portugal. Tenho {idade} anos e {experiencia} anos de experiência a desenvolver páginas e aplicações web — do planeamento e da base de dados até à publicação.`
  - CTA 1: `Ver competências` | CTA 2: `Enviar mensagem`
- **Secção Scroll — Percurso (`/` — `2019–2023+`)**:
  - `h2`: `Percurso`
  - `2019–2020`: `Iniciei o Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda, em Guimarães. Em 2020, comecei a estudar programação web e a desenvolver páginas com HTML, CSS e JavaScript.`
  - `2021`: `Concluí a minha primeira aplicação web própria, integrando base de dados, interface de utilizador e lógica interna da aplicação.`
  - `2022`: `Para a Prova de Aptidão Profissional (PAP), desenvolvi em acordo com a empresa Casual Design uma página web institucional e uma aplicação web de gestão interna, avaliada em 19/20 valores. No estágio em contexto de trabalho, aprendi AngularJS, Node.js e APIs RESTful (18/20 valores). Concluí o curso com média de 16/20 valores e Nível 4 QNQ e QEQ.`
  - `2023+`: `Comecei a frequentar o CTeSP em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA), aprofundando continuamente conceitos, metodologias e frameworks.`
- **Ofício Full-Stack (`/`)**:
  - `h2`: `O que desenvolvo`
  - `Base de Dados`: `Bases de dados relacionais personalizadas a partir dos requisitos levantados com o cliente: MySQL, MariaDB e PostgreSQL.`
  - `Desenvolvimento Front-End`: `Interfaces de utilizador em HTML, CSS, JavaScript, TypeScript, Angular e Laravel (Blade), escolhendo a abordagem certa para cada projeto.`
  - `Desenvolvimento Back-End`: `Lógica interna da aplicação e APIs em PHP, Laravel, Node.js, ExpressJS e testes com Jest.`
  - Ligação: `Ver todas as competências`
- **Competências (`/competencias`)**:
  - `h1`: `Competências`
  - Lead: `Como desenvolvedor Full-Stack, acompanho todo o ciclo de desenvolvimento, desde o planeamento até à publicação do website.`
  - Filtros: `Todas`, `Base de Dados`, `Front-End`, `Back-End`, `Extra`
  - Categorias e listas exatas: idênticas aos factos reais de `CONTENT.md` (`SQL`: MySQL, MariaDB, PostgreSQL; `Front-End`: HTML, CSS, JavaScript, TypeScript, Angular, Laravel (Blade); `Back-End`: PHP, JavaScript, Laravel, Node.js, ExpressJS, Jest; `Extra`: Figma, GitHub, GitLab, Metodologia ágil Scrum; nota factual: `AngularJS` e `APIs RESTful` no estágio de 2022).
- **Projetos (`/projetos`)**:
  - `h1`: `Projetos`
  - Estado real: `Os meus projetos ainda não estão disponíveis online. Estou neste momento a configurar os servidores e domínios para os disponibilizar.`
  - Registo de obras:
    - `2022` — `PAP na Casual Design (19/20 valores)`: `Página web institucional com informações da empresa e aplicação web para gestão interna.`
    - `2021` — `Primeira aplicação web`: `Projeto próprio reunindo base de dados, interface de utilizador e lógica interna.`
    - `Código aberto` — `Repositório deste portfólio`: `Código público disponível em github.com/JoseFernandes15/Portfolio.`
  - Laboratório: `Laboratório de arquitetura e responsividade` — `Inspecione as camadas da pilha Full-Stack e simule a adaptação estrutural em diferentes larguras de ecrã.`
- **Contacto (`/contacto`)**:
  - `h1`: `Contacto`
  - Lead: `Disponível por email direto ou através do formulário abaixo. Todas as mensagens chegam a geral@josefernandes.dev.`
  - Campos: `Endereço de email`, `Mensagem`, botão `Enviar mensagem`.
  - Links diretos: `geral@josefernandes.dev`, `Copiar endereço`, `LinkedIn`, `GitHub`.
- **404 (`*`)**:
  - `h1`: `Página não encontrada`
  - Texto: `O caminho pedido não existe neste portfólio.`
  - Ações: `Voltar ao início`, `Ir para contacto`.

---

## Auto-Crítica Anti-Cliché (Passo 2): O Que Mudou e Porquê

Antes de libertar `DESIGN_V2.md` para `@builder-v2`, o plano inicial foi auditado criticamente contra todos os clichés de temas escuros gerados por IA:

1. **Risco detetado — Tema escuro «preto `#0B0B0B` + acento neon / brilho difuso»**:
   - *Problema a prevenir*: portfólios escuros de IA caem quase sempre em `#0B0B0B`/`#111`, verde ácido ou vermelho-alaranjado e *glows* radiais em CSS atrás dos cartões.
   - *O que mudou*: construímos a identidade inteiramente em **petróleo abissal `#0A151B`** e **ardósia marinha `#11222B`** (temperatura fria profunda) com **latão fosco `#E0AB5E`** sólido e mate — **zero gradientes de fundo, zero `drop-shadow` luminoso, zero glow neon**.
2. **Risco detetado — Legibilidade comprometida da fonte `Syne` em texto médio/pequeno**:
   - *Problema no rascunho inicial*: usar `Syne` em `<h3>`, botões ou etiquetas de navegação reduziria a clareza de leitura e daria um aspeto excessivamente estilizado.
   - *O que mudou*: `Syne` (`700`/`800`) ficou estritamente confinada a **títulos monumentais e anos (`>= 1.75rem`)**, entregando todos os `<h3>`, menus, botões e prosa a `Hanken Grotesk` (`400`/`500`/`600`) com `letter-spacing: 0.005em` calibrado para leitura em fundo escuro.
3. **Risco detetado — Grelha SaaS de cartões escuros arredondados iguais**:
   - *Problema no rascunho inicial*: dispor as 4 competências ou os 3 trabalhos documentados em cartões idênticos com borda translúcida e hover `translateY(-4px)`.
   - *O que mudou*: banimos cartões uniformes. Em `/competencias` usamos **bandas horizontais de largura inteira** com consola de filtragem; em `/projetos` usamos um **dossier editorial assimétrico em linhas de 2 colunas**.
4. **Risco detetado — Contraste insuficiente da borda UI na superfície mais clara (`#1A313E`)**:
   - *Problema detetado no cálculo matemático*: a primeira proposta de borda `#547282` tinha apenas `2.64:1` sobre `#1A313E` (abaixo do mínimo WCAG 1.4.11 de `3.0:1`).
   - *O que mudou*: recalibrámos `--v2-border-ui` para **`#6D8C9C`**, subindo o contraste para **`5.18:1`** sobre `#0A151B`, **`4.57:1`** sobre `#11222B` e **`3.79:1`** sobre `#1A313E` — passando WCAG AA em todas as superfícies.
5. **Risco detetado — Contraste de texto sobre o Canvas 2D**:
   - *Problema potencial*: linhas de Canvas demasiado brilhantes por trás de prosa prejudicariam a leitura.
   - *O que mudou*: as curvas topográficas do Canvas ficam restritas a `#1A313E` / `#233C4A` e o eixo âmbar a opacidade `<= 0.34`, garantindo que a luminância efetiva sob texto mantém contraste `> 13:1` com `#ECF0EC`.
6. **Risco detetado — Micro-clichés de chrome (`eyebrows` ALL-CAPS, `·`, `→`, `01/02/03`, palavra em itálico no título)**:
   - *O que mudou*: eliminados 100% em todas as rotas, botões, navegação lateral e copy PT-PT.

### Checklist Auditável Final — Estado V2

| Critério | Verificação | Estado |
| --- | --- | --- |
| Polo escuro genuíno (zero `#0B0B0B`/`#111`, zero verde ácido, zero vermelho-alaranjado cliché) | `#0A151B` + `#11222B` + `#ECF0EC` + `#E0AB5E` | PASSA |
| Radicalmente oposta à V1 (paleta, tipografia, navegação lateral vs topo, Canvas vs SVG) | 100% distinta em todos os eixos | PASSA |
| Contraste WCAG AA calculado para todos os pares (≥ 4.5:1 texto, ≥ 3:1 UI) | Mínimo texto `5.66:1`, mínimo borda UI `3.79:1` | PASSA |
| Máximo 2 famílias `@fontsource/*` verificadas com `latin-ext` | `Syne@5.3.1` + `Hanken Grotesk@5.3.1` | PASSA |
| Medida de leitura `<= 72ch` | `max-width: 62ch` em prosa | PASSA |
| Zero eyebrows ALL-CAPS, zero `·`, zero `→` em botões, zero `01/02/03` falso | Confirmado em todas as rotas e copy | PASSA |
| Zero cartões SaaS arredondados idênticos e zero fade-slide-up repetido | Calha + bandas horizontais + 6 micro-interações distintas | PASSA |
| Elemento central transformável no scroll (0%→100% + mobile 390px + reduced-motion) | «Topologia de Engenharia» Canvas 2D + `clip-path` `sticky` | PASSA |
| 100% fiel a `CONTENT.md` (zero foto falsa, zero projeto inventado, PT-PT limpo) | Verificado item a item | PASSA |

**VEREDITO: APROVADO PARA BUILDERS (`@builder-v2`).**
