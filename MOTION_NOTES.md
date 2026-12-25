# MOTION_NOTES.md — Avaliação Técnica e Editorial do Laboratório de Movimento

> **Sandbox**: `/home/antigravity/JoseFernandes15/Portfolio/motion-lab/` (`base: "/"`, servida em `http://localhost:4173` pelo `serve-compare.mjs`)
> **Módulos copiáveis**: `motion-lab/src/motion/` (100% autocontidos: apenas importam `react` e ficheiros relativos dentro de `src/motion/`)
> **Stack**: React `19.3.1`, Vite `8.4.6`, TypeScript `5.8.3`, zero bibliotecas externas de animação.
> **Verificação executada**: `npx tsc --noEmit` (0 erros), `npm run build` (0 erros), validação em Chromium headless (`1280×800` e `390×844` com `React.StrictMode`, 0 erros/avisos na consola, 0 overflow horizontal em todas as vistas e com simulação de movimento reduzido).

---

## 1. Peso Medido no Build (`dist/`) e por Módulo

### 1.1 Assets de Produção em `motion-lab/dist/`

| Ficheiro | Tamanho Raw | Tamanho Gzip (nível 9 / Vite) | Observações |
| --- | ---: | ---: | --- |
| `dist/index.html` | 672 B | 434 B | Entrada PT-PT limpa com `<link rel="icon">`, zero CDNs externos |
| `dist/favicon.svg` | 306 B | 228 B | Ícone vetorial local da sandbox (0 erros 404 na consola) |
| `dist/assets/index-C14ODgFq.css` | 22 144 B (22,14 kB) | 4 848 B (4,87 kB) | CSS da sandbox + 5 protótipos combinados (zero estilos inline JSX) |
| `dist/assets/index-C3mVUNal.js` | 246 185 B (246,18 kB) | 76 014 B (76,97 kB) | Inclui runtime React 19 + ReactDOM (~68 kB gzip) + sandbox + 5 protótipos |
| **Total `dist/`** | **269 307 B (269,3 kB)** | **81 524 B (~81,5 kB)** | Sem dependências de animação externas |

### 1.2 Peso Isolado dos Módulos em `src/motion/` (Minificado, excluindo `react`)

> Medido via bundle ESM minificado com `vite.build` (`external: ["react", "react-dom", "react/jsx-runtime"]`). Cada protótipo inclui os hooks partilhados que importa; o **pacote completo** deduplica os hooks partilhados.

| Módulo | JS Raw (Gzip) | CSS Raw (Gzip) | Total Raw (Gzip) |
| --- | ---: | ---: | ---: |
| `math.ts` | 471 B (264 B) | — | 471 B (264 B) |
| `motionContext.tsx` | 372 B (238 B) | — | 372 B (238 B) |
| `supportsScrollDrivenCss.ts` | 214 B (163 B) | — | 214 B (163 B) |
| `usePrefersReducedMotion.ts` | 990 B (434 B) | — | 990 B (434 B) |
| `useInViewport.ts` | 749 B (450 B) | — | 749 B (450 B) |
| `useScrollProgress.ts` | 1 777 B (792 B) | — | 1 777 B (792 B) |
| **1. `StickyChapterMorph`** | 9 489 B (3 099 B) | 6 007 B (1 817 B) | **15 496 B (4 916 B)** |
| **2. `ScrollDrivenCssBand`** | 6 619 B (2 568 B) | 4 968 B (1 372 B) | **11 587 B (3 940 B)** |
| **3. `BlueprintPathDiagram`** | 12 095 B (3 523 B) | 2 126 B (933 B) | **14 221 B (4 456 B)** |
| **4. `ScrollReactiveCanvasField`** | 8 027 B (2 962 B) | 1 447 B (659 B) | **9 474 B (3 621 B)** |
| **5. `KineticTypeMask`** | 5 865 B (2 143 B) | 1 687 B (631 B) | **7 552 B (2 774 B)** |
| **Pacote completo `src/motion/`** | **29 465 B (7 977 B)** | **16 183 B (3 696 B)** | **45 648 B (11 673 B)** |

**Conclusão de orçamento**: toda a biblioteca de 5 protótipos + hooks pesa **11,67 kB gzip** no total — cerca de 3× a 4× mais leve do que incluir Framer Motion ou GSAP + ScrollTrigger, e cada versão (`V1` ou `V2`) pode copiar apenas 2 ou 3 módulos por ~5–7 kB gzip efetivos.

---

## 2. Arquitetura dos Hooks Base (`src/motion/`)

- **`usePrefersReducedMotion(override?)`**: lê `(prefers-reduced-motion: reduce)` de forma síncrona no primeiro render (evitando flash de animação), subscreve eventos `change` do `MediaQueryList` (com cleanup e compatibilidade legada), e aceita tanto override direto por prop como via `MotionOverrideProvider` (usado na sandbox; desnecessário em produção, onde o contexto devolve `null`).
- **`useScrollProgress(ref, options)`**: calcula progresso determinístico `0..1` nos modos `sticky`, `viewport` e `reveal`. Usa listener `scroll` e `resize` com `{ passive: true }`, limita medições a um único `requestAnimationFrame` por frame, e suporta `emitState: false` com callback `onProgress` para atualizar CSS custom properties, atributos SVG ou Canvas diretamente no frame sem disparar reconciliação React. Separa explicitamente **`disabled`** (para `prefers-reduced-motion`, que aplica de imediato `fallbackProgress`) de **`paused`** (para `!inViewport` ou modo compacto manual, que suspende listeners e cancela `rAF` **sem** invocar `onProgress(fallbackProgress)` nem sobrescrever o progresso atual).
- **`useInViewport(ref, options)`**: envolve `IntersectionObserver` com serialização estável de `threshold` (evita recriação em StrictMode), modo `once`, e `observer.disconnect()` no cleanup.

---

## 3. Avaliação Individual dos Protótipos

### 3.1 `StickyChapterMorph` (`StickyChapterMorph.tsx` + `StickyChapterMorph.css`)

- **Impacto visual e adequação editorial**: Elevado. Traduz o processo real de desenvolvimento Full-Stack de José Fernandes (Planeamento, Base de Dados, Lógica Back-End e Interface Front-End/Publicação) numa narrativa guiada por scroll onde o artefacto geométrico central muda continuamente de proporção e camadas conforme o leitor avança pelos capítulos. É o protótipo mais forte para ancorar a secção central de método/percurso sem recorrer a fotografias inexistentes.
- **Fluidez (60fps / propriedades GPU)**: Excelente. Usa `emitState: false` em `useScrollProgress`, escrevendo diretamente CSS custom properties (`--scm-p`, `--scm-clip`, `--scm-core-*`, `--scm-p1/p2/p3-*`) dentro do rAF. Só atualiza estado React 4 vezes ao longo de todo o percurso (nas transições de capítulo). Todas as animações usam exclusivamente `transform: translate3d / scale / rotate`, `scaleX`, `opacity` e `clip-path: polygon(...)`.
- **Peso no bundle**: 15,50 kB raw / **4,92 kB gzip** (JS + CSS isolado; menos ~1,2 kB quando partilha hooks com outros módulos).
- **Comportamento mobile (`390px`)**: Testado em `390×844` com `overflowX: false` (390/390 px). Abaixo de `820px`, o layout empilha o palco geométrico (16:10 compacto) por cima dos capítulos e reduz a pista para `250vh`. Atenção crítica na integração: nenhum contentor ascendente pode usar `overflow: hidden` ou `overflow-x: hidden` (usar `overflow-x: clip` no `body`), caso contrário o `position: sticky` deixa de fixar.
- **Cleanup React StrictMode**: Rigoroso. `useScrollProgress` cancela qualquer `rafId` pendente, marca flag `disposed` e remove os listeners `scroll`/`resize` no desmonte. Zero avisos.
- **Fallback `prefers-reduced-motion`**: Colapsa `min-height: 290vh` para `auto`, desativa `position: sticky`, remove `will-change`, destaca todos os capítulos com opacidade total e apresenta o artefacto arquitetónico no estado final montado (`progress = 1`), sem registar listeners de scroll.

### 3.2 `ScrollDrivenCssBand` (`ScrollDrivenCssBand.tsx` + `ScrollDrivenCssBand.css`)

- **Impacto visual e adequação editorial**: Muito bom e extremamente contido. Ideal para secções de competências técnicas (Base de Dados, Back-End, Front-End) ou destaques estruturais onde se pretende revelação arquitetónica com `clip-path` e paralaxe subtil de profundidade sem ocupar a altura vertical de uma pista `sticky`.
- **Fluidez (60fps / propriedades GPU)**: Excelente — corre **100% na thread do compositor** em browsers com suporte a `@supports (animation-timeline: view())` (Chromium moderno, Edge, Safari recente), com **zero execução de JavaScript durante o scroll** (`jsDisabled = true`). Em browsers sem suporte nativo (ex.: Firefox sem flag), ativa automaticamente o fallback via `useInViewport` + `useScrollProgress` (`emitState: false`) que anima as mesmas propriedades GPU (`transform: translate3d/scale`, `opacity`, `clip-path: inset(...)`).
- **Peso no bundle**: 11,59 kB raw / **3,94 kB gzip** (JS + CSS isolado).
- **Comportamento mobile (`390px`)**: Testado a `390px` com `overflowX: false`. Abaixo de `820px`, as 3 colunas passam a pilha vertical limpa com revelação progressiva individual à medida que cada bloco entra no ecrã.
- **Cleanup React StrictMode**: Rigoroso. No modo CSS nativo não cria listeners de scroll; no modo fallback, desconecta `IntersectionObserver` e cancela rAF/listeners no cleanup, removendo também propriedades inline quando muda de modo.
- **Fallback `prefers-reduced-motion`**: Dupla proteção — regra CSS `@media (prefers-reduced-motion: reduce)` e atributo `[data-reduced-motion="true"]` forçam `animation: none !important`, `transform: none !important`, `opacity: 1` e `clip-path: inset(0)` de imediato, sem listeners JS.

### 3.3 `BlueprintPathDiagram` (`BlueprintPathDiagram.tsx` + `BlueprintPathDiagram.css`)

- **Impacto visual e adequação editorial**: Elevado e altamente distintivo para um portfólio de engenharia Full-Stack. O desenho técnico em SVG liga visualmente a camada de dados (`MySQL / PostgreSQL / MariaDB`) ao núcleo de lógica (`Laravel / Node / Express`) e à interface web (`TypeScript / Angular / HTML / CSS`), com morphing contínuo do polígono central (8 vértices interpolados) e traçado de circuitos (`stroke-dashoffset`) guiados pelo scroll.
- **Fluidez (60fps / propriedades GPU)**: Muito boa. Evita chamadas síncronas a `getTotalLength()` graças a `pathLength={100}` nativo do SVG (zero layout thrashing). Atualiza `strokeDashoffset`, atributo `d` do polígono central e `transform="translate(x, y)"` dos dois pacotes diretamente via refs dentro do rAF (`emitState: false`), pausando totalmente fora da viewport via `useInViewport`.
- **Peso no bundle**: 14,22 kB raw / **4,46 kB gzip** (JS + CSS isolado).
- **Comportamento mobile (`390px`)**: Testado a `390px` com `overflowX: false`. O `viewBox="0 0 840 320"` escala proporcionalmente sem quebrar o diagrama, e os cartões descritivos das 3 camadas empilham-se em coluna única abaixo de `760px`. Em ecrãs muito estreitos (`390px`), o texto interno do SVG fica compacto mas legível, sendo reforçado imediatamente pela legenda de camadas por baixo.
- **Cleanup React StrictMode**: Rigoroso. Observador de viewport e listener de scroll limpos em `useEffect`; sem timers ou mutações globais.
- **Fallback `prefers-reduced-motion`**: Define imediatamente `stroke-dashoffset: 0`, desenha o estado final do polígono central, posiciona os nós finais e ilumina as três camadas na legenda, sem ativar listeners de scroll.

### 3.4 `ScrollReactiveCanvasField` (`ScrollReactiveCanvasField.tsx` + `ScrollReactiveCanvasField.css`)

- **Impacto visual e adequação editorial**: Muito bom como textura arquitetónica/atmosférica subtil (secção de identidade/hero escuro ou banda separadora de engenharia). O campo vetorial orientado a um ponto focal que percorre as curvas topográficas dá sensação tátil e matemática sem distrair da leitura.
- **Fluidez (60fps / propriedades GPU)**: Muito boa e energeticamente eficiente. Ao contrário de backgrounds Canvas que correm num loop infinito de 60fps mesmo com a página parada, este módulo só redesenha quando o progresso de scroll muda ou o contentor é redimensionado. Limita explicitamente `devicePixelRatio` a `Math.min(dpr, 2)` (protege memória e fill-rate em telemóveis 3x), reduz densidade da grelha abaixo de `480px` (10×6 em vez de 18×9), e pausa completamente fora da viewport via `IntersectionObserver`.
- **Peso no bundle**: 9,47 kB raw / **3,62 kB gzip** (JS + CSS isolado).
- **Comportamento mobile (`390px`)**: Testado a `390px` com `overflowX: false`. `ResizeObserver` recalibra a dimensão lógica e o buffer físico ao alterar orientação ou largura, e a altura fluida (`clamp(240px, 40vw, 360px)`) evita ocupar demasiado ecrã vertical em telemóvel.
- **Cleanup React StrictMode**: Rigoroso. `ResizeObserver.disconnect()` (com fallback `window.resize`), `IntersectionObserver.disconnect()` e cancelamento de `requestAnimationFrame` garantidos no desmonte.
- **Fallback `prefers-reduced-motion`**: Desenha um único frame topográfico equilibrado (`STATIC_PROGRESS = 0.52`) no mount e em eventuais resizes, mantendo zero listeners de scroll.

### 3.5 `KineticTypeMask` (`KineticTypeMask.tsx` + `KineticTypeMask.css`)

- **Impacto visual e adequação editorial**: Limpo, cirúrgico e muito eficaz para transições editoriais ou declarações tipográficas de abertura de secção (ex.: *"Do planeamento à publicação."*). Sem clichés de fade-slide-up genérico: utiliza máscara horizontal `clip-path: inset(...)` escalonada por linha combinada com deriva horizontal oposta subtil.
- **Fluidez (60fps / propriedades GPU)**: Excelente. Apenas `clip-path`, `transform: translate3d(...)` e `opacity` atualizados via CSS custom properties em rAF (`emitState: false`), pausado fora da viewport.
- **Peso no bundle**: 7,55 kB raw / **2,77 kB gzip** (JS + CSS isolado — o protótipo mais leve de todos).
- **Comportamento mobile (`390px`)**: Testado a `390px` com `overflowX: false`. Reduz a amplitude de deriva horizontal de `20px` para `8px` abaixo de `640px` e mantém cada linha dentro de `.ktm-line-clip { overflow: hidden; }`.
- **Cleanup React StrictMode**: Rigoroso (`useInViewport` + `useScrollProgress` limpos integralmente).
- **Fallback `prefers-reduced-motion`**: Todas as linhas ficam imediatamente visíveis com `clip-path: inset(0)`, `transform: none` e `opacity: 1`.

---

## 4. Recomendação Explícita de Módulos para `V1` e `V2`

> **Sincronização concluída**: recomendações integralmente alinhadas com `DESIGN_V1.md` («Planta & Cantaria»), `DESIGN_V2.md` («Estúdio de Precisão Abissal») e `DECISIONS.md` (orçamentos de bundle `<= 95 KB` JS gzip / `<= 18 KB` CSS gzip, CSP estrita `style-src 'self'`, `overflow-x: clip`, e testes Vitest em `jsdom`).

### 4.1 Recomendação para `versions/v1/src/motion/` («Planta & Cantaria» — `DESIGN_V1.md`)

`DESIGN_V1.md` define uma identidade mineral clara (`#F2F4F7` Alabastro Frio, `#FFFFFF` Cal Pura, `#E4E9F0` Granito Lavado, `#121C27` Ardósia Profunda, `#465567` Xisto Técnico, `#1446A0` Cobalto Cianótipo, borda UI `#68788C`, zero `box-shadow` difuso) cujo elemento central no scroll em `/` é a **Planta em Camadas: Do Planeamento à Publicação** (`position: sticky`, 4 capítulos reais, palco SVG `viewBox="0 0 600 480"` com `stroke-dashoffset`, `translate3d`, `scale`, `clip-path` e degradação `< 960px` para diagrama compacto `210px` com botões interativos de camada):

1. **Copiar obrigatoriamente (hooks base)**:
   - `math.ts`, `motionContext.tsx`, `supportsScrollDrivenCss.ts`, `usePrefersReducedMotion.ts`, `useInViewport.ts`, `useScrollProgress.ts` (~2,3 kB gzip total).
2. **Protótipos recomendados para V1**:
   - **`StickyChapterMorph`** — fornece a espinha dorsal pronta de `useScrollProgress({ mode: "sticky", emitState: false })` + capítulos sincronizados sem re-renders em scroll. Na V1, aplicar os tokens `--v1-*` (`#FFFFFF`, `#121C27`, `#1446A0`, arestas a `0px` sem `box-shadow` difuso), substituir o palco escuro pelo SVG `600×480` da Planta em Camadas, e desativar `min-height: 250vh` abaixo de `960px` com seletor de botões sincronizado via `useInViewport`.
   - **`BlueprintPathDiagram`** — aproveitar o padrão de `pathLength={100}` + `stroke-dashoffset` via refs + morphing de polígono SVG (recolorido para traço `1.5px` em `#121C27` e destaque `#1446A0` sobre `#FFFFFF` / `#F2F4F7`), tanto na Planta em Camadas em `/` como na Oficina Interativa de Arquitetura & Leitura Responsiva em `/projetos` (zero `<iframe>`).
   - **`ScrollDrivenCssBand`** — indicado para a síntese das 3 áreas de engenharia em `/` e para os planos de `/competencias`, tirando partido de `@supports (animation-timeline: view())` com zero JS em browsers compatíveis e separação por contraste de planos (`#F2F4F7` / `#FFFFFF` / `#E4E9F0`).
   - **`KineticTypeMask`** *(opcional)* — útil e ultraleve (2,77 kB gzip) para uma abertura tipográfica discreta em `Bricolage Grotesque`, caso pretendido.
3. **O que NÃO levar para V1**: `ScrollReactiveCanvasField` (reservado à estética atmosférica escura da V2 para garantir polaridade radical entre as duas versões).
4. **Custo estimado em V1**: ~**7,2 kB gzip** (JS + CSS dos hooks base + `StickyChapterMorph` + padrão SVG de `BlueprintPathDiagram` + `ScrollDrivenCssBand` deduplicados) — confortavelmente dentro do teto de `DECISIONS.md §5.4` (`<= 95 KB` JS gzip e `<= 18 KB` CSS gzip).

### 4.2 Recomendação para `versions/v2/src/motion/` («Estúdio de Precisão Abissal» — `DESIGN_V2.md`)

`DESIGN_V2.md` define uma identidade escura de estúdio de engenharia com calha lateral fixa em desktop (`210px` em `>= 1100px`), superfícies foscas (`#0A151B` Petróleo Abissal, `#11222B` Ardósia Marinha, `#1A313E` Chumbo Oceânico, junta `#233C4A`, borda UI `#6D8C9C`), texto em Marfim Mineral (`#ECF0EC`) / Névoa de Zinco (`#9BB1BC`) e acento mate em Âmbar-Latão Sóbrio (`#E0AB5E`, zero `#0B0B0B`/`#111`, zero ciano neon, zero glows). O elemento central no scroll em `/` é a **Topologia de Engenharia 2019–2023+** (`min-height: 270vh` em `>= 960px`, câmara `sticky` `4/5` à esquerda com Canvas 2D + lente `clip-path`, e os 4 marcos cronológicos reais à direita):

1. **Copiar obrigatoriamente (hooks base)**:
   - `math.ts`, `motionContext.tsx`, `supportsScrollDrivenCss.ts`, `usePrefersReducedMotion.ts`, `useInViewport.ts`, `useScrollProgress.ts` (~2,3 kB gzip total).
2. **Protótipos recomendados para V2**:
   - **`ScrollReactiveCanvasField`** — base direta quer para o fundo topográfico calmo do Hero em `/`, quer para a **Câmara Topográfica** da secção `sticky` «Topologia de Engenharia 2019–2023+» (e versão estática subtil na rota `404`). Já inclui `Math.min(dpr, 2)`, `ResizeObserver`, pausa automática fora da viewport e frame estático imediato em `prefers-reduced-motion`. **Atenção crítica de calibração V2**: substituir as cores padrão azuis (`#38bdf8`) pelos tons de baixa luminância de `DESIGN_V2.md` — fundo `#0A151B` / `#11222B`, malha e curvas em `#1A313E` / `#233C4A`, e eixo de destaque em `#E0AB5E` com opacidade máxima `0.34` (preservando contraste `> 13:1` no texto `#ECF0EC` sobreposto). Em `< 960px`, reduzir a altura do Canvas para `160px` com metade da densidade de curvas e seletor manual de etapa (`2019–2020`, `2021`, `2022`, `2023+`).
   - **`StickyChapterMorph`** — fornece a estrutura validada de `useScrollProgress({ mode: "sticky", emitState: false })` + interpolação de `clip-path` poligonal/octogonal e anéis geométricos (`translate3d` / `rotate` / `scale`) ao longo dos 5 marcos (`0%`, `25%`, `50%`, `75%`, `100%`) dos anos reais `2019–2023+`, colapsando `min-height: 270vh` para `auto` em `< 960px` e `prefers-reduced-motion`.
   - **`ScrollDrivenCssBand`** — recomendado na transição a `100%` da Topologia para as 3 bandas horizontais de ofício Full-Stack em `/` e nas bandas de `/competencias`, adaptado aos tokens escuros (`--sdcb-bg: #0A151B`, `--sdcb-surface: #11222B`, `--sdcb-ink: #ECF0EC`, `--sdcb-accent: #E0AB5E`) e com `border-radius: 4px` (sem sombras difusas).
   - **`BlueprintPathDiagram`** *(opcional em `/projetos`)* — o padrão `pathLength={100}` / `stroke-dashoffset` (recolorido para `#E0AB5E` e `#6D8C9C` sobre `#11222B`) serve bem o **Laboratório de Camadas e Viewport** em `/projetos` (alternância `390px` / `768px` / `1280px` sem `<iframe>`).
3. **O que NÃO levar para V2**: `KineticTypeMask` (mantém a linguagem tipográfica e de movimento da V2 claramente distinta da V1).
4. **Custo estimado em V2**: ~**7,8 kB gzip** (JS + CSS dos hooks base + `ScrollReactiveCanvasField` + `StickyChapterMorph` + `ScrollDrivenCssBand` deduplicados) — confortavelmente dentro do orçamento de `DECISIONS.md §5.4`.

---

## 5. Checklist Técnica de Integração e Compatibilidade (`DECISIONS.md`)

1. **Cópia direta sem dependências externas**: copiar `motion-lab/src/motion/` (ou apenas os 6 ficheiros base + os módulos selecionados) diretamente para `versions/v1/src/motion/` ou `versions/v2/src/motion/`. Zero imports relativos para fora da respetiva versão.
2. **Compatibilidade com CSP estrita (`style-src 'self'`, `DECISIONS.md §6.2`)**: auditado com `rg` — existem **zero atributos JSX `style={{ ... }}`** em `motion-lab/src/motion/`. Todas as atualizações dinâmicas de scroll utilizam CSSOM (`element.style.setProperty(...)`, `style.strokeDashoffset`) e atributos SVG (`setAttribute("d", ...)`, `setAttribute("transform", ...)`), totalmente compatíveis com `style-src 'self'` sem `'unsafe-inline'`. As versões V1 e V2 devem manter esta mesma disciplina (evitar `style={{ ... }}` inline em JSX nas secções animadas).
3. **Regra obrigatória de `position: sticky` (`DECISIONS.md §5.2`)**: definir `overflow-x: clip` (e **nunca** `overflow: hidden` nem `overflow-x: hidden`) em `html`, `body` e em qualquer contentor ascendente (incluindo o contentor principal à direita da calha lateral na V2) que envolva secções com `position: sticky`.
4. **Produção sem `MotionOverrideProvider`**: não é necessário montar `MotionOverrideProvider` em V1 ou V2; na sua ausência, `usePrefersReducedMotion()` lê diretamente `window.matchMedia("(prefers-reduced-motion: reduce)")`.
5. **Compatibilidade direta com Vitest + `jsdom` (`DECISIONS.md §5.1`)**: todos os hooks protegem acessos a `window.matchMedia`, `IntersectionObserver` e `ResizeObserver`, permitindo testar `useScrollProgress`, `usePrefersReducedMotion` e o cleanup em `<React.StrictMode>` diretamente em `jsdom` sem polyfills obrigatórios.
6. **Fidelidade factual (`DECISIONS.md §1`)**: os textos de exemplo da sandbox são apenas demonstrativos; em V1 e V2, os capítulos e listas têm de refletir estritamente `CONTENT.md` (nunca listar React, Vite ou Vitest como competências pessoais do autor em `/competencias`).

