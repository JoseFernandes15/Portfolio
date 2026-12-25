# REVIEWS.md — Avaliação Gatekeeper e Tickets de Revisão

> **Avaliador:** `@diretor-critico` (Gatekeeper Final)  
> **Repositório:** `JoseFernandes15/Portfolio` (branch `redesign/swarm-v1-v2`)  
> **Âmbito:** `versions/v1/` («Planta & Cantaria»), `versions/v2/` («Estúdio de Precisão Abissal») e `motion-lab/`  
> **Fontes inspecionadas:** `CONTENT.md`, `DESIGN_V1.md`, `DESIGN_V2.md`, `DECISIONS.md`, `MOTION_NOTES.md`, `QA_REPORT.md`, `qa-screenshots/ronda-1/qa-results.json`, código-fonte integral (`versions/v1/`, `versions/v2/`, `motion-lab/`) e inspeção visual direta de todas as 37 capturas PNG em `qa-screenshots/ronda-1/`.

---

## Ronda 1 — Decisão Gatekeeper (`2026-12-25`)

**Veredito Ronda 1:**
- **V1 («Planta & Cantaria»):** **REJEITADA** — Média **6,30 / 10** (11 tickets abertos: 1 Crítica, 3 Alta, 6 Média, 1 Baixa)
- **V2 («Estúdio de Precisão Abissal»):** **REJEITADA** — Média **6,05 / 10** (11 tickets abertos: 2 Crítica, 4 Alta, 4 Média, 1 Baixa)
- **Motion Lab (`motion-lab/`):** **CORREÇÕES OBRIGATÓRIAS** — 3 tickets abertos (2 Média, 1 Baixa)

Ambas as versões têm direções identitárias genuinamente distintas, polaridade oposta real, boa fidelidade global a `CONTENT.md` e builds limpos sem dependências pesadas. Contudo, **nenhuma das duas está em condições de aprovação**: a V1 apresenta defeitos visuais graves nos SVGs e na coreografia `sticky` (colisão de texto, sobreposição fantasma, vazio morto, foco inicial de teclado quebrado), e a V2 falha em produção sob a sua própria CSP (`30` erros de consola por `data:font/*`), abre um vazio preto de ~580 px no `home-1440-75.png` por quebra da pista `sticky`, exibe `"28%"` a `scrollY = 0` em `768px` e tem o Worker `/api/contact` e `sitemap.xml` incompletos.

---

### 1. Tabela de Pontuação Rigorosa — Ronda 1 (Escala 0–10)

| # | Critério de Avaliação | V1 (Claro) | V2 (Escuro) | Notas Críticas Comparadas |
| :--- | :--- | :---: | :---: | :--- |
| 1 | **Originalidade e anti-cliché** | **7,0** | **7,8** | V2 tem silhueta mais autoral (calha lateral + `Syne` + Canvas fosco), mas duplica dados no canto inferior e repete `"Conhecimentos extra"`. V1 evita creme/serifa e cartões SaaS, mas reintroduz mini-eyebrows redundantes em `ScrollDrivenCssBand` e `/projetos`. |
| 2 | **Tipografia e hierarquia** | **6,8** | **6,6** | Acentos PT-PT nítidos em ambas (`José`, `Competências`, `Guimarães`, `Programação`, `Informáticos`, `Portfólio`, `Soluções`). Porém, V1 sofre clipping/colisão tipográfica nos SVGs e contraste `~2,77:1` em capítulos inativos; V2 parte `Front-\nEnd` / `Back-\nEnd` em `Syne 700` e baixa contraste para `~3,84:1` nos capítulos inativos. |
| 3 | **Coreografia de scroll e impacto visual** | **4,5** | **4,8** | Ponto mais fraco em ambas. V1 tem colisão de texto no SVG hero, sopa de camadas fantasma a `25%`, corte sob header + vazio branco a `50%`, e `BlueprintPathDiagram` colado a `100%` antes do scroll. V2 tem vazio preto de ~580 px em `home-1440-75.png`, `"28%"` a `scrollY = 0` em `768px`, anéis quase invisíveis a `25%` e corte de Canvas na rota `404`. |
| 4 | **Consistência entre rotas e micro-interações** | **6,5** | **6,4** | Ambas têm condição de corrida em `ScrollToTop` com rotas `React.lazy` ao navegar para `#hash`. V1 tem desalinhamento dos CTAs finais de `/` e discrepância `(3 colunas)` vs `62/38` na Oficina. V2 dessincroniza filtro/URL com `history.replaceState`, deixa `tabIndex={0}` em `<li>` estáticos e tem fuga de timer/falso positivo na cópia de email. |
| 5 | **Mobile, acessibilidade e higiene React** | **5,8** | **4,4** | V2 sofre penalização severa pelos **30 erros CSP** (`data:font/*` bloqueadas por `font-src 'self'`), `<Suspense fallback={null}>`, `tabIndex={0}` indevido e SVG ilegível a `390px`. V1 falha gravemente no foco inicial de teclado (`ScrollToTop` salta o skip-link e toda a navbar no 1.º `Tab`), falha WCAG AA em capítulos inativos (`opacity: 0.58`), tem ARIA `tablist` incompleto e excede o orçamento WOFF2 (`115,9 KB > 90 KB`). |
| 6 | **Copy PT-PT, fidelidade factual e Cloudflare Workers** | **7,2** | **6,3** | PT-PT natural e limpo em ambas. V1 tem Worker mais sólido (`Allow: POST`, `mailto_fallback` em `502`, 18 testes), mas falta `sitemap.xml`, `og-image.png`, porta `4171` (`4174` colide com V3) e validação `415`. V2 omite `Allow: POST` no `405`, omite `mailto_fallback` em `502`, referencia `sitemap.xml` inexistente no `robots.txt`, omite `twitter:*`, tem `$schema` órfão, poucos testes de Worker e menciona `"autenticação de fluxos"` (não documentado). |
| — | **Média Global Ronda 1** | **6,30** | **6,05** | **Ambas REJEITADAS na Ronda 1.** Meta mínima para aprovação na Ronda 2: `>= 8,5` sem tickets Críticos/Altos abertos. |

---

### 2. Diagnóstico Visual e Técnico Sintético

#### 2.1 V1 — «Planta & Cantaria» (`versions/v1/`)
- **O que funciona bem:** Polaridade clara mineral genuína (`#F2F4F7` / `#FFFFFF` / `#E4E9F0` / `#1446A0`), `0` violações CSP reais, `0` overflow horizontal, `18/18` testes Vitest (incluindo `worker.test.ts`), copy PT-PT fiel e Worker `/api/contact` com `Allow: POST` e fallback coerente.
- **Os 3 defeitos mais graves:**
  1. **`StickyChapterMorph` quebrado visual e funcionalmente (`V1-R1-01`):** em `v1/home-1440-25.png`, rótulos fantasma de lajes futuras sobrepõem-se atrás de `MySQL`/`MariaDB`/`PostgreSQL`, o capítulo centrado (`Base de Dados relacional`) aparece esmaecido (`opacity: 0.58` → contraste `~2,77:1`, reprovado em WCAG AA) enquanto o painel sticky ainda anuncia `"Planeamento e requisitos — 22%"`; em `v1/home-1440-50.png`, `.track` (`250vh`) excede `.columns`/`.chapters` (`220vh`), soltando o painel sticky cedo (cortado sob o cabeçalho) com ~350 px de vazio branco morto.
  2. **Colisão geométrica no Hero SVG e clipping em `/competencias` (`V1-R1-02`, `V1-R1-04`):** em `v1/home-1440-00.png` e `v1/home-768.png`, `"Lógica Back-End"` e `"PHP, Laravel, Node.js, ExpressJS"` atravessam as arestas diagonais da laje inferior e o eixo azul; em `v1/competencias-1440.png`, `"Laravel, Node.js, ExpressJS"` extravasa a caixa central azul de `BlueprintPathDiagram`, que ainda por cima arranca em `"Traçado 100%"` antes de qualquer scroll por bug em `useScrollProgress`.
  3. **Regressão de acessibilidade de teclado na carga inicial (`V1-R1-03`):** `ScrollToTop.tsx` foca `<main>` no primeiro render, fazendo o 1.º `Tab` aterrar em `"Explorar competências"` e saltar completamente o skip-link e toda a navegação do cabeçalho (confirmado em `qa-results.json`).

#### 2.2 V2 — «Estúdio de Precisão Abissal» (`versions/v2/`)
- **O que funciona bem:** Identidade escura autoral sem neon nem glows, `Syne 800` + `Hanken Grotesk` de leitura confortável, calha lateral distinta da V1, `ScrollToTop` com `isFirstRender` correto (1.º `Tab` no skip-link), `profileMetrics.ts` limpo com `Europe/Lisbon` e modo `prefers-reduced-motion` claro (`"Estático"`).
- **Os 3 defeitos mais graves:**
  1. **Quebra crítica de CSP em produção (`V2-R1-01`):** o Vite faz inline de 6 ficheiros `data:font/woff*` (`hanken-grotesk-cyrillic-ext`) em `dist/assets/index-*.css`, gerando **30 erros de consola** (6 por rota) sob o próprio `font-src 'self'` de `public/_headers` e quase estourando o teto CSS gzip de `18 KB` (`17,940 B`).
  2. **Vazio preto de ~580 px em `home-1440-75.png` e bug `"28%"` em `home-768.png` (`V2-R1-02`, `V2-R1-03`):** `.v2-topology` fixa `min-height: 270vh` mas `.v2-topology__layout` termina aos `~1200px`, fazendo o Canvas sticky sair do ecrã e deixando mais de metade da viewport em preto vazio antes de `"O que desenvolvo"`; em `768px`, `useScrollProgress` dispara `onProgress(0.5)` no mount estando `disabled`, saltando para a etapa `2021` (`"28%"`) a `scrollY = 0`.
  3. **Contraste WCAG AA violado, quebra tipográfica em `/competencias` e lacunas de produção (`V2-R1-04`, `V2-R1-05`, `V2-R1-06`):** capítulos inativos a `opacity: 0.62` descem para `~3,84:1`; `Syne 700` parte `Front-\nEnd` e `Back-\nEnd` a meio do hífen; `worker.ts` omite `Allow: POST` no `405` e `mode: "mailto_fallback"` no `502`; `robots.txt` aponta para um `sitemap.xml` inexistente.

---

### 3. Tickets Abertos — V1 (`@builder-v1`) — 11 Tickets

#### `V1-R1-01` — Colisão de camadas fantasma, dessincronização de capítulo, contraste `< 4.5:1` e vazio morto em `StickyChapterMorph`
- **Severidade:** Crítica
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/StickyChapterMorph.tsx` (linhas 100–156, 334–450), `versions/v1/src/motion/StickyChapterMorph.module.css` (linhas 63–120)
- **Problema concreto observado:**
  1. Em `qa-screenshots/ronda-1/v1/home-1440-25.png`, as lajes futuras (`backSlabRef` com `opacity` base `0.08` e `frontSlabRef` com `0.06`) ficam semi-visíveis empilhadas sobre `dbSlabRef`, provocando colisão direta dos textos fantasma (`Interface Front-End`, `PHP, Laravel, Node.js, ExpressJS, Jest`, `Lógica Back-End e APIs`, `Base de Dados`) por trás das caixas `MySQL`/`MariaDB`/`PostgreSQL`.
  2. Em `StickyChapterMorph.module.css:65,90`, `.track` impõe `min-height: 250vh`, mas os 4 `.chapter` (`min-height: 55vh`) somam apenas `220vh`. Como `.stickyCol` só fixa dentro de `.columns`, o painel sticky descola prematuramente (aparece cortado sob o cabeçalho em `v1/home-1440-50.png`) e deixa um vazio branco morto de ~350 px acima de `"Competências"`.
  3. Em `v1/home-1440-25.png`, o capítulo centrado na viewport é `"Base de Dados relacional"`, mas o painel sticky continua em `"Planeamento e requisitos — 22%"` e o capítulo surge esmaecido (`opacity: 0.58`, reduzindo `#465567` sobre `#FFFFFF` para `~2,77:1`, violando WCAG AA `4.5:1`).
- **Critério mensurável de aceitação:**
  - Lajes ainda não ativadas permanecem ocultas (`opacity: 0` até à sua janela de entrada) e, quando todas convergem (`75%–100%`), nenhum `<text>` cruza outro `<text>` ou retângulo de tecnologia.
  - Remover o desajuste entre `.track` e `.columns`/`.chapters`: a altura da pista decorre diretamente das 4 etapas (`columns` ocupa 100% de `.track`), garantindo 0 corte prematuro do painel sticky e margem inferior normal (`<= 120px`) antes de `"Competências"` em `home-1440-25/50/75.png`.
  - Sincronizar `activeIndex` com a posição real dos capítulos (ou recalibrar limiares + altura dos capítulos) para que o capítulo centrado na viewport coincida com o título do painel sticky.
  - Eliminar `opacity: 0.58` no texto dos capítulos inativos (diferenciar o estado ativo pela barra vertical `#1446A0` e cor/peso do título mantendo contraste computado `>= 4.5:1` em todos os capítulos inativos).

#### `V1-R1-02` — Sobreposição de texto sobre arestas do losango no SVG do Hero e desalinhamento em `768px`
- **Severidade:** Alta
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/components/HeroAxonometricSvg.tsx` (linhas 45–124), `versions/v1/src/pages/HomePage.module.css` (linhas 49–53, 109–118)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v1/home-1440-00.png`, `v1/home-1280.png` e `v1/home-768.png`, as etiquetas `<text x="64" y="294">Lógica Back-End</text>` e `<text x="356" y="294">PHP, Laravel, Node.js, ExpressJS</text>` estão posicionadas em `y="294"`, cruzando diretamente as arestas superiores do losango inferior (`y = 272..324`) e o eixo vertical central em cobalto (`x = 210`). Adicionalmente, em `v1/home-768.png`, `.heroDiagram` usa `justify-self: start; max-width: 24rem`, deixando toda a metade direita do ecrã tablet vazia.
- **Critério mensurável de aceitação:**
  - Reposicionar a geometria/legendas do `HeroAxonometricSvg` (por exemplo, aumentando o espaçamento vertical do `viewBox` ou usando coluna lateral de legendas com linhas de chamada horizontais) com folga mínima `>= 10px` entre qualquer `<text>` e qualquer `<path>`/`<line>`/`<polygon>`.
  - Em `768px` (`<= 1023px`), centrar ou ajustar a proporção de `.heroDiagram` para eliminar o bloco morto à direita em `home-768.png`.
  - Verificação visual positiva nos screenshots `home-1440-00.png`, `home-1280.png`, `home-768.png` e `home-390.png`.

#### `V1-R1-03` — Foco inicial em `<main>` salta o skip-link e a barra de navegação + condição de corrida em âncoras `#hash` com `React.lazy`
- **Severidade:** Alta
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/components/ScrollToTop.tsx` (linhas 15–43), `versions/v1/src/App.tsx` (linhas 6–17)
- **Problema concreto observado:** Conforme comprovado em `qa-screenshots/ronda-1/qa-results.json` (linhas 176–198), o 1.º `Tab` ao abrir `/` cai diretamente em `"Explorar competências"` (e em `/contacto` cai em `"geral@josefernandes.dev"`), porque `ScrollToTop` executa `mainEl.focus()` também no primeiro render, anulando o skip-link `"Saltar para o conteúdo principal"` e toda a navegação do cabeçalho. Adicionalmente, ao clicar em `/competencias#back-end` a partir de `/`, `SkillsPage` é carregada via `React.lazy`, pelo que `document.getElementById(targetId)` devolve `null` no `useEffect` imediato e o utilizador fica preso no topo da página.
- **Critério mensurável de aceitação:**
  - Guardar `isFirstRender = useRef(true)` em `ScrollToTop.tsx` para não mover foco para `<main>` na carga inicial (apenas em mudanças subsequentes de `pathname`); no teste Playwright de `Tab`, a 1.ª paragem em `/` e `/contacto` tem de ser `"Saltar para o conteúdo principal"`, seguida da marca e dos links da navbar.
  - Resolver âncoras `#hash` em rotas `lazy` (observando a montagem do elemento alvo com cleanup seguro no unmount/mudança de rota) para que navegar de `/` para `/competencias#back-end` desloque efetivamente para `#back-end`.
  - Adicionar teste unitário em `versions/v1/src/__tests__/routes.test.tsx` validando a preservação do foco inicial e a resolução de `#hash`.

#### `V1-R1-04` — Clipping horizontal na caixa central, arranque falso em `"Traçado 100%"` e ilegibilidade mobile em `BlueprintPathDiagram`
- **Severidade:** Alta
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/BlueprintPathDiagram.tsx` (linhas 42–73, 154–160, 291–296), `versions/v1/src/motion/useScrollProgress.ts` (linhas 83–92)
- **Problema concreto observado:**
  1. Em `qa-screenshots/ronda-1/v1/competencias-1440.png` e `v1/competencias-390.png`, o texto `"Laravel, Node.js, ExpressJS"` extravasa horizontalmente ambos os lados do retângulo azul `"Lógica Back-End"` (`MORPH_SHAPES` tem largura máxima `136px`, de `x=352` a `488`), além de omitir `PHP` e `Jest`.
  2. Em `BlueprintPathDiagram.tsx:154-160`, `disabled: isReduced || !inViewport` combinado com `useScrollProgress.ts:84-92` faz o hook disparar `onProgress(fallbackProgress = 1)` assim que o diagrama nasce fora da viewport — fazendo a página `/competencias` exibir `"Traçado 100%"` antes de qualquer scroll.
  3. Em `v1/competencias-390.png`, o SVG horizontal `840×300` encolhe o texto interno para pixels praticamente ilegíveis.
- **Critério mensurável de aceitação:**
  - Alargar o polígono central (ex.: largura mínima útil `>= 180px`) e dividir a legenda técnica em duas linhas completas (`"PHP, Laravel"` / `"Node.js, ExpressJS, Jest"`) com folga horizontal `>= 12px` em todos os estados (`0%`, `50%`, `100%`).
  - Separar em `useScrollProgress.ts` a prop `paused` (fora da viewport — suspende listeners sem sobrescrever o progresso) de `disabled` (`prefers-reduced-motion` — aplica `fallbackProgress: 1`), garantindo que `BlueprintPathDiagram` só chega a `100%` com scroll real (ou `prefers-reduced-motion: reduce`).
  - Em `<= 640px`, garantir legibilidade do diagrama (ex.: versão vertical SVG ou escala tipográfica adequada sem clipping em `competencias-390.png`).

#### `V1-R1-05` — Excesso de peso nas fontes (`662 KB` / 48 ficheiros em `dist/`; `115,9 KB` `latin` `.woff2` > orçamento `90 KB`)
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/main.tsx` (linhas 1–5), `versions/v1/vite.config.ts` (linhas 12–15)
- **Problema concreto observado:** `QA_REPORT.md §2` regista 48 ficheiros de fonte em `versions/v1/dist/` (`662,220 B`, incluindo `cyrillic`, `cyrillic-ext`, `greek`, `vietnamese` e `.woff` antigos), elevando o total de `dist/` para `1,038,268 B`. Além disso, os 5 pesos `latin` `.woff2` ativos somam `115,864 B` (`113,1 KB`), excedendo o teto de **`<= 90 KB WOFF2`** fixado em `DECISIONS.md §5.4`.
- **Critério mensurável de aceitação:**
  - Consolidar para 4 pesos ativos (ex.: `Bricolage Grotesque 600/700` + `IBM Plex Sans 400/600` ou `Bricolage 700` + `IBM Plex Sans 400/500/600`) servidos exclusivamente em subset `latin` `.woff2` (respeitando `DECISIONS.md §5.3` — sem misturar `latin` + `latin-ext` sem `unicode-range`) e definir `build.assetsInlineLimit: 0` em `vite.config.ts`.
  - Após `npm run build`: soma das fontes `latin` `.woff2` `<= 90 KB`, total de ficheiros de fonte `<= 8`, zero `data:font/` no CSS, `0` erros CSP e `dist/` total `< 520 KB`, mantendo todos os diacríticos PT-PT (`áàâãçéêíóôõú`, `—`, `–`) renderizados nas fontes reais.

#### `V1-R1-06` — Mini-eyebrows redundantes em `ScrollDrivenCssBand` e `/projetos` + desalinhamento dos CTAs finais de `/`
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/ScrollDrivenCssBand.tsx` (linhas 97–100), `versions/v1/src/pages/ProjectsPage.tsx` (linhas 20–28), `versions/v1/src/pages/HomePage.module.css` (linhas 87–108)
- **Problema concreto observado:**
  1. Em `ScrollDrivenCssBand.tsx:98-99`, `<span className={styles.discipline}>{item.discipline}</span>` cria um mini-eyebrow azul que repete literalmente `"Base de Dados"` por cima de `<h3>Base de Dados</h3>` (e `"Front-End"` por cima de `"Desenvolvimento Front-End"`), contrariando a diretriz anti-eyebrow de `DESIGN_V1.md`.
  2. Em `qa-screenshots/ronda-1/v1/projetos-1440.png`, `"Estado atual de publicação"` funciona como mini-eyebrow sobre `"Os meus projetos ainda não estão disponíveis online."`.
  3. Em `qa-screenshots/ronda-1/v1/home-1440-100.png`, os dois botões de encerramento (`"Ver projetos e oficina"` e `"Falar por email ou formulário"`) empilham-se à direita com larguras desiguais, criando um recorte esquerdo desequilibrado.
- **Critério mensurável de aceitação:**
  - Remover o `<span className={styles.discipline}>` redundante de `ScrollDrivenCssBand.tsx` (deixando o `<h3>` abrir diretamente cada faixa).
  - Em `ProjectsPage.tsx`, promover `"Os meus projetos ainda não estão disponíveis online."` a `<h2>` direto sem mini-eyebrow acima.
  - Em `HomePage.module.css`, dispor `.closingActions` numa única linha limpa a `1440px` (ajustando `closingGrid` ou `white-space: nowrap`) ou com largura igualada e alinhamento rigoroso.

#### `V1-R1-07` — Inconsistências técnicas, omissão de stack e ilegibilidade mobile na `ArchitectureWorkshop` (`/projetos`)
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/components/ArchitectureWorkshop.tsx` (linhas 78–84, 157–276, 297–303), `versions/v1/src/data/portfolio.ts` (linhas 226, 233)
- **Problema concreto observado:**
  1. Em `ArchitectureWorkshop.tsx:79-83`, o modo `1280px` exibe `"Comportamento a 1280px (3 colunas)"` mas o texto imediatamente abaixo contradiz com `"composição assimétrica 62/38"` (2 colunas).
  2. As caixas SVG (`linhas 185, 208`) omitem `JS` e `Blade` em Front-End e omitem `ExpressJS` e `Jest` em Back-End.
  3. Em `qa-screenshots/ronda-1/v1/projetos-390.png`, o SVG `560×340` encolhe todas as etiquetas para texto microscópico ilegível, e o grupo `"Camada"` deixa `"Front-End"` órfão numa 2.ª linha.
  4. `portfolio.ts:226` introduz `"Projeto formativo de consolidação Full-Stack."` (editorialização sem origem em `CONTENT.md`).
- **Critério mensurável de aceitação:**
  - Tornar coerentes o número de colunas anunciado, o esquema visual de `1280px` e o texto descritivo.
  - Incluir toda a stack real (`HTML, CSS, JS, TS, Angular, Blade` e `PHP, Laravel, Node.js, ExpressJS, Jest`) nas caixas do diagrama sem clipping.
  - Adaptar a oficina abaixo de `640px` (empilhando o esquema das camadas acima da pré-visualização responsiva ou usando um SVG/layout vertical legível a `>= 12px` efetivos em `projetos-390.png`) e alinhar os botões `"Camada"` sem órfão.
  - Substituir `portfolio.ts:226` por redação estritamente factual a `CONTENT.md`.

#### `V1-R1-08` — ARIA incompleto nas abas de `StickyChapterMorph`, erros de contacto sem `role="alert"` e gestão de foco no menu móvel
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/StickyChapterMorph.tsx` (linhas 211–234), `versions/v1/src/pages/ContactPage.tsx` (linhas 278–320), `versions/v1/src/components/SiteHeader.tsx` (linhas 16–43)
- **Problema concreto observado:**
  1. `StickyChapterMorph.tsx:214-222` usa `role="tablist"` e `role="tab"` sem `aria-controls` nem `role="tabpanel"` correspondente (padrão ARIA incompleto).
  2. Em `ContactPage.tsx:279,317`, as mensagens de erro por campo não têm `role="alert"`, e o contador (`linha 291`) mostra `mensagem.length` enquanto a validação (`linha 26`) usa `mensagem.trim().length`.
  3. Em `SiteHeader.tsx:16-25`, fechar o menu móvel com `Escape` não devolve o foco ao botão `Menu`, e o botão não inclui `aria-label` descritivo.
- **Critério mensurável de aceitação:**
  - Converter o seletor de etapas em `StickyChapterMorph.tsx` para `role="group"` + `aria-pressed` (ou implementar o par completo `aria-controls` + `role="tabpanel"`).
  - Adicionar `role="alert"` a `#contacto-email-erro` e `#contacto-mensagem-erro` e atualizar o contador para `mensagem.trim().length`.
  - Em `SiteHeader.tsx`, guardar `menuButtonRef` e restaurar `menuButtonRef.current?.focus()` ao fechar por `Escape`, com `aria-label` acessível.

#### `V1-R1-09` — Ausência de `sitemap.xml` e `og:image` em formato SVG (não suportado em redes sociais)
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/public/robots.txt`, `versions/v1/public/og-image.svg`, `versions/v1/index.html` (linhas 25, 32), `versions/v1/src/hooks/useDocumentMeta.ts` (linha 4)
- **Problema concreto observado:** `versions/v1/public/` não contém `sitemap.xml` nem `robots.txt` declara a diretiva `Sitemap:`. Além disso, `og:image` e `twitter:image` apontam para `og-image.svg`, formato rejeitado por LinkedIn, X/Twitter, WhatsApp e Facebook na pré-visualização de ligações.
- **Critério mensurável de aceitação:**
  - Criar `versions/v1/public/sitemap.xml` XML válido com as 4 rotas canónicas (`/`, `/competencias`, `/projetos`, `/contacto`) e adicionar `Sitemap: https://josefernandes.dev/sitemap.xml` a `versions/v1/public/robots.txt`.
  - Gerar `versions/v1/public/og-image.png` (`1200×630`, <= 120 KB, fiel à identidade clara V1) e atualizar `index.html` e `useDocumentMeta.ts` para referenciar `/og-image.png` com `og:image:width`, `og:image:height` e `og:image:alt`.

#### `V1-R1-10` — Dobra mobile `390px` cortada no SVG do Hero e viúva isolada `"IPCA"` na ficha técnica
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/pages/HomePage.tsx` (linhas 41–95), `versions/v1/src/pages/HomePage.module.css` (linhas 1–93, 129–134)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v1/home-390.png`, a secção hero termina com o `HeroAxonometricSvg` cortado a meio na borda inferior do ecrã `390×844` e empurra a ficha técnica (`Localização / Experiência / Formação atual`) totalmente abaixo do diagrama. Em `v1/home-1440-00.png`, o valor `"CTeSP em Desenvolvimento Web e Multimédia, IPCA"` deixa `"IPCA"` sozinho numa 2.ª linha, e o link sublinhado `"Entrar em contacto"` parece desalinhado verticalmente face à base do botão cobalto.
- **Critério mensurável de aceitação:**
  - Em `<= 680px`, ajustar espaçamentos verticais e altura máxima do diagrama (ou apresentar a ficha técnica compacta antes do diagrama) evitando o corte abrupto do topo do SVG na dobra em `home-390.png`.
  - Em desktop (`1440px` e `1280px`), ajustar a distribuição da 3.ª coluna de `.specSheet` (ou `minmax`) para evitar a palavra viúva `"IPCA"` isolada e harmonizar o alinhamento óptico de `.heroActions`.

#### `V1-R1-11` — Porta de desenvolvimento `4174` colide com slot V3 e falta validação `415` de `Content-Type` no Worker
- **Severidade:** Baixa
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/package.json` (linhas 7, 9), `versions/v1/src/worker.ts` (linhas 67–93), `versions/v1/src/__tests__/worker.test.ts`
- **Problema concreto observado:** `versions/v1/package.json` configura `dev` e `preview` em `--port 4174`, colidindo com o slot reservado à V3 (`4174`) em `scripts/serve-compare.mjs` (a V1 corre em `4171`). No Worker, `handleContact` não rejeita explicitamente pedidos cujo `Content-Type` não inclua `application/json` (`415 Unsupported Media Type`).
- **Critério mensurável de aceitação:**
  - Alterar `--port 4174` para `--port 4171` em `versions/v1/package.json`.
  - Validar `Content-Type` contendo `application/json` em `versions/v1/src/worker.ts` (devolvendo HTTP `415` com mensagem em PT-PT) e cobrir o caso em `versions/v1/src/__tests__/worker.test.ts`.

---

### 4. Tickets Abertos — V2 (`@builder-v2`) — 11 Tickets

#### `V2-R1-01` — Violação crítica de CSP: 6 fontes `data:font/*` embutidas no CSS bloqueadas por `font-src 'self'` (30 erros de consola)
- **Severidade:** Crítica
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/vite.config.ts` (linhas 12–16), `versions/v2/src/main.tsx` (linhas 3–7), `versions/v2/public/_headers` (linha 2)
- **Problema concreto observado:** Conforme provado em `QA_REPORT.md §4–§5` e inspecionado diretamente em `versions/v2/dist/assets/index-DM58GqgK.css`, o Vite fez inline dos 6 ficheiros `< 4 KB` do subset `hanken-grotesk-cyrillic-ext` (`.woff2` e `.woff` nos pesos 400/500/600) como `data:font/*`. Sob a própria CSP de `versions/v2/public/_headers` (`font-src 'self'`), o Chromium bloqueia os 6 URIs e emite **30 erros de consola** (6 por rota nas 5 rotas), duplicando o CSS inicial gzip para `12,878 B` (total CSS `17,940 B`, no limite do orçamento de `18 KB` de `DECISIONS.md §5.4`). Além disso, `dist/` contém 30 ficheiros de fontes (`306,408 B`) incluindo subsets `greek` e `vietnamese` nunca usados.
- **Critério mensurável de aceitação:**
  - Configurar `build: { assetsInlineLimit: 0 }` em `versions/v2/vite.config.ts` e carregar apenas o subset `latin` `.woff2` para `Syne` (`700`, `800`) e `Hanken Grotesk` (`400`, `500`, `600`) (respeitando `DECISIONS.md §5.3` — sem misturar `latin` + `latin-ext` sem `unicode-range`).
  - Após `npm run build`: **0** ocorrências de `data:font/` em `versions/v2/dist/assets/*.css`, **0 erros CSP** no teste Playwright com a CSP real de `public/_headers`, CSS total gzip `<= 12 KB` e apenas os 5 ficheiros `latin` `.woff2` (~`69 KB`) em `dist/assets/`.

#### `V2-R1-02` — Vazio preto morto de ~580 px em `home-1440-75.png` e perda do palco `sticky` nos marcos `75%–100%`
- **Severidade:** Crítica
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/motion/StickyChapterMorph.css` (linhas 49–71, 259–279), `versions/v2/src/motion/StickyChapterMorph.tsx` (linhas 254–275)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v2/home-1440-75.png`, os ~65% superiores da viewport (~580 px) são um vazio sólido `#0A151B` completamente em branco antes de `"O que desenvolvo"`. Causa raiz: `.v2-topology[data-reduced-motion="false"]` impõe `min-height: 270vh` (`2430px` a `1440×900`), mas o grid interno `.v2-topology__layout` só mede a altura natural dos 4 capítulos (`~1200px`). A coluna `.v2-topology__sticky-col` deixa de fixar quando `.v2-topology__layout` termina a meio da secção, saindo do ecrã enquanto restam mais de `1000px` vazios — impedindo o utilizador de ver o Canvas na fase `75%–100%` ao lado de `2023+`.
- **Critério mensurável de aceitação:**
  - Eliminar o `min-height: 270vh` desconectado do grid e estruturar a altura diretamente nos 4 capítulos em `>= 960px` (ex.: cada `.v2-topology__chapter` com `min-height: 48vh` a `54vh` centrado verticalmente), garantindo que `.v2-topology__layout` preenche 100% da pista scrollável.
  - Em `home-1440-25.png`, `home-1440-50.png` e `home-1440-75.png`, a Câmara Topográfica tem de permanecer visível e sincronizada junto aos capítulos `2019–2020` → `2023+`, com **zero vazio preto morto** (folga inferior `<= 120px` antes de `"O que desenvolvo"`).

#### `V2-R1-03` — Indicador de progresso exibe `"28%"` a `scrollY = 0` em `768px` por disparo indevido de `onProgress(fallbackProgress)`
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/motion/StickyChapterMorph.tsx` (linhas 254–290), `versions/v2/src/motion/useScrollProgress.ts` (linhas 83–92)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v2/home-768.png`, no topo da página (`scrollY = 0`), a secção `"Percurso"` já exibe `"28%"` no canto direito. Causa raiz: em `< 960px`, `scrollDrivenDisabled` é `true` com `fallbackProgress = 0.5`; no mount, `useScrollProgress.ts:87` invoca `onProgress(0.5)` mesmo estando desativado, o que executa `handleScrollProgress(0.5)` → força `activeIndex = Math.floor(0.5 * 4 * 0.9999) = 1` (`2021`) → aciona o efeito compacto com `STAGE_PROGRESS_POINTS[1] = 0.28` (`28%`).
- **Critério mensurável de aceitação:**
  - Separar em `useScrollProgress.ts` a pausa (`paused` para `!inViewport` ou modo compacto manual, sem disparar `onProgress`) da desativação estática (`disabled` apenas para `prefers-reduced-motion`).
  - Na carga inicial (`scrollY = 0`) em `768px` e `390px`, o capítulo selecionado tem de ser `2019–2020` (`index = 0`) e o indicador tem de mostrar `"0%"` (ou etiqueta de etapa `"Etapa 1/4"` / `"2019–2020"` em modo compacto, nunca `"28%"` sem scroll).
  - Adicionar teste unitário em `versions/v2/src/__tests__/useScrollProgress.test.tsx` cobrindo o modo `paused` e o estado inicial compacto.

#### `V2-R1-04` — Contraste WCAG AA insuficiente em capítulos inativos (`~3,84:1`) e baixa definição da câmara Canvas aos `25%`
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/motion/StickyChapterMorph.css` (linhas 104–155, 266–279), `versions/v2/src/motion/ScrollReactiveCanvasField.tsx` (linhas 100–184)
- **Problema concreto observado:**
  1. Em `StickyChapterMorph.css:270`, `.v2-topology__chapter` aplica `opacity: 0.62`, derrubando a cor do corpo `--v2-ink-muted` (`#9BB1BC`) sobre `--v2-bg` (`#0A151B`) para `#64767F` (~`3,84:1`, abaixo do mínimo WCAG AA `4.5:1`), claramente visível em `2021` (`v2/home-1440-25.png`) e `2023+` (`v2/home-1440-50.png`).
  2. Em `v2/home-1440-25.png`, os anéis geométricos (`--v2-rings-op: 0.22`) e a lente central quase se fundem com o fundo `#11222B`, reduzindo o impacto visual da coreografia no primeiro quarto do scroll.
- **Critério mensurável de aceitação:**
  - Remover `opacity: 0.62` dos capítulos inativos (manter `opacity: 1` no texto, usando a borda esquerda `#E0AB5E`, cor do ano e fundo subtil `#11222B` apenas para distinguir o capítulo ativo), garantindo contraste efetivo `>= 4.5:1` em todos os capítulos em qualquer posição de scroll.
  - Aumentar a nitidez controlada da moldura da lente e dos anéis concêntricos aos `0%–25%` (mantendo paleta fosca `#6D8C9C` / `#E0AB5E` sem neon nem brilho difuso), verificável em `home-1440-25.png`.

#### `V2-R1-05` — Quebra a meio do hífen em `Syne 700` (`Front-\nEnd`, `Back-\nEnd`), repetição `"Conhecimentos extra"` e filtro/URL dessincronizado em `/competencias`
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/SkillsPage.tsx` (linhas 30–53), `versions/v2/src/pages/SkillsPage.module.css` (linhas 90–110), `versions/v2/src/data/portfolio.ts` (linhas 186–200)
- **Problema concreto observado:**
  1. Em `qa-screenshots/ronda-1/v2/competencias-1440.png`, a coluna esquerda (`0.9fr`) força `Syne 700` a quebrar palavras compostas no hífen (`"Desenvolvimento Front-\nEnd"` e `"Desenvolvimento Back-\nEnd"`).
  2. Na 4.ª banda, `portfolio.ts:188,196` usa `"Conhecimentos extra"` tanto no `<h2>` da esquerda como no `<h3>` da direita (duplicação literal).
  3. `SkillsPage.tsx:48-52` altera o hash com `window.history.replaceState` contornando o React Router (`useLocation`), e o `useEffect` (`linhas 35–39`) ignora `hash === ""`, pelo que navegar de `/competencias#front-end` para `/competencias` deixa o filtro preso em `"front-end"`.
- **Critério mensurável de aceitação:**
  - Impedir quebras dentro de `Front-End` e `Back-End` (usando hífen inquebrável `\u2011` / `nowrap` no termo composto + largura/escala afinada em `.bandInner`) confirmando visualmente em `competencias-1440.png` e `competencias-390.png`.
  - Alterar `domain.title` da 4.ª banda para `"Extra"` (alinhado com `DESIGN_V2.md`), preservando o subtítulo de grupo `"Conhecimentos extra"`.
  - Sincronizar o filtro via `useNavigate({ pathname, hash }, { replace: true })` e repor `selected` para `"todas"` sempre que `location.hash` ficar vazio.

#### `V2-R1-06` — Worker `/api/contact` sem `Allow: POST` no `405` e sem `mailto_fallback` no `502`, `sitemap.xml` em falta e testes do Worker insuficientes
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/worker.ts` (linhas 35–43, 178–227), `versions/v2/src/pages/ContactPage.tsx` (linhas 134–152), `versions/v2/public/robots.txt` (linha 4), `versions/v2/wrangler.jsonc` (linha 2)
- **Problema concreto observado:**
  1. `worker.ts:220-226` devolve HTTP `405` sem cabeçalho obrigatório `Allow: POST` (RFC 9110).
  2. Nos erros upstream `502` (`worker.ts:178-205`), o Worker não devolve `mode: "mailto_fallback"` nem `email`, pelo que `ContactPage.tsx:134-152` cai em erro genérico sem apresentar o botão `"Abrir no cliente de email"` pré-preenchido.
  3. `versions/v2/public/robots.txt:4` declara `Sitemap: https://josefernandes.dev/sitemap.xml`, mas o ficheiro `versions/v2/public/sitemap.xml` **não existe** em `public/` nem em `dist/`.
  4. `versions/v2/wrangler.jsonc:2` referencia `"$schema": "node_modules/wrangler/config-schema.json"`, ficheiro ausente por `wrangler` não constar em `devDependencies`.
  5. Os testes em `versions/v2/src/__tests__/` incluem apenas 1 caso combinado de Worker (`501` + `ASSETS`), sem testar `403` (Origin inválida), `405`, `415`, `400`, honeypot `200` nem `502`.
- **Critério mensurável de aceitação:**
  - Suportar `extraHeaders` em `jsonResponse` e devolver `Allow: POST` no `405`; incluir `mode: "mailto_fallback"` e `email: PUBLIC_CONTACT_EMAIL` em todas as respostas `502`.
  - Criar `versions/v2/public/sitemap.xml` válido listando as 4 rotas canónicas (`/`, `/competencias`, `/projetos`, `/contacto`).
  - Remover o `$schema` órfão de `versions/v2/wrangler.jsonc` (ou validar que aponta para recurso existente).
  - Criar `versions/v2/src/__tests__/worker.test.ts` testando explicitamente `405` + `Allow: POST`, `403`, `415`, `400`, honeypot silencioso `200`, `501`, `502` com `mailto_fallback`, e delegação `ASSETS`.

#### `V2-R1-07` — Higiene React e acessibilidade em `ContactPage`, `ProjectsPage`, `App` e `ScrollToTop`
- **Severidade:** Média
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/ContactPage.tsx` (linhas 72–82), `versions/v2/src/pages/ProjectsPage.tsx` (linha 37), `versions/v2/src/App.tsx` (linha 25), `versions/v2/src/components/ScrollToTop.tsx` (linhas 14–26)
- **Problema concreto observado:**
  1. `ContactPage.tsx:72-82` chama `window.setTimeout(() => setCopied(false), 3200)` sem guardar nem limpar o timer no unmount (`useRef` + `useEffect`), e executa `setCopied(true)` mesmo quando `navigator.clipboard?.writeText` não existe (anunciando cópia falsa sem copiar nada).
  2. `ProjectsPage.tsx:37` aplica `tabIndex={0}` a elementos `<li>` não interativos (criando 3 paragens de `Tab` sem ação e foco aninhado antes do link GitHub).
  3. `App.tsx:25` define `<Suspense fallback={null}>`, deixando o ecrã vazio sem estado acessível durante carregamento de chunks `lazy`.
  4. `ScrollToTop.tsx:14-26` falha o scroll para âncoras `#base-de-dados`/`#front-end`/`#back-end` quando vindo de `/` porque `SkillsPage` é carregada via `React.lazy`.
- **Critério mensurável de aceitação:**
  - Implementar fallback de cópia (`textarea` + `execCommand` ou erro honesto se falhar) e limpar `copyTimerRef` no unmount em `ContactPage.tsx`.
  - Remover `tabIndex={0}` dos `<li>` em `ProjectsPage.tsx`, usando `:hover` e `:focus-within` em `ProjectsPage.module.css`.
  - Substituir `fallback={null}` em `App.tsx` por um fallback acessível com `role="status" aria-live="polite"`.
  - Aguardar a montagem do elemento `#hash` em `ScrollToTop.tsx` (com cleanup seguro) ao navegar para rotas `lazy`.

#### `V2-R1-08` — Diagrama SVG ilegível em mobile `390px` no Laboratório (`/projetos`) e termo não documentado (`"autenticação de fluxos"`)
- **Severidade:** Média
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/components/ArchitectureViewportLab.tsx` (linhas 113–250), `versions/v2/src/data/portfolio.ts` (linha 264)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v2/projetos-390.png`, o SVG horizontal `viewBox="0 0 640 240"` encolhe as 3 caixas lado a lado até que `"PHP e Laravel"`, `"Node.js e ExpressJS"`, `"APIs RESTful e Jest"` fiquem a ~6 px praticamente ilegíveis, e o grupo `"Camada ativa"` empurra `"Front-End"` isolado para uma 2.ª linha. Adicionalmente, `portfolio.ts:264` refere `"autenticação de fluxos"`, expressão pouco natural em PT-PT e sem suporte factual em `CONTENT.md`.
- **Critério mensurável de aceitação:**
  - Em `<= 640px`, apresentar o fluxo de camadas em disposição vertical legível (SVG vertical ou blocos vetoriais/estruturados empilhados com texto efetivo `>= 12px` em `projetos-390.png`) e ajustar os botões de camada para caberem limpos sem órfão.
  - Reescrever `portfolio.ts:264` estritamente dentro dos factos de `CONTENT.md` (ex.: `"Regras de negócio, exposição de endpoints RESTful, validação de pedidos e testes unitários com Jest."`).

#### `V2-R1-09` — Corte horizontal abrupto do Canvas na rota `404` (`notfound-1440.png`)
- **Severidade:** Média
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/NotFoundPage.module.css` (linhas 2–30), `versions/v2/src/components/StudioShell.module.css` (linhas 150–154)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v2/notfound-1440.png`, `.chamber` tem `min-height: clamp(460px, 72dvh, 680px)`, fazendo o Canvas topográfico terminar abruptamente ~170 px acima do rodapé a `1440×900`, deixando uma faixa escura lisa desarticulada.
- **Critério mensurável de aceitação:**
  - Tornar `.main` em `StudioShell.module.css` um contentor flex vertical (`display: flex; flex-direction: column;`) e dar a `.chamber` em `NotFoundPage.module.css` `flex: 1; width: 100%; min-height: 100%;` para que o Canvas preencha continuamente toda a altura até ao rodapé em `1440×900`, `1280×800` e `390×844` (sem corte visível em `notfound-1440.png`).

#### `V2-R1-10` — Metadados `twitter:*` incompletos e `og:image` em SVG (incompatível com redes sociais)
- **Severidade:** Média
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/index.html` (linhas 24–25), `versions/v2/src/hooks/useDocumentMeta.ts` (linhas 4, 64–70), `versions/v2/public/og-image.svg`
- **Problema concreto observado:** `index.html:25` e `useDocumentMeta.ts:69` incluem apenas `twitter:card`, omitindo `twitter:title`, `twitter:description` e `twitter:image`. Além disso, `og:image` usa `og-image.svg`, que LinkedIn, X/Twitter e Facebook não renderizam como cartão social.
- **Critério mensurável de aceitação:**
  - Gerar `versions/v2/public/og-image.png` (`1200×630`, <= 120 KB, fiel à identidade escura V2) e atualizar `index.html` e `useDocumentMeta.ts` com `/og-image.png` (`og:image:width`, `og:image:height`, `og:image:alt`) mais todas as 4 tags `twitter:card`, `twitter:title`, `twitter:description` e `twitter:image` sincronizadas por rota.

#### `V2-R1-11` — Redundância visual entre a base da calha lateral e o rodapé em desktop (`home-1440-100.png`)
- **Severidade:** Baixa
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/components/StudioShell.tsx` (linhas 123–128, 151–200), `versions/v2/src/components/StudioShell.module.css` (linhas 156–203, 297–321)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/v2/home-1440-100.png`, no canto inferior esquerdo em desktop (`>= 1100px`), a calha lateral fixa exibe `Guimarães, Portugal` e `geral@josefernandes.dev` imediatamente encostados ao rodapé que repete `José Pedro Fernandes — Guimarães, Portugal — 2026` e `geral@josefernandes.dev`.
- **Critério mensurável de aceitação:**
  - Eliminar a duplicação visual no fundo de ecrã desktop (`>= 1100px`): manter `Guimarães, Portugal` e `geral@josefernandes.dev` na calha lateral (ou focar o rodapé desktop na assinatura, ano dinâmico e ligações externas LinkedIn/GitHub sem repetir a localidade/email lado a lado), mantendo todos os dados presentes no rodapé em `< 1100px` quando a calha lateral está oculta.

---

### 5. Tickets Abertos — Motion Lab (`@motion-lab`) — 3 Tickets

#### `ML-R1-01` — Erro 404 de `/favicon.ico` na consola e atributo inline `style={{ ... }}` em `App.tsx`
- **Severidade:** Média
- **Responsável:** `@motion-lab`
- **Ficheiro(s) exatos:** `motion-lab/index.html` (linhas 1–16), `motion-lab/src/App.tsx` (linha 353), `motion-lab/src/styles/lab.css`
- **Problema concreto observado:** `QA_REPORT.md §4–§5` reporta 1 `console.error` (HTTP `404` em `/favicon.ico`) por falta de `<link rel="icon">` em `motion-lab/index.html`. Adicionalmente, `motion-lab/src/App.tsx:353` utiliza `style={{ marginTop: "2rem" }}` inline, quebrando a disciplina de 0 estilos inline (`style-src 'self'`) preconizada em `MOTION_NOTES.md §5`.
- **Critério mensurável de aceitação:**
  - Adicionar `motion-lab/public/favicon.svg` + `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` em `motion-lab/index.html` (resultando em `0` erros de consola no Playwright).
  - Mover `marginTop: "2rem"` para uma classe CSS em `motion-lab/src/styles/lab.css` (`rg 'style=\{\{' motion-lab/src` → `0` ocorrências).

#### `ML-R1-02` — Contrato de `useScrollProgress`: separar `paused` (`!inViewport`) de `disabled` (`prefers-reduced-motion`)
- **Severidade:** Média
- **Responsável:** `@motion-lab`
- **Ficheiro(s) exatos:** `motion-lab/src/motion/useScrollProgress.ts` (linhas 6–93), `motion-lab/src/motion/BlueprintPathDiagram.tsx` (linhas 160–166), `motion-lab/src/motion/ScrollDrivenCssBand.tsx`, `motion-lab/src/motion/ScrollReactiveCanvasField.tsx`
- **Problema concreto observado:** Em `motion-lab/src/motion/useScrollProgress.ts:84-92`, quando `disabled` é `true`, o hook invoca imediatamente `onProgress(fallbackProgress)`. Como `BlueprintPathDiagram.tsx:162` passa `disabled: isReduced || !inViewport` com `fallbackProgress: 1`, o diagrama salta para `100%` enquanto está fora da viewport — bug estrutural que se propagou diretamente para V1 (`V1-R1-04`) e V2 (`V2-R1-03`).
- **Critério mensurável de aceitação:**
  - Adicionar a opção `paused?: boolean` a `UseScrollProgressOptions`: quando `paused === true` (e `disabled === false`), o hook suspende os listeners `scroll`/`resize` e cancela `rAF` **sem** chamar `onProgress(fallbackProgress)` nem alterar o valor atual; apenas `disabled === true` (ex.: `prefers-reduced-motion`) aplica `fallbackProgress`.
  - Atualizar os protótipos em `motion-lab/src/motion/` para usar `disabled: isReduced, paused: !inViewport`, validar `npx tsc --noEmit` e `npm run build`.

#### `ML-R1-03` — Placas pouco legíveis no palco de `StickyChapterMorph`, numeração `01–04` decorativa e loop FPS ligado em repouso
- **Severidade:** Baixa
- **Responsável:** `@motion-lab`
- **Ficheiro(s) exatos:** `motion-lab/src/motion/StickyChapterMorph.tsx` (linhas 23–56, 130–150, 229–231), `motion-lab/src/motion/StickyChapterMorph.css` (linhas 248–265), `motion-lab/src/App.tsx` (linhas 182, 245–253)
- **Problema concreto observado:** Em `qa-screenshots/ronda-1/motion-lab/home-1440.png`, as placas `"Interface Web"` e `"Lógica e API"` no palco escuro iniciam com `opacity: 0.20–0.25`, ficando quase ilegíveis; o exemplo base exibe numeração decorativa `01`–`04` nos capítulos; e `App.tsx:182` inicia `fpsPaused` a `false`, correndo um loop `requestAnimationFrame` infinito a 60 Hz mesmo em repouso (como visível em `motion-lab/home-390.png`: `"FPS 63"`).
- **Critério mensurável de aceitação:**
  - Elevar a opacidade/contraste inicial das placas do palco `StickyChapterMorph` para leitura nítida em repouso (`>= 0.55` ou transição sem texto esmaecido), tornar `code` opcional sem exibir `01/02/03/04` decorativo na vista padrão, e iniciar `fpsPaused` a `true` (ativado a pedido do utilizador no botão da barra de telemetria).

---

### 6. Resumo de Contagem de Tickets — Ronda 1

| Responsável | Crítica | Alta | Média | Baixa | Total |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `@builder-v1` | 1 | 3 | 6 | 1 | **11** |
| `@builder-v2` | 2 | 4 | 4 | 1 | **11** |
| `@motion-lab` | 0 | 0 | 2 | 1 | **3** |
| **Total Ronda 1** | **3** | **7** | **12** | **3** | **25** |

---

### 7. Gate de Aceitação para a Ronda 2

Para aprovação na Ronda 2, cada versão (`V1` e `V2`) terá de cumprir cumulativamente:
1. **0 tickets Críticos ou Altos em aberto** e todos os tickets Médios/Baixos resolvidos ou justificados com evidência.
2. **0 erros de consola sob a CSP real de `public/_headers`** (incluindo `font-src 'self'` e `style-src 'self'`), **0 erros 404** (incluindo `motion-lab`) e `wrangler deploy --dry-run` limpo.
3. **Inspeção visual limpa em todas as capturas `ronda-2/`** (`0%` → `100%`, `reduced-motion`, `768px`, `390px`, todas as rotas): zero sobreposição de texto em SVG, zero clipping, zero vazio morto em secções `sticky`, contraste efetivo `>= 4.5:1` também em capítulos inativos, e legibilidade total a `390px`.
4. **Pontuação final `>= 8,5 / 10`** em ambas as versões e cumprimento rigoroso dos orçamentos de `DECISIONS.md §5.4` (JS inicial gzip `<= 95 KB`, CSS total gzip `<= 18 KB`, fontes `latin` `.woff2` `<= 90 KB`, 0 pedidos externos).

---

## Ronda 2 — Reavaliação Gatekeeper e Polimento Final (`2026-12-25`)

> **Fontes inspecionadas:** `QA_REPORT.md` (`## Ronda 2`), código-fonte alterado em `versions/v1/`, `versions/v2/` e `motion-lab/`, inspeção visual direta das capturas em `qa-screenshots/ronda-2/{v1,v2,motion-lab}/`, `qa-screenshots/ronda-2/compare-1440.png` e dos novos assets `versions/v1/public/og-image.png` e `versions/v2/public/og-image.png`.

**Veredito Ronda 2:**
- **Todos os 25 tickets da Ronda 1 (`V1-R1-01..11`, `V2-R1-01..11`, `ML-R1-01..03`):** **25 / 25 `FECHADO`** (salto estrutural notável em ambas as versões: `0` erros CSP reais, `-69,1%` gz9 em V1, `-44,5%` gz9 em V2, `0` vazios mortos e `0` sobreposições nos SVGs da interface).
- **V1 («Planta & Cantaria»):** **RETIDA PARA POLIMENTO FINAL (Ronda 3)** — Média **8,53 / 10** (`R1: 6,30 → R2: 8,53`, `+2,23`). Já cumpre a média mínima `>= 8,5`, mas a inspeção visual direta detetou **1 ticket Alto (`V1-R2-01` — colisão de texto no novo `og-image.png`)** e 4 polimentos cirúrgicos (`V1-R2-02..05`).
- **V2 («Estúdio de Precisão Abissal»):** **RETIDA PARA POLIMENTO FINAL (Ronda 3)** — Média **8,78 / 10** (`R1: 6,05 → R2: 8,78`, `+2,73`). Já atinge **`>= 9,0 / 10`** em dois critérios (*Originalidade/anti-cliché* e *Consistência entre rotas/micro-interações*), mas tem **2 tickets Altos (`V2-R2-01` — regressão `"50%"` em `reduced-motion`; `V2-R2-02` — overflow de `"Portugal"` fora da caixa no novo `og-image.png`)** e 2 polimentos (`V2-R2-03..04`).
- **Motion Lab (`motion-lab/`):** **1 polimento menor (`ML-R2-01`)** para alinhar o piso de opacidade de `ScrollDrivenCssBand` com o rigor WCAG AA.

---

### 1. Verificação Individual dos 25 Tickets da Ronda 1

#### 1.1 Tickets V1 (`V1-R1-01` .. `V1-R1-11`)

| Ticket | Estado | Evidência Concreta (Código & Screenshots `ronda-2/`) |
| :--- | :---: | :--- |
| `V1-R1-01` | **FECHADO** | `StickyChapterMorph.tsx:103-183` oculta lajes futuras a `opacity: 0`, sincroniza `activeIndex` pelo centro da viewport e removeu `min-height: 250vh` desconectado. Em `v1/home-1440-25.png` e `v1/home-1440-50.png`, desapareceram as colisões fantasma e o vazio branco morto; capítulos inativos têm contraste completo (`>= 7,62:1`). *(Nota residual de entrada a 26% aberta em `V1-R2-02`.)* |
| `V1-R1-02` | **FECHADO** | `HeroAxonometricSvg` redesenhado com coluna direita dedicada e linhas de chamada horizontais (`v1/home-1440-00.png`, `v1/home-768.png`): zero interseções entre texto e losangos; diagrama centrado a `768px`. |
| `V1-R1-03` | **FECHADO** | `ScrollToTop.tsx:17-75` guarda `isFirstRenderRef` e observa `#hash` em rotas `React.lazy` com `MutationObserver`. Confirmado no QA R2: 1.º `Tab` foca `"Saltar para o conteúdo principal"`, `/competencias#back-end` faz scroll (`scrollY: 949`, `targetTop: 88`). |
| `V1-R1-04` | **FECHADO** | `BlueprintPathDiagram` arranca em `"Traçado 0%"` (`paused` separado de `disabled`), polígono central alargado com `"PHP, Laravel"` / `"Node.js, ExpressJS, Jest"` sem clipping (`v1/competencias-1440.png`) e SVG vertical legível em `v1/competencias-390.png`. |
| `V1-R1-05` | **FECHADO** | `vite.config.ts` (`assetsInlineLimit: 0`) + `src/styles/fonts.css`: apenas 3 `.woff2` `latin` (`69,224 B <= 90 KB`), `0 data:font/`, `dist/` `505,453 B` (`-51,3%` raw / `-69,1%` gz9), 27 glifos PT-PT confirmados sem fallback. |
| `V1-R1-06` | **FECHADO** | Removido o mini-eyebrow redundante em `ScrollDrivenCssBand` (`v1/home-1440-50.png`) e em `ProjectsPage` (`v1/projetos-1440.png`); `.closingActions` alinhadas numa única linha em `v1/home-1440-100.png`. |
| `V1-R1-07` | **FECHADO** | `ArchitectureWorkshop` coerente (`58/42 + base em 3 colunas`), stack completa nas caixas SVG (`v1/projetos-1440.png`), grelha mobile 3 colunas + cartões verticais legíveis em `v1/projetos-390.png`, nota de 2021 estritamente factual a `CONTENT.md`. |
| `V1-R1-08` | **FECHADO** | `StickyChapterMorph.tsx:245-252` usa `role="group"` + `aria-pressed`; `ContactPage.tsx:279,291,317` inclui `role="alert"` (`2`) e `mensagem.trim().length`; `SiteHeader.tsx:22,43` restaura foco em `menuButtonRef` no `Escape` com `aria-label`. |
| `V1-R1-09` | **FECHADO** | `public/sitemap.xml` (`200`, 4 `<loc>`), `robots.txt` com `Sitemap:`, `og-image.png` (`1200×630`, `59,145 B`) e metas `og:image:*` / `twitter:*` presentes. *(Defeito visual de colisão dentro do novo PNG rastreado em `V1-R2-01`.)* |
| `V1-R1-10` | **FECHADO** | Desktop `.specSheet` (`0.78fr 1.05fr 1.57fr`) elimina a viúva `"IPCA"` (`v1/home-1440-00.png`); em `<= 680px` a ficha técnica surge antes do diagrama sem corte do SVG. *(Polimento dos últimos 4 px de `"IPCA"` na borda `844px` em `V1-R2-04`.)* |
| `V1-R1-11` | **FECHADO** | `package.json` alterado para `--port 4171`; `worker.ts:84-93` devolve HTTP `415` para `Content-Type` não-JSON; `vitest` em V1 sobe para `23/23` testes. |

#### 1.2 Tickets V2 (`V2-R1-01` .. `V2-R1-11`)

| Ticket | Estado | Evidência Concreta (Código & Screenshots `ronda-2/`) |
| :--- | :---: | :--- |
| `V2-R1-01` | **FECHADO** | `vite.config.ts` (`assetsInlineLimit: 0`) + `src/styles/fonts.css` (5 `.woff2` `latin`, `68,792 B`): **`0 data:font/`**, **`0` erros CSP** (R1: 30), CSS inicial baixou de `12,878 B` para `5,183 B` gz9 (`-59,8%`), CSS total `10,349 B` gz9 (`<= 12 KB`). |
| `V2-R1-02` | **FECHADO** | Removido `min-height: 270vh` desconectado; `useScrollProgress` observa `layoutRef`. Em `v2/home-1440-75.png`, o vazio preto de 580 px desapareceu por completo e a Câmara Topográfica acompanha `2023+` até à fronteira de `"O que desenvolvo"`. |
| `V2-R1-03` | **FECHADO** | `useScrollProgress.ts:79,107` separa `paused` de `disabled`; `v2/home-768.png` e `390px` exibem `"Etapa 1/4"` a `scrollY = 0` (nunca `"28%"`). *(Regressão colateral do badge `"50%"` em `reduced-motion` aberta em `V2-R2-01`.)* |
| `V2-R1-04` | **FECHADO** | Removido `opacity: 0.62` dos capítulos inativos (`>= 8,28:1`, totalmente legíveis em `v2/home-1440-25.png` e `50.png`); anéis concêntricos e lente claramente visíveis aos `25%` sem neon. |
| `V2-R1-05` | **FECHADO** | `SkillsPage.tsx:29-70` mantém `Front-End` e `Back-End` inteiros em `v2/competencias-1440.png` e `390.png`, renomeia o `<h2>` da 4.ª banda para `"Extra"`, e sincroniza o filtro via `useNavigate` com reset em `hash === ""`. |
| `V2-R1-06` | **FECHADO** | `worker.ts:183-236` devolve `Allow: POST` no `405` e `mode: "mailto_fallback"` + `email` nos `502`; criado `public/sitemap.xml` (`200`, 4 `<loc>`); `$schema` órfão removido; `worker.test.ts` criado (`26/26` testes totais). |
| `V2-R1-07` | **FECHADO** | `ContactPage.tsx:65-115` inclui fallback real de cópia e cleanup de `copyTimerRef`; `tabIndex={0}` removido de `ProjectsPage`; `<Suspense>` com fallback acessível; `ScrollToTop.tsx:34-68` com `MutationObserver` (`/competencias#back-end` confirmado em QA R2). |
| `V2-R1-08` | **FECHADO** | `v2/projetos-390.png` renderiza diagrama SVG vertical nítido (`>= 13px`) e botões sem órfão; `portfolio.ts` substituiu `"autenticação de fluxos"` por `"validação de pedidos e testes unitários com Jest"`. |
| `V2-R1-09` | **FECHADO** | `v2/notfound-1440.png` exibe o Canvas preenchendo `811/811px` continuamente até ao rodapé sem qualquer corte horizontal. |
| `V2-R1-10` | **FECHADO** | `og-image.png` (`1200×630`, `58,198 B`) + metas `og:image:*` e `twitter:card/title/description/image` ativas em todas as rotas. *(Defeito visual de overflow de `"Portugal"` fora da caixa no novo PNG rastreado em `V2-R2-02`.)* |
| `V2-R1-11` | **FECHADO** | `v2/home-1440-100.png` e `v2/contacto-1440.png` mostram rodapé desktop enxuto (`José Pedro Fernandes 2026` + `LinkedIn GitHub`) sem repetir localidade/email da calha lateral. |

#### 1.3 Tickets Motion Lab (`ML-R1-01` .. `ML-R1-03`)

| Ticket | Estado | Evidência Concreta (Código & Screenshots `ronda-2/`) |
| :--- | :---: | :--- |
| `ML-R1-01` | **FECHADO** | `motion-lab/public/favicon.svg` + `<link rel="icon">` ativos (`0` erros 404 na consola); `rg 'style=\{\{' motion-lab/src` → `0` ocorrências. |
| `ML-R1-02` | **FECHADO** | `useScrollProgress.ts:76,103` separa `paused` de `disabled`; `BlueprintPathDiagram` arranca em `"Traçado 0%"`. |
| `ML-R1-03` | **FECHADO** | `motion-lab/home-1440.png` e `home-390.png`: placas legíveis (`>= 0,72`), numeração `01–04` removida dos capítulos e botão inicia em `"FPS em pausa"`. |

---

### 2. Re-Pontuação Rigorosa — Evolução `Ronda 1 → Ronda 2` (Escala 0–10)

| # | Critério de Avaliação | V1 (R1 → R2) | V2 (R1 → R2) | Estado face à Meta (`>= 9,0`) |
| :--- | :--- | :---: | :---: | :--- |
| 1 | **Originalidade e anti-cliché** | `7,0` → **8,6** (`+1,6`) | `7,8` → **9,0** (`+1,2`) | **V2 já atinge `9,0`.** V1 muito próxima após remover eyebrows e refazer o Hero SVG; afinar guia arquitetónica do palco a `25%`. |
| 2 | **Tipografia e hierarquia** | `6,8` → **8,4** (`+1,6`) | `6,6` → **8,6** (`+2,0`) | Ambas travadas abaixo de `9,0` pelo overflow/colisão no novo `og-image.png` (`V1-R2-01`, `V2-R2-02`) + corte `IPCA` em `v1/home-390.png` e `Front-\nEnd` em `v1/competencias-390.png`. |
| 3 | **Coreografia de scroll e impacto visual** | `4,5` → **8,2** (`+3,7`) | `4,8` → **8,5** (`+3,7`) | Maior salto da Ronda 2. Faltam apenas: V2 corrigir regressão `"50%"` em `reduced-motion` (`V2-R2-01`) + enquadramento da dobra; V1 acelerar entrada da laje a `26%` + `"Etapa 1/4"` (`V1-R2-02`); ambas remover `opacity: 0.25` em `ScrollDrivenCssBand`. |
| 4 | **Consistência entre rotas e micro-interações** | `6,5` → **8,7** (`+2,2`) | `6,4` → **9,0** (`+2,6`) | **V2 já atinge `9,0`.** V1 muito forte em todas as rotas após corrigir `ScrollToTop`, `SiteHeader`, `ArchitectureWorkshop` e CTAs finais. |
| 5 | **Mobile, acessibilidade e higiene React** | `5,8` → **8,5** (`+2,7`) | `4,4` → **8,7** (`+4,3`) | `0` erros CSP, `0` overflow, skip-link no 1.º `Tab`, `23/23` e `26/26` testes. Faltam: `0` falhas WCAG AA fora da dobra em `ScrollDrivenCssBand` (`V1-R2-03`, `V2-R2-03`), `reduced-motion` `"Estático"` em V2 e dobra `390px` em V1. |
| 6 | **Copy PT-PT, fidelidade factual e Cloudflare Workers** | `7,2` → **8,8** (`+1,6`) | `6,3` → **8,9** (`+2,6`) | Praticamente prontas para produção (`sitemap.xml`, `Allow: POST`, `415`, `502` fallback, `wrangler --dry-run`, 27 glifos PT-PT). Único impedimento para `>= 9,2`: regerar `og-image.png` limpo em ambas. |
| — | **Média Global** | `6,30` → **8,53** (`+2,23`) | `6,05` → **8,78** (`+2,73`) | **Retidas para Polimento Final (Ronda 3)** por 1 ticket Alto em V1 e 2 tickets Altos em V2. |

---

### 3. Novos Tickets — Ronda 2 (Total: 10 Tickets Cirúrgicos)

#### 3.1 Tickets V1 (`@builder-v1`) — 5 Tickets

##### `V1-R2-01` — Colisão de texto com o diagrama no novo `og-image.png`
- **Severidade:** Alta
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/public/og-image.png`
- **Problema observado:** A inspeção visual direta de `versions/v1/public/og-image.png` mostra que a linha `"Desenvolvedor Full-Stack em Guimarães, Portugal"` (renderizada em Linux com métrica mais larga) avança sobre o lado direito do cartão até ao ponto de o `"l"` de `"Portugal"` **colidir diretamente** com o vértice esquerdo do losango central do diagrama axonométrico.
- **Critério mensurável de aceitação:** Regerar `versions/v1/public/og-image.png` (`1200×630`, `<= 120 KB`, preferencialmente renderizando via Chromium headless com `Bricolage Grotesque` e `IBM Plex Sans` reais ou partindo o subtítulo em duas linhas / ajustando largura e posição do diagrama) garantindo folga horizontal mínima `>= 48px` entre qualquer glifo e o diagrama, validado visualmente em `view_file`.

##### `V1-R2-02` — Laje ativa ténue a `26%` (`home-1440-25.png`) e readout `"14%"` no modo compacto de `StickyChapterMorph`
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/StickyChapterMorph.tsx` (linhas 45, 86–90, 103–148, 210–213)
- **Problema observado:** (1) Em `qa-screenshots/ronda-2/v1/home-1440-25.png`, quando o capítulo `"Base de Dados relacional"` já está ativo (`26%`), `smoothstep(0.18, 0.38, 0.26)` fixa a opacidade da laje `Base de Dados` (`MySQL`, `MariaDB`, `PostgreSQL`) em apenas `~0,35`, deixando os rótulos SQL desvanecidos e os 70% superiores da planta completamente vazios; (2) em `< 960px` (`isCompact`), o DOM regista `"14%"` (`STAGE_PROGRESS_TARGETS[0] = 0.14`) a `scrollY = 0` (`QA_REPORT.md` R2 §5.3), rótulo confuso para um modo controlado por botões.
- **Critério mensurável de aceitação:**
  - Ajustar as janelas de entrada das lajes (`dbT = smoothstep(0.14, 0.25, p)`, `backT = smoothstep(0.38, 0.50, p)`, `frontT = smoothstep(0.62, 0.74, p)`) para que a laje `Base de Dados` já esteja a `opacity >= 0,95` nítida em `home-1440-25.png` (e adicionar marcadores subtis de cota/eixo das camadas superiores para compor a área superior da planta sem sobreposição de texto).
  - Em modo compacto (`isCompact && !isReduced`), exibir `"Etapa {activeIndex + 1}/{stages.length}"` no readout (nunca `"14%"`).

##### `V1-R2-03` — Contraste transitório `< 4.5:1` fora da dobra em `ScrollDrivenCssBand` (`opacity: 0.25`)
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/ScrollDrivenCssBand.module.css` (linhas 109–120, 145–151)
- **Problema observado:** `QA_REPORT.md` R2 §5.2 regista 12 elementos abaixo da dobra em `/` a `scrollY = 0` com contraste efetivo `1,48–1,71:1` devido a `opacity: 0.25` no estado inicial de `@keyframes v1-strip-unveil` e no fallback JS. Além de penalizar leitores durante scroll rápido, `opacity: 0.25 + translate3d(0, 22px, 0)` aproxima-se do padrão genérico *fade-and-slide-up*.
- **Critério mensurável de aceitação:** Manter `opacity: 1` (ou piso mínimo `>= 0,90`) em `v1-strip-unveil` e no fallback JS, concentrando a coreografia em `clip-path: inset(0% 0% 10% 0%) → inset(0)`, `transform: translate3d(0, 14px, 0) → 0` e no crescimento horizontal da linha `.horizon`; confirmar **0 falhas WCAG AA** no amostrador com opacidade efetiva em `/` a `scrollY = 0`.

##### `V1-R2-04` — Enquadramento da dobra em `home-390.png` (`"IPCA"` cortado a `844px`) e `home-1440-00.png` (5 px do `<h2>` seguinte)
- **Severidade:** Média
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/pages/HomePage.module.css` (linhas 1–67, 145–169)
- **Problema observado:** Em `qa-screenshots/ronda-2/v1/home-390.png` (`390×844`), a linha `"IPCA"` da ficha técnica fica decepada horizontalmente na margem inferior da dobra (`844px`). Em `qa-screenshots/ronda-2/v1/home-1440-00.png` (`1440×900`), os ascendentes do título `"Do planeamento até à publicação"` aparecem como pontos pretos recortados nos últimos ~5 px da viewport.
- **Critério mensurável de aceitação:** Em `<= 680px`, reduzir ligeiramente o padding/gaps verticais do hero para que toda a ficha técnica (incluindo `"IPCA"`) apareça integralmente dentro de `390×844` com folga inferior `>= 16px`; em `1440×900`, calibrar `padding-bottom` / `min-height` de `.hero` para eliminar os 5 px de cabeçalho cortado na margem inferior de `home-1440-00.png`.

##### `V1-R2-05` — Quebra no hífen (`Front-\nEnd`, `Back-\nEnd`) em `/competencias` a `390px`
- **Severidade:** Baixa
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/pages/SkillsPage.tsx` (linhas 52–56), `versions/v1/src/pages/SkillsPage.module.css` (linhas 103–105)
- **Problema observado:** Em `qa-screenshots/ronda-2/v1/competencias-390.png`, os cabeçalhos `"Desenvolvimento Front-End"` e `"Desenvolvimento Back-End"` partem a meio do hífen (`"Desenvolvimento Front-\nEnd"` / `"Desenvolvimento Back-\nEnd"`).
- **Critério mensurável de aceitação:** Envolver palavras compostas com hífen em `<span className={styles.noWrap}>` (`white-space: nowrap`) para que quebrem limpo entre palavras (`"Desenvolvimento\nFront-End"`) em `competencias-390.png` mantendo `0` overflow horizontal.

---

#### 3.2 Tickets V2 (`@builder-v2`) — 4 Tickets

##### `V2-R2-01` — Regressão em `prefers-reduced-motion`: badge de `"Percurso"` exibe `"50%"` em vez de `"Estático"`
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/motion/StickyChapterMorph.tsx` (linhas 260–288), `versions/v2/src/__tests__/useScrollProgress.test.tsx`
- **Problema observado:** Em `qa-screenshots/ronda-2/v2/home-1440-reduced-motion.png`, o badge de `"Percurso"` exibe `"50%"` (regressão face a `"Estático"` na Ronda 1). Causa raiz no código: quando `inViewport` muda via `IntersectionObserver`, `useScrollProgress` reexecuta com `disabled: isReduced === true` e chama `handleScrollProgress(0.5)`, cuja linha `262` invoca `applyVisualState(progress, false)` (com `isStatic = false`), sobrescrevendo `"Estático"` com `"50%"`.
- **Critério mensurável de aceitação:**
  - Proteger `handleScrollProgress` com `if (isReduced) return;` (ou passar `isStatic = isReduced` e `readoutLabel = isReduced ? "Estático" : undefined`), garantindo que o readout nunca saia de `"Estático"` sob `prefers-reduced-motion: reduce`.
  - Adicionar teste unitário verificando que o readout de `StickyChapterMorph` permanece `"Estático"` em `reducedMotion={true}` mesmo após transições de `IntersectionObserver`. Confirmar visualmente em `ronda-3/v2/home-1440-reduced-motion.png`.

##### `V2-R2-02` — Overflow de texto fora da caixa no novo `og-image.png` (`"Portugal"` sai à direita)
- **Severidade:** Alta
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/public/og-image.png`
- **Problema observado:** A inspeção visual direta de `versions/v2/public/og-image.png` revela que `"Desenvolvedor Full-Stack em Guimarães, Portugal"` ultrapassa largamente a borda direita do retângulo `#11222B` (`rtugal` projeta-se para fora do painel).
- **Critério mensurável de aceitação:** Regerar `versions/v2/public/og-image.png` (`1200×630`, `<= 120 KB`, preferencialmente renderizando via Chromium headless com `Syne` e `Hanken Grotesk` reais ou alargando o painel + ajustando corpo tipográfico) garantindo margem interna direita `>= 36px` para todas as linhas dentro do painel `#11222B`, validado visualmente em `view_file`.

##### `V2-R2-03` — Contraste transitório `< 4.5:1` fora da dobra em `ScrollDrivenCssBand` (`opacity: 0.25`)
- **Severidade:** Média
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/motion/ScrollDrivenCssBand.css` (linhas 125–136, 174–181)
- **Problema observado:** `QA_REPORT.md` R2 §5.2 regista 9 elementos de `"O que desenvolvo"` abaixo da dobra a `scrollY = 0` com contraste efetivo `1,65–2,13:1` devido a `opacity: 0.25` em `@keyframes v2-row-unveil` e no fallback JS.
- **Critério mensurável de aceitação:** Manter `opacity: 1` (ou piso mínimo `>= 0,90`) em `v2-row-unveil` e no fallback JS, conduzindo a revelação apenas via `clip-path`, `transform: translate3d(0, 14px, 0) → 0` e a linha `.v2-craft-band__horizon`; confirmar **0 falhas WCAG AA** no amostrador com opacidade efetiva em `/` a `scrollY = 0`.

##### `V2-R2-04` — Enquadramento da borda inferior da dobra em `home-1440-00.png` (linha de subtítulo de `"Percurso"` cortada a meio)
- **Severidade:** Baixa
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/HomePage.module.css` (linhas 8–16)
- **Problema observado:** Em `qa-screenshots/ronda-2/v2/home-1440-00.png` (`1440×900`), `.hero` limita-se a `min-height: clamp(540px, 84dvh, 760px)` (`756px`), deixando `"Percurso"` visível no fundo e cortando a meio na horizontal a 1.ª linha do parágrafo `"Chamo-me José Pedro Sampaio Fernandes..."` na borda `900px`.
- **Critério mensurável de aceitação:** Ajustar `.hero` em desktop (`>= 1100px`) para preencher com mais autoridade o primeiro ecrã (ex.: `min-height: clamp(600px, 92dvh, 860px)` ou `min-height: 100dvh`), garantindo que `home-1440-00.png` e `home-1280.png` abrem sem texto cortado a meio na borda inferior.

---

#### 3.3 Tickets Motion Lab (`@motion-lab`) — 1 Ticket

##### `ML-R2-01` — Elevar piso de opacidade inicial em `ScrollDrivenCssBand` (`0.18 → >= 0.90`)
- **Severidade:** Baixa
- **Responsável:** `@motion-lab`
- **Ficheiro(s) exatos:** `motion-lab/src/motion/ScrollDrivenCssBand.css` (linhas 117–128 e fallback JS)
- **Problema observado:** O módulo de referência `ScrollDrivenCssBand.css` inicia `.sdcb-card` em `opacity: 0.18`, padrão que propagou contraste transitório `< 4.5:1` fora da dobra para V1 e V2.
- **Critério mensurável de aceitação:** Elevar o piso de opacidade de `sdcb-card-unveil` e do fallback JS para `>= 0,90` (ou `1`, mantendo `clip-path`, `transform: translate3d/scale` e `.sdcb-horizon`), validando `npx tsc --noEmit` e `npm run build`.

---

### 4. Resumo de Contagem de Tickets — Ronda 2

| Responsável | Crítica | Alta | Média | Baixa | Total R2 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `@builder-v1` | 0 | 1 | 3 | 1 | **5** |
| `@builder-v2` | 0 | 2 | 1 | 1 | **4** |
| `@motion-lab` | 0 | 0 | 0 | 1 | **1** |
| **Total Ronda 2** | **0** | **3** | **4** | **3** | **10** |

---

### 5. Gate de Aprovação Final (Ronda 3)

Com o fecho dos 10 tickets cirúrgicos acima (`0` Críticos, `0` Altos, `0` falhas WCAG AA com opacidade efetiva em `scrollY = 0`, `og-image.png` visualmente limpos em V1 e V2, e `reduced-motion` `"Estático"` restaurado na V2), **ambas as versões estarão em posição de aprovação final com pontuação `>= 9,0 / 10`**.

---

## Ronda 3 — Verificação Pós-Refação 2 e Preparação da Ronda 4 (Excelência Final) (`2026-12-25`)

> **Fontes inspecionadas:** `QA_REPORT.md` (`## Ronda 3`), código-fonte e `dist/` em `versions/v1/`, `versions/v2/` e `motion-lab/`, inspeção visual direta com `view_file` dos screenshots em `qa-screenshots/ronda-3/{v1,v2,motion-lab}/`, `qa-screenshots/ronda-3/compare-1440.png` e dos assets regenerados `versions/v1/public/og-image.png` e `versions/v2/public/og-image.png`.

**Veredito Ronda 3:**
- **Todos os 10 tickets da Ronda 2 (`V1-R2-01..05`, `V2-R2-01..04`, `ML-R2-01`):** **10 / 10 `FECHADO`** — **`0` erros CSP**, **`0` erros de consola**, **`0` falhas WCAG AA** nas 500 amostras combinadas (incluindo `ScrollDrivenCssBand` fora da dobra a `scrollY = 0`!), **`0` overflow** nos 4 viewports e `og-image.png` (`1200×630`) visualmente impecáveis com tipografia real em ambas as versões.
- **Motion Lab (`motion-lab/`):** **APROVADO DEFINITIVAMENTE** (`0` tickets abertos; `0` erros 404/consola, `0` estilos inline, `Traçado 0%`, `FPS em pausa`, `opacity >= 0,92`).
- **V1 («Planta & Cantaria»):** **Média 9,02 / 10** (`R1: 6,30 → R2: 8,53 → R3: 9,02`). **5 de 6 critérios já atingem `>= 9,0/10`**; falta apenas fechar a rampa `dbT` em `home-1440-25.png` (critério 3: `8,8`) mais os 3 tickets de excelência da Ronda 4 (Desempenho/Bundle `manualChunks` + preload `.woff2`, SEO/JSON-LD/a11y de cartões sociais e cobertura Vitest).
- **V2 («Estúdio de Precisão Abissal»):** **Média 9,10 / 10** (`R1: 6,05 → R2: 8,78 → R3: 9,10`). **4 de 6 critérios já atingem `>= 9,0/10`**; a inspeção visual direta de `qa-screenshots/ronda-3/v2/home-768.png` revelou que `min-height: 100dvh` sem `@media (min-width: 1100px)` corta a margem inferior do cartão bio em tablet retrato (`768×1024`), retendo os critérios 3 e 5 em `8,9` até ao fecho na Ronda 4 juntamente com `manualChunks` + preload `.woff2`, SEO/JSON-LD e cobertura Vitest.

---

### 1. Verificação Individual dos 10 Tickets da Ronda 2

| Ticket | Responsável | Estado | Evidência Visual & Técnica (`ronda-3/`) |
| :--- | :--- | :---: | :--- |
| `V1-R2-01` | `@builder-v1` | **FECHADO** | `versions/v1/public/og-image.png` (`1200×630`, `60,001 B`) inspecionado com `view_file`: `Bricolage Grotesque 700` + `IBM Plex Sans 400/600` reais, subtítulo em 2 linhas, painel axonométrico dedicado com folga ampla e zero colisões. |
| `V1-R2-02` | `@builder-v1` | **FECHADO** | Readout compacto atualizado para `"Etapa 1/4"` em `768px`/`390px`; cotas verticais e molduras tracejadas arquitetónicas adicionadas em `v1/home-1440-25.png`. *(Afinamento da rampa `dbT` aos `19%` internos aberto em `V1-R3-03`.)* |
| `V1-R2-03` | `@builder-v1` | **FECHADO** | Piso de opacidade elevado para `0,94` em `ScrollDrivenCssBand.module.css`: **0 falhas WCAG AA** (277 amostras, contraste mínimo `6,25:1`, incluindo blocos fora da dobra a `scrollY = 0`). |
| `V1-R2-04` | `@builder-v1` | **FECHADO** | `v1/home-1440-00.png` e `v1/home-1280.png` sem 5 px de `<h2>` cortado na borda `900px`; `v1/home-390.png` exibe `"IPCA"` integralmente visível acima de `844px`. *(Ponta superior do losango a espreitar ~12 px polida em `V1-R3-03`.)* |
| `V1-R2-05` | `@builder-v1` | **FECHADO** | `v1/competencias-390.png` quebra `"Desenvolvimento\nFront-End"` e `"Desenvolvimento\nBack-End"` entre palavras sem partir no hífen (`0` overflow). |
| `V2-R2-01` | `@builder-v2` | **FECHADO** | `StickyChapterMorph.tsx` protegido com `if (isReduced) return;` + teste Vitest (`27/27`). `v2/percurso-1440-reduced-motion.png` exibe claramente **`"Estático"`** com geometria fixa em `2022`. |
| `V2-R2-02` | `@builder-v2` | **FECHADO** | `versions/v2/public/og-image.png` (`1200×630`, `60,771 B`) inspecionado com `view_file`: `Syne 800` + `Hanken Grotesk` reais, calha esquerda fiel, painel `#11222B` com `> 180 px` de margem interna direita e zero overflow de `"Portugal"`. |
| `V2-R2-03` | `@builder-v2` | **FECHADO** | Piso de opacidade elevado para `1` em `ScrollDrivenCssBand.css`: **0 falhas WCAG AA** (223 amostras, contraste mínimo `6,06:1`, incluindo blocos fora da dobra a `scrollY = 0`). |
| `V2-R2-04` | `@builder-v2` | **FECHADO** | `v2/home-1440-00.png` e `v2/home-1280.png` abrem em câmara plena sem texto cortado na borda inferior. *(Efeito lateral em tablet retrato `768×1024` registado em `V2-R3-01`.)* |
| `ML-R2-01` | `@motion-lab` | **FECHADO** | `motion-lab/src/motion/ScrollDrivenCssBand.css` elevado para `opacity: 0.92` em CSS nativo e fallback JS; `tsc` + `build` limpos (`269,307 B / 81,429 B gz9`), `0` erros de consola. |

---

### 2. Re-Pontuação Rigorosa — Evolução `R1 → R2 → R3` (Escala 0–10)

| # | Critério de Avaliação | V1 (`R1 → R2 → R3`) | V2 (`R1 → R2 → R3`) | Meta `>= 9,0` e Caminho para Excelência na Ronda 4 |
| :--- | :--- | :---: | :---: | :--- |
| 1 | **Originalidade e anti-cliché** | `7,0` → `8,6` → **9,0** | `7,8` → `9,0` → **9,2** | **Ambas `>= 9,0`!** Identidades opostas autênticas reforçadas pelos novos `og-image.png` autorais. |
| 2 | **Tipografia e hierarquia** | `6,8` → `8,4` → **9,1** | `6,6` → `8,6` → **9,2** | **Ambas `>= 9,0`!** Zero colisões/overflow nos `og-image.png`, zero quebras no hífen em `390px`, 27 glifos PT-PT confirmados. |
| 3 | **Coreografia de scroll e impacto visual** | `4,5` → `8,2` → **8,8** | `4,8` → `8,5` → **8,9** | Quase em `>= 9,0`: falta afinar rampa DB a `19%` em `v1/home-1440-25.png` (`V1-R3-03`) e restringir `100dvh` a `>= 1100px` para eliminar o corte inferior em `v2/home-768.png` (`V2-R3-01`). |
| 4 | **Consistência entre rotas e micro-interações** | `6,5` → `8,7` → **9,0** | `6,4` → `9,0` → **9,2** | **Ambas `>= 9,0`!** Consistência impecável nas 5 rotas, `"Etapa 1/4"` em compacto e `"Estático"` em `reduced-motion`. |
| 5 | **Mobile, acessibilidade e higiene React** | `5,8` → `8,5` → **9,0** | `4,4` → `8,7` → **8,9** | **V1 atinge `9,0`** (`0` CSP, `0` falhas WCAG AA em 277 amostras). V2 a `0,1` de `9,0` por `v2/home-768.png` (`V2-R3-01`). Ambas sobem para `>= 9,3` com `manualChunks` + preload `.woff2` e novos testes Vitest (`V1-R3-01/04`, `V2-R3-02/04`). |
| 6 | **Copy PT-PT, fidelidade e Cloudflare Workers** | `7,2` → `8,8` → **9,2** | `6,3` → `8,9` → **9,2** | **Ambas `>= 9,0`!** Worker sólido + `wrangler --dry-run` verde + `sitemap.xml` + `og-image.png`. Fecho final: `twitter:image:alt`, `og:image:type` e JSON-LD `@graph` (`V1-R3-02`, `V2-R3-03`). |
| — | **Média Global** | `6,30` → `8,53` → **9,02** | `6,05` → `8,78` → **9,10** | **Ambas já superam `9,0 / 10` na média!** Ronda 4 fecha os últimos 8 tickets para atingir **`>= 9,0` nos 6 critérios** em V1 e V2. |

---

### 3. Tickets Ronda 3 (para Execução na Ronda 4 — Desempenho, Bundle, SEO, Acessibilidade & Vitest)

#### 3.1 Tickets V1 (`@builder-v1`) — 4 Tickets

##### `V1-R3-01` — Splitting `vendor-react` (`manualChunks`) e `<link rel="preload">` das fontes `.woff2` críticas para LCP
- **Severidade:** Média (Desempenho & Bundle)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/vite.config.ts` (linhas 12–16), `versions/v1/dist/index.html`
- **Problema / Oportunidade:** O chunk inicial `index-*.js` (`296,674 B` / `92,406 B` gz9) agrupa `react`, `react-dom` e `react-router-dom` com o código aplicacional, invalidando a cache imutável de 1 ano a cada alteração de conteúdo. Além disso, `dist/index.html` não pré-carrega as fontes `latin` `.woff2` (`Bricolage Grotesque 700` e `IBM Plex Sans 400`), criando uma cascata HTML → CSS → `.woff2` que atrasa o LCP.
- **Critério mensurável de aceitação:**
  - Configurar `build.rollupOptions.output.manualChunks` separando `vendor-react` (`react`, `react-dom`, `react-router-dom`), reduzindo o chunk aplicacional `index-*.js` para `<= 25 KB` gz9 mantendo a soma inicial JS (`index + vendor-react`) `<= 95 KB` gz9.
  - Adicionar um plugin Vite `transformIndexHtml` que injeta `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/...">` para as fontes críticas (`bricolage-grotesque-latin-700` e `ibm-plex-sans-latin-400`), com **`0` erros CSP** e **`0` avisos de preload não utilizado** no Chromium.

##### `V1-R3-02` — Completar `og:image:type`, `twitter:image:alt` e JSON-LD `@graph` (`Person` + `WebSite`)
- **Severidade:** Média (SEO & OpenGraph)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/index.html` (linhas 25–59), `versions/v1/src/hooks/useDocumentMeta.ts` (linhas 4–64)
- **Problema / Oportunidade:** `index.html` e `useDocumentMeta.ts` omitem `og:image:type="image/png"` e `twitter:image:alt` (acessibilidade de cartões sociais em leitores de ecrã), e `useDocumentMeta.ts` não sincroniza `og:image:alt` nem `twitter:image:alt` por rota. O JSON-LD pode ser enriquecido com `@graph` (`Person` com `knowsAbout` estrito de `CONTENT.md` + `WebSite` em `pt-PT`).
- **Critério mensurável de aceitação:** Incluir `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt` tanto em `index.html` como sincronizados por rota em `useDocumentMeta.ts`; estruturar JSON-LD com `@graph` (`Person` + `WebSite`, `inLanguage: "pt-PT"`, `knowsAbout` 100% fiel a `CONTENT.md`), validado por teste unitário e JSON parseável.

##### `V1-R3-03` — Afinar rampa inicial de `Base de Dados` aos `19%` (`home-1440-25.png`) e margem da dobra em `home-390.png`
- **Severidade:** Baixa (Coreografia & Polimento Visual)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/motion/StickyChapterMorph.tsx` (linhas 103–115), `versions/v1/src/pages/HomePage.module.css` (linhas 145–169)
- **Problema / Oportunidade:** Em `qa-screenshots/ronda-3/v1/home-1440-25.png` (25% da página = `19%` da pista), a laje `Base de Dados` (`smoothstep(0.14, 0.25, 0.19)`) ainda está a meio da rampa de opacidade quando o capítulo já se encontra em foco; em `v1/home-390.png`, a ponta superior do losango espreita ~12 px na margem `844px`.
- **Critério mensurável de aceitação:** Ajustar a rampa DB para `smoothstep(0.08, 0.18, p)` (garantindo `opacity: 1` nítida já aos `19%` em `ronda-4/v1/home-1440-25.png`) e dar folga superior ligeira a `.heroDiagram` em `<= 680px` para uma borda inferior totalmente limpa sob `"IPCA"` em `ronda-4/v1/home-390.png`.

##### `V1-R3-04` — Expandir cobertura Vitest de acessibilidade, interação e metadados (`>= 27` testes)
- **Severidade:** Média (Vitest & Acessibilidade)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/__tests__/routes.test.tsx`, `versions/v1/src/__tests__/motionHooks.test.tsx` (ou `versions/v1/src/__tests__/accessibility.test.tsx`)
- **Problema / Oportunidade:** Faltam testes de regressão automatizados para: (a) abertura do menu móvel de `SiteHeader` e fecho via `Escape` restaurando foco no botão `Menu`, (b) alternância `aria-pressed` na `ArchitectureWorkshop` (`/projetos`), (c) readout `"Etapa 1/4"` em compacto e `"Sistema completo"` em `reduced-motion` de `StickyChapterMorph`, e (d) metas `og:image:type`, `og:image:alt` e `twitter:image:alt` por rota.
- **Critério mensurável de aceitação:** Cobrir os 4 cenários em Vitest (total `>= 27` testes verdes, `0` avisos `act(...)`).

---

#### 3.2 Tickets V2 (`@builder-v2`) — 4 Tickets

##### `V2-R3-01` — Restringir `min-height: 100dvh` do Hero a desktop (`>= 1100px`) para corrigir corte inferior em `v2/home-768.png`
- **Severidade:** Média (Mobile/Tablet & Impacto Visual)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/HomePage.module.css` (linhas 8–16, 184–195)
- **Problema observado:** A inspeção visual direta de `qa-screenshots/ronda-3/v2/home-768.png` (`768×1024`) mostra que `.hero { min-height: 100dvh; }` somado à barra superior de `56px` (ativa abaixo de `1100px`) empurra o final do Hero até `y = 1080px`, criando ~550 px de espaço vazio entre o título e o painel bio e **cortando a base do painel bio** na borda `1024px`.
- **Critério mensurável de aceitação:** Aplicar `min-height: 100dvh` exclusivamente dentro de `@media (min-width: 1100px)` (onde vigora a calha lateral fixa) e usar `min-height: auto` com `gap` equilibrado (`clamp(2.25rem, 5vw, 3.5rem)`) abaixo de `1100px`. Confirmar em `ronda-4/v2/home-768.png` que o painel bio fica integralmente visível acima de `1024px` sem corte e sem vazio excessivo, preservando `home-1440-00.png` e `home-1280.png` intactos.

##### `V2-R3-02` — Splitting `vendor-react` (`manualChunks`) e `<link rel="preload">` das fontes `.woff2` críticas para LCP
- **Severidade:** Média (Desempenho & Bundle)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/vite.config.ts` (linhas 12–16), `versions/v2/dist/index.html`
- **Problema / Oportunidade:** `index-*.js` (`293,256 B` / `92,193 B` gz9) agrupa `react`, `react-dom` e `react-router-dom` com o código da aplicação (prejudicando cache imutável de longo prazo), e `dist/index.html` não inclui `<link rel="preload">` para as fontes LCP do Hero (`syne-latin-800` e `hanken-grotesk-latin-400`).
- **Critério mensurável de aceitação:**
  - Configurar `manualChunks` em `vite.config.ts` isolando `vendor-react` (`index-*.js` aplicacional `<= 25 KB` gz9; soma inicial JS `<= 95 KB` gz9).
  - Injetar `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/...">` via plugin Vite `transformIndexHtml` para `syne-latin-800` e `hanken-grotesk-latin-400`, mantendo **`0` erros CSP** e **`0` avisos de preload não utilizado** no Chromium.

##### `V2-R3-03` — Completar `og:image:type`, `twitter:image:alt` e JSON-LD `@graph` (`Person` + `WebSite`)
- **Severidade:** Média (SEO & OpenGraph)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/index.html` (linhas 24–58), `versions/v2/src/hooks/useDocumentMeta.ts` (linhas 43–75)
- **Problema / Oportunidade:** `index.html` e `useDocumentMeta.ts` omitem `og:image:type="image/png"` e `twitter:image:alt`, e o JSON-LD mistura o repositório `Portfolio` dentro de `Person.sameAs` (deveria estar associado ao `WebSite` ou `SoftwareSourceCode` num `@graph` com `knowsAbout` fiel a `CONTENT.md`).
- **Critério mensurável de aceitação:** Adicionar `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt` em `index.html` e em `useDocumentMeta.ts`; estruturar JSON-LD com `@graph` (`Person` com `sameAs` apenas de perfis pessoais + `knowsAbout` estrito de `CONTENT.md`, e `WebSite` em `pt-PT`).

##### `V2-R3-04` — Expandir cobertura Vitest de acessibilidade e navegação (`>= 31` testes)
- **Severidade:** Média (Vitest & Acessibilidade)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/__tests__/routes.test.tsx` (ou `versions/v2/src/__tests__/accessibility.test.tsx`)
- **Problema / Oportunidade:** Faltam testes unitários dedicados para: (a) abertura do drawer móvel em `StudioShell`, foco no 1.º link e fecho com `Escape` restaurando foco no botão `Menu`, (b) garantia de que `document.activeElement !== main` na carga inicial de `/`, (c) resolução de âncora `#back-end` navegando de `/` para `/competencias#back-end` (`React.lazy`), e (d) validação de `og:image:type`, `og:image:alt` e `twitter:image:alt`.
- **Critério mensurável de aceitação:** Cobrir os 4 cenários em Vitest (total `>= 31` testes verdes, `0` avisos `act(...)`).

---

### 4. Resumo de Contagem de Tickets — Ronda 3 (para Ronda 4)

| Responsável | Crítica | Alta | Média | Baixa | Total R3 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `@builder-v1` | 0 | 0 | 3 | 1 | **4** |
| `@builder-v2` | 0 | 0 | 4 | 0 | **4** |
| `@motion-lab` | 0 | 0 | 0 | 0 | **0 (APROVADO)** |
| **Total Ronda 3** | **0** | **0** | **7** | **1** | **8** |

---

### 5. Gate Final (Ronda 4)

Ambas as versões já cumprem a barra global de `>= 9,0 / 10` na média (V1: **9,02**, V2: **9,10**) com **0 tickets Críticos ou Altos**. A conclusão dos **8 tickets cirúrgicos de Ronda 4** (`V1-R3-01..04`, `V2-R3-01..04`) fechará a excelência de **`>= 9,0 / 10` em todos os 6 critérios individuais** em ambas as versões (incluindo cache imutável `vendor-react`, preload LCP `.woff2`, `v2/home-768.png` limpo, SEO/JSON-LD completo e cobertura Vitest integral) para **APROVAÇÃO DEFINITIVA**.

---

## Ronda 4 — Confirmação de Excelência (`>= 9,0` nos 6 Critérios) e Tickets de Polimento Final (Ronda 5) (`2026-12-25`)

> **Fontes inspecionadas:** `QA_REPORT.md` (`## Ronda 4`, incluindo §5 de alvos táteis `390×844`), código-fonte relevante (`versions/v1/`, `versions/v2/`) e inspeção visual direta com `view_file` dos screenshots em `qa-screenshots/ronda-4/{v1,v2}/` (`v2/home-768.png`, `v1/home-1440-25.png`, `v1/home-390.png`, `v2/home-390.png`, `contacto-1440/390.png`, `notfound-1440/390.png`, `compare-1440.png`).

**Veredito Ronda 4:**
- **Todos os 8 tickets da Ronda 3 (`V1-R3-01..04`, `V2-R3-01..04`):** **8 / 8 `FECHADO`** — code splitting `vendor-react` (`index` `<= 12,7 KB` gz9, soma inicial `<= 93,1 KB` gz9), 2/2 preloads `.woff2` HTTP `200` com `0` warnings *unused preload*, JSON-LD `@graph` válido + `og:image:type`/`twitter:image:alt`, `0` erros/warnings CSP, `0` falhas WCAG AA (incluindo fora da dobra), `v2/home-768.png` corrigido, `v1/home-1440-25.png` a `effOpacity: 1`, `v1/home-390.png` limpo e **28/28** (V1) + **31/31** (V2) testes Vitest verdes.
- **Marco histórico atingido:** **AMBAS AS VERSÕES (`V1` e `V2`) ATINGEM AGORA `>= 9,0 / 10` EM TODOS OS 6 CRITÉRIOS OBRIGATÓRIOS!**
  - **V1 («Planta & Cantaria»):** Média **9,18 / 10** (`6/6` critérios `>= 9,1`).
  - **V2 («Estúdio de Precisão Abissal»):** Média **9,25 / 10** (`6/6` critérios `>= 9,1`).
  - **Motion Lab (`motion-lab/`):** **APROVADO DEFINITIVAMENTE** (0 tickets).
- **Ronda 5 (Polimento Final Pré-Entrega):** abertos **6 tickets cirúrgicos** (`V1-R4-01..03`, `V2-R4-01..03`, 0 Crítica, 0 Alta) focados nos alvos táteis `>= 44×44px` em `390×844` (medições exatas de `QA_REPORT.md` §5), transição discreta entre rotas com `prefers-reduced-motion`, foco automático no primeiro campo inválido em `/contacto` e micro-polimento da 404 e da borda inferior de `v2/home-390.png`.

---

### 1. Verificação Individual dos 8 Tickets da Ronda 3

| Ticket | Responsável | Estado | Evidência Visual & Técnica (`ronda-4/`) |
| :--- | :--- | :---: | :--- |
| `V1-R3-01` | `@builder-v1` | **FECHADO** | `manualChunks` separa `index-*.js` (`12,712 B` gz9 `<= 25 KB`) e `vendor-react-*.js` (`80,049 B` gz9; soma inicial `93,118 B <= 95 KB` gz9). 2/2 preloads `.woff2` (`bricolage-700`, `ibm-plex-400`) HTTP `200` com `0` warnings *unused preload* e `0` erros CSP. |
| `V1-R3-02` | `@builder-v1` | **FECHADO** | `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt` ativos e sincronizados por rota; JSON-LD `@graph` válido (`["Person", "WebSite"]`, 2 `sameAs` pessoais, 17 `knowsAbout`, `inLanguage: "pt-PT"`). |
| `V1-R3-03` | `@builder-v1` | **FECHADO** | `v1/home-1440-25.png` exibe `Base de Dados` e os rótulos SQL a **`effOpacity: 1`** nítidos já aos `19%` internos; `v1/home-390.png` mostra `"IPCA"` totalmente livre acima de `844px` sem vértice cortado. |
| `V1-R3-04` | `@builder-v1` | **FECHADO** | Criado `src/__tests__/accessibility.test.tsx`; **28/28** testes Vitest verdes (`>= 27`, 0 avisos `act`). |
| `V2-R3-01` | `@builder-v2` | **FECHADO** | `v2/home-768.png` inspecionado com `view_file`: hero compacto equilibrado sem corte do cartão bio nem vazio de ~550 px, enquadrando `"Percurso"`, `"Etapa 1/4"`, placa compacta e os 4 botões de etapa; `1440×900` e `1280×800` intactos. |
| `V2-R3-02` | `@builder-v2` | **FECHADO** | `manualChunks` separa `index-*.js` (`12,532 B` gz9 `<= 25 KB`) e `vendor-react-*.js` (`80,044 B` gz9; soma inicial `92,933 B <= 95 KB` gz9). 2/2 preloads `.woff2` (`hanken-400`, `syne-800`) HTTP `200` com `0` warnings *unused preload* e `0` erros CSP. |
| `V2-R3-03` | `@builder-v2` | **FECHADO** | `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt` ativos e sincronizados; JSON-LD `@graph` válido (`["Person", "WebSite"]`, 2 `sameAs` pessoais, 20 `knowsAbout`, `inLanguage: "pt-PT"`). |
| `V2-R3-04` | `@builder-v2` | **FECHADO** | Criado `src/__tests__/accessibility.test.tsx`; **31/31** testes Vitest verdes (`>= 31`, 0 avisos `act`). |

---

### 2. Re-Pontuação Rigorosa — Evolução `R1 → R2 → R3 → R4` (Escala 0–10)

| # | Critério de Avaliação | V1 (`R1 → R2 → R3 → R4`) | V2 (`R1 → R2 → R3 → R4`) | Estado (`>= 9,0` em todos os 6) |
| :--- | :--- | :---: | :---: | :--- |
| 1 | **Originalidade e anti-cliché** | `7,0` → `8,6` → `9,0` → **9,1** | `7,8` → `9,0` → `9,2` → **9,3** | **6/6 cumprido** — identidades distintas de alta autoria. |
| 2 | **Tipografia e hierarquia** | `6,8` → `8,4` → `9,1` → **9,2** | `6,6` → `8,6` → `9,2` → **9,3** | **6/6 cumprido** — preloads `.woff2` LCP + zero quebras/colisões. |
| 3 | **Coreografia de scroll e impacto visual** | `4,5` → `8,2` → `8,8` → **9,1** | `4,8` → `8,5` → `8,9` → **9,2** | **6/6 cumprido** — `v1/home-1440-25.png` a `opacity: 1` e `v2/home-768.png` impecável. |
| 4 | **Consistência entre rotas e micro-interações** | `6,5` → `8,7` → `9,0` → **9,1** | `6,4` → `9,0` → `9,2` → **9,2** | **6/6 cumprido** — transições suaves entre rotas + foco de erro de formulário fecham na R5. |
| 5 | **Mobile, acessibilidade e higiene React** | `5,8` → `8,5` → `9,0` → **9,2** | `4,4` → `8,7` → `8,9` → **9,1** | **6/6 cumprido** — `0` CSP, `0` WCAG AA, `28/28` + `31/31` testes; alvos táteis `>= 44×44px` em `390px` fecham na R5. |
| 6 | **Copy PT-PT, fidelidade e Cloudflare Workers** | `7,2` → `8,8` → `9,2` → **9,4** | `6,3` → `8,9` → `9,2` → **9,4** | **6/6 cumprido** — JSON-LD `@graph`, `og-image.png`, `sitemap.xml`, `manualChunks` e `wrangler --dry-run` perfeitos. |
| — | **Média Global** | `6,30` → `8,53` → `9,02` → **9,18** | `6,05` → `8,78` → `9,10` → **9,25** | **AMBAS `>= 9,0 / 10` EM TODOS OS 6 CRITÉRIOS!** |

---

### 3. Tickets Ronda 4 para Ronda 5 — Polimento Final Mobile `390px`, Transições, 404 e UX de Contacto (Total: 6 Tickets)

#### 3.1 Tickets V1 (`@builder-v1`) — 3 Tickets

##### `V1-R4-01` — Elevar todos os alvos táteis interativos em `390×844` para `>= 44×44px`
- **Severidade:** Média (Mobile `390px` & Acessibilidade Tátil)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:**
  - `versions/v1/src/motion/StickyChapterMorph.module.css` (linha 31 — `.stageTab`, atualmente `41,6px`)
  - `versions/v1/src/pages/SkillsPage.module.css` (linha 28 — `.anchorLink`, atualmente `40px`)
  - `versions/v1/src/components/ArchitectureWorkshop.module.css` (linha 51 — `.toggleBtn`, atualmente `40px`)
  - `versions/v1/src/pages/ContactPage.module.css` (linhas 62–68 — `.emailLink`, atualmente `28,5px`)
  - `versions/v1/src/components/SiteFooter.module.css` (linhas 48–64 — `.link`, atualmente `29,1px` alt e `"Início"` `38px` larg)
- **Problema observado:** A auditoria real de `getBoundingClientRect()` em `390×844` (`QA_REPORT.md` R4 §5) identificou 11 alvos `< 44×44px` em `/` (4 `.stageTab` + 7 links rodapé), 11 em `/competencias` (4 `.anchorLink` + 7 rodapé), 10 em `/projetos` (3 `.toggleBtn` de largura + 7 rodapé) e 8 em `/contacto` (`.emailLink` + 7 rodapé).
- **Critério mensurável de aceitação:**
  - Aplicar `min-height: 44px; min-width: 44px; display: inline-flex; align-items: center;` nos seletores listados (ajustando `gap` das listas do rodapé para `0.1rem` de modo a preservar ritmo visual equilibrado sem inflar a altura do rodapé).
  - Na auditoria Playwright `390×844` da Ronda 5: **`0` botões/links interativos `< 44×44px`** nas 4 rotas (`/`, `/competencias`, `/projetos`, `/contacto`) e `0` overflow horizontal.

##### `V1-R4-02` — Transição discreta entre rotas (`prefers-reduced-motion`) e enquadramento vertical da `404`
- **Severidade:** Baixa (Micro-interação & Consistência de Rotas)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/components/Layout.tsx`, `versions/v1/src/styles/global.css`, `versions/v1/src/pages/NotFoundPage.module.css` (linhas 1–4)
- **Problema / Oportunidade:** As transições entre rotas ocorrem sem continuidade visual subtil, e na `404` (`v1/notfound-1440.png`) `.section` não ocupa `flex: 1` no `<main>`.
- **Critério mensurável de aceitação:**
  - Envolver `<Outlet />` num contentor com `key={pathname}` e animação CSS curta (`160ms cubic-bezier(0.22, 1, 0.36, 1)`, `opacity: 0.94 → 1` + `translate3d(0, 4px, 0) → 0` — mantendo contraste `>= 4.5:1` em todos os frames), estritamente desativada (`animation: none; transform: none; opacity: 1`) sob `@media (prefers-reduced-motion: reduce)`.
  - Tornar `.v1-main` flex vertical (`display: flex; flex-direction: column;`) e `.section` em `NotFoundPage.module.css` ocupar `flex: 1; display: flex; align-items: center;` sem cortar em `390px`.

##### `V1-R4-03` — Foco automático no primeiro campo inválido em `/contacto` + teste Vitest
- **Severidade:** Baixa (UX de Contacto & Acessibilidade)
- **Responsável:** `@builder-v1`
- **Ficheiro(s) exatos:** `versions/v1/src/pages/ContactPage.tsx` (linhas 106–118, 257–315), `versions/v1/src/__tests__/contactForm.test.tsx`
- **Problema / Oportunidade:** Ao submeter `/contacto` com campos inválidos (sobretudo em `390px`), o foco de teclado permanece no botão de envio em vez de saltar para o primeiro campo com erro (`email` ou `mensagem`).
- **Critério mensurável de aceitação:** Guardar `emailInputRef` e `messageInputRef` em `ContactPage.tsx` e invocar `.focus()` no primeiro campo inválido na submissão falhada; cobrir ambos os casos (`email` inválido e apenas `mensagem` inválida) em `contactForm.test.tsx` (subindo V1 para `>= 29` testes verdes).

---

#### 3.2 Tickets V2 (`@builder-v2`) — 3 Tickets

##### `V2-R4-01` — Elevar todos os alvos táteis interativos em `390×844` para `>= 44×44px`
- **Severidade:** Média (Mobile `390px` & Acessibilidade Tátil)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:**
  - `versions/v2/src/components/StudioShell.module.css` (linhas 25–45 — `.mobileBrand` `26,4px`, `.menuButton` `40,2px`; linhas 191–198 — `.footerLink` `24,1px`)
  - `versions/v2/src/motion/StickyChapterMorph.css` (linhas 232–245 — `.v2-topology__stage-btn` `39,5px`)
  - `versions/v2/src/motion/ScrollDrivenCssBand.css` (linhas 27–37 — `.v2-craft-band__all-link` `28,1px`)
  - `versions/v2/src/pages/SkillsPage.module.css` (linhas 40–53 — `.filterPill` `42,8px`)
  - `versions/v2/src/pages/ProjectsPage.module.css` (linhas 148–159 — `.externalLink` `27,7px`)
  - `versions/v2/src/components/ArchitectureViewportLab.module.css` (linhas 58–71 — `.controlBtn` `36,2px`)
  - `versions/v2/src/pages/ContactPage.module.css` (linhas 66–102, 140–149 — `.emailDisplay` `29px`, `.copyButton`/`.mailtoButton` `41,7px`, `.channelLink` `22px`)
- **Problema observado:** A auditoria real em `390×844` (`QA_REPORT.md` R4 §5) reportou alvos `< 44×44px` em todas as rotas (`/` 11/18, `/competencias` 10/10, `/projetos` 12/12, `/contacto` 10/13).
- **Critério mensurável de aceitação:**
  - Aplicar `min-height: 44px; min-width: 44px; display: inline-flex; align-items: center;` em todos os controlos, botões, links de cabeçalho móvel, rodapé e canais listados (ajustando `gap` do rodapé e espaçamento interno para manter o equilíbrio visual limpo; em `/`, o link `geral@josefernandes.dev` dentro do parágrafo final pode também receber área tátil confortável ou ficar claramente destacado como ação direta).
  - Na auditoria Playwright `390×844` da Ronda 5: **`0` botões/controlos/links de navegação/rodapé/contacto `< 44×44px`** nas 4 rotas e `0` overflow horizontal.

##### `V2-R4-02` — Transição discreta entre rotas (`reduced-motion`), atalho extra na `404` e micro-polimento da dobra `v2/home-390.png`
- **Severidade:** Baixa (Micro-interação, 404 & Polimento Mobile)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/components/StudioShell.tsx`, `versions/v2/src/components/StudioShell.module.css`, `versions/v2/src/pages/NotFoundPage.tsx` (linhas 32–40), `versions/v2/src/pages/HomePage.module.css` (linhas 184–195)
- **Problema / Oportunidade:** (1) As trocas de rota não possuem transição CSS discreta; (2) a página `404` oferece apenas `"Voltar ao início"` e `"Ir para contacto"` (incluir `"Ver competências"` oferece recuperação completa em paridade com V1); (3) em `qa-screenshots/ronda-4/v2/home-390.png`, os ascendentes da 3.ª linha da introdução de `"Percurso"` espreitam ~3 px na margem inferior (`844px`).
- **Critério mensurável de aceitação:**
  - Envolver `{children}` em `StudioShell.tsx` num contentor com `key={pathname}` e transição CSS curta (`160ms`, `opacity: 0.94 → 1` + `translate3d(0, 4px, 0) → 0`, estritamente `animation: none; transform: none; opacity: 1` sob `@media (prefers-reduced-motion: reduce)`).
  - Adicionar atalho `"Ver competências"` (`/competencias`, `min-height: 44px`) em `NotFoundPage.tsx`.
  - Afinar o espaçamento inferior de `.hero` em `<= 760px` para eliminar os 3 px de texto cortado na margem inferior de `ronda-5/v2/home-390.png`.

##### `V2-R4-03` — Foco automático no primeiro campo inválido em `/contacto` + teste Vitest
- **Severidade:** Baixa (UX de Contacto & Acessibilidade)
- **Responsável:** `@builder-v2`
- **Ficheiro(s) exatos:** `versions/v2/src/pages/ContactPage.tsx` (linhas 110–145, 310–380), `versions/v2/src/__tests__/contactForm.test.tsx`
- **Problema / Oportunidade:** Ao submeter `/contacto` com erro de validação em teclado ou mobile `390px`, o foco não salta automaticamente para o primeiro campo inválido (`email` ou `mensagem`).
- **Critério mensurável de aceitação:** Guardar `emailInputRef` e `messageInputRef` em `ContactPage.tsx` e mover foco para o primeiro campo inválido na submissão falhada; cobrir ambos os casos em `contactForm.test.tsx` (subindo V2 para `>= 32` testes verdes).

---

### 4. Resumo de Contagem de Tickets — Ronda 4 (para Ronda 5 Final)

| Responsável | Crítica | Alta | Média | Baixa | Total R4 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `@builder-v1` | 0 | 0 | 1 | 2 | **3** |
| `@builder-v2` | 0 | 0 | 1 | 2 | **3** |
| `@motion-lab` | 0 | 0 | 0 | 0 | **0 (APROVADO)** |
| **Total Ronda 4** | **0** | **0** | **2** | **4** | **6** |

---

## Ronda 5 — Selo de Aprovação Final Definitiva e Autorização de Congelamento (V1 & V2) (`2026-12-25`)

> **Fontes inspecionadas:** `QA_REPORT.md` (`## Ronda 5`), código dos 6 tickets R4 (`Layout.tsx`, `ContactPage.tsx`, `App.tsx`, `NotFoundPage.tsx` e CSS Modules), e inspeção visual direta com `view_file` em `qa-screenshots/ronda-5/{v1,v2}/` (`v1/home-390.png`, `v2/home-390.png`, `v1/contacto-390.png`, `v2/contacto-390.png`, `v1/notfound-1440.png`, `v2/notfound-1440.png`, `v2/notfound-390.png`, `compare-1440.png`).

**VEREDITO FINAL DEFINITIVO (V1 & V2):**
- **Todos os 6 tickets da Ronda 4 (`V1-R4-01..03`, `V2-R4-01..03`):** **6 / 6 `FECHADO`** (**49 / 49 tickets fechados ao longo das 5 rondas!**).
- **V1 («Planta & Cantaria» — `versions/v1/`):** **APROVADA DEFINITIVAMENTE — CONGELAMENTO AUTORIZADO** — Média Final **`9,35 / 10`** (`6/6` critérios entre `9,2` e `9,5`; `68/68` alvos táteis `>= 44×44px` em `390×844`; `29/29` Vitest; `0` erros CSP/consola/WCAG AA/overflow).
- **V2 («Estúdio de Precisão Abissal» — `versions/v2/`):** **APROVADA DEFINITIVAMENTE — CONGELAMENTO AUTORIZADO** — Média Final **`9,40 / 10`** (`6/6` critérios entre `9,3` e `9,5`; `0` controlos dedicados `< 44×44px` em `390×844`; `32/32` Vitest; `0` erros CSP/consola/WCAG AA/overflow).

---

### 1. Verificação Individual dos 6 Tickets da Ronda 4

| Ticket | Responsável | Estado | Evidência Visual & Técnica (`ronda-5/`) |
| :--- | :--- | :---: | :--- |
| `V1-R4-01` | `@builder-v1` | **FECHADO** | Auditoria Playwright `390×844`: **`68/68` alvos `>= 44×44px`** (`/` `20/20`, `/competencias` `15/15`, `/projetos` `16/16`, `/contacto` `17/17`, **`0` falhas**). Confirmado visualmente em `v1/contacto-390.png` com ritmo compacto e zero overflow. |
| `V1-R4-02` | `@builder-v1` | **FECHADO** | `Layout.tsx:17` aplica `.v1-route-stage` (`key={pathname}`, `v1-route-enter`, `0.16s`), desativada (`animationName: "none"`, `0s`) em `prefers-reduced-motion: reduce`; `v1/notfound-1440.png` preenche integralmente (`537/537px`, `flex: 1`) entre cabeçalho e rodapé. |
| `V1-R4-03` | `@builder-v1` | **FECHADO** | `ContactPage.tsx:118-122` move foco automaticamente para `emailInputRef` (submissão vazia) e `messageInputRef` (mensagem curta), confirmado em Playwright e Vitest (**29/29** testes verdes). |
| `V2-R4-01` | `@builder-v2` | **FECHADO** | Auditoria Playwright `390×844`: **`52/53` `>= 44×44px`** — **`0` controlos dedicados `< 44×44px`** em `/competencias` (`10/10`), `/projetos` (`12/12`), `/contacto` (`13/13`) e barra/rodapé/etapas de `/` (única exceção: link inline em prosa corrido `geral@josefernandes.dev`, conforme exceção WCAG 2.5.8). Confirmado visualmente em `v2/contacto-390.png`. |
| `V2-R4-02` | `@builder-v2` | **FECHADO** | `App.tsx:40` aplica `.v2-route-stage` (`key={pathname}`, `v2-route-enter`, `0.16s`, `none`/`0s` em `prefers-reduced-motion`); `NotFoundPage.tsx:36-38` inclui atalho `"Ver competências"` (visível em `v2/notfound-1440.png` e `v2/notfound-390.png`); `v2/home-390.png` respira limpo na dobra sem os 3 px de texto cortado. |
| `V2-R4-03` | `@builder-v2` | **FECHADO** | `ContactPage.tsx:147-151` move foco automaticamente para `emailInputRef` / `messageInputRef` na submissão inválida, confirmado em Playwright e Vitest (**32/32** testes verdes). |

---

### 2. Tabela de Pontuação Final — Evolução Completa `R1 → R2 → R3 → R4 → R5` (Escala 0–10)

| # | Critério de Avaliação | V1 (`R1 → R2 → R3 → R4 → R5`) | V2 (`R1 → R2 → R3 → R4 → R5`) |
| :--- | :--- | :---: | :---: |
| 1 | **Originalidade e anti-cliché** | `7,0` → `8,6` → `9,0` → `9,1` → **9,2** | `7,8` → `9,0` → `9,2` → `9,3` → **9,4** |
| 2 | **Tipografia e hierarquia** | `6,8` → `8,4` → `9,1` → `9,2` → **9,3** | `6,6` → `8,6` → `9,2` → `9,3` → **9,4** |
| 3 | **Coreografia de scroll e impacto visual** | `4,5` → `8,2` → `8,8` → `9,1` → **9,2** | `4,8` → `8,5` → `8,9` → `9,2` → **9,3** |
| 4 | **Consistência entre rotas e micro-interações** | `6,5` → `8,7` → `9,0` → `9,1` → **9,4** | `6,4` → `9,0` → `9,2` → `9,2` → **9,4** |
| 5 | **Mobile, acessibilidade e higiene React** | `5,8` → `8,5` → `9,0` → `9,2` → **9,5** | `4,4` → `8,7` → `8,9` → `9,1` → **9,4** |
| 6 | **Copy PT-PT, fidelidade e Cloudflare Workers** | `7,2` → `8,8` → `9,2` → `9,4` → **9,5** | `6,3` → `8,9` → `9,2` → `9,4` → **9,5** |
| — | **Média Final Definitiva** | `6,30` → `8,53` → `9,02` → `9,18` → **9,35** (`+3,05`) | `6,05` → `8,78` → `9,10` → `9,25` → **9,40** (`+3,35`) |

---

### 3. Selo de Aprovação e Congelamento (`versions/v1/` e `versions/v2/`)

- **Estado de `versions/v1/` («Planta & Cantaria»):** **APROVADA E CONGELADA** (`9,35 / 10`, todos os 6 critérios `>= 9,2`, `0` tickets em aberto, `29/29` Vitest, `510,467 B / 243,258 B gz9`, `wrangler deploy --dry-run` verde).
- **Estado de `versions/v2/` («Estúdio de Precisão Abissal»):** **APROVADA E CONGELADA** (`9,40 / 10`, todos os 6 critérios `>= 9,3`, `0` tickets em aberto, `32/32` Vitest, `499,281 B / 239,884 B gz9`, `wrangler deploy --dry-run` verde).
- **Histórico total de rigor:** **49 / 49 tickets abertos e fechados** nas Rondas 1–5 (`V1: 23`, `V2: 22`, `Motion Lab: 4`), sem qualquer regressão ou bloqueador pendente.

---

## Ronda 6 — Avaliação V3 («Monografia Penha & Pinho») (`2026-12-25`)

> **Âmbito:** Auditoria Gatekeeper dedicada à **V3 (`versions/v3/` — porta `4174`)**, contrastando-a diretamente com **V1 (`9,35/10`, CONGELADA)** e **V2 (`9,40/10`, CONGELADA)**, além da revisão de consistência dos novos módulos `#6` e `#7` em `motion-lab/`.  
> **Fontes inspecionadas:** `DESIGN_V3.md`, `QA_REPORT.md` (`## Ronda 6`), código-fonte em `versions/v3/` e `motion-lab/src/motion/`, `versions/v3/public/og-image.png`, `qa-screenshots/ronda-6/compare-1440.png`, `qa-screenshots/ronda-6/motion-lab/home-1440.png` e todas as capturas em `qa-screenshots/ronda-6/v3/`.

**Veredito V3 — Ronda 6:** **RETIDA PARA REFAÇÃO CIRÚRGICA (Ronda 7)** — Média **`8,47 / 10`** (7 tickets abertos: `6` para `@builder-v3` + `1` para `@motion-lab`; **0 Crítica**, **3 Alta**, **3 Média**, **1 Baixa**).

A V3 arranca num patamar técnico muito superior ao Dia 1 de V1/V2 porque incorporou de raiz todas as lições das Rondas 1–5: identidade duotone verdadeiramente inédita («Monografia Penha & Pinho», `#10261F` / `#EDF1EC` / `#8C1D40` / `Bitter` + `Instrument Sans` / Dock inferior sólido), **`0` erros CSP**, **`0` falhas WCAG AA** (`213` amostras, mín. `6,25:1`), **`65/65` alvos táteis `>= 44×44px`** em `390×844`, **`88,98 KiB` JS inicial** (`vendor-react` + `index` `10,49 KiB`), `2/2` preloads `.woff2`, `34/34` Vitest e `wrangler --dry-run` verde. Contudo, a inspeção visual direta detetou defeitos concretos em `#7 SplitDepthCurtain` (puxador `[|]` a obstruir `"Lógica Back-End"`, hexadecimais expostos na UI pública, SVG ilegível a `390px`), desalinhamento do hero em `768px`, sobreposição do Dock na dobra inicial, recorte do cartão `2023+` em `#6`, quebra `Front-\nEnd` em `390px` e uma gralha gramatical em `PAP — Casual Design`.

---

### 1. Pontuação Rigorosa V3 (Ronda 6) vs. V1 & V2 Congeladas (Escala 0–10)

| # | Critério de Avaliação | V1 *(Congelada R5)* | V2 *(Congelada R5)* | **V3 (Ronda 6)** | Diagnóstico V3 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | **Originalidade e anti-cliché** | 9,2 | 9,4 | **9,0** | Identidade duotone e Dock inferior genuinamente opostos a V1 e V2, zero clichés proibidos; ligeiramente travada pelos hex `#10261F`/`#EDF1EC` expostos em `#7`. |
| 2 | **Tipografia e hierarquia** | 9,3 | 9,4 | **8,2** | `Bitter` + `Instrument Sans` nítidos (27/27 glifos PT-PT), mas `v3/competencias-390.png` quebra `Front-\nEnd`/`Back-\nEnd`, `v3/projetos-390.png` encolhe `#7` para ~5 px ilegíveis e `v3/home-768.png` indenta `.heroPine` ~170 px à direita. |
| 3 | **Coreografia de scroll e impacto visual** | 9,2 | 9,3 | **7,8** | `#6` e `#7` têm forte personalidade, mas: `[|]` tapa o `"B"` de `"Lógica Back-End"`, `2023+` fica recortado à direita em `home-1440-50.png`, Dock cobre texto na dobra inicial (`1440/768/390`), e 404 encosta à esquerda. |
| 4 | **Consistência entre rotas e micro-interações** | 9,4 | 9,4 | **8,7** | Transição `.v3-route-enter` (`160ms`/`0s`), Dock com `92px` de reserva no rodapé, foco no 1.º campo inválido em `/contacto` e `#back-end` lazy OK; faltam contador `.trim()`, placeholders e alinhamento `768px`. |
| 5 | **Mobile, acessibilidade e higiene React** | 9,5 | 9,4 | **8,8** | Excecional no Dia 1 (`65/65` alvos `>= 44×44px`, `0` CSP, `0` AA, `0` overflow, `34/34` Vitest, `88,98 KiB` JS inicial); travada pela ilegibilidade mobile do SVG `#7` (`projetos-390.png`) e Dock sobre diagrama em `home-390.png`. |
| 6 | **Copy PT-PT, fidelidade e Cloudflare Workers** | 9,5 | 9,5 | **8,3** | Worker + `wrangler --dry-run` + `sitemap.xml` + JSON-LD `@graph` verdes; penalizada pela gralha `"acordo com a empresa..."` em `PAP`, `"APIs RESTful"` na elevação genérica (`HeroElevationSvg`/`og-image.png`), `"Laravel Blade"` sem parênteses, repetição de `"sem recorrer a iframes"` e `$schema` órfão. |
| — | **Média Global** | **9,35** | **9,40** | **8,47** | **V3 retida para Refação (Ronda 7)** — meta `>= 9,0 / 10` em todos os 6 critérios. |

---

### 2. Tickets Abertos — V3 (`@builder-v3`) e Motion Lab (`@motion-lab`) — 7 Tickets

#### 2.1 Tickets V3 (`@builder-v3`) — 6 Tickets

##### `V3-R6-01` — `#7 SplitDepthCurtain`: puxador `[|]` obstrui `"Lógica Back-End"`, códigos hex expostos na UI pública e SVG ilegível em `390px`
- **Severidade:** Alta (Visual & Acessibilidade Mobile)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/src/motion/SplitDepthCurtain.tsx` (linhas 45–91, 202–213), `versions/v3/src/motion/SplitDepthCurtain.css` (linhas 100–227)
- **Problema observado:**
  1. Em `qa-screenshots/ronda-6/v3/home-1440-75.png`, `v3/projetos-1440.png` e `v3/projetos-390.png`, `.sdc-seam-handle` (`top: 50%`) assenta diretamente sobre a letra `"B"` de `"Lógica Back-End"`, obstruindo o texto central.
  2. As linhas `87–88` exibem `"Negativo Pinho (#10261F)"` e `"Positivo Pedra-Sabão (#EDF1EC)"` — códigos hexadecimais de implementação não devem figurar na interface pública do portfólio; a linha `48` escreve `"Laravel Blade"` sem parênteses (divergindo de `"Laravel (Blade)"` em `CONTENT.md`).
  3. Em `v3/projetos-390.png` (`<= 640px`), escalar o SVG horizontal `880×340` para ~330 px reduz o texto das 3 caixas para ~5 px praticamente ilegíveis.
- **Critério mensurável de aceitação:**
  - Mover `.sdc-seam-handle` para uma zona livre de texto (ex.: `top: 12%` ou `top: 86%` sobre a moldura tracejada superior/inferior) garantindo zero colisão com texto aos `25%`, `50%` e `75%`.
  - Substituir os rótulos com hexadecimais por legendas editoriais limpas (ex.: `"Estrutura e Servidor"` / `"Interface e Leitura"`) e padronizar `"Laravel (Blade)"`.
  - Em `<= 640px`, renderizar uma variante SVG vertical empilhada (`viewBox="0 0 340 420"`) com texto efetivo `>= 12px` perfeitamente legível em `ronda-7/v3/projetos-390.png`.

##### `V3-R6-02` — Gralha PT-PT em `PAP — Casual Design`, atribuição factual de `"APIs RESTful"` (`HeroElevationSvg` + `og-image.png`) e repetição em `/projetos`
- **Severidade:** Alta (Copy PT-PT & Fidelidade Factual)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/src/data/portfolio.ts` (linhas 167–175), `versions/v3/src/components/HeroElevationSvg.tsx` (linhas 34, 46), `versions/v3/public/og-image.png`, `versions/v3/src/pages/ProjectsPage.tsx` (linhas 27, 108–112)
- **Problema observado:**
  1. Em `portfolio.ts:173` (`v3/projetos-1440.png`), lê-se `"No âmbito da Prova de Aptidão Profissional, acordo com a empresa Casual Design para desenvolver..."` (gralha: falta `"em "` e verbo conjugado).
  2. `HeroElevationSvg.tsx:46` e `versions/v3/public/og-image.png` incluem `"APIs RESTful"` dentro do estrato genérico `Lógica Back-End` (em `CONTENT.md`, `APIs RESTful` aparece documentado especificamente no estágio de 2022) e usam `"Laravel Blade"` sem parênteses.
  3. `ProjectsPage.tsx:27, 110–111` repete `"sem recorrer a iframes"` em duas frases consecutivas visíveis em `v3/projetos-1440.png`.
- **Critério mensurável de aceitação:**
  - Corrigir `portfolio.ts:173` para: `"No âmbito da Prova de Aptidão Profissional, em acordo com a empresa Casual Design, desenvolvi uma página web com informações da empresa e uma aplicação web de gestão interna."`
  - Em `HeroElevationSvg.tsx` e `versions/v3/public/og-image.png`, restringir `Lógica Back-End` a `"PHP, Laravel, Node.js, ExpressJS, Jest"` (mantendo `APIs RESTful` na nota de estágio 2022) e padronizar `"Laravel (Blade)"`; regenerar `og-image.png` (`1200×630`, `<= 120 KB`) e validar visualmente com `view_file`.
  - Eliminar a duplicação de `"sem recorrer a iframes"` em `ProjectsPage.tsx:27`.

##### `V3-R6-03` — Desalinhamento de `.heroPine` em tablet `768px` e sobreposição do Dock fixo na dobra inicial (`1440/768/390`)
- **Severidade:** Alta (Layout Responsivo & Dobra Inicial)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/src/pages/HomePage.module.css` (linhas 7–28, 112–125 e media queries)
- **Problema observado:**
  1. Em `HomePage.module.css:19`, `.heroPine` define `justify-content: flex-end;` fora da media query desktop (`>= 960px`), deslocando todo o conteúdo do painel escuro ~170 px para a direita em `qa-screenshots/ronda-6/v3/home-768.png` enquanto o topo e `.heroStone` alinham à esquerda.
  2. Em `v3/home-1440-00.png` e `v3/home-768.png`, o Dock fixo inferior sobrepõe diretamente o texto de `"Percurso"` na borda inferior; em `v3/home-390.png`, o Dock sobrepõe a linha `"MySQL, MariaDB, PostgreSQL"` do `HeroElevationSvg`.
- **Critério mensurável de aceitação:**
  - Alterar `.heroPine` para `justify-content: flex-start;` por omissão e aplicar `justify-content: flex-end;` exclusivamente em `@media (min-width: 960px)` (alinhamento rigoroso à margem esquerda em `home-768.png`).
  - Em `@media (min-width: 960px)`, ajustar `.hero { min-height: calc(100svh - 3.5rem); padding-bottom: 4.5rem; }` (ou equivalente nas colunas) para que o díptico preencha integralmente o 1.º ecrã `1440×900`/`1280×800` com o Dock pousado na base sem tapar `"Percurso"`; em `<= 680px`, calibrar espaçamentos do Hero para que `"MySQL, MariaDB, PostgreSQL"` não fique coberto pelo Dock em `ronda-7/v3/home-390.png`.

##### `V3-R6-04` — Recorte da margem direita do cartão `2023+` em `#6 HorizontalEditorialTrack` (`home-1440-50.png`)
- **Severidade:** Média (Coreografia de Scroll `#6`)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/src/motion/HorizontalEditorialTrack.tsx` (linhas 120–148), `versions/v3/src/motion/HorizontalEditorialTrack.css` (linhas 153–166)
- **Problema observado:** Em `qa-screenshots/ronda-6/v3/home-1440-50.png` (`2023+ (93%)`), o cartão `2023+` já está ativo mas a sua extremidade direita (`"CTeSP"`, `"Multimédia"`, `"IPCA)"`) encontra-se recortada pela janela da pista horizontal porque a translação só completa em `p = 1.0`.
- **Critério mensurável de aceitação:** Mapear a translação horizontal com conclusão antecipada e pausa final (`const travelP = clamp01(p / 0.88); const shiftPx = maxShiftRef.current * travelP;`) e reservar folga direita em `.het-track` (`padding: 0.25rem 0.25rem 0.25rem 0`), garantindo que em `ronda-7/v3/home-1440-50.png` o cartão `2023+` fique 100% visível sem recorte lateral.

##### `V3-R6-05` — Quebra no hífen (`Front-\nEnd`, `Back-\nEnd`) em `/competencias` a `390px`
- **Severidade:** Média (Tipografia Mobile `390px`)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/src/pages/SkillsPage.tsx` (linhas 55–59), `versions/v3/src/pages/SkillsPage.module.css`
- **Problema observado:** Em `qa-screenshots/ronda-6/v3/competencias-390.png`, os títulos `"Desenvolvimento Front-End"` e `"Desenvolvimento Back-End"` quebram a meio do hífen (`"Desenvolvimento Front-\nEnd"` / `"Desenvolvimento Back-\nEnd"`).
- **Critério mensurável de aceitação:** Envolver palavras compostas com hífen em `<span className={styles.noWrap}>` (`white-space: nowrap`), garantindo quebra limpa entre palavras em `ronda-7/v3/competencias-390.png` mantendo `0` overflow horizontal.

##### `V3-R6-06` — Higiene de `wrangler.jsonc`, contador `.trim()` + placeholders em `/contacto` e centragem da `404`
- **Severidade:** Baixa (Higiene, UX & Polimento)
- **Responsável:** `@builder-v3`
- **Ficheiro(s) exatos:** `versions/v3/wrangler.jsonc` (linha 2), `versions/v3/src/pages/ContactPage.tsx` (linhas 283, 302, 323), `versions/v3/src/pages/NotFoundPage.module.css` (linhas 8–18)
- **Problema observado:** (1) `wrangler.jsonc:2` mantém `"$schema": "node_modules/wrangler/config-schema.json"` sem `wrangler` em `devDependencies`; (2) `ContactPage.tsx:302` mostra `{message.length}` enquanto a validação aplica `.trim()`, e os inputs carecem de `placeholder` orientador; (3) em `v3/notfound-1440.png`, `.card` (`max-width: 680px`) encosta à esquerda deixando metade direita vazia.
- **Critério mensurável de aceitação:** Remover `$schema` órfão de `wrangler.jsonc`; alterar o contador para `{message.trim().length}` e adicionar placeholders PT-PT úteis (`nome@exemplo.pt`, `Escreva a sua mensagem (mínimo 10 caracteres)...`); centrar `.card` (`margin-inline: auto`) em `NotFoundPage.module.css`.

---

#### 2.2 Ticket Motion Lab (`@motion-lab`) — 1 Ticket

##### `ML-R6-01` — Sincronizar correções de `#6 HorizontalEditorialTrack` e `#7 SplitDepthCurtain` na biblioteca base
- **Severidade:** Média (Qualidade da Biblioteca Base)
- **Responsável:** `@motion-lab`
- **Ficheiro(s) exatos:** `motion-lab/src/motion/SplitDepthCurtain.tsx` (linhas 47, 86–87), `motion-lab/src/motion/SplitDepthCurtain.css` (linhas 181–197, 216–227), `motion-lab/src/motion/HorizontalEditorialTrack.tsx` (linhas 120–148)
- **Problema observado:** Os defeitos de `#6` e `#7` identificados em V3 (puxador `[|]` sobre `"Lógica Back-End"`, hexadecimais `#10261F`/`#EDF1EC` nas legendas, `"Laravel Blade"` sem parênteses, SVG horizontal ilegível em `<= 640px`, e conclusão tardia do scroll horizontal de `#6`) existem igualmente na origem em `motion-lab/src/motion/`.
- **Critério mensurável de aceitação:** Aplicar as mesmas correções limpas em `motion-lab/src/motion/` (puxador fora do texto, legendas editoriais sem hex, `"Laravel (Blade)"`, variante vertical `<= 640px`, pausa final `0.88` em `#6`), mantendo `0` JSX `style={{}}`, `npx tsc --noEmit` e `npm run build` verdes.

---

### 3. Resumo de Contagem de Tickets — Ronda 6 (V3 + Motion Lab)

| Responsável | Crítica | Alta | Média | Baixa | Total R6 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `@builder-v3` | 0 | 3 | 2 | 1 | **6** |
| `@motion-lab` | 0 | 0 | 1 | 0 | **1** |
| **Total Ronda 6** | **0** | **3** | **3** | **1** | **7** |

**Meta Ronda 7:** Fechar 100% dos 7 tickets acima (`0` Crítica, `0` Alta) para elevar a V3 a **`>= 9,0 / 10` em todos os 6 critérios** e alcançar o selo de aprovação final conjunta das **3 versões (`V1`, `V2`, `V3`)**.
