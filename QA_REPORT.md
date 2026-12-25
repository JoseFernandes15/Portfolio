# Relatório de QA Técnico — Portfólio José Fernandes

## Ronda 1

**Data:** 2026-12-25  
**Branch:** `redesign/swarm-v1-v2`  
**Ferramentas:** `tsc --noEmit`, `vitest run`, `vite build`, `wrangler 4.177.0` (`--dry-run`), `scripts/serve-compare.mjs` (Node ESM puro), Chrome (`/usr/bin/google-chrome`) + Python Playwright (`/opt/pyenv/shims/playwright`).  
**Script reutilizável:** `qa-screenshots/qa_run.py` (ignorado pelo Git).  
**Portal de comparação:** `compare.html` (porta `4170`), V1 (`4171`), V2 (`4172`), Motion Lab (`4173`), slot V3 preparado (`4174`).

---

### 1. Resumo Executivo

- **Builds, TypeScript e Testes Unitários:** 100% aprovados em `motion-lab/`, `versions/v1/` e `versions/v2/`.
- **Wrangler (`--dry-run`):** `versions/v1/` e `versions/v2/` validam e empacotam corretamente com `wrangler 4.177.0` (sem deploy real nem login).
- **Isolamento:** zero imports relativos cross-folder (`rg '\.\./\.\./(motion-lab|versions)' versions/ motion-lab/` → 0 ocorrências).
- **Bloqueador/Alerta Crítico (V2):** o Vite fez inline de **6 subconjuntos de fonte como `data:font/woff` e `data:font/woff2`** em `versions/v2/dist/assets/index-DM58GqgK.css`. Sob a CSP estrita declarada em `versions/v2/public/_headers` (`font-src 'self'`), o Chromium bloqueia estas fontes com **30 erros de consola** (6 por rota nas 5 rotas testadas) e o CSS inicial gzip duplica face à V1.
- **Ressalvas Visuais (V1):** inspeção visual das capturas detetou sobreposição de texto sobre as linhas do diagrama SVG no hero (`home-1440-00.png` / `home-768.png`), colisão de texto em transição no scroll-morphing (`home-1440-25.png`), espaço vertical vazio em `home-1440-50.png` quando o cartão sticky sai do ecrã, e clipping horizontal de `"Laravel, Node.js, ExpressJS"` no diagrama SVG de `/competencias`.
- **Acessibilidade e Responsividade:** 0 overflow horizontal em todas as rotas nos 4 viewports (`1440×900`, `1280×800`, `768×1024`, `390×844`), foco de teclado visível em todos os 14 pontos de `Tab` testados em `/` e `/contacto`, 0 falhas de contraste WCAG AA na amostragem computada (mínimo `6.25:1` em V1 e `6.06:1` em V2).

---

### 2. Validação Estática, Builds e Dimensões de Bundle (`dist/`)

Medições com `zlib`/`gzip -9` sobre todos os ficheiros produzidos em `dist/`:

| Projeto | `tsc --noEmit` | `vitest` | `vite build` | HTML (raw / gz9) | JS Total (raw / gz9) | CSS Total (raw / gz9) | Fontes `.woff2` / `.woff` (raw) | Outros (raw / gz9) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** (`versions/v1`) | OK | **18/18** (5 fich.) | OK (728 ms) | 2,554 B / 890 B | 324,351 B / 101,618 B (5 fich.) | 45,807 B / 10,486 B (5 fich.) | 662,220 B (24 woff2 + 24 woff) | 3,336 B / 1,348 B (4 fich.) | **1,038,268 B / 775,658 B** (63 fich.) |
| **V2** (`versions/v2`) | OK | **15/15** (4 fich.) | OK (682 ms) | 2,223 B / 845 B | 313,219 B / 99,098 B (5 fich.) | 59,432 B / 17,940 B (5 fich.) | 306,408 B (15 woff2 + 15 woff) | 3,038 B / 1,330 B (4 fich.) | **684,320 B / 425,331 B** (45 fich.) |
| **Motion Lab** (`motion-lab`) | OK | n/a | OK (424 ms) | 607 B / 405 B | 246,171 B / 75,924 B (1 fich.) | 22,105 B / 4,838 B (1 fich.) | 0 B | 0 B | **268,883 B / 81,167 B** (3 fich.) |

#### Detalhe de chunks principais (raw / gzip-9)

- **V1:**
  - `assets/index-B1l_YMKu.js`: 299,309 B / 93,062 B
  - `assets/ProjectsPage-Bbja6ZwX.js`: 11,225 B / 3,421 B
  - `assets/ContactPage-BHx17Ryo.js`: 8,218 B / 2,931 B
  - `assets/SkillsPage-DKJiHM8Y.js`: 3,313 B / 1,221 B
  - `assets/NotFoundPage-DtwhjFD7.js`: 2,286 B / 983 B
  - `assets/index-D2HBgNI2.css`: 32,196 B / 6,274 B (0 `data:` URIs)
  - Subconjunto `latin` `.woff2` (efetivamente usado em PT-PT): 5 ficheiros = **115,864 B** (vs. 662,220 B totais com `cyrillic`, `greek`, `vietnamese`, `latin-ext` e `.woff`).
- **V2:**
  - `assets/index-fSj1iCuv.js`: 292,137 B / 91,874 B
  - `assets/ProjectsPage-By2KI6PJ.js`: 8,873 B / 2,663 B
  - `assets/ContactPage-C6BcfpF4.js`: 8,133 B / 2,865 B
  - `assets/SkillsPage-6TOi1Dvy.js`: 2,891 B / 1,103 B
  - `assets/NotFoundPage-BTIBp7VL.js`: 1,185 B / 593 B
  - `assets/index-DM58GqgK.css`: 39,767 B / 12,878 B (**contém 6 `data:font/woff` / `data:font/woff2` inline!**)
  - Subconjunto `latin` `.woff2`: 5 ficheiros = **68,792 B** (vs. 306,408 B totais).
- **Motion Lab:**
  - `assets/index-DOwUuWdq.js`: 246,171 B / 75,924 B
  - `assets/index-oklHxWQF.css`: 22,105 B / 4,838 B

---

### 3. Validação `wrangler.jsonc`, `public/_headers` e `wrangler deploy --dry-run`

#### `wrangler.jsonc`

| Campo | V1 (`versions/v1/wrangler.jsonc`) | V2 (`versions/v2/wrangler.jsonc`) | Estado |
| :--- | :--- | :--- | :---: |
| `name` | `portfolio-jose-fernandes-v1` | `portfolio-jose-fernandes-v2` | OK |
| `compatibility_date` | `2026-12-01` | `2026-12-01` | OK |
| `main` | `./src/worker.ts` | `./src/worker.ts` | OK |
| `assets.directory` | `./dist` | `./dist` | OK |
| `assets.binding` | `ASSETS` | `ASSETS` | OK |
| `assets.not_found_handling` | `single-page-application` | `single-page-application` | OK |
| `assets.run_worker_first` | `["/api/*"]` | `["/api/*"]` | OK |
| `$schema` | omitido | `node_modules/wrangler/config-schema.json` (ver nota menor) | Nota |

#### `wrangler deploy --dry-run` (`wrangler 4.177.0`)

- **V1:** `exit 0` — `Read 64 files` de `versions/v1/dist`, Worker upload `4.64 KiB / gzip: 1.64 KiB`, binding `env.ASSETS (Assets)`.
- **V2:** `exit 0` — `Read 46 files` de `versions/v2/dist`, Worker upload `4.76 KiB / gzip: 1.63 KiB`, binding `env.ASSETS (Assets)`.
- Nenhum deploy real nem tentativa de login foi efetuado.

#### `public/_headers`

Ambas as versões declaram cabeçalhos idênticos:
- `Content-Security-Policy`: `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `/assets/*` → `Cache-Control: public, max-age=31536000, immutable`
- `/index.html` → `Cache-Control: no-cache`

Nota: em V1 e V2 não existe qualquer `style={...}` inline no código-fonte (`rg "data:image|style=\{"` → 0 ocorrências), pelo que `style-src 'self'` é respeitado. O problema está exclusivamente nas 6 fontes `data:font/*` embutidas pelo Vite no CSS da V2 face a `font-src 'self'`.

---

### 4. Resultados de Testes Live e Playwright

#### Rotas, reload SPA, metadados e imagens (`4171` e `4172`)

| Versão | Rota | Navegação direta | `page.reload()` | `<h1>` | `document.title` | `description` / `og:*` | `robots` | Imagens quebradas |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: | :--- | :---: |
| V1 | `/` | 200 | 200 | 1 | `José Fernandes — Desenvolvedor Full-Stack` | OK | `index, follow` | 0 |
| V1 | `/competencias` | 200 | 200 | 1 | `Competências — José Fernandes` | OK | `index, follow` | 0 |
| V1 | `/projetos` | 200 | 200 | 1 | `Projetos — José Fernandes` | OK | `index, follow` | 0 |
| V1 | `/contacto` | 200 | 200 | 1 | `Contacto — José Fernandes` | OK | `index, follow` | 0 |
| V1 | `/rota-que-nao-existe` | 200 | 200 | 1 | `Página não encontrada — José Fernandes` | OK | **`noindex, nofollow`** | 0 |
| V2 | `/` | 200 | 200 | 1 | `José Fernandes — Desenvolvedor Full-Stack` | OK | `index, follow` | 0 |
| V2 | `/competencias` | 200 | 200 | 1 | `Competências — José Fernandes` | OK | `index, follow` | 0 |
| V2 | `/projetos` | 200 | 200 | 1 | `Projetos — José Fernandes` | OK | `index, follow` | 0 |
| V2 | `/contacto` | 200 | 200 | 1 | `Contacto — José Fernandes` | OK | `index, follow` | 0 |
| V2 | `/rota-que-nao-existe` | 200 | 200 | 1 | `Página não encontrada — José Fernandes` | OK | **`noindex, nofollow`** | 0 |

#### 404 real de assets com extensão e proteção path traversal

- **V1 (`4171`):**
  - `GET /assets/nao-existe-qa.js` → HTTP `404` (`text/plain; charset=utf-8`, não devolve `index.html`).
  - `GET /nao-existe-qa.png` → HTTP `404` (`text/plain; charset=utf-8`, não devolve `index.html`).
- **V2 (`4172`):**
  - `GET /assets/nao-existe-qa.js` → HTTP `404` (`text/plain; charset=utf-8`, não devolve `index.html`).
  - `GET /nao-existe-qa.png` → HTTP `404` (`text/plain; charset=utf-8`, não devolve `index.html`).
- **Compare (`4170`):**
  - `/qa-screenshots/../package.json` → `404` (bloqueado).
  - `/qa-screenshots/%2e%2e/PROGRESS.md` → `404` (bloqueado).
  - `/qa-screenshots/../../.gitignore` → `404` (bloqueado).
  - `/status.json` → `200`, reporta V1, V2 e Motion Lab ativos e V3 (`4174`) inativo.

#### Consola, erros, links internos e pedidos externos

- **V1 (`4171`):** 0 `console.error`, 0 `pageerror`, 0 falhas de rede, 0 links internos partidos, 0 pedidos externos.
- **V2 (`4172`):** 0 `console.error` (sem header CSP injetado), 0 `pageerror`, 0 falhas de rede, 0 links internos partidos, 0 pedidos externos.
- **Motion Lab (`4173`):** 0 `pageerror`, 0 pedidos externos, 0 overflow nos 4 viewports; **1 `console.error` (HTTP 404)** devido à ausência de `<link rel="icon">` / `favicon.ico`.
- **Compare (`4170`):** inicialmente 1 `console.error` por falta de favicon; corrigido com SVG inline `data:image/svg+xml` em `compare.html` e revalidado → **0 `console.error`, 0 respostas ≥ 400**.

#### Teste estrito de CSP (header real de `public/_headers`)

Injetado o cabeçalho `Content-Security-Policy` de `public/_headers` em navegação direta (omitindo apenas `upgrade-insecure-requests` por ser HTTP em `localhost`; `frame-ancestors 'none'` mantido):
- **V1:** **0 violações, 0 erros de consola.**
- **V2:** **30 erros de consola CSP** (6 por rota nas 5 rotas) — Chromium bloqueou os 6 URIs `data:font/woff2;base64,...` e `data:font/woff;base64,...` por violarem `font-src 'self'`.

#### Overflow horizontal por viewport (`scrollWidth <= innerWidth`)

- **V1:** 0 problemas em `1440×900`, `1280×800`, `768×1024`, `390×844` nas 5 rotas.
- **V2:** 0 problemas em `1440×900`, `1280×800`, `768×1024`, `390×844` nas 5 rotas.
- **Motion Lab:** 0 problemas em `1440×900`, `1280×800`, `768×1024`, `390×844`.

#### Fontes carregadas (`document.fonts`)

- **V1:** `Bricolage Grotesque` (600, 700, normal) e `IBM Plex Sans` (400, 500, 600, normal) — todas `loaded` localmente.
- **V2:** `Syne` (700, 800, normal) e `Hanken Grotesk` (400, 500, 600, normal) — todas `loaded` localmente.

#### Formulário de contacto (`/contacto` + `POST /api/contact`)

- **V1:** submissão vazia assinala `2` campos `[aria-invalid='true']`; submissão válida dispara `POST /api/contact` (HTTP `404` no servidor estático), mantém a mensagem na `textarea`, apresenta mensagem de fallback honesta com 4 links `mailto:` (1 pré-preenchido com `subject=`).
- **V2:** submissão vazia assinala `2` campos `[aria-invalid='true']`; submissão válida dispara `POST /api/contact` (HTTP `404` no servidor estático), mantém a mensagem na `textarea`, apresenta mensagem de fallback honesta com 6 links `mailto:` (1 pré-preenchido com `subject=`).
- Em ambas, o único `console.error` durante o envio é o próprio `404` esperado do endpoint `/api/contact` no servidor estático.

#### Foco de teclado (`Tab`) e Contraste WCAG AA

- **Foco de teclado:** em V1 e V2, tanto em `/` como em `/contacto`, **14/14 paragens de `Tab`** apresentaram indicador visual de foco (`outline` ou `box-shadow`).
- **Contraste computado (texto normal ≥ 4.5:1, grande ≥ 3.0:1):**
  - **V1:** `/` (95 elementos, 0 falhas, mín. `6.25:1`), `/competencias` (69, 0 falhas, mín. `6.25:1`), `/projetos` (55, 0 falhas, mín. `6.25:1`), `/contacto` (35, 0 falhas, mín. `6.25:1`), 404 (23, 0 falhas, mín. `6.25:1`).
  - **V2:** `/` (66 elementos, 0 falhas, mín. `7.31:1`), `/competencias` (58, 0 falhas, mín. `6.06:1`), `/projetos` (54, 0 falhas, mín. `7.31:1`), `/contacto` (33, 0 falhas, mín. `7.31:1`), 404 (20, 0 falhas, mín. `7.31:1`).
  - *Nota metodológica:* o amostrador automático não avalia elementos `<text>` dentro de SVGs nem opacidade intermédia de elementos fora de foco durante transições de scroll (ver achados visuais abaixo).

#### Scroll morphing e `prefers-reduced-motion: reduce`

- **V1:** `maxScroll = 5702 px` a `1440×900`; `home-1440-reduced-motion.png` confirmado com `matchMedia('(prefers-reduced-motion: reduce)').matches === true`.
- **V2:** `maxScroll = 3408 px` a `1440×900`; `home-1440-reduced-motion.png` confirmado com `prefersReduced: true` — o indicador de progresso altera corretamente de `"0%"` para `"Estático"`.

---

### 5. Bugs e Riscos Encontrados

#### Alta / Crítica

1. **[V2 — CSP] 6 fontes `data:font/*` inline no CSS bloqueadas por `font-src 'self'`**  
   - **Evidência:** `versions/v2/dist/assets/index-DM58GqgK.css` contém 6 URIs `data:font/woff` e `data:font/woff2` (subconjuntos `< 4 KB` inlinados pelo Vite). Com a CSP real de `versions/v2/public/_headers`, o Chromium emite **30 erros de consola** (6 por rota). Também duplica o CSS inicial gzip (`12,878 B` vs. `6,274 B` na V1).  
   - **Sugestão:** definir `build.assetsInlineLimit: 0` em `versions/v2/vite.config.ts` e/ou importar apenas os subconjuntos `latin` (e `latin-ext`, se necessário) do `@fontsource`.

#### Média (Visual / UX)

2. **[V1 — Visual] Sobreposição de texto no diagrama SVG do hero (`home-1440-00.png` e `home-768.png`)**  
   - O texto `"Lógica Back-End"` e `"PHP, Laravel, Node.js, ExpressJS"` atravessa diretamente as arestas diagonais do losango e o eixo vertical azul.
3. **[V1 — Visual] Colisão de camadas em transição no scroll-morphing (`home-1440-25.png`) e vazio vertical (`home-1440-50.png`)**  
   - A 25% de scroll, os rótulos desvanecidos do SVG (`Interface Front-End`, `PHP, Laravel, Node.js, ExpressJS, Jest`, `Lógica Back-End e APIs`, `Base de Dados`) sobrepõem-se por trás das caixas `MySQL`, `MariaDB`, `PostgreSQL`, e o título lateral `"Base de Dados relacional"` surge esmaecido apesar de ser o passo ativo. A 50%, o painel sticky já está parcialmente cortado sob o cabeçalho, deixando espaço branco considerável antes de `"Competências"`.
4. **[V1 — Visual] Clipping horizontal no diagrama SVG de `/competencias` (`competencias-1440.png`)**  
   - Na caixa central `"Lógica Back-End"` de `"Como as camadas se ligam num projeto"`, o texto `"Laravel, Node.js, ExpressJS"` ultrapassa os limites laterais do retângulo azul.

#### Baixa / Melhoria (SEO, Infra e DX)

5. **[V1 & V2 — Deploy/SEO] `sitemap.xml` ausente em `dist/` apesar de referenciado na V2**  
   - `versions/v2/public/robots.txt` declara `Sitemap: https://josefernandes.dev/sitemap.xml`, mas nem `versions/v1/public/` nem `versions/v2/public/` incluem `sitemap.xml`.
6. **[V1 & V2 — Social] `og:image` em formato SVG (`og-image.svg`)**  
   - Redes sociais (X/Twitter, LinkedIn, Facebook) tendem a ignorar ou não renderizar `og:image` SVG; recomenda-se gerar PNG/WebP `1200×630` para produção.
7. **[V1 & V2 — Peso de `dist/`] Subconjuntos Unicode não utilizados em `@fontsource`**  
   - V1 inclui 48 ficheiros de fonte (`662,220 B`, ex. `cyrillic`, `greek`, `vietnamese`) e V2 inclui 30 (`306,408 B`). Importar apenas `latin` (os acentos de PT-PT já constam em `latin`) reduz drasticamente o tamanho de `dist/`.
8. **[Motion Lab] 404 de `/favicon.ico` na consola**  
   - `motion-lab/index.html` não declara `<link rel="icon">`, originando 1 `console.error` 404 no browser.
9. **[V2 — Worker/Meta] Pequenas inconsistências face à V1**  
   - `versions/v2/src/worker.ts` responde `405` sem header `Allow: POST` (RFC 9110).
   - `versions/v2/index.html` inclui `twitter:card` mas omite `twitter:title`, `twitter:description` e `twitter:image`.
   - `versions/v2/wrangler.jsonc` aponta `$schema` para `node_modules/wrangler/config-schema.json`, mas `wrangler` não consta em `devDependencies`.
10. **[V1 — Dev Port / A11y] Pequenos detalhes**  
    - `versions/v1/package.json` usa `--port 4174` no script `dev`/`preview`, podendo colidir com o futuro slot V3 (`4174`) de `serve-compare.mjs`.
    - Em `versions/v1/src/pages/ContactPage.tsx`, as mensagens de erro por campo não incluem `role="alert"` (a V2 inclui) e o contador mostra `mensagem.length` enquanto a validação aplica `.trim()`.
11. **[V2 — Micro-polish] Indicador de progresso em `768px` e passo inativo**  
    - Em `v2/home-768.png` (scroll 0), a secção `"Percurso"` entra parcialmente no viewport e já exibe `"28%"`. Em `v2/home-1440-50.png`, o bloco inativo `2023+` tem opacidade reduzida intencionalmente para destacar `2022`.

---

### 6. Lista de Ficheiros em `qa-screenshots/ronda-1/`

Total: **37 PNGs** + `qa-results.json`.

- **Compare (`4170`):**
  - `qa-screenshots/ronda-1/compare-1440.png`
- **Motion Lab (`4173`):**
  - `qa-screenshots/ronda-1/motion-lab/home-1440.png`
  - `qa-screenshots/ronda-1/motion-lab/home-390.png`
- **V1 (`4171` — 17 PNGs):**
  - `v1/home-1440-00.png`, `v1/home-1440-25.png`, `v1/home-1440-50.png`, `v1/home-1440-75.png`, `v1/home-1440-100.png`
  - `v1/home-1280.png`, `v1/home-768.png`, `v1/home-390.png`, `v1/home-1440-reduced-motion.png`
  - `v1/competencias-1440.png`, `v1/competencias-390.png`
  - `v1/projetos-1440.png`, `v1/projetos-390.png`
  - `v1/contacto-1440.png`, `v1/contacto-390.png`
  - `v1/notfound-1440.png`, `v1/notfound-390.png`
- **V2 (`4172` — 17 PNGs):**
  - `v2/home-1440-00.png`, `v2/home-1440-25.png`, `v2/home-1440-50.png`, `v2/home-1440-75.png`, `v2/home-1440-100.png`
  - `v2/home-1280.png`, `v2/home-768.png`, `v2/home-390.png`, `v2/home-1440-reduced-motion.png`
  - `v2/competencias-1440.png`, `v2/competencias-390.png`
  - `v2/projetos-1440.png`, `v2/projetos-390.png`
  - `v2/contacto-1440.png`, `v2/contacto-390.png`
  - `v2/notfound-1440.png`, `v2/notfound-390.png`
- **Dados brutos:**
  - `qa-screenshots/ronda-1/qa-results.json`

---

### 7. Encerramento do Servidor e Estado das Portas

- O processo `node scripts/serve-compare.mjs` foi encerrado via `SIGTERM` + `wait $PID` após ambas as execuções (suíte principal e revalidação de `compare.html`).
- Verificação final com `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — todas as portas `4170`, `4171`, `4172`, `4173` e `4174` ficaram livres.

---

## Ronda 2

**Data:** 2026-12-25  
**Contexto:** Revalidação completa após o Ciclo de Refação 1 (resolução dos 25 tickets `V1-R1-01..11`, `V2-R1-01..11` e `ML-R1-01..03`). Histórico e capturas da Ronda 1 preservados integralmente em `qa-screenshots/ronda-1/`.  
**Script reutilizado:** `qa-screenshots/qa_run.py --round ronda-2` (atualizado com verificações dirigidas aos tickets R1 e cálculo de opacidade efetiva no contraste).

---

### 1. Resumo Executivo (Ronda 1 vs. Ronda 2)

- **CSP e Fontes (Resolvido 100%):** **`0` `data:font/` inline** no CSS de V1 e V2; **`0` erros CSP** em ambas as versões sob o cabeçalho estrito real de `public/_headers` (V2 baixou de **30 erros CSP → 0**).
- **Motion Lab e Compare:** **`0` erros de consola** e `0` respostas HTTP ≥ 400 (favicon SVG adicionado em `motion-lab` e `compare.html`; `BlueprintPathDiagram` arranca em `"Traçado 0%"`; botão `"FPS em pausa"`).
- **Peso de `dist/` (`gzip -9`):**
  - V1: `1,038,268 B / 775,658 B` (63 fich.) → **`505,453 B / 239,829 B`** (19 fich.) — **−51,3% raw / −69,1% gz9**.
  - V2: `684,320 B / 425,331 B` (45 fich.) → **`493,291 B / 236,072 B`** (21 fich.) — **−27,9% raw / −44,5% gz9**.
  - Motion Lab: `268,883 B / 81,167 B` (3 fich.) → **`269,307 B / 81,428 B`** (4 fich., inclui `favicon.svg`).
- **Tickets R1 dirigidos:** **todos os defeitos críticos e altos confirmados como resolvidos** em browser real (skip-link no 1.º `Tab`, âncora `/competencias#back-end` em rota `React.lazy`, `Traçado 0%` em V1/Motion Lab, `HeroAxonometricSvg`, `StickyChapterMorph` V1/V2 sem vazios mortos nem colisões, `Etapa 1/4` em V2 `768px`/`390px`, `notfound-1440.png` sem corte do Canvas, `sitemap.xml`, `og-image.png` `1200×630` e `twitter:*`).
- **Pequenas regressões/notas residuais detetadas na Ronda 2:** 1 regressão visual menor em V2 (`reduced-motion` mostra `"50%"` em vez de `"Estático"`), notas menores sobre bandas `ScrollDrivenCssBand` (`opacity: 0.25` fora da dobra em `scrollY = 0`), linha `"IPCA"` cortada no limite inferior de `v1/home-390.png` e quebra `"Front-"` / `"End"` em `v1/competencias-390.png`.

---

### 2. Builds, Testes Unitários e Dimensões de Bundle (`dist/`, `gzip -9`)

| Projeto | `tsc --noEmit` | `vitest` | `vite build` | HTML (raw / gz9) | JS Total (raw / gz9) | CSS Total (raw / gz9) | Fontes `.woff2` (raw) | Outros (raw / gz9) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** (`versions/v1`) | OK | **23/23** (5 fich.) | OK (648 ms) | 2,800 B / 932 B | 332,379 B / 103,595 B (5 fich.) | 40,168 B / 10,143 B (5 fich.) | 69,224 B (3 `.woff2`) | 60,882 B / 55,920 B (5 fich.) | **505,453 B / 239,829 B** (19 fich.) |
| **V2** (`versions/v2`) | OK | **26/26** (5 fich.) | OK (699 ms) | 2,802 B / 904 B | 317,001 B / 100,036 B (5 fich.) | 45,037 B / 10,349 B (5 fich.) | 68,792 B (5 `.woff2`) | 59,659 B / 55,878 B (5 fich.) | **493,291 B / 236,072 B** (21 fich.) |
| **Motion Lab** (`motion-lab`) | OK | n/a | OK (387 ms) | 672 B / 435 B | 246,185 B / 75,924 B (1 fich.) | 22,144 B / 4,842 B (1 fich.) | 0 B | 306 B / 227 B (1 fich.) | **269,307 B / 81,428 B** (4 fich.) |

#### Chunks de entrada (`raw / gz9`) e comparação R1 → R2

- **V1 `index-*.js`:** `296,024 B / 92,286 B` (R1: `299,309 / 93,062 B`).  
- **V1 `index-*.css`:** `23,116 B / 5,244 B` (R1: `32,196 / 6,274 B`). **`data:font/`:** `0`.  
- **V2 `index-*.js`:** `293,242 B / 92,182 B` (R1: `292,137 / 91,874 B`).  
- **V2 `index-*.css`:** `25,008 B / 5,183 B` (R1: `39,767 / 12,878 B` — redução de **−59,8% gz9**!). **`data:font/`:** `0`.

---

### 3. Validação Estática, SEO e `wrangler deploy --dry-run`

- **Imports relativos cross-folder (`rg '\.\./\.\./(motion-lab|versions)'`):** `0` ocorrências.
- **Estilos inline React (`rg 'style=\{\{'` em `versions/v1/src`, `versions/v2/src`, `motion-lab/src`):** `0` ocorrências.
- **`wrangler.jsonc`:** ambos limpos (`$schema` órfão removido de `versions/v2/wrangler.jsonc`).
- **`wrangler deploy --dry-run` (`wrangler 4.177.0`, sem deploy real/login):**
  - **V1:** `exit 0`, `Read 20 files` de `versions/v1/dist`, Worker upload `4.93 KiB / gzip: 1.72 KiB`, binding `env.ASSETS`.
  - **V2:** `exit 0`, `Read 22 files` de `versions/v2/dist`, Worker upload `5.00 KiB / gzip: 1.67 KiB`, binding `env.ASSETS`.
- **Ficheiros SEO (verificados via HTTP em `4171` e `4172`):**
  - `V1`: `/sitemap.xml` `200` (`application/xml; charset=utf-8`, `638 B`, 4 `<loc>`), `/robots.txt` `200` (`71 B`), `/og-image.png` `200` (`image/png`, `1200×630`, `59,145 B`), metas `og:*` e `twitter:*` presentes em todas as rotas.
  - `V2`: `/sitemap.xml` `200` (`application/xml; charset=utf-8`, `374 B`, 4 `<loc>`), `/robots.txt` `200` (`71 B`), `/og-image.png` `200` (`image/png`, `1200×630`, `58,198 B`), metas `og:*` e `twitter:*` presentes em todas as rotas.

---

### 4. Resultados Live Playwright e Verificações Dirigidas aos Tickets R1

#### Verificações gerais (`4170–4173`)

- **Rotas & `page.reload()`:** `/`, `/competencias`, `/projetos`, `/contacto` e `/rota-que-nao-existe` (`robots="noindex, nofollow"`) → `200` direto e no reload, `1 <h1>`, `0` imagens quebradas, `0` links internos partidos, `0` pedidos externos em V1 e V2.
- **404 de assets com extensão:** `/assets/nao-existe-qa.js` e `/nao-existe-qa.png` → HTTP `404` (`text/plain`, sem `index.html`) em V1 e V2.
- **Path traversal (`4170`):** 3/3 tentativas bloqueadas (`404`).
- **CSP estrita real (`public/_headers`, omitindo apenas `upgrade-insecure-requests` em HTTP local):**
  - **V1:** `0` violações, `0` erros de consola.
  - **V2:** **`0` violações, `0` erros de consola** (R1: 30 erros de consola).
- **Consola / Rede:** `0 console.error`, `0 pageerror`, `0` falhas HTTP em **V1**, **V2**, **Motion Lab** (`4173`) e **Compare** (`4170`).
- **Overflow horizontal:** `0` problemas em `1440×900`, `1280×800`, `768×1024`, `390×844` em V1, V2 e Motion Lab.
- **Formulário `/contacto` (`POST /api/contact`):** validação cliente OK (`2` `[aria-invalid='true']`, **`2` `[role='alert']`** em V1 e V2), `404` estático aciona fallback `mailto:` pré-preenchido (`subject=`) preservando a mensagem na `textarea`.

#### Cobertura de Fontes PT-PT (`ãõçáéíóúàâêôÃÕÇÁÉÍÓÚÀÂÊÔ«»—`, 27 glifos)

- **V1 (`document.fonts`):** `Bricolage Grotesque` (`600 700`), `IBM Plex Sans` (`400`, `500 600`) carregadas via 3 `.woff2` `latin` com `unicode-range` PT-PT completo (`U+0000-00FF`, `U+2000-206F`). Verificação runtime em Canvas (`measureText` vs `monospace`/`serif`): **`0` glifos suspeitos de fallback**.
- **V2 (`document.fonts`):** `Syne` (`700`, `800`), `Hanken Grotesk` (`400`, `500`, `600`) carregadas via 5 `.woff2` `latin` com `unicode-range` PT-PT completo. Verificação runtime em Canvas: **`0` glifos suspeitos de fallback**.
- *Nota:* o pacote Python `fontTools` não está instalado no ambiente; a cobertura foi validada pelos intervalos `unicode-range` em `fonts.css` + teste runtime Canvas + inspeção visual dos screenshots (`José`, `Competências`, `Guimarães`, `Programação`, `Informáticos`, `Soluções`, `Responsividade`, `Traçado`).

#### Verificações dirigidas V1

| Ticket R1 | Verificação Ronda 2 | Resultado |
| :--- | :--- | :---: |
| `V1-R1-01` | `StickyChapterMorph` (`home-1440-25.png`, `home-1440-50.png`) sem texto fantasma colidido nem vazio morto; capítulo ativo legível | **PASSOU** (ressalva menor abaixo sobre opacidade de transição nas caixas SQL a 26%) |
| `V1-R1-02` | `HeroAxonometricSvg` (`home-1440-00.png`, `home-768.png`): legendas na coluna direita com linhas de chamada e zero sobreposição | **PASSOU** |
| `V1-R1-03` | 1.º `Tab` em `/` e `/contacto`: foca `<a> "Saltar para o conteúdo principal"` (`#conteudo-principal`, outline `3px solid`), **não** `<main>`; `/competencias#back-end` faz scroll (`scrollY: 949`, `targetTop: 88`, `inViewport: true`) | **PASSOU** |
| `V1-R1-04` | `BlueprintPathDiagram` arranca em **`"Traçado 0%"`** (R1: `100%`), sem clipping em `"Lógica Back-End"` (`competencias-1440.png`) e vista vertical limpa em `competencias-390.png` | **PASSOU** |
| `V1-R1-05` | 3 `.woff2` `latin` (`69,224 B`), `0 data:font/` | **PASSOU** |
| `V1-R1-08` | `role="alert"` presente nos erros de `/contacto` (`alertRolesOnError: 2`) | **PASSOU** |
| `V1-R1-09` | `sitemap.xml` `200`, `og-image.png` `1200×630` `200`, `twitter:*` OK | **PASSOU** |
| `V1-R1-10` | Desktop `.specSheet`: `"CTeSP em Desenvolvimento Web e Multimédia, IPCA"` numa só linha sem viúva | **PASSOU** |

#### Verificações dirigidas V2

| Ticket R1 | Verificação Ronda 2 | Resultado |
| :--- | :--- | :---: |
| `V2-R1-01` | `0 data:font/` inline no CSS; **`0` erros CSP**; CSS inicial `5,183 B` gz9 | **PASSOU** |
| `V2-R1-02` | `home-1440-75.png` e `100.png`: zero vazio preto morto; Câmara Topográfica fixa até `2023+` e transição direta para `"O que desenvolvo"` | **PASSOU** |
| `V2-R1-03` | `home-768.png` e `390px` a `scrollY = 0`: badge **`"Etapa 1/4"`** (R1: `"28%"`) | **PASSOU** |
| `V2-R1-04` | Capítulos inativos (`2021` em `home-1440-50.png`) sem dimming agressivo, totalmente legíveis | **PASSOU** |
| `V2-R1-05` | `competencias-1440.png`: `"Desenvolvimento\nFront-End"` e `"Desenvolvimento\nBack-End"` quebram entre palavras (sem partir no hífen); título `"Extra"` sem duplicação | **PASSOU** |
| `V2-R1-06` | `sitemap.xml` `200` (4 `<loc>`) e testes Worker `26/26` | **PASSOU** |
| `V2-R1-07` | 1.º `Tab` foca skip-link (`2px solid rgb(224,171,94)`); `/competencias#back-end` faz scroll (`scrollY: 223`, `targetTop: 151`, `inViewport: true`) | **PASSOU** |
| `V2-R1-09` | `notfound-1440.png`: Canvas preenche `811px / 811px` (`canvasTop: 0`) até ao rodapé sem corte | **PASSOU** |
| `V2-R1-10` | `og-image.png` `1200×630` `200` e `twitter:*` presentes | **PASSOU** |
| `V2-R1-11` | `home-1440-100.png`: rodapé sem repetição de email/localidade da barra lateral | **PASSOU** |

#### Verificações dirigidas Motion Lab

- Favicon SVG ativo (`hasFaviconLink: true`), **`0` erros 404 na consola**.
- `BlueprintPathDiagram` arranca em **`"Traçado 0%"`**.
- Botão de FPS inicia em **`"FPS em pausa"`** (zero loop `rAF` ocioso).

---

### 5. Novos Achados / Regressões e Notas Residuais (Ronda 2)

1. **[Baixa — V2 Regressão menor] Badge em `reduced-motion` mostra `"50%"` em vez de `"Estático"`**  
   - **Evidência:** em `qa-screenshots/ronda-2/v2/home-1440-reduced-motion.png`, o indicador de progresso da secção `"Percurso"` exibe `"50%"` (enquanto na Ronda 1 exibia `"Estático"`). Provável efeito colateral de `disabled: isReduced` devolver `fallbackProgress: 0.5` sem manter o rótulo `"Estático"` quando `prefers-reduced-motion: reduce` está ativo.
2. **[Baixa — V1 & V2 Contraste em repouso fora da dobra]**  
   - Ao incluir opacidade efetiva no amostrador de contraste em `scrollY = 0`, os blocos `ScrollDrivenCssBand` abaixo da dobra surgem inicialmente a `opacity: 0.25` (V1: 12 elementos com `1.48–1.71:1`; V2: 9 elementos com `1.65–2.13:1`). Quando o utilizador faz scroll até à secção (`v2/home-1440-100.png`, `v1/home-1440-50.png`), atingem opacidade `1.0` e contraste completo (`>= 6.06:1` V2 / `>= 6.25:1` V1). Ainda assim, um `opacity` mínimo mais elevado (`>= 0.7` ou apenas `transform` + linha de progresso) evitaria texto transitório ténue durante scroll rápido. Em todas as outras 4 rotas (V1 e V2), **0 falhas WCAG AA**.
3. **[Baixa — V1 Visual] Pequenos detalhes de polimento**  
   - Em `qa-screenshots/ronda-2/v1/home-390.png` (`390×844`), a última linha `"IPCA"` da ficha técnica fica cortada na margem inferior da dobra (`844px`).
   - Em `qa-screenshots/ronda-2/v1/competencias-390.png`, o título `"Desenvolvimento Front-End"` quebra no hífen (`"Front-"` / `"End"`) em ecrã de `390px` (aplicar `white-space: nowrap` ao composto como na V2 resolve).
   - Em `qa-screenshots/ronda-2/v1/home-1440-25.png`, dentro da caixa `Base de Dados` (SVG), os rótulos `MySQL`/`MariaDB`/`PostgreSQL` estão parcialmente desvanecidos (`~26%`) no início da entrada do bloco.
   - Em `versions/v1`, `home_768_badges` / `home_390_badges` reportaram `'14%'` no DOM (relativo ao `StickyChapterMorph` fora da dobra inicial em `scrollY = 0`).
4. **[Nota — Ferramenta]** `fontTools` não está instalado neste Python; cobertura de glifos PT-PT confirmada por `unicode-range` + Canvas `measureText` (`0` suspeitos) + inspeção visual.

---

### 6. Lista de Ficheiros em `qa-screenshots/ronda-2/`

Total: **37 PNGs** + `qa-results.json`.

- **Compare (`4170`):** `qa-screenshots/ronda-2/compare-1440.png` (atualizado após o texto Ronda 2 de `compare.html`).
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`.
- **V1 (`4171` — 17 PNGs):** `home-1440-00.png`, `home-1440-25.png`, `home-1440-50.png`, `home-1440-75.png`, `home-1440-100.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `home-1440-reduced-motion.png`, `competencias-1440.png`, `competencias-390.png`, `projetos-1440.png`, `projetos-390.png`, `contacto-1440.png`, `contacto-390.png`, `notfound-1440.png`, `notfound-390.png`.
- **V2 (`4172` — 17 PNGs):** mesmo conjunto completo de 17 PNGs.
- **Dados brutos:** `qa-screenshots/ronda-2/qa-results.json`.

---

### 7. Encerramento do Servidor e Estado das Portas

- O processo `node scripts/serve-compare.mjs` foi encerrado via `SIGTERM` + `wait $PID` após a suíte principal e após a atualização final de `compare-1440.png`.
- Verificação final com `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — todas as portas `4170`, `4171`, `4172`, `4173` e `4174` estão livres.

---

## Ronda 3

**Data:** 2026-12-25  
**Contexto:** Revalidação integral após o Ciclo de Refação 2 (resolução dos 10 tickets `V1-R2-01..05`, `V2-R2-01..04` e `ML-R2-01`). Históricos e capturas anteriores preservados em `qa-screenshots/ronda-1/` e `qa-screenshots/ronda-2/`.  
**Script reutilizado:** `qa-screenshots/qa_run.py --round ronda-3` + captura adicional `v2/percurso-1440-reduced-motion.png` para evidência visual direta do badge `"Estático"`.

---

### 1. Resumo Executivo (Ronda 2 → Ronda 3)

- **Aprovação técnica total:** **`0` erros CSP**, **`0` `data:font/` inline**, **`0 console.error`**, **`0 pageerror`**, **`0` falhas HTTP inesperadas**, **`0` overflow horizontal** em `1440/1280/768/390` e **`0` falhas de contraste WCAG AA** em todas as 5 rotas (incluindo os blocos `ScrollDrivenCssBand` fora da dobra a `scrollY = 0`!).
- **Tickets R2 (10/10 verificados em runtime e visualmente):**
  - `V2-R2-01` (`reduced-motion` `"Estático"`): **PASSOU** (confirmado no DOM e em `v2/percurso-1440-reduced-motion.png`).
  - `V1-R2-01` e `V2-R2-02` (`og-image.png` `1200×630` ≤ 120 KB): **PASSOU** — ambos inspecionados visualmente com `view_file`: `60,001 B` (V1) e `60,771 B` (V2), tipografia real, acentos PT-PT nítidos e zero colisões/overflow.
  - `V1-R2-03`, `V2-R2-03` e `ML-R2-01` (piso de opacidade `ScrollDrivenCssBand`): **PASSOU** (`0` falhas WCAG AA em V1: 277 amostras, mín. `6.25:1`; V2: 223 amostras, mín. `6.06:1`).
  - `V1-R2-04` e `V2-R2-04` (dobras `home-1440-00.png` e `v1/home-390.png`): **PASSOU** — zero títulos/subtítulos cortados na borda inferior de `900px` e `"IPCA"` totalmente visível acima de `844px` em `v1/home-390.png`.
  - `V1-R2-05` (`competencias-390.png`): **PASSOU** — `"Desenvolvimento\nFront-End"` e `"Desenvolvimento\nBack-End"` quebram entre palavras, sem partir no hífen.
  - `V1-R2-02` (rampa DB + readout compacto): **PASSOU** com nota observacional menor (ver §5).

---

### 2. Builds, Testes Unitários e Dimensões de Bundle (`dist/`, `gzip -9`)

| Projeto | `tsc --noEmit` | `vitest` | `vite build` | HTML (raw / gz9) | JS Total (raw / gz9) | CSS Total (raw / gz9) | Fontes `.woff2` (raw) | Outros (raw / gz9) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** (`versions/v1`) | OK | **23/23** (5 fich.) | OK (698 ms) | 2,800 B / 930 B | 333,194 B / 103,783 B (5 fich.) | 40,591 B / 10,231 B (5 fich.) | 69,224 B (3 `.woff2`) | 61,738 B / 57,653 B (5 fich.) | **507,547 B / 241,836 B** (19 fich.) |
| **V2** (`versions/v2`) | OK | **27/27** (5 fich.) | OK (661 ms) | 2,802 B / 903 B | 317,015 B / 100,047 B (5 fich.) | 44,988 B / 10,322 B (5 fich.) | 68,792 B (5 `.woff2`) | 62,232 B / 58,087 B (5 fich.) | **495,829 B / 238,264 B** (21 fich.) |
| **Motion Lab** (`motion-lab`) | OK | n/a | OK (463 ms) | 672 B / 437 B | 246,185 B / 75,924 B (1 fich.) | 22,144 B / 4,841 B (1 fich.) | 0 B | 306 B / 227 B (1 fich.) | **269,307 B / 81,429 B** (4 fich.) |

#### Chunks de entrada (`raw / gz9`) e evolução R2 → R3

- **V1 `index-D8qkI7T5.js`:** `296,674 B / 92,406 B` (R2: `296,024 / 92,286 B`).  
- **V1 `index-Bc25eOTt.css`:** `23,501 B / 5,313 B` (R2: `23,116 / 5,244 B`). **`data:font/`:** `0`.  
- **V2 `index-DFE1pIi_.js`:** `293,256 B / 92,193 B` (R2: `293,242 / 92,182 B`).  
- **V2 `index-BaM-DT_N.css`:** `24,959 B / 5,156 B` (R2: `25,008 / 5,183 B`). **`data:font/`:** `0`.

---

### 3. Validação Estática, `og-image.png` e `wrangler deploy --dry-run`

- **Imports relativos cross-folder:** `0` ocorrências.
- **Estilos inline React (`style={{`):** `0` ocorrências em `versions/v1/src`, `versions/v2/src` e `motion-lab/src`.
- **`og-image.png` (`public/` e servido via HTTP `200` em `4171`/`4172`):**
  - **V1 (`versions/v1/public/og-image.png`):** PNG **`1200×630`**, **`60,001 B`** (`<= 120 KB`). Inspecionado visualmente: 2 colunas equilibradas, fontes reais `Bricolage Grotesque` / `IBM Plex Sans`, zero sobreposição sobre o diagrama axonométrico.
  - **V2 (`versions/v2/public/og-image.png`):** PNG **`1200×630`**, **`60,771 B`** (`<= 120 KB`). Inspecionado visualmente: fontes reais `Syne` / `Hanken Grotesk`, margem direita folgada no cartão `#11222B`, zero overflow de `"Portugal"`.
- **`sitemap.xml` / `robots.txt`:** ambos HTTP `200` (`4 <loc>` em V1 e V2).
- **`wrangler deploy --dry-run` (`wrangler 4.177.0`, sem deploy real/login):**
  - **V1:** `exit 0`, `Read 20 files`, Upload `4.93 KiB / gzip: 1.72 KiB`, binding `env.ASSETS`.
  - **V2:** `exit 0`, `Read 22 files`, Upload `5.00 KiB / gzip: 1.67 KiB`, binding `env.ASSETS`.

---

### 4. Verificações Live Playwright e Tickets R2

| Área / Ticket | V1 (`4171`) | V2 (`4172`) | Motion Lab (`4173`) / Compare (`4170`) |
| :--- | :---: | :---: | :---: |
| CSP estrita real (`public/_headers`) | `0` violações / `0` erros | `0` violações / `0` erros | n/a |
| `console.error` / `pageerror` / falhas HTTP | `0` / `0` / `0` | `0` / `0` / `0` | `0` / `0` / `0` (ambos) |
| Overflow (`1440/1280/768/390`) | `0` | `0` | `0` |
| Reload SPA (`/`, `/competencias`, `/projetos`, `/contacto`, 404) | 200 / 200 (`noindex, nofollow` na 404) | 200 / 200 (`noindex, nofollow` na 404) | n/a |
| Assets `.js`/`.png` inexistentes | HTTP `404` (`text/plain`) | HTTP `404` (`text/plain`) | Path traversal `4170`: 3/3 `404` |
| Contraste WCAG AA (incluindo `ScrollDrivenCssBand` fora da dobra) | **0 falhas** (277 amostras, mín. **`6.25:1`**) | **0 falhas** (223 amostras, mín. **`6.06:1`**) | n/a |
| 1.º `Tab` em `/` | Skip-link (`#conteudo-principal`) | Skip-link (`#conteudo-principal`) | n/a |
| Âncora `/competencias#back-end` | `scrollY: 949`, `targetTop: 88`, visível | `scrollY: 223`, `targetTop: 151`, visível | n/a |
| Readout compacto (`768px`/`390px`, `scrollY = 0`) | **`Etapa 1/4`** | **`Etapa 1/4`** | `Traçado 0%` / `FPS em pausa` |
| `reduced-motion` | `prefersReduced: true` | `prefersReduced: true`, badge **`"Estático"`** (`percurso-1440-reduced-motion.png`) | n/a |
| Dobra `home-1440-00.png` | Sem `<h2>` cortado | Sem subtítulo de `Percurso` cortado | n/a |
| Mobile `v1/home-390.png` / `competencias-390.png` | `"IPCA"` visível; sem quebra `Front-\nEnd` | OK | n/a |
| `notfound-1440.png` | OK | Canvas `811 / 811 px` | n/a |

---

### 5. Notas Observacionais Menores (Sem Regressões / Não Bloqueadoras)

1. **`v2/home-768.png` (`768×1024`):** por `.hero` adotar `min-height: 100dvh` (`1024px`), existe um espaço vertical escuro amplo entre o título no topo e o cartão bio alinhado em baixo. Sem corte nem overflow; apenas nota estética opcional para tablet em retrato.
2. **`v1/home-1440-25.png` (25% do scroll total da página):** nessa posição exata, o progresso interno da pista é `19%` (`dbT` a meio da rampa `0.14 → 0.25`), pelo que a laje `Base de Dados` está nítida mas ainda a completar o último trecho de opacidade (em `v1/home-1440-50.png` surge já a `100%` com contraste pleno).
3. **`v1/home-390.png`:** o vértice superior do losango do diagrama axonométrico espreita alguns píxeis na borda inferior de `844px` como deixa visual para scroll; toda a ficha técnica incluindo `"IPCA"` está integralmente visível acima dele.
4. **`v2/percurso-1440-reduced-motion.png`:** o badge exibe corretamente `"Estático"` e a placa geométrica fixa-se no marco intermédio `2022` (`fallbackProgress: 0.5`).

---

### 6. Lista de Ficheiros em `qa-screenshots/ronda-3/`

Total: **38 PNGs** + `qa-results.json`.

- **Compare (`4170`):** `qa-screenshots/ronda-3/compare-1440.png`
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`
- **V1 (`4171` — 17 PNGs):** `home-1440-00.png`, `home-1440-25.png`, `home-1440-50.png`, `home-1440-75.png`, `home-1440-100.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `home-1440-reduced-motion.png`, `competencias-1440.png`, `competencias-390.png`, `projetos-1440.png`, `projetos-390.png`, `contacto-1440.png`, `contacto-390.png`, `notfound-1440.png`, `notfound-390.png`.
- **V2 (`4172` — 18 PNGs):** mesmo conjunto de 17 PNGs + `percurso-1440-reduced-motion.png`.
- **Dados brutos:** `qa-screenshots/ronda-3/qa-results.json`.

---

### 7. Encerramento do Servidor e Estado das Portas

- `node scripts/serve-compare.mjs` encerrado via `SIGTERM` + `wait $PID` após a suíte principal e após a captura de atualização (`compare-1440.png` e `percurso-1440-reduced-motion.png`).
- Verificação final `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — todas as portas `4170`, `4171`, `4172`, `4173` e `4174` livres.

---

## Ronda 4

**Data:** 2026-12-25  
**Contexto:** Revalidação completa após Fase 6 (resolução dos 8 tickets `V1-R3-01..04` e `V2-R3-01..04`: `manualChunks`, preloads `.woff2`, JSON-LD `@graph`, metas sociais estendidas, tablet `768×1024` V2, `dbT`/390 V1 e suites Vitest de acessibilidade) + auditoria pré-Ronda 5 de alvos táteis `390×844`. Históricos `ronda-1/2/3/` preservados intactos.  
**Scripts executados:** `qa-screenshots/qa_run.py --round ronda-4` e `qa-screenshots/qa_r4_extras.py`.

---

### 1. Resumo Executivo (Ronda 3 → Ronda 4)

- **Code splitting (`manualChunks`) e Preloads LCP:** **100% conformes.** Chunk aplicacional `index-*.js` abaixo de `25 KB gz9` (**V1: `12,712 B` gz9**, **V2: `12,532 B` gz9**); soma inicial JS (`index + vendor-react + runtime`) abaixo de `95 KB gz9` (**V1: `93,118 B` gz9**, **V2: `92,933 B` gz9**); 2/2 preloads `.woff2` respondem HTTP `200` (`font/woff2`) com **`0` warnings *unused preload***.
- **CSP estrita + JSON-LD `@graph`:** **`0` erros e `0` warnings** na consola em V1 e V2. JSON-LD válido (`@context: "https://schema.org"`, `@graph: ["Person", "WebSite"]`) + `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt`.
- **Testes unitários:** **V1 `28/28`** (6 fich.), **V2 `31/31`** (6 fich.).
- **Visual R3:** `v2/home-768.png` corrigido (sem corte nem vazio de ~550 px); `v1/home-1440-25.png` com laje `Base de Dados` e rótulos SQL a **`opacity: 1.0`**; `v1/home-390.png` com `"IPCA"` totalmente livre na dobra (`844px`).
- **Auditoria pré-Ronda 5 (alvos táteis `390×844`):** identificados os elementos `< 44×44px` em V1 (11/11/10/8 por rota) e V2 (11/10/12/10 por rota) — detalhados na §5.

---

### 2. Builds, `manualChunks`, Vitest e `dist/` (`gzip -9`)

| Projeto | `tsc` | `vitest` | `build` | HTML (raw / gz9) | `index-*.js` (raw / gz9) | `vendor-react-*.js` (raw / gz9) | `runtime` (raw / gz9) | Soma JS Inicial (raw / gz9) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** | OK | **28/28** (6 fich.) | OK (743 ms) | 4,403 B / 1,287 B | **40,987 B / 12,712 B** | 255,233 B / 80,049 B | 590 B / 357 B | **296,810 B / 93,118 B** (`90.94 KiB`) | **509,571 B / 243,062 B** (21 fich.) |
| **V2** | OK | **31/31** (6 fich.) | OK (643 ms) | 4,515 B / 1,301 B | **37,764 B / 12,532 B** | 255,080 B / 80,044 B | 590 B / 357 B | **293,434 B / 92,933 B** (`90.75 KiB`) | **498,177 B / 239,603 B** (23 fich.) |
| **Motion Lab** | OK | n/a | OK | 672 B / 437 B | 246,185 B / 75,924 B | — | — | 246,185 B / 75,924 B (`74.14 KiB`) | **269,307 B / 81,429 B** (4 fich.) |

- **CSS total (`dist/`, gz9):** V1 `40,589 B / 10,230 B` (entry `5,312 B`); V2 `45,148 B / 10,359 B` (entry `5,193 B`). **`data:font/`:** `0` em ambas.
- **Fontes `.woff2` `latin`:** V1 `69,224 B` (3 fich.); V2 `68,792 B` (5 fich.).
- **`wrangler deploy --dry-run` (`4.177.0`, sem deploy real/login):**
  - **V1:** `exit 0`, `Read 22 files`, Upload `4.93 KiB / gzip: 1.72 KiB`, binding `env.ASSETS`.
  - **V2:** `exit 0`, `Read 24 files`, Upload `5.00 KiB / gzip: 1.67 KiB`, binding `env.ASSETS`.

---

### 3. Preloads `.woff2`, JSON-LD `@graph`, Metas Sociais e CSP

| Verificação | V1 (`4171`) | V2 (`4172`) |
| :--- | :---: | :---: |
| `<link rel="preload" as="font" type="font/woff2" crossorigin>` | 2/2 HTTP `200` (`font/woff2`): `bricolage-grotesque-latin-700` (`22,384 B`), `ibm-plex-sans-latin-400` (`22,588 B`) | 2/2 HTTP `200` (`font/woff2`): `hanken-grotesk-latin-400` (`13,460 B`), `syne-latin-800` (`13,684 B`) |
| Warnings *unused preload* (espera 4,5 s) | **`0`** | **`0`** |
| Consola sob CSP estrita (`public/_headers`) | **`0` erros, `0` warnings** | **`0` erros, `0` warnings** |
| JSON-LD `@graph` válido | OK: `["Person", "WebSite"]`, 2 `sameAs` pessoais, 17 `knowsAbout`, `inLanguage: "pt-PT"` | OK: `["Person", "WebSite"]`, 2 `sameAs` pessoais, 20 `knowsAbout`, `inLanguage: "pt-PT"`, `isBasedOn` |
| `og:image:type` / `og:image:alt` / `twitter:image:alt` | `image/png` / OK / OK | `image/png` / OK / OK |

---

### 4. Resultados Live Gerais e Verificações Visuais R3

- **Consola / Runtime / Rede / Overflow (`1440/1280/768/390`):** `0` erros, `0` falhas HTTP, `0` externos, `0` links partidos, `0` overflow em V1, V2, Motion Lab (`4173`) e Compare (`4170`).
- **Assets 404 / Reload SPA / Skip-link / Âncoras / Contraste:** todos os testes verdes; **0 falhas WCAG AA** (V1 mín. `6.25:1`; V2 mín. `6.06:1`); 1.º `Tab` foca skip-link (`#conteudo-principal`); `/competencias#back-end` faz scroll visível (`V1 scrollY: 949, top: 88`; `V2 scrollY: 223, top: 151`).
- **`V2-R3-01` (`v2/home-768.png`):** **PASSOU** — o hero compacta perfeitamente em tablet retrato, revelando `"Percurso"`, `"Etapa 1/4"`, placa compacta e botões de etapa sem cortes nem vazio vertical.
- **`V1-R3-03` (`v1/home-1440-25.png` e `v1/home-390.png`):** **PASSOU** — `dbPlateOpacityAt25` confirmou **`effOpacity: 1`** nos 6 nós `<text>` SVG de `Base de Dados` / `MySQL` / `MariaDB` / `PostgreSQL` já aos `19%` internos; `v1/home-390.png` exibe `"IPCA"` integralmente livre acima da dobra.
- **`V2 reduced-motion`:** `prefersReduced: true`, `hasStaticLabel: true`.

---

### 5. Auditoria Pré-Ronda 5 — Alvos Táteis `< 44×44px` em `390×844`

Medições reais via `getBoundingClientRect()` em contexto mobile (`390×844`, `is_mobile=True`, `has_touch=True`).

#### V1 (`versions/v1`) — Contagem: `/` 11/20, `/competencias` 11/15, `/projetos` 10/16, `/contacto` 8/17

- **`/` (11):**
  - 4 botões de capítulo em `StickyChapterMorph`: `Planeamento` (`118.7×41.6px`), `Base de Dados` (`127.8×41.6px`), `Back-End` (`94.7×41.6px`), `Front-End` (`97.3×41.6px`) — aumentar `min-height: 44px`.
  - 7 links do rodapé (`29.1px` alt; `Início` tem `38×29.1px`): `Início`, `Competências`, `Projetos`, `Contacto`, `geral@josefernandes.dev`, `Perfil no LinkedIn`, `Repositório no GitHub` — adicionar `min-height: 44px; min-width: 44px; display: inline-flex; align-items: center`.
- **`/competencias` (11):**
  - 4 âncoras de salto no `<header>` da página: `Base de Dados` (`127.8×40px`), `Front-End` (`97.3×40px`), `Back-End` (`94.7×40px`), `Extra` (`66.8×40px`).
  - Os mesmos 7 links do rodapé (`29.1px` alt).
- **`/projetos` (10):**
  - 3 botões de largura na oficina: `390px`, `768px`, `1280px` (`101.1×40px`).
  - Os mesmos 7 links do rodapé (`29.1px` alt).
- **`/contacto` (8):**
  - Link `geral@josefernandes.dev` (`300×28.5px`).
  - Os mesmos 7 links do rodapé (`29.1px` alt).

#### V2 (`versions/v2`) — Contagem: `/` 11/18, `/competencias` 10/10, `/projetos` 12/12, `/contacto` 10/13

- **Comuns em todas as 4 rotas (5):**
  - Cabeçalho móvel: link `José Fernandes` (`112.1×26.4px`), botão `Menu` (`68.2×40.2px`).
  - Rodapé: `geral@josefernandes.dev` (`159.9×24.1px`), `LinkedIn` (`52.4×24.1px`), `GitHub` (`44.1×24.1px`).
- **`/` (+6):**
  - 4 botões de etapa em `StickyChapterMorph`: `2019–2020`, `2021`, `2022`, `2023+` (`39.5px` alt).
  - Link `Ver todas as competências` (`183.5×28.1px`) e `geral@josefernandes.dev` (`182.4×22px`).
- **`/competencias` (+5):**
  - 5 botões de filtro: `Todas`, `Base de Dados`, `Front-End`, `Back-End`, `Extra` (`42.8px` alt).
- **`/projetos` (+7):**
  - Link `Abrir repositório no GitHub` (`186×27.7px`).
  - 6 botões do laboratório (`36.2px` alt): `Base de Dados`, `Back-End`, `Front-End`, `390px`, `768px`, `1280px`.
- **`/contacto` (+5):**
  - `geral@josefernandes.dev` (`302.8×29px`), `Copiar endereço` (`138×41.7px`), `Abrir cliente de email` (`168.6×41.7px`), `linkedin.com/in/josé-pedro-fernandes` (`272.3×22px`), `github.com/JoseFernandes15/Portfolio` (`283.5×22px`).

---

### 6. Lista de Ficheiros em `qa-screenshots/ronda-4/`

Total: **37 PNGs** + `qa-results.json` + `qa-r4-extras.json`.

- **Compare (`4170`):** `compare-1440.png`
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`
- **V1 (`4171` — 17 PNGs):** `home-1440-00/25/50/75/100.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `home-1440-reduced-motion.png`, `competencias-1440/390.png`, `projetos-1440/390.png`, `contacto-1440/390.png`, `notfound-1440/390.png`.
- **V2 (`4172` — 17 PNGs):** mesmo conjunto completo de 17 PNGs.
- **Dados brutos:** `qa-results.json`, `qa-r4-extras.json`.

---

### 7. Encerramento do Servidor e Estado das Portas

- `node scripts/serve-compare.mjs` encerrado via `SIGTERM` + `wait $PID` após a suíte R4 e após a atualização de `compare-1440.png`.
- Verificação final `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — portas `4170`, `4171`, `4172`, `4173` e `4174` livres.

---

## Ronda 5

**Data:** 2026-12-25  
**Contexto:** Verificação final pré-congelamento de **V1** e **V2** após o polimento final dos 6 tickets `V1-R4-01..03` e `V2-R4-01..03` (alvos táteis `>= 44×44px` em `390×844`, transições discretas `160ms` entre rotas com `prefers-reduced-motion: reduce`, páginas 404, `v2/home-390.png` e foco automático em `/contacto`). Históricos `ronda-1/2/3/4/` preservados intactos.  
**Scripts executados:** `qa-screenshots/qa_run.py --round ronda-5` e `qa-screenshots/qa_r5_extras.py`.

---

### 1. Resumo Executivo (Ronda 4 → Ronda 5)

- **Estado geral:** **V1 e V2 tecnicamente prontas para congelamento.** `tsc --noEmit`, `vitest` (**V1: 29/29**, **V2: 32/32**), `vite build` e `wrangler deploy --dry-run` verdes.
- **Alvos táteis `390×844` (`>= 44×44px`):**
  - **V1:** **`68/68` (`0` abaixo de `44×44px`)** em `/`, `/competencias`, `/projetos` e `/contacto` (R4: `11/11/10/8` abaixo de `44px`).
  - **V2:** **`52/53`** — **`0` controlos dedicados abaixo de `44×44px`** em `/competencias` (`10/10`), `/projetos` (`12/12`), `/contacto` (`13/13`) e barra/rodapé/etapas de `/` (R4: `11/10/12/10` abaixo de `44px`). O único item `< 44px` em `/` é o link inline de email em prosa (`geral@josefernandes.dev`, `182.4×22px`), exceção natural de texto corrido (WCAG 2.5.8).
- **Transições entre rotas (`160ms`) & `prefers-reduced-motion`:** `.v1-route-stage` (`v1-route-enter`, `0.16s`) e `.v2-route-stage` (`v2-route-enter`, `0.16s`) confirmadas; sob `reduced_motion="reduce"`, ambas passam para **`animationName: "none"`, `animationDuration: "0s"`**.
- **Páginas 404 (`V1` e `V2`):** preenchimento vertical `flex: 1` confirmado (`V1: 537/537px`, `V2: 791/791px`) e atalho **`"Ver competências"`** presente em ambas.
- **Foco automático `/contacto`:** submissão vazia foca `input[name="email"]`; email válido + mensagem curta (`"Curta"`) foca `textarea[name="mensagem"]` em V1 e V2.
- **Visual `v2/home-390.png`:** corrigido — `"Percurso"` e o subtítulo respiram sem os 3 px de corte inferior observados na Ronda 4.
- **Zero regressões:** `0` erros/warnings CSP, `0` warnings *unused preload*, `0` `data:font/`, `0` `console.error`/`pageerror`/falhas HTTP, `0` falhas WCAG AA (V1 mín. `6.25:1`, V2 mín. `6.06:1`), `0` overflow em `1440/1280/768/390`.

---

### 2. Builds, `manualChunks`, Vitest e `dist/` (`gzip -9`)

| Projeto | `tsc` | `vitest` | `build` | HTML (raw / gz9) | `index-*.js` (raw / gz9) | `vendor-react-*.js` (raw / gz9) | `runtime` (raw / gz9) | Soma JS Inicial (raw / gz9) | CSS Total (raw / gz9) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** | OK | **29/29** (6 fich.) | OK (765 ms) | 4,403 B / 1,289 B | **41,061 B / 12,732 B** | 255,233 B / 80,049 B | 590 B / 357 B | **296,884 B / 93,138 B** (`90.96 KiB`) | 41,306 B / 10,365 B (entry `5,403 B`) | **510,467 B / 243,258 B** (21 fich.) |
| **V2** | OK | **32/32** (6 fich.) | OK (646 ms) | 4,515 B / 1,301 B | **37,838 B / 12,546 B** | 255,080 B / 80,044 B | 590 B / 357 B | **293,508 B / 92,947 B** (`90.77 KiB`) | 45,985 B / 10,564 B (entry `5,293 B`) | **499,281 B / 239,884 B** (23 fich.) |
| **Motion Lab** | OK | n/a | OK | 672 B / 437 B | 246,185 B / 75,924 B | — | — | 246,185 B / 75,924 B (`74.14 KiB`) | 22,144 B / 4,841 B | **269,307 B / 81,429 B** (4 fich.) |

- **Fontes `.woff2` `latin`:** V1 `69,224 B` (3 fich., `0 data:font/`); V2 `68,792 B` (5 fich., `0 data:font/`).
- **`wrangler deploy --dry-run` (`4.177.0`, sem deploy real/login):**
  - **V1:** `exit 0`, `Read 22 files`, Upload `4.93 KiB / gzip: 1.72 KiB`, binding `env.ASSETS`.
  - **V2:** `exit 0`, `Read 24 files`, Upload `5.00 KiB / gzip: 1.67 KiB`, binding `env.ASSETS`.

---

### 3. Verificações Específicas Ronda 5 (`V1-R4-01..03`, `V2-R4-01..03`)

| Verificação | V1 (`4171`) | V2 (`4172`) |
| :--- | :---: | :---: |
| **Alvos táteis `390×844` — `/`** | **`20/20` ≥ 44×44px** (`0` falhas) | `17/18` ≥ 44×44px (1 link inline prosa: `geral@josefernandes.dev` `182.4×22px`) |
| **Alvos táteis `390×844` — `/competencias`** | **`15/15` ≥ 44×44px** (`0` falhas) | **`10/10` ≥ 44×44px** (`0` falhas) |
| **Alvos táteis `390×844` — `/projetos`** | **`16/16` ≥ 44×44px** (`0` falhas) | **`12/12` ≥ 44×44px** (`0` falhas) |
| **Alvos táteis `390×844` — `/contacto`** | **`17/17` ≥ 44×44px** (`0` falhas) | **`13/13` ≥ 44×44px** (`0` falhas) |
| **Transição rota (normal)** | `.v1-route-stage` → `v1-route-enter`, `0.16s` | `.v2-route-stage` → `v2-route-enter`, `0.16s` |
| **Transição rota (`reduced-motion`)** | `animationName: "none"`, `0s` | `animationName: "none"`, `0s` |
| **404 (`flex: 1` + atalho `"Ver competências"`)** | `main=537px`, `section=537px`, `flex`, link OK | `main=791px`, `section=791px`, `flex`, link OK |
| **Foco automático `/contacto` (vazio)** | `input[name="email"]` | `input[name="email"]` |
| **Foco automático `/contacto` (msg curta)** | `textarea[name="mensagem"]` | `textarea[name="mensagem"]` |
| **Preloads `.woff2` / warnings** | 2/2 HTTP `200` / `0` warnings | 2/2 HTTP `200` / `0` warnings |
| **CSP estrita (erros + warnings)** | `0` / `0` | `0` / `0` |
| **Contraste WCAG AA (5 rotas)** | `0` falhas (mín. `6.25:1`) | `0` falhas (mín. `6.06:1`) |
| **Consola / runtime / rede / overflow** | `0` / `0` / `0` / `0` | `0` / `0` / `0` / `0` |
| **Assets `.js`/`.png` 404 / Reload SPA** | HTTP `404` / `200` | HTTP `404` / `200` |
| **`reduced-motion` badge `Estático`** | `prefersReduced: true` | `prefersReduced: true`, `hasStaticLabel: true` |

- **Motion Lab (`4173`) e Compare (`4170`):** `0` erros de consola, `0` falhas de rede, `0` overflow.

---

### 4. Inspeção Visual Ronda 5

- `qa-screenshots/ronda-5/v2/home-390.png`: hero e entrada de `"Percurso"` limpos em `390×844`, sem os 3 px de texto cortado na margem inferior.
- `qa-screenshots/ronda-5/v1/notfound-1440.png` e `v2/notfound-1440.png`: preenchimento vertical completo entre cabeçalho e rodapé; V2 exibe os 3 atalhos (`"Voltar ao início"`, `"Ver competências"`, `"Ir para contacto"`).
- `qa-screenshots/ronda-5/v1/contacto-390.png` e `v2/contacto-390.png`: espaçamento confortável de toque em todos os botões, links de perfil e rodapé, mantendo zero overflow horizontal.
- `qa-screenshots/ronda-5/v1/home-1440-00.png`: dobra desktop equilibrada, diagrama axonométrico nítido e ficha técnica numa só linha.

---

### 5. Lista de Ficheiros em `qa-screenshots/ronda-5/`

Total: **37 PNGs** + `qa-results.json` + `qa-r5-extras.json`.

- **Compare (`4170`):** `compare-1440.png`
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`
- **V1 (`4171` — 17 PNGs):** `home-1440-00/25/50/75/100.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `home-1440-reduced-motion.png`, `competencias-1440/390.png`, `projetos-1440/390.png`, `contacto-1440/390.png`, `notfound-1440/390.png`.
- **V2 (`4172` — 17 PNGs):** mesmo conjunto completo de 17 PNGs.
- **Dados brutos:** `qa-results.json`, `qa-r5-extras.json`.

---

### 6. Encerramento do Servidor e Estado das Portas

- `node scripts/serve-compare.mjs` encerrado via `SIGTERM` + `wait $PID` após a suíte R5 e após a atualização de `compare-1440.png`.
- Verificação final `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — portas `4170`, `4171`, `4172`, `4173` e `4174` livres.

---

## Ronda 6 — V3 («Monografia Penha & Pinho»), Motion Lab (7 protótipos) e Portal 3 Versões

**Data:** 2026-12-25  
**Contexto:** Auditoria técnica, estática e visual completa de **V3 (`versions/v3/`, porta `4174`)**, **Motion Lab (`motion-lab/`, porta `4173`, agora com 7 protótipos `#1–#7`)** e **Portal Compare (`compare.html`, porta `4170`, modos `V1 | V2`, `V1 | V3`, `V2 | V3`, `V1 | V2 | V3`)**. `versions/v1/` (`9,35/10`) e `versions/v2/` (`9,40/10`) permaneceram **congeladas** e inalteradas. Históricos `ronda-1..5/` preservados intactos.  
**Script executado:** `qa-screenshots/qa_r6.py`.

---

### 1. Resumo Executivo

- **V3 tecnicamente excelente no Dia 1:** **`0` erros/warnings CSP**, **`0` `data:font/` inline**, **`0` atributos JSX `style={{}}`**, **`0` imports cross-folder**, **`2/2` preloads `.woff2` HTTP `200` (`0` *unused preload*)**, **`0` falhas WCAG AA** em todas as 5 rotas (`213` amostras, mín. **`6.25:1`**), **`65/65` alvos táteis `>= 44×44px`** em `390×844` (`0` abaixo de `44px`!), **`27/27` glifos PT-PT** validados em `Bitter` e `Instrument Sans` (`0` fallbacks suspeitos), **Dock inferior livre acima do rodapé** (`footerPaddingBottom: 92px`, folga de `26px`), **`0` overflow** em `1440/1280/768/390`, `34/34` testes Vitest e `wrangler deploy --dry-run` verde (`exit 0`).
- **Motion Lab (7 protótipos `#1–#7`):** `tsc` e `build` OK, `0` erros/overflow em `1440/1280/768/390` e nos separadores isolados `#6 HorizontalEditorialTrack` e `#7 SplitDepthCurtain`.
- **Compare Portal (`4170`):** atualizado com **V1 (Congelada `9,35`) | V2 (Congelada `9,40`) | V3 (Penha & Pinho) | Motion Lab (7 protótipos)**, `0` erros, `3/3` bloqueios de path traversal.
- **Achados visuais/copy de V3 para refação/polimento (Gatekeeper):** identificados **4 pontos concretos de média/baixa severidade** na inspeção visual dos screenshots (§5 abaixo), nenhum bloqueador técnico.

---

### 2. Builds, Testes Unitários e Dimensões de Bundle (`dist/`, `gzip -9`)

| Projeto | `tsc` | `vitest` | `build` | HTML (raw / gz9) | `index-*.js` (raw / gz9) | `vendor-react-*.js` (raw / gz9) | `runtime` (raw / gz9) | Soma JS Inicial (raw / gz9) | CSS Total (raw / gz9) | Fontes `.woff2` (raw) | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** *(Congelada R5)* | OK | 29/29 | OK | 4,403 / 1,289 B | 41,061 / 12,732 B | 255,233 / 80,049 B | 590 / 357 B | 296,884 / **93,138 B** | 41,306 / 10,365 B | 69,224 B (3 fich.) | 510,467 / 243,258 B |
| **V2** *(Congelada R5)* | OK | 32/32 | OK | 4,515 / 1,301 B | 37,838 / 12,546 B | 255,080 / 80,044 B | 590 / 357 B | 293,508 / **92,947 B** | 45,985 / 10,564 B | 68,792 B (5 fich.) | 499,281 / 239,884 B |
| **V3** (`versions/v3`) | OK | **34/34** (6 fich.) | OK (642 ms) | 4,673 / 1,392 B | **33,456 / 10,746 B** (`10.49 KiB`) | 255,068 / **80,014 B** | 590 / 357 B | 289,114 / **91,117 B** (`88.98 KiB`) | 37,368 / **8,992 B** (entry `4,793 B`) | **88,876 B** (5 fich. `latin`) | **525,492 / 280,528 B** (23 fich.) |
| **Motion Lab** (7 prot.) | OK | n/a | OK (467 ms) | 672 / 436 B | 257,007 / 78,950 B | — | — | 257,007 / 78,950 B | 30,253 / 6,094 B | 0 B | **288,238 / 85,707 B** (4 fich.) |

- **Fontes V3 (`versions/v3/dist/assets/*.woff2`, `latin`):**
  - `bitter-latin-600-normal`: `18,804 B`, `bitter-latin-700-normal`: `18,572 B`
  - `instrument-sans-latin-400-normal`: `16,860 B`, `instrument-sans-latin-500-normal`: `17,232 B`, `instrument-sans-latin-600-normal`: `17,408 B`
- **`og-image.png` V3 (`versions/v3/public/og-image.png`):** PNG **`1200×630`**, **`86,055 B`** (`<= 120 KB`), HTTP `200` (`image/png`). Inspecionado visualmente com `view_file`: díptico Pinho/Pedra-Sabão com divisória borgonha, fontes reais `Bitter`/`Instrument Sans`, zero overflow/colisões e acentos PT-PT nítidos.
- **`wrangler deploy --dry-run` (`4.177.0`, sem deploy real/login):**
  - **V3:** `exit 0`, `Read 24 files` de `versions/v3/dist`, Worker upload `5.11 KiB / gzip: 1.79 KiB`, binding `env.ASSETS`.

---

### 3. Verificações Live Playwright — V3 (`4174`), Motion Lab (`4173`) e Compare (`4170`)

| Verificação | V3 (`4174`) | Resultado |
| :--- | :--- | :---: |
| Rotas e `page.reload()` SPA | `/`, `/competencias`, `/projetos`, `/contacto`, `/rota-que-nao-existe` (`200`/`200`, `1 <h1>`, `robots="noindex, nofollow"` na 404) | **OK** |
| Assets inexistentes com extensão | `/assets/nao-existe-qa.js` e `/nao-existe-qa.png` → HTTP `404` (`text/plain`, sem HTML) | **OK** |
| CSP estrita real (`public/_headers`) | `0` violações, `0` erros, `0` warnings | **OK** |
| Preloads `.woff2` (4,2 s espera) | `bitter-latin-700` (`18,572 B`) + `instrument-sans-latin-400` (`16,860 B`) → HTTP `200`, `font/woff2`, **`0` *unused preload*** | **OK** |
| JSON-LD `@graph` + metas sociais | `["Person", "WebSite"]`, 2 `sameAs` pessoais, 20 `knowsAbout`, `og:image:type="image/png"`, `og:image:alt`, `twitter:image:alt` | **OK** |
| `sitemap.xml` / `robots.txt` / `favicon.svg` | Todos HTTP `200` (`sitemap.xml` com 4 `<loc>`) | **OK** |
| Glifos PT-PT (`27` caracteres) | `Bitter` (`600/700`) e `Instrument Sans` (`400/500/600`): **`0` suspeitos de fallback** | **OK** |
| Overflow horizontal (`1440/1280/768/390`) | `0` problemas em todas as 5 rotas | **OK** |
| Contraste WCAG AA (incl. fora da dobra) | `/` (69, mín. `6.25:1`), `/competencias` (55, mín. `6.25:1`), `/projetos` (42, mín. `7.04:1`), `/contacto` (30, mín. `7.04:1`), 404 (17, mín. `7.66:1`) → **`0` falhas** | **OK** |
| Alvos táteis `390×844` (`>= 44×44px`) | `/` **`23/23`**, `/competencias` **`12/12`**, `/projetos` **`15/15`**, `/contacto` **`15/15`** → **`65/65` (`0` falhas!)** | **OK** |
| Dock inferior acima do rodapé (`scroll 100%`) | `dockTop: 834px`, `dockHeight: 54px`, `maxFooterContentBottom: 808px`, `footerPaddingBottom: 92px`, `clearedAboveDock: True` | **OK** |
| 1.º `Tab` & Âncora `#back-end` lazy | Skip-link (`#conteudo-principal`, outline `2px solid rgb(140,29,64)`); `/competencias#back-end` → `scrollY: 963, top: 24, inViewport: True` | **OK** |
| Transição `.v3-route-enter` | Normal: `v3RouteIn / 0.16s`; `reduced-motion`: **`none / 0s`** | **OK** |
| `reduced-motion` (`#6` + `#7`) | `prefersReduced: true`, `hasStaticLabel: true` (`"Estático"` em `home-1440-reduced-motion.png`) | **OK** |
| Contacto (`POST /api/contact`) | Validação cliente (`2` `[aria-invalid]`, `2` `[role="alert"]`), foco auto vazio → `input[name="email"]`, curto → `textarea[name="message"]`, fallback `mailto:` pré-preenchido com mensagem preservada | **OK** |
| 404 dedicada | `mainHeight: 659px`, `sectionHeight: 560px`, atalho `"Ver competências"` presente | **OK** |
| Motion Lab (`4173`) — 7 protótipos | `#1–#7` listados, `0` erros/overflow em `1440/1280/768/390` e nos tabs isolados `#6` e `#7` | **OK** |
| Portal Compare (`4170`) | `status.json` reporta V1/V2/V3/ML `available: true`; `3/3` path traversal bloqueados (`404`); `0` erros | **OK** |

---

### 4. Scroll Morphing V3 (`0% → 100%` em `1440×900`, `maxScroll = 4156px`)

- `home-1440-00.png` (`scrollY=0`): Díptico Hero 50/50 nítido (`#10261F` / `#EDF1EC`) + elevação arquitetónica Full-Stack + ficha `"Formação atual"` / `"Qualificação"`.
- `home-1440-25.png` (`scrollY=1039`): `#6 HorizontalEditorialTrack` em `2020 (21%)` com pranchas `2020` (ativa, barra borgonha) e `2021` legíveis e translação horizontal GPU.
- `home-1440-50.png` (`scrollY=2078`): `#6` em `2023+ (93%)` com `2022` completa e `2023+` destacada (ver ressalva visual de borda direita abaixo).
- `home-1440-75.png` (`scrollY=3117`): `#7 SplitDepthCurtain` a `Corte 51%` (duotone Pinho vs Pedra-Sabão).
- `home-1440-100.png` (`scrollY=4156`): 3 áreas técnicas + banner CTA duotone + rodapé com reserva limpa acima do Dock.

---

### 5. Bugs, Ressalvas Visuais e Oportunidades Encontradas (V3)

1. **[Média — V3 Visual / `#7 SplitDepthCurtain`] Puxador vertical (`|`) sobrepõe `"Lógica Back-End"` e legendas expõem códigos hex**  
   - **Evidência:** em `v3/home-1440-75.png`, `v3/projetos-1440.png` e `v3/projetos-390.png`, a linha/puxador central a `50%–51%` atravessa diretamente as palavras `"Servidor e APIs"`, `"Lógica Back-End"` e `"ExpressJS"` (dificultando a leitura da letra sobre a costura). Além disso, os rótulos internos exibem **`"Negativo Pinho (#10261F)"`** e **`"Positivo Pedra-Sabão (#EDF1EC)"`** — códigos hexadecimais de implementação não devem aparecer na UI pública.
2. **[Média — V3 Copy / Factual] Gralha em `PAP — Casual Design` e `"APIs RESTful"` na elevação genérica**  
   - **Evidência:** em `v3/projetos-1440.png` (`PAP — Casual Design`), lê-se `"No âmbito da Prova de Aptidão Profissional, acordo com a empresa Casual Design para desenvolver..."` (falta verbo/locução — ex. `"em acordo com a empresa Casual Design, desenvolvi..."`). Em `og-image.png` e `HeroElevationSvg` (`home-1440-00.png`), `"APIs RESTful"` surge em `Lógica Back-End`, embora em `CONTENT.md` conste especificamente no estágio de 2022.
3. **[Média — V3 Visual] Dobra inicial `390px` e borda direita de `2023+` em `#6`**  
   - Em `v3/home-390.png`, o Dock fixo inferior sobrepõe `"MySQL, MariaDB, PostgreSQL"` no diagrama inicial (revelado ao fazer scroll, mas visualmente colado na dobra `844px`); em `v3/home-1440-00.png` e `v3/home-768.png`, o Dock também atravessa a linha descritiva de `"Percurso"` que espreita no rodapé da dobra.
   - Em `v3/home-1440-50.png` (`2023+ (93%)`), a margem direita do cartão `2023+` está parcialmente recortada na janela da pista horizontal (a pista precisa apenas de terminar a translação antes ou dar mais folga lateral).
4. **[Baixa — V3 Build / UX / Copy]**  
   - `versions/v3/wrangler.jsonc` contém `"$schema": "node_modules/wrangler/config-schema.json"` sem `wrangler` em `devDependencies`.
   - `versions/v3/src/pages/ContactPage.tsx:302` exibe `{message.length}` enquanto a validação aplica `.trim()`.
   - `versions/v3/src/pages/ProjectsPage.tsx` (`v3/projetos-1440.png`): repete `"sem recorrer a iframes"` em duas frases consecutivas acima do explorador duotone.
   - `textarea` usa `name="message"` (consistente com `worker.ts` V3, diferente de `name="mensagem"` em V1/V2 — sem bug funcional, apenas nota de consistência cross-version).

---

### 6. Lista de Ficheiros em `qa-screenshots/ronda-6/`

Total: **20 PNGs** + `qa-results.json`.

- **Compare (`4170`):** `qa-screenshots/ronda-6/compare-1440.png`
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`
- **V3 (`4174` — 17 PNGs):** `home-1440-00/25/50/75/100.png`, `home-1440-reduced-motion.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `competencias-1440/390.png`, `projetos-1440/390.png`, `contacto-1440/390.png`, `notfound-1440/390.png`.
- **Dados brutos:** `qa-screenshots/ronda-6/qa-results.json`.

---

### 7. Encerramento do Servidor e Estado das Portas

- `node scripts/serve-compare.mjs` encerrado via `SIGTERM` + `wait $PID` após cada execução (principal, verificação `.v3-route-enter` / tabs Motion Lab e atualização de `compare-1440.png`).
- Verificação final `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — todas as portas `4170`, `4171`, `4172`, `4173` e `4174` livres.

---

## Ronda 7 — Verificação Final V3 («Monografia Penha & Pinho») e Motion Lab (`#1–#7`)

**Data:** 2026-12-25  
**Contexto:** Revalidação completa após a refação dos **7 tickets R6** (`V3-R6-01..06` e `ML-R6-01`). `versions/v1/` e `versions/v2/` permaneceram **congeladas**. Históricos `ronda-1..6/` preservados intactos.  
**Script executado:** `QA_ROUND=ronda-7 /opt/pyenv/shims/python3 qa-screenshots/qa_r6.py`.

---

### 1. Resumo Executivo (Ronda 6 → Ronda 7)

- **Estado geral:** **V3 pronta para selo final do `@diretor-critico`.** `tsc --noEmit`, `vitest` (**34/34**, 6 suites), `npm run build` (`tsc -b && vite build`) e `wrangler deploy --dry-run` verdes; `0` regressões.
- **Tickets R6 verificados em runtime e visualmente:**
  - `V3-R6-01` & `ML-R6-01` (`#7 SplitDepthCurtain`): puxador `.sdc-seam-handle` reposicionado acima do texto (`top: 9%` desktop / `top: 8%` mobile), legendas limpas (**`"Estrutura e Servidor"` / `"Interface e Leitura"`**, zero hexadecimais expostos na UI), `"Laravel (Blade)"` padronizado, e variante SVG vertical empilhada super legível em `v3/projetos-390.png`.
  - `V3-R6-02` (Copy/Factual & `og-image.png`): `"em acordo com a empresa Casual Design, desenvolvi..."` corrigido em `/projetos`; zero `"APIs RESTful"` na elevação genérica de Back-End em `HeroElevationSvg` e no novo `og-image.png` (`1200×630`, `85,378 B`, inspecionado com `view_file`); zero repetição de `"sem recorrer a iframes"`.
  - `V3-R6-03` (`768px` & Dobra Dock): `v3/home-768.png` alinhado à esquerda (indentação de ~170 px eliminada); em `v3/home-1440-00.png` e `v3/home-768.png`, o Dock inferior repousa limpo sem sobrepor `"Percurso"` nem `"Qualificação"`; em `v3/home-390.png`, todas as 3 caixas do diagrama (`MySQL, MariaDB, PostgreSQL`) estão totalmente visíveis acima do Dock (apenas `"IPCA"` / `"Qualificação"` espreitam sob o Dock fixo inicial e surgem ao fazer scroll).
  - `V3-R6-04` (`#6 HorizontalEditorialTrack`): translação ajustada para `p = 0.88` + folga direita em `.het-track` (em `v3/home-1440-50.png`, o progresso interno é `85%`, a ~3% de concluir o curso final — o cartão `2023+` fica completo ao atingir `88%`).
  - `V3-R6-05` (`competencias-390.png`): `white-space: nowrap` aplicado em `Front-End` / `Back-End` (`Desenvolvimento\nBack-End` sem quebra no hífen).
  - `V3-R6-06` (`wrangler.jsonc`, `ContactPage`, `404`): `$schema` órfão removido de `wrangler.jsonc`; contador atualizado para `{message.trim().length}`; cartão da `404` perfeitamente centrado (`v3/notfound-1440.png`).

---

### 2. Builds, Vitest, Bundles (`dist/`, `gzip -9`) e Wrangler

| Projeto | `tsc` | `vitest` | `build` | HTML (raw / gz9) | `index-*.js` (raw / gz9) | `vendor-react-*.js` (raw / gz9) | `runtime` | Soma JS Inicial (raw / gz9) | CSS Total (raw / gz9) | Fontes `.woff2` | Total `dist/` (raw / gz9) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V3** | OK | **34/34** | OK (671 ms) | 4,673 / 1,392 B | **35,262 / 11,047 B** | 255,068 / **80,014 B** | 590 / 357 B | **290,920 / 91,418 B** (`89.28 KiB`) | 38,419 / **9,208 B** (entry `4,973 B`) | **88,876 B** (5 fich.) | **527,923 / 280,551 B** (23 fich.) |
| **Motion Lab** | OK | n/a | OK (471 ms) | 672 / 437 B | 258,310 / 79,234 B | — | — | 258,310 / 79,234 B (`77.38 KiB`) | 30,525 / 6,150 B | 0 B | **289,813 / 86,048 B** (4 fich.) |

- **`og-image.png` V3:** PNG `1200×630`, **`85,378 B`** (`<= 120 KB`), HTTP `200`, tipografia real `Bitter` / `Instrument Sans`, sem `"APIs RESTful"` genérico e com `"Laravel (Blade)"`.
- **`wrangler deploy --dry-run` (`4.177.0`, sem deploy real/login):** V3 `exit 0`, `Read 24 files`, Upload `5.11 KiB / gz: 1.79 KiB`, binding `env.ASSETS`.
- **Estática:** `0` imports cross-folder, `0` `style={{` inline, `0` `data:font/` no CSS, `0` hex nas legendas públicas (`SplitDepthCurtain.tsx` mantém apenas `stroke` SVG interno).

---

### 3. Verificações Live Playwright — Ronda 7 (`4170`, `4173`, `4174`)

| Verificação | Resultado V3 (`4174`) |
| :--- | :---: |
| Consola / Runtime / Rede / Externos / Links partidos / Overflow (`1440/1280/768/390`) | **`0` / `0` / `0` / `0` / `0` / `0`** |
| CSP estrita real (`public/_headers`) | `0` violações, `0` erros, `0` warnings |
| Preloads `.woff2` (HTTP `200`, `font/woff2`) | 2/2 OK, **`0` *unused preload*** |
| Assets `.js`/`.png` inexistentes | HTTP `404` (`text/plain`, sem HTML) |
| Contraste WCAG AA (5 rotas, incl. fora da dobra) | **`0` falhas** (mín. **`6.25:1`**) |
| Alvos táteis `390×844` (`>= 44×44px`) | **`65/65` (`0` falhas!)** (`/` `23/23`, `/competencias` `12/12`, `/projetos` `15/15`, `/contacto` `15/15`) |
| Dock inferior acima do rodapé (`scroll 100%`) | `dockTop: 834`, `maxFooterContentBottom: 808`, `footerPaddingBottom: 92px`, **`clearedAboveDock: True`** |
| 1.º `Tab` & `#back-end` lazy | Skip-link (`#conteudo-principal`); `scrollY: 963, top: 24, inViewport: True` |
| Transição **`.v3-route-enter`** | Normal: **`v3RouteIn / 0.16s`**; `reduced-motion`: **`none / 0s`** |
| `reduced-motion` (`#6` + `#7`) | `prefersReduced: true`, `hasStaticLabel: true` (`"Estático"`) |
| Contacto (`POST /api/contact`) | `2` `[aria-invalid]`, `2` `[role="alert"]`, foco auto vazio → `input[name="email"]`, curto → `textarea[name="message"]`, fallback `mailto:` OK |
| Glifos PT-PT (`27` caracteres) | `Bitter` e `Instrument Sans` — **`0` suspeitos de fallback** |
| Motion Lab (`4173`) — 7 protótipos (`#1–#7`) | `0` erros, `0` overflow |
| Compare (`4170`) — V1 \| V2 \| V3 \| ML | `0` erros, `3/3` path traversal bloqueados (`404`), tabela 10 colunas sem scroll horizontal (`1366/1366px`) |

---

### 4. Lista de Ficheiros em `qa-screenshots/ronda-7/`

Total: **20 PNGs** + `qa-results.json`.

- **Compare (`4170`):** `qa-screenshots/ronda-7/compare-1440.png`
- **Motion Lab (`4173`):** `motion-lab/home-1440.png`, `motion-lab/home-390.png`
- **V3 (`4174` — 17 PNGs):** `home-1440-00/25/50/75/100.png`, `home-1440-reduced-motion.png`, `home-1280.png`, `home-768.png`, `home-390.png`, `competencias-1440/390.png`, `projetos-1440/390.png`, `contacto-1440/390.png`, `notfound-1440/390.png`.
- **Dados brutos:** `qa-screenshots/ronda-7/qa-results.json`.

---

### 5. Encerramento do Servidor e Estado das Portas

- `node scripts/serve-compare.mjs` encerrado via `SIGTERM` + `wait $PID` após a execução da Ronda 7.
- Verificação final `ss -tlnp`: **`ALL_PORTS_4170_4174_FREE`** — todas as portas `4170`, `4171`, `4172`, `4173` e `4174` livres.
