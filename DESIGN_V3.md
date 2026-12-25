# DESIGN_V3.md — Identidade V3: «Monografia Penha & Pinho» (Caderno Técnico Duotone)

> Especificação criativa, tipográfica, cromática, espacial, cinética e de engenharia para `versions/v3/` e para os **2 novos protótipos experimentais (#6 e #7)** em `motion-lab/src/motion/`.
> **Polaridade**: **Duotone estrutural equilibrado** — tensão arquitetónica entre **Pinho Atlântico profundo (`#10261F`)** e **Pedra-Sabão mineral fria (`#EDF1EC`)**, pontuada por **Borgonha-Lacre sóbrio (`#8C1D40`)**; radicalmente oposta tanto à V1 (clara alabastro/azul-cobalto, barra superior, `Bricolage` + `IBM Plex`) como à V2 (escura azul-petróleo/âmbar-latão, calha lateral, `Syne` + `Hanken Grotesk`).
> **Referência factual vinculativa**: `CONTENT.md` e `DECISIONS.md` (`## Extensão V3`). Nenhum facto, projeto, fotografia ou métrica pode ser inventado.

---

## PASSO 1 — Plano Completo de Identidade, Arquitetura e Novos Protótipos (#6 e #7)

### 1. Conceito, Ponto de Vista Visual e Assinatura do Hero

#### Conceito e ponto de vista
V3 enraíza-se diretamente na paisagem física de **Guimarães** — a **Serra da Penha** (pinhal profundo sobre granito húmido) cruzada com a disciplina gráfica de uma **monografia técnica de engenharia encadernada**. Em vez de um site uniformemente claro (V1) ou uniformemente escuro (V2), a V3 constrói-se por **contraste duotone de dois polos equivalentes**: folhas de leitura em pedra-sabão fria (`#EDF1EC` / `#F8FAF7`) em diálogo direto com blocos estruturais densos em pinho atlântico (`#10261F`).

A tipografia junta uma **slab-serif contemporânea desenhada para ecrã (`Bitter`)** — robusta, geométrica e de baixo contraste, típica de manuais de engenharia e ensaios técnicos, completamente distinta das serifas de alto contraste de moda — com uma **neo-grotesca limpa (`Instrument Sans`)**.

#### Assinatura do Hero («Díptico Duotone 50/50»)
Zero caixas genéricas de estatísticas, zero ilustrações IA, zero gradientes ou halos decorativos.
- **Cabeçalho corrido discreto (não fixo, topo da página)**: assinatura simples à esquerda (`José Pedro Fernandes`) e contexto geográfico à direita (`Guimarães, Portugal`) — sem barra de navegação no topo, libertando toda a abertura visual para o díptico.
- **Palco Hero dividido em duas metades estruturais (desktop `>= 960px`, `50% / 50%`)**:
  - **Metade esquerda — Pinho Atlântico (`#10261F`)**: nome monumental em `Bitter 700` (`clamp(2.65rem, 5.4vw, 4.75rem)`, `line-height: 0.98`, `#F8FAF7`), seguido de prosa direta em `Instrument Sans 400` (`#B5C9BF`, `max-width: 46ch`) integrando dinamicamente a idade (`2004-09-15`) e os anos de experiência (`2022-04-01`) calculados no cliente em `Europe/Lisbon`. Ações sem setas decorativas: botão primário claro em `#F8FAF7` com tinta `#10261F` (`15.17:1` — `Explorar competências`) e ligação secundária sublinhada em `#F2B8C6` (`Entrar em contacto`).
  - **Metade direita — Pedra-Sabão Clara (`#EDF1EC`)**: **Prancha Vetorial de Alçado Full-Stack** em SVG inline preciso (`1.5px` em `#10261F` com linhas de cota em `#8C1D40`), mostrando o corte transversal dos três estratos técnicos reais (`Base de Dados SQL`, `Lógica Back-End`, `Interface Front-End`) sobre uma grelha ortogonal subtil, rematado na base por uma legenda factual alinhada à esquerda (Formação atual: `CTeSP em Desenvolvimento Web e Multimédia, IPCA`; Qualificação: `Nível 4 QNQ/QEQ`).
- **Em mobile (`390px`) e tablet retrato (`768px`)**: o díptico empilha-se de forma limpa — bloco Pinho primeiro (texto + 2 CTAs `>= 44×44px` totalmente visíveis acima da dobra sem cortes), seguido do bloco Pedra-Sabão com a Prancha SVG compacta (`height: 200px`).

---

### 2. Sistema de Tokens Cromáticos e Auditoria Real WCAG AA / AAA

#### Paleta base (6 cores hex nomeadas)
| Token CSS | Nome | Hex | Papel no sistema |
| --- | --- | --- | --- |
| `--v3-bg` | Pedra-Sabão Clara | `#EDF1EC` | Fundo principal mineral frio com ligeiro matiz sálvia (RGB `237,241,236` — zero creme quente `#F4F1EA`) |
| `--v3-surface` | Papel Cal-Mineral | `#F8FAF7` | Planos elevados de leitura, formulários e tinta clara sobre Pinho |
| `--v3-surface-recessed` | Granito-Sálvia | `#DDE5DC` | Faixas secundárias rebaixadas, áreas técnicas e fundo de campos |
| `--v3-pine` | Pinho Atlântico | `#10261F` | Massa estrutural escura (hero esquerdo, dock inferior, cortina duotone, rodapé) e tinta principal sobre claro |
| `--v3-ink-muted` | Musgo-Ardósia | `#3F554B` | Prosa secundária e metadados sobre superfícies claras |
| `--v3-accent` | Borgonha-Lacre | `#8C1D40` | Acento editorial contido sobre superfícies claras (matiz `341°`, zero terracota `#D97757`, zero vermelhão) |

#### Derivados funcionais (superfície Pinho, bordas UI e feedback)
| Token CSS | Nome | Hex | Papel |
| --- | --- | --- | --- |
| `--v3-pine-alt` | Pinho Elevado | `#19362C` | Hover e sub-painéis dentro de superfícies Pinho |
| `--v3-pine-muted` | Névoa de Pinho | `#B5C9BF` | Prosa secundária e rótulos sobre `#10261F` / `#19362C` |
| `--v3-accent-hover` | Borgonha Profundo | `#6D1531` | Hover/active em controlos Borgonha sobre claro |
| `--v3-accent-on-pine` | Quartzo-Rosa Mineral | `#F2B8C6` | Acento de alta legibilidade, links e foco sobre `#10261F` |
| `--v3-border-light` | Junta de Sálvia | `#5E7469` | Bordas de controlos UI (`<input>`, botões) sobre fundos claros |
| `--v3-border-pine` | Junta de Pinho | `#6D9183` | Bordas de controlos UI e moldura do Dock sobre `#10261F` / `#19362C` |
| `--v3-error-light` / `--v3-error-pine` | Alerta Carmim / Coral Claro | `#A31C30` / `#F7A1AC` | Erros de validação em fundos claros e escuros |
| `--v3-success-light` / `--v3-success-pine` | Pinho Vivo / Menta Mineral | `#165E3F` / `#7ED9AE` | Confirmação de envio e cópia de email |

#### Matriz de Contraste WCAG 2.1 (cálculo real verificado por luminância relativa)
| Elemento / Texto (Foreground) | Fundo (Background) | Rácio real | Norma WCAG 2.1 |
| --- | --- | --- | --- |
| `#10261F` (Pinho Atlântico) | `#EDF1EC` (Pedra-Sabão Clara) | **13.94 : 1** | AAA (≥ 7:1) |
| `#3F554B` (Musgo-Ardósia) | `#EDF1EC` (Pedra-Sabão Clara) | **7.04 : 1** | AAA (≥ 7:1) |
| `#8C1D40` (Borgonha-Lacre) | `#EDF1EC` (Pedra-Sabão Clara) | **7.78 : 1** | AAA (≥ 7:1) |
| `#6D1531` (Borgonha Profundo) | `#EDF1EC` (Pedra-Sabão Clara) | **10.21 : 1** | AAA (≥ 7:1) |
| `#5E7469` (Junta de Sálvia — borda UI) | `#EDF1EC` (Pedra-Sabão Clara) | **4.40 : 1** | AA UI (≥ 3:1) |
| `#A31C30` (Alerta Carmim) | `#EDF1EC` (Pedra-Sabão Clara) | **6.65 : 1** | AA (≥ 4.5:1) |
| `#165E3F` (Pinho Vivo) | `#EDF1EC` (Pedra-Sabão Clara) | **6.80 : 1** | AA (≥ 4.5:1) |
| `#10261F` (Pinho Atlântico) | `#F8FAF7` (Papel Cal-Mineral) | **15.17 : 1** | AAA (≥ 7:1) |
| `#3F554B` (Musgo-Ardósia) | `#F8FAF7` (Papel Cal-Mineral) | **7.66 : 1** | AAA (≥ 7:1) |
| `#8C1D40` (Borgonha-Lacre) | `#F8FAF7` (Papel Cal-Mineral) | **8.46 : 1** | AAA (≥ 7:1) |
| `#5E7469` (Junta de Sálvia — borda UI) | `#F8FAF7` (Papel Cal-Mineral) | **4.79 : 1** | AA (≥ 4.5:1) |
| `#10261F` (Pinho Atlântico) | `#DDE5DC` (Granito-Sálvia) | **12.37 : 1** | AAA (≥ 7:1) |
| `#3F554B` (Musgo-Ardósia) | `#DDE5DC` (Granito-Sálvia) | **6.25 : 1** | AA (≥ 4.5:1) |
| `#8C1D40` (Borgonha-Lacre) | `#DDE5DC` (Granito-Sálvia) | **6.90 : 1** | AA (≥ 4.5:1) |
| `#5E7469` (Junta de Sálvia — borda UI) | `#DDE5DC` (Granito-Sálvia) | **3.91 : 1** | AA UI (≥ 3:1) |
| `#F8FAF7` (Papel Cal-Mineral) | `#10261F` (Pinho Atlântico) | **15.17 : 1** | AAA (≥ 7:1) |
| `#B5C9BF` (Névoa de Pinho) | `#10261F` (Pinho Atlântico) | **9.15 : 1** | AAA (≥ 7:1) |
| `#F2B8C6` (Quartzo-Rosa Mineral) | `#10261F` (Pinho Atlântico) | **9.44 : 1** | AAA (≥ 7:1) |
| `#6D9183` (Junta de Pinho — borda UI) | `#10261F` (Pinho Atlântico) | **4.57 : 1** | AA (≥ 4.5:1) |
| `#F7A1AC` / `#7ED9AE` (Feedback Pinho) | `#10261F` (Pinho Atlântico) | **8.07 / 9.42 : 1** | AAA (≥ 7:1) |
| `#F8FAF7` (Papel Cal-Mineral) | `#19362C` (Pinho Elevado) | **12.46 : 1** | AAA (≥ 7:1) |
| `#B5C9BF` (Névoa de Pinho) | `#19362C` (Pinho Elevado) | **7.52 : 1** | AAA (≥ 7:1) |
| `#6D9183` (Junta de Pinho — borda UI) | `#19362C` (Pinho Elevado) | **3.75 : 1** | AA UI (≥ 3:1) |
| `#F8FAF7` (Texto CTA claro) | `#8C1D40` (Borgonha-Lacre) | **8.46 : 1** | AAA (≥ 7:1) |
| `#10261F` (Texto CTA escuro) | `#F8FAF7` (Papel Cal-Mineral) | **15.17 : 1** | AAA (≥ 7:1) |

Todos os pares de texto atingem **>= 6.25:1** e todas as bordas UI atingem **>= 3.75:1** nos dois polos (claro e pinho).

---

### 3. Tipografia (2 Famílias `@fontsource/*` Verificadas e Exclusivas da V3)

Totalmente distintas da V1 (`Bricolage Grotesque` + `IBM Plex Sans`) e da V2 (`Syne` + `Hanken Grotesk`), verificadas via `npm view` e inspeção direta dos tarballs npm (`U+0000-00FF` PT-PT + `latin-ext` com `unicode-range`):

1. **Display e Títulos Técnicos (`--v3-font-display`)**:
   - Pacote: **`@fontsource/bitter`** (`v5.3.1`, Huerta Tipográfica)
   - Imports obrigatórios (preservando `unicode-range`):
     - `import "@fontsource/bitter/600.css";`
     - `import "@fontsource/bitter/700.css";`
   - Peso real `.woff2` `latin`: `~18,6 KB` por peso.
   - Preload crítico em `dist/index.html`: **`bitter-latin-700-normal.woff2`**.
   - Stack CSS: `'Bitter', Georgia, serif`
   - Caráter: slab-serif contemporânea de baixo contraste concebida especificamente para leitura digital — firme, estrutural e editorial-técnica, sem qualquer parentesco com serifas finas de moda.

2. **Corpo, Navegação no Dock e UI (`--v3-font-body`)**:
   - Pacote: **`@fontsource/instrument-sans`** (`v5.3.1`)
   - Imports obrigatórios (preservando `unicode-range`):
     - `import "@fontsource/instrument-sans/400.css";`
     - `import "@fontsource/instrument-sans/500.css";`
     - `import "@fontsource/instrument-sans/600.css";`
   - Peso real `.woff2` `latin`: `~16,9–17,4 KB` por peso (total `4` pesos críticos ~`70 KB <= 90 KB`).
   - Preload crítico em `dist/index.html`: **`instrument-sans-latin-400-normal.woff2`**.
   - Stack CSS: `'Instrument Sans', system-ui, -apple-system, sans-serif`
   - Caráter: neo-grotesca equilibrada com excelente economia horizontal (fundamental para encaixar confortavelmente os 4 destinos PT-PT do Dock inferior em `390px` com alvos `>= 44×44px`) e `font-variant-numeric: tabular-nums` em anos e classificações.

#### Escala Tipográfica Fluida (`clamp()`) e Medida de Leitura
| Papel | Família & Peso | Tamanho fluido (`clamp`) | Line-height | Tracking | Medida máxima |
| --- | --- | --- | --- | --- | --- |
| Display Hero (`h1` em `/`) | Bitter 700 | `clamp(2.65rem, 5.4vw, 4.75rem)` | `0.98` | `-0.025em` | `14ch` |
| Título de página (`h1` interno) | Bitter 700 | `clamp(2.1rem, 4.1vw, 3.35rem)` | `1.06` | `-0.02em` | `22ch` |
| Título de secção (`h2`) | Bitter 600 | `clamp(1.6rem, 2.7vw, 2.25rem)` | `1.14` | `-0.015em` | `30ch` |
| Subtítulo (`h3`) | Bitter 600 | `clamp(1.18rem, 1.4vw, 1.4rem)` | `1.24` | `-0.01em` | `38ch` |
| Parágrafo de destaque (`lead`) | Instrument Sans 400 | `clamp(1.1rem, 1.04rem + 0.3vw, 1.22rem)` | `1.58` | `0` | `52ch` |
| Corpo corrido (`body`) | Instrument Sans 400 | `clamp(1rem, 0.96rem + 0.16vw, 1.0625rem)` | `1.62` | `0` | **`62ch`** (`<= 72ch`) |
| Navegação Dock & UI | Instrument Sans 500 | `clamp(0.875rem, 0.84rem + 0.15vw, 0.9375rem)` | `1.2` | `0` | — |

---

### 4. Estratégia de Styling e Navegação Distinta («Dock de Índice Inferior»)

- **Arquitetura CSS**: `src/styles/tokens.css` (`:root` exclusivamente `--v3-*`) + `src/styles/global.css` com `@layer reset, tokens, base, layout, components, utilities` + **CSS Modules (`*.module.css`)** isolados. `html` e `body` usam obrigatoriamente **`overflow-x: clip`** (nunca `overflow: hidden`) para preservar `position: sticky`.
- **Arquitetura de navegação inédita (nem barra superior de V1 nem calha lateral de V2)**:
  - **Cabeçalho corrido leve no topo** (`height: 56px`, estático, não fixo): apenas a marca textual `José Pedro Fernandes` (link `min-height: 44px` para `/`) à esquerda e `Guimarães, Portugal` à direita.
  - **Dock de Índice Inferior Persistente (`position: fixed; bottom: max(0.75rem, env(safe-area-inset-bottom)); left: 50%; transform: translateX(-50%)`)**:
    - Superfície sólida fosca em Pinho Atlântico **`#10261F`** com moldura nítida `1px solid #6D9183` e `border-radius: 2px` — **ZERO glassmorphism, ZERO `backdrop-filter`, ZERO sombras difusas flutuantes, ZERO ícones decorativos**.
    - Contém os 4 destinos de rota em linha horizontal (`Início`, `Competências`, `Projetos`, `Contacto`), cada um com **`min-height: 44px; min-width: 44px`** em desktop, tablet e mobile `390px` (largura máxima `min(34rem, calc(100vw - 1rem))`, padding compacto calibrado para caber confortavelmente em `374px` internos sem menu hambúrguer!).
    - Rota ativa marcada por inversão nítida: fundo `#F8FAF7`, texto `#10261F` (`15.17:1`), `aria-current="page"` e filete inferior interno de `2px` em Borgonha-Lacre `#8C1D40`.
    - **Reserva obrigatória no rodapé (`<footer>`)**: `padding-bottom: calc(5.75rem + env(safe-area-inset-bottom))` para que o Dock nunca sobreponha links do rodapé nem o fim do conteúdo em qualquer largura (`1440/1280/768/390`).
  - **Ordem acessível no DOM**: Skip link (`Saltar para o conteúdo principal`) em 1.º lugar no `Tab` → `<header>` corrido → `<main tabIndex={-1}>` → `<footer>` → `<nav aria-label="Navegação principal">` (Dock inferior) ou `<nav>` acessível logo após skip link mantendo `position: fixed; bottom` visualmente sem quebrar a ordem de leitura. *(Recomendação ergonómica para teclado: colocar o `<nav>` do Dock logo a seguir ao `<header>` no DOM para que o utilizador de teclado chegue à navegação antes do rodapé, posicionando-o no fundo via `position: fixed`!)*
- **Transição discreta de rota**: wrapper `key={pathname}` em `<main>` com animação CSS de `160ms` (`opacity: 0.94 → 1` + `translateY(4px → 0)`), desativada integralmente (`animation: none`) em `@media (prefers-reduced-motion: reduce)`.
- **Política de alvos táteis `>= 44×44px` desde o Dia 1**: todos os botões, links do Dock, links do rodapé, seletores de ano/camada, botões do formulário e links de contacto aplicam `min-height: 44px; min-width: 44px` em `390×844`.

---

### 5. Mapa de 4 Rotas React + Rota `*` (404)

1. **`/` — Início e Monografia**:
   - Díptico Hero Duotone 50/50 (`#10261F` esquerda / `#EDF1EC` direita).
   - **Protótipo #6 — `HorizontalEditorialTrack` («Fólio Cronológico 2019–2023+»)**: pista `sticky` que traduz scroll vertical em deslocamento horizontal GPU das 5 pranchas cronológicas reais (`2019`, `2020`, `2021`, `2022`, `2023+`).
   - **Protótipo #7 — `SplitDepthCurtain` («Do Servidor à Interface»)**: cortina duotone positivo/negativo controlada pelo scroll que revela o esquema técnico Full-Stack da fundação SQL até à interface publicada.
   - Índice de acesso rápido às 3 áreas centrais (ligadas a `/competencias#...`) + encerramento em Pinho para `/projetos` e `/contacto`.
2. **`/competencias` — Competências**:
   - Folha aberta em caderno de duas colunas assimétricas: índice lateral estático/superior de âncoras (`Base de Dados`, `Front-End`, `Back-End`, `Extra`, `min-height: 44px`) + **4 pranchas técnicas de especificação** alternando `#F8FAF7` e `#EDF1EC` (e banda final `#DDE5DC` com a nota factual do estágio de 2022: `AngularJS` e `APIs RESTful`), estritamente fiéis a `CONTENT.md` (zero React/Vite/Tailwind/Docker listados como competências pessoais!).
3. **`/projetos` — Projetos e Prancha Técnica**:
   - Declaração honesta em faixa Pinho `#10261F` com moldura `#6D9183` (servidores e domínios em configuração).
   - **Inventário de Trabalhos Documentados** em tabela-caderno de 2 colunas: **PAP Casual Design (2022, 19/20)**, **Primeira aplicação web (2021)** e **Código-fonte deste Portfólio no GitHub**.
   - **Instância Interativa do Protótipo #7 (`SplitDepthCurtain` em modo explorador manual)**: permite ao visitante deslizar ou alternar (`Base de Dados`, `Ligação Full-Stack`, `Interface`) e comparar a leitura estrutural em `390px`, `768px` e `1280px` sem `<iframe>`.
4. **`/contacto` — Contacto**:
   - Díptico assimétrico: coluna esquerda em Pinho `#10261F` com `geral@josefernandes.dev` (`Copiar endereço` + `Abrir email`, alvos `>= 44×44px`), LinkedIn (`jos%C3%A9-pedro-fernandes`), GitHub (`Portfolio`) e localização (`Guimarães, Portugal`); coluna direita em `#F8FAF7` com o formulário validado (`POST /api/contact` + fallback estático `mailto:` transparente + **foco automático no 1.º campo inválido**).
5. **`*` — 404 (Página não encontrada)**:
   - Díptico compacto (`flex: 1`) com `404` em `Bitter 700` Borgonha `#8C1D40`, mensagem objetiva em PT-PT e 3 ações diretas (`Voltar à página inicial`, `Ver competências`, `Ir para contacto`), `<meta name="robots" content="noindex">`.

---

### 6. Wireframes ASCII por Rota (Desktop 1280px+ e Mobile 390px)

#### Rota `/` — Início e Monografia
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| José Pedro Fernandes            Guimarães, Portugal |  | José Pedro Fernandes  |
+-------------------------+---------------------------+  +-----------------------+
| [PINHO #10261F]         | [PEDRA-SABÃO #EDF1EC]     |  | [PINHO #10261F]       |
|                         |                           |  | José Pedro            |
| José Pedro              |   +-------------------+   |  | Fernandes             |
| Fernandes               |   | Alçado Full-Stack |   |  | Desenvolvedor Full-   |
|                         |   | SVG inline 1.5px  |   |  | Stack em Guimarães,   |
| Desenvolvedor Full-     |   | DB / Back / Front |   |  | 22 anos, 4 anos exp...|
| Stack em Guimarães,     |   +-------------------+   |  | [Explorar competênc.] |
| 22 anos, 4 anos exp...  |                           |  | Entrar em contacto    |
|                         | CTeSP IPCA · Nível 4 QNQ* |  +-----------------------+
| [Explorar competências] | (*2 linhas, zero ponto ·) |  | [PEDRA-SABÃO #EDF1EC] |
| Entrar em contacto      |                           |  | [Alçado SVG 200px]    |
+-------------------------+---------------------------+  +-----------------------+
| [#6 HorizontalEditorialTrack — Sticky 260vh]        |  | Percurso 2019–2023+   |
| Percurso 2019–2023+                 [===-------]    |  | [2019][2020][2021]    |
| +----------+ +----------+ +----------+ +----------+ |  | [2022][2023+] (>=44px)|
| | 2019     | | 2020     | | 2021     | | 2022     | |  | Prancha selecionada / |
| | ESFH...  | | HTML/CSS | | 1.ª app  | | PAP 19/20| |  | pilha vertical limpa  |
| +----------+ +----------+ +----------+ +----------+ |  +-----------------------+
+-----------------------------------------------------+  | [#7 SplitDepthCurtain]|
| [#7 SplitDepthCurtain — Duotone Positivo/Negativo]  |  | [BD] [Ligação] [UI]   |
| [PINHO NEGATIVO]   |   [PEDRA POSITIVO]             |  | Esquema duotone 260px |
|  SVG Invertido  <==|==>  SVG Positivo               |  +-----------------------+
|                    |   [25%] [50%] [75%]            |  | Disciplinas (3 linhas)|
+-----------------------------------------------------+  +-----------------------+
| Rodapé em Pinho #10261F (com padding-bottom 6rem)   |  | Rodapé (+ padding)    |
+-----------------------------------------------------+  +-----------------------+
        +-------------------------------------+          +-----------------------+
        | [Início] Competências Projetos Cont.| (Dock)   |[Início][Comp][Proj][C]|
        +-------------------------------------+          +-----------------------+
```

#### Rota `/competencias` — Competências
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| José Pedro Fernandes            Guimarães, Portugal |  | José Pedro Fernandes  |
+-----------------------------------------------------+  +-----------------------+
| Competências técnicas                               |  | Competências técnicas |
| [Base de Dados] [Front-End] [Back-End] [Extra]      |  | [Base Dados][Front]   |
+----------------+------------------------------------+  | [Back-End]  [Extra]   |
| Base de Dados  | Descrição PT-PT corrigida          |  +-----------------------+
| (#F8FAF7)      | SQL: MySQL, MariaDB, PostgreSQL    |  | Base de Dados         |
+----------------+------------------------------------+  | SQL: MySQL, MariaDB...|
| Front-End      | Descrição PT-PT corrigida          |  +-----------------------+
| (#EDF1EC)      | Linguagens: HTML, CSS, JS, TS      |  | Front-End             |
|                | Frameworks: Angular, Laravel Blade |  | Linguagens / Framew.  |
+----------------+------------------------------------+  +-----------------------+
| Back-End       | Descrição PT-PT corrigida          |  | Back-End              |
| (#F8FAF7)      | Linguagens: PHP, JavaScript        |  | Linguagens / Framew.  |
|                | Frameworks: Laravel, Node, Exp,Jest|  +-----------------------+
+----------------+------------------------------------+  | Extra + Nota estágio  |
| Extra (#DDE5DC)| Figma, GitHub, GitLab, Scrum       |  +-----------------------+
| Nota estágio 22| AngularJS e APIs RESTful (18/20)   |  | Rodapé (+ padding)    |
+----------------+------------------------------------+  |[Início][Comp][Proj][C]|
        [Dock Inferior Fixo #10261F]                     +-----------------------+
```

#### Rota `/projetos` — Projetos e Prancha Técnica
```text
DESKTOP (1280px+)                                        MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| José Pedro Fernandes            Guimarães, Portugal |  | José Pedro Fernandes  |
+-----------------------------------------------------+  +-----------------------+
| [PINHO #10261F] Estado atual de publicação          |  | Projetos              |
| Os meus projetos ainda não estão disponíveis online.|  | [Bloco Pinho estado]  |
| Estou a configurar os servidores e domínios...      |  +-----------------------+
+-----------------------------------------------------+  | Obras documentadas    |
| Registo de obras documentadas                       |  | 2022 - PAP Casual     |
| 2022   | PAP — Casual Design (19/20 valores)        |  | Design (19/20)        |
| 2021   | Primeira aplicação web                     |  | 2021 - 1.ª app web    |
| Atual  | Código-fonte deste portfólio (GitHub)      |  | Repositório GitHub    |
+-----------------------------------------------------+  +-----------------------+
| Explorador Duotone (#7 SplitDepthCurtain manual)    |  | Explorador Duotone    |
| [Base de Dados] [Ligação Full-Stack] [Interface]    |  | [BD] [Ligação] [UI]   |
| [390px] [768px] [1280px]                            |  | [390] [768] [1280]    |
| +-------------------------------------------------+ |  | [Prancha 260px]       |
| | Prancha SVG Positivo/Negativo + notas técnicas  | |  +-----------------------+
| +-------------------------------------------------+ |  | Rodapé (+ padding)    |
        [Dock Inferior Fixo #10261F]                     |[Início][Comp][Proj][C]|
```

#### Rota `/contacto` e Rota `*` (404)
```text
/contacto DESKTOP (1280px+)                              /contacto MOBILE (390px)
+-----------------------+-----------------------------+  +-----------------------+
| [PINHO #10261F]       | [PAPEL #F8FAF7]             |  | [PINHO #10261F]       |
| Canais diretos        | Enviar mensagem             |  | geral@josefernandes.. |
| geral@josefernandes.. | Endereço de email           |  | [Copiar] [Abrir email]|
| [Copiar] [Abrir email]| [_________________________] |  | LinkedIn / GitHub     |
| LinkedIn              | Mensagem (0 / 2000)         |  +-----------------------+
| GitHub (Portfolio)    | [_________________________] |  | [PAPEL #F8FAF7]       |
| Guimarães, Portugal   | [Enviar mensagem] (#8C1D40) |  | Formulário validado   |
+-----------------------+-----------------------------+  | [Enviar mensagem]     |
        [Dock Inferior Fixo #10261F]                     |[Início][Comp][Proj][C]|

* (404) DESKTOP                                          * (404) MOBILE (390px)
+-----------------------------------------------------+  +-----------------------+
| 404 (Bitter 700, #8C1D40)                           |  | 404                   |
| Página não encontrada                               |  | Página não encontrada |
| O caminho pedido não existe neste portfólio.        |  | [Voltar ao início]    |
| [Voltar à página inicial]  Competências  Contacto   |  | [Competências][Cont.] |
+-----------------------------------------------------+  |[Início][Comp][Proj][C]|
```

---

### 7. Especificação dos 2 Novos Protótipos Experimentais (`#6` e `#7`) para `@motion-lab`

Ambos os módulos devem ser criados por `@motion-lab` em **`motion-lab/src/motion/`** como unidades **100% autocontidas e copiáveis** (usando apenas `react` e os hooks base de `motion-lab/src/motion/`: `useScrollProgress`, `usePrefersReducedMotion`, `useInViewport`, `math.ts`), testados na sandbox (`motion-lab/src/App.tsx`), medidos em bytes raw/gzip e documentados em `MOTION_NOTES.md`, para posterior cópia direta para `versions/v3/src/motion/`.

#### 7.1 Protótipo #6 — `HorizontalEditorialTrack` (`HorizontalEditorialTrack.tsx` + `HorizontalEditorialTrack.css`)
- **Papel em V3**: Elemento central de percurso em `/` — **«Fólio Cronológico 2019–2023+»**.
- **Mecânica de scroll (`p ∈ [0, 1]`)**:
  - Contentor exterior com `min-height: 260vh` em desktop (`>= 900px`) e palco interior `position: sticky; top: 2rem` contendo uma janela recortada `.het-viewport { overflow: hidden; width: 100%; }` (enquanto `html`/`body`/ancestrais usam `overflow-x: clip`).
  - `ResizeObserver` calcula dinamicamente a distância real de deslocamento horizontal: `maxShift = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth)`.
  - `useScrollProgress(sectionRef, { mode: "sticky", emitState: false, onProgress })` escreve `--het-shift` (`px`) e `--het-p` (`0..1`) diretamente via CSSOM no rAF — zero re-renders React a 60Hz (apenas atualiza o índice do marco ativo `0..4` quando cruza limiar).
  - A faixa de 5 pranchas cronológicas (`2019`, `2020`, `2021`, `2022`, `2023+`) desliza horizontalmente por **`transform: translate3d(calc(var(--het-shift) * -1px), 0, 0)`**, acompanhada por uma régua superior de progresso contínuo (`transform: scaleX(var(--het-p))`).
- **Evolução 0% → 100%**:
  - `0%`: Prancha `2019` (Escola Secundária Francisco de Holanda) encaixada na margem esquerda; barra de progresso a `0%`.
  - `25%`: Prancha `2020` (HTML, CSS e JavaScript) centrada no foco com contorno ativo.
  - `50%`: Prancha `2021` (Primeira aplicação web: BD + interface + lógica) no eixo central.
  - `75%`: Prancha `2022` (PAP Casual Design `19/20`, Estágio AngularJS/Node.js/RESTful `18/20`, Média `16/20`, Nível 4 QNQ/QEQ) em destaque principal.
  - `100%`: Prancha `2023+` (CTeSP em Desenvolvimento Web e Multimédia no IPCA) alinhada à direita, régua a `100%`, entregando suavemente o scroll à secção seguinte.
- **Degradação Mobile (`< 900px`, incluindo `390px`)**:
  - Colapsa `min-height: 260vh` para `auto`, remove `position: sticky` e `translate3d`, apresenta uma barra de seleção por ano (`2019`, `2020`, `2021`, `2022`, `2023+`, todos `>= 44×44px`) que destaca e revela a prancha ativa ou mostra as 5 pranchas empilhadas em fluxo vertical — garantindo **`0px` de overflow horizontal**.
- **Fallback `prefers-reduced-motion: reduce`**:
  - Altura `auto`, zero `sticky`, zero listeners de scroll; exibe todas as 5 pranchas em grelha editorial estática limpa (`2 colunas` em desktop, `1 coluna` em mobile).
- **Orçamento alvo**: `<= 4,5 kB` gzip (JS + CSS isolado).

#### 7.2 Protótipo #7 — `SplitDepthCurtain` (`SplitDepthCurtain.tsx` + `SplitDepthCurtain.css`)
- **Papel em V3**: Peça arquitetónica de contraste positivo/negativo em `/` (ligada ao scroll) e modo explorador interativo em `/projetos` (substituindo a ideia de `responsive.php` sem `<iframe>`).
- **Mecânica de scroll & inversão óptica (`p ∈ [0, 1]`)**:
  - Sobrepõe duas camadas exatamente alinhadas do mesmo desenho técnico vetorial Full-Stack (`viewBox="0 0 880 340"`, traço limpo `1.5px`, `pathLength={100}`):
    - **Camada A (Positivo — Pedra-Sabão `#EDF1EC`, traço `#10261F`, destaque `#8C1D40`)**, visível à direita da costura (`clip-path: inset(0 0 0 calc(var(--sdc-split) * 100%))`).
    - **Camada B (Negativo — Pinho Atlântico `#10261F`, traço `#F8FAF7`, destaque `#F2B8C6`)**, visível à esquerda da costura (`clip-path: inset(0 calc((1 - var(--sdc-split)) * 100%) 0 0)`), marcada com `aria-hidden="true"` para que leitores de ecrã não dupliquem rótulos!
  - Uma linha vertical nítida de `2px` (`transform: translate3d(calc(var(--sdc-split) * 100%), 0, 0)`) acompanha a costura central sem provocar reflow.
  - Em modo `scroll` (`/`), `useScrollProgress(ref, { mode: "viewport", emitState: false })` conduz `--sdc-split` suavemente de `0.18` (0%) → `0.38` (25%) → `0.50` (50%) → `0.68` (75%) → `0.82` (100%), acompanhado por um micro-deslocamento oposto (`±8px` em `translate3d`) dos estratos de Dados e Interface.
  - Em modo `interactive` (`/projetos`) ou quando o utilizador ativa um dos **3 botões de preset (`Base de Dados`, `Ligação Full-Stack`, `Interface`, alvos `>= 44×44px`)**, a costura fixa-se no ponto escolhido (`25%`, `50%`, `75%`) com anúncio `aria-live="polite"`.
- **Degradação Mobile (`390px`)**:
  - Altura compacta (`min-height: 240px`), SVG responsivo com `viewBox` preservado, 3 botões de preset em linha com `min-height: 44px` e explicação textual em baixo (`<= 62ch`), `0px` de overflow horizontal.
- **Fallback `prefers-reduced-motion: reduce`**:
  - Desativa listeners de scroll, fixa a costura num corte equilibrado a `50%` (`--sdc-split: 0.50`) e mantém os 3 botões de preset operacionais com transição instantânea (`transition: none`).
- **Orçamento alvo**: `<= 4,0 kB` gzip (JS + CSS isolado).

---

### 8. Estratégia Visual sem Fotografia e Tratamento Honesto de Projetos

- **Zero imagens raster de conteúdo / zero retratos IA**: toda a carga visual advém do contraste duotone `#10261F` / `#EDF1EC`, da força tipográfica de `Bitter 700` e dos desenhos vetoriais técnicos (Prancha Hero e Cortina Duotone `#7`). Os únicos ativos em `public/` são `favicon.svg` e `og-image.png` (1200×630 para Open Graph).
- **Projetos com rigor editorial**: em `/projetos`, a ausência de projetos publicados online surge como nota técnica transparente em bloco Pinho `#10261F`, seguida imediatamente pelo registo factual da PAP na Casual Design (19/20), da primeira aplicação web (2021), do repositório público deste portfólio e do Explorador Duotone interativo.

---

### 9. Micro-Interações Distintas por Componente

Zero *fade-and-slide-up* repetido e zero cartões a subir no hover:
1. **Dock de Índice Inferior**: troca instantânea de plano (`#10261F` → `#19362C` no hover; `#F8FAF7` + filete inferior `#8C1D40` na rota ativa) com `:focus-visible` em `#F2B8C6` (`2px solid`, `outline-offset: 2px`).
2. **Botão primário em fundo claro (`#8C1D40`) / fundo Pinho (`#F8FAF7`)**: ligeiro adensamento de cor (`#6D1531` / `#DDE5DC`) combinado com filete lateral interno de `3px` que surge sem deslocar texto.
3. **Pranchas de Competências (`/competencias`)**: ao focar ou passar o cursor sobre uma prancha, a coluna do nome de domínio recebe um traço superior horizontal de `2px` em `#8C1D40` (`transform: scaleX()` a partir da esquerda).
4. **Fólio Cronológico (`#6 HorizontalEditorialTrack`)**: a prancha ativa sob a janela de leitura intensifica o contorno de `#5E7469` para `#10261F` e o ano em `Bitter 700` alterna para `#8C1D40`.
5. **Cortina Duotone (`#7 SplitDepthCurtain`)**: presets clicáveis reposicionam a linha de inversão positivo/negativo em `240ms cubic-bezier(0.22, 1, 0.36, 1)` (instantâneo em `prefers-reduced-motion`).
6. **Formulário e Cópia de Email (`/contacto`)**: foco automático no 1.º campo inválido ao submeter com erros + botão `Copiar endereço` → `Endereço copiado` com feedback `aria-live="polite"`.

---

### 10. Inventário de Copy PT-PT Base (Sem Gralhas, Sem Clichés)

Mantém 100% da fidelidade factual de `CONTENT.md`, com cadência editorial de monografia técnica:
- **Hero (`/`)**:
  - `h1`: `José Pedro Fernandes`
  - Lead: `Desenvolvedor Full-Stack em Guimarães, Portugal. Com {idade} anos e {experiencia} anos de experiência em desenvolvimento web, acompanho cada projeto desde o planeamento e a base de dados até à publicação.`
  - CTA 1: `Explorar competências` | CTA 2: `Entrar em contacto`
- **Fólio Cronológico (`/` — `#6`)**:
  - `h2`: `Percurso`
  - `2019`: `Início do Curso Técnico de Programação e Gestão de Sistemas Informáticos na Escola Secundária Francisco de Holanda, em Guimarães.`
  - `2020`: `Estudo de programação web e desenvolvimento de páginas com HTML, CSS e JavaScript.`
  - `2021`: `Conclusão da primeira aplicação web própria, integrando base de dados, interface de utilizador e lógica interna.`
  - `2022`: `Prova de Aptidão Profissional (PAP) com a empresa Casual Design — página web institucional e aplicação web de gestão interna (19/20 valores). Estágio em contexto de trabalho com AngularJS, Node.js e APIs RESTful (18/20 valores). Conclusão do curso com média de 16/20 valores e Nível 4 QNQ e QEQ.`
  - `2023+`: `Início do CTeSP em Desenvolvimento Web e Multimédia no Instituto Politécnico do Cávado e do Ave (IPCA), em aprendizagem e prática contínua de conceitos, metodologias e frameworks.`
- **Cortina Duotone (`/` — `#7`)**:
  - `h2`: `Do planeamento até à publicação`
  - Descrição: `Bases de dados relacionais, lógica interna no servidor e interfaces claras para o utilizador — trabalhadas como um único sistema coerente.`
- **Competências (`/competencias`)**: textos PT-PT corrigidos de `CONTENT.md §6.1` e exatamente as 4 categorias reais (`Base de Dados`, `Desenvolvimento Front-End`, `Desenvolvimento Back-End`, `Extra`) + nota do estágio de 2022 (`AngularJS`, `APIs RESTful`).
- **Projetos (`/projetos`)**: `Os meus projetos ainda não estão disponíveis online. Estou neste momento a configurar os servidores e domínios para os disponibilizar.` + registo da PAP Casual Design (2022, 19/20), Primeira aplicação web (2021) e Repositório GitHub `JoseFernandes15/Portfolio`.
- **Contacto (`/contacto`)**: `geral@josefernandes.dev`, `Copiar endereço`, `Abrir email`, LinkedIn, GitHub, formulário com `Endereço de email`, `Mensagem`, `Enviar mensagem`.
- **404 (`*`)**: `Página não encontrada` — `O caminho pedido não existe neste portfólio.`

---

## Auto-Crítica Anti-Cliché (Passo 2): O Que Mudou e Porquê

Antes de libertar `DESIGN_V3.md` para `@motion-lab` e `@builder-v3`, o plano passou por auditoria anti-cliché rigorosa:

1. **Risco detetado — Parecença superficial com «creme quente `#F4F1EA` + serif de alto contraste + terracota `#D97757`»**:
   - *Auditoria crítica*: usar qualquer fonte com serifa sobre fundo claro e acento avermelhado exige prova matemática e estética de separação absoluta face ao cliché mais frequente de IA.
   - *O que mudou*: fixámos o fundo claro em **Pedra-Sabão fria esverdeada `#EDF1EC`** (matiz `108°`, zero amarelo/bege), o acento em **Borgonha-Lacre frio `#8C1D40`** (matiz `341°`, zero laranja/terracota), a tipografia numa **slab-serif técnica de baixo contraste (`Bitter`)** e construímos metade da massa visual em **Pinho Atlântico profundo `#10261F`** (arquitetura duotone 50/50). O resultado não partilha um único eixo com o cliché creme+terracota.
2. **Risco detetado — Dock inferior virar «pílula glassmorphism estilo iOS/macOS»**:
   - *Problema no rascunho inicial*: um dock flutuante translúcido com `backdrop-filter: blur()`, cantos `999px`, ícones e sombra difusa é um tropo gasto de portfólios gerados por IA.
   - *O que mudou*: desenhámos o Dock como um **índice arquitetónico sólido e fosco** (`#10261F`, borda `1px solid #6D9183`, `border-radius: 2px`, zero `backdrop-filter`, zero sombra difusa, zero ícones), apenas tipografia limpa `Instrument Sans 500` com alvos `>= 44×44px` nativos em `390px`.
3. **Risco detetado — Conflito entre `position: fixed` do Dock e o conteúdo do rodapé / `home-390.png`**:
   - *O que mudou*: especificámos reserva explícita `padding-bottom: calc(5.75rem + env(safe-area-inset-bottom))` no `<footer>` e dimensionamento compacto do díptico Hero em `390px` para que o Dock nunca tape texto nem botões.
4. **Risco detetado — Duplicação para leitores de ecrã na Cortina Duotone (`#7`)**:
   - *Problema potencial*: renderizar duas camadas SVG sobrepostas com texto visível duplicaria anúncios em leitores de ecrã.
   - *O que mudou*: a camada negativa (`Pinho`) leva obrigatoriamente `aria-hidden="true"` e o texto explicativo completo vive fora da linha de costura em prosa acessível `<= 62ch`.
5. **Risco detetado — Overflow horizontal no Fólio Cronológico (`#6`)**:
   - *O que mudou*: `overflow: hidden` exclusivamente na janela `.het-viewport` *dentro* do bloco `sticky` (enquanto `html`/`body` mantêm `overflow-x: clip`), cálculo dinâmico via `ResizeObserver` e colapso total para fluxo vertical em `< 900px`.
6. **Risco detetado — Clichés de chrome (`eyebrows` ALL-CAPS, `·`, `→`, `01/02/03`, itálico isolado em título, `monospace` decorativa)**:
   - *O que mudou*: banidos a 100% em todas as rotas, botões, Dock e copy PT-PT.

### Checklist Auditável Final — Estado V3

| Critério | Verificação | Estado |
| --- | --- | --- |
| Radicalmente oposta a V1 (clara cobalto, header topo) e V2 (escura petróleo/âmbar, calha lateral) | Duotone Pinho `#10261F` / Pedra-Sabão `#EDF1EC` / Borgonha `#8C1D40` + Dock inferior | PASSA |
| Zero `#F4F1EA`+serif alto contraste+`#D97757`; zero `#0B0B0B`+verde ácido/vermelhão | Verificado por HSL/RGB e tipo slab técnico `Bitter` | PASSA |
| Contraste WCAG AA/AAA verificado para todos os pares (claro e pinho) | Mínimo texto `6.25:1`, mínimo borda UI `3.75:1` | PASSA |
| Máximo 2 famílias `@fontsource/*` verificadas e exclusivas de V3 (`latin` PT-PT) | `Bitter@5.3.1` + `Instrument Sans@5.3.1` | PASSA |
| Medida de leitura `<= 72ch` e alvos táteis `>= 44×44px` em `390px` desde o Dia 1 | `max-width: 62ch`; todos os controlos `>= 44×44px` | PASSA |
| 2 novos protótipos experimentais (#6 e #7) especificados com mobile e `reduced-motion` | `HorizontalEditorialTrack` + `SplitDepthCurtain` | PASSA |
| Zero eyebrows ALL-CAPS, zero `·`, zero `→`, zero `01/02/03` falso, zero glassmorphism | Confirmado em toda a especificação | PASSA |
| 100% fiel a `CONTENT.md` e padrões de excelência R4/R5 (`manualChunks`, preloads, JSON-LD `@graph`) | Verificado item a item | PASSA |

**VEREDITO: APROVADO PARA BUILDERS (`@motion-lab` protótipos #6–#7 e `@builder-v3`).**
