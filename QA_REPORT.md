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
