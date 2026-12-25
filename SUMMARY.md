# SUMMARY.md — Guia de Decisão (V1 vs V2)

> Estado atualizado no fecho da **Ronda 5** (branch `redesign/swarm-v1-v2`). **V1 (`9,35/10`) e V2 (`9,40/10`) estão APROVADAS E CONGELADAS** — zero edições adicionais para evitar regressões. A **V3 («Monografia Penha & Pinho»)** está em construção na Ronda 6+.

## 1. Como abrir o portal de comparação localmente

Na raiz do repositório:

```bash
node scripts/serve-compare.mjs
```

| Porta | Aplicação | Pasta servida |
| --- | --- | --- |
| `http://localhost:4170` | **Portal de comparação** (lado a lado, alternância de larguras e galeria QA) | `compare.html` (+ `/qa-screenshots/*`) |
| `http://localhost:4171` | **V1 — «Planta & Cantaria»** (`CONGELADA`) | `versions/v1/dist` |
| `http://localhost:4172` | **V2 — «Estúdio de Precisão Abissal»** (`CONGELADA`) | `versions/v2/dist` |
| `http://localhost:4173` | **Motion Lab** (sandbox com 7 protótipos independentes) | `motion-lab/dist` |
| `http://localhost:4174` | **V3 — «Monografia Penha & Pinho»** (*em construção*) | `versions/v3/dist` |

Para parar o servidor, prime `Ctrl+C`.

---

## 2. Evolução das notas do `@diretor-critico` (`R1 → R5`, escala 0–10)

| Critério | V1 (`R1 → R2 → R3 → R4 → R5`) | V2 (`R1 → R2 → R3 → R4 → R5`) |
| --- | :---: | :---: |
| 1. Originalidade e anti-cliché | `7,0 → 8,6 → 9,0 → 9,1 →` **9,2** | `7,8 → 9,0 → 9,2 → 9,3 →` **9,4** |
| 2. Tipografia e hierarquia | `6,8 → 8,4 → 9,1 → 9,2 →` **9,3** | `6,6 → 8,6 → 9,2 → 9,3 →` **9,4** |
| 3. Coreografia de scroll e impacto visual | `4,5 → 8,2 → 8,8 → 9,1 →` **9,2** | `4,8 → 8,5 → 8,9 → 9,2 →` **9,3** |
| 4. Consistência entre rotas e micro-interações | `6,5 → 8,7 → 9,0 → 9,1 →` **9,4** | `6,4 → 9,0 → 9,2 → 9,2 →` **9,4** |
| 5. Mobile, acessibilidade e higiene React | `5,8 → 8,5 → 9,0 → 9,2 →` **9,5** | `4,4 → 8,7 → 8,9 → 9,1 →` **9,4** |
| 6. Copy PT-PT, fidelidade e Cloudflare Workers | `7,2 → 8,8 → 9,2 → 9,4 →` **9,5** | `6,3 → 8,9 → 9,2 → 9,4 →` **9,5** |
| **Média final (congelada)** | **`9,35 / 10`** (`+3,05` vs R1) | **`9,40 / 10`** (`+3,35` vs R1) |

- **Estado atual dos tickets**: **49/49 tickets R1–R5 `FECHADO`**, `0` bloqueadores e `0` regressões.
- **Verificações finais Ronda 5**: `0` erros CSP/warnings/`unused preload`, `0` falhas WCAG AA, `0` overflow (`1440/1280/768/390`), alvos táteis `390×844` (`V1: 68/68`, `V2: 52/53` com `0` controlos dedicados `< 44px`), transições `160ms` (`0s` em `prefers-reduced-motion`), foco automático no 1.º campo inválido em `/contacto`, Vitest `29/29` (V1) e `32/32` (V2).

---

## 3. Comparação direta: V1 vs V2

### V1 — «Planta & Cantaria» (Polo Claro Arquitetónico)
- **Conceito**: superfície clara mineral (`#F2F4F7` / `#FFFFFF` / `#E4E9F0`), tinta antracite-ardósia (`#121C27`), acento único azul-cobalto técnico (`#1446A0`), arestas a `0px`, tipografia `Bricolage Grotesque` + `IBM Plex Sans`. Navegação horizontal no topo.
- **Pontos fortes**:
  - Leitura diurna limpíssima e autoridade técnica imediata, ideal para recrutadores e clientes tradicionais.
  - Excelente clareza diagramática sem recorrer a fotografias externas nem clichés de SaaS.
  - Apenas 3 ficheiros `.woff2` `latin` (`69,2 kB`).
  - `23/23` testes Vitest verdes e `dist/` reduzido em `69,1%` gzip face à Ronda 1.
- **Compromissos**:
  - Linguagem mais contida e editorial do que atmosférica; o diagrama axonométrico pede boa afinação vertical em `390px` (a polir na Ronda 4).
- **Melhor animação de scroll**: **«Planta em Camadas»** — secção `position: sticky` sincronizada com 4 capítulos reais (Planeamento → Base de Dados → Lógica Back-End → Interface Front-End), mais o diagrama vetorial de traçado contínuo em `/competencias`.
  - Módulos: `versions/v1/src/motion/StickyChapterMorph.tsx`, `versions/v1/src/motion/BlueprintPathDiagram.tsx`, `versions/v1/src/motion/ScrollDrivenCssBand.tsx`.
  - Capturas: `qa-screenshots/ronda-3/v1/home-1440-00.png` → `100.png` e `competencias-1440.png`.

### V2 — «Estúdio de Precisão Abissal» (Polo Escuro Atmosférico)
- **Conceito**: azul-petróleo profundo (`#0A151B` / `#11222B` / `#1A313E`), marfim mineral (`#ECF0EC`), névoa de zinco (`#9BB1BC`), acento âmbar-latão sóbrio (`#E0AB5E`) — sem o cliché `#0B0B0B` nem neon. Tipografia `Syne` (títulos `>= 1.75rem`) + `Hanken Grotesk`. Calha lateral esquerda fixa (`210px` em desktop, topbar + drawer abaixo de `1100px`).
- **Pontos fortes**:
  - Presença visual mais memorável e autoral, com contraste elevado e atmosfera de estúdio de engenharia.
  - Calha lateral fixa diferencia imediatamente a navegação de um site convencional.
  - `27/27` testes Vitest verdes, zero erros CSP e `dist/` ligeiramente mais leve que a V1 em gzip (`238,3 kB gz9`).
- **Compromissos**:
  - Estética escura com `Syne` pode parecer mais marcante/ousada para perfis conservadores; `home-768.png` tem altura excessiva em tablet retrato (`min-height: 100dvh`), a corrigir em `V2-R3-01`.
- **Melhor animação de scroll**: **«Topologia de Engenharia 2019–2023+»** — Canvas 2D topográfico leve (pausa automática fora da viewport e DPR limitado) combinado com máscara `clip-path` em `position: sticky` e modo estático `"Estático"` em `prefers-reduced-motion`.
  - Módulos: `versions/v2/src/motion/ScrollReactiveCanvasField.tsx`, `versions/v2/src/motion/StickyChapterMorph.tsx`, `versions/v2/src/motion/ScrollDrivenCssBand.tsx`.
  - Capturas: `qa-screenshots/ronda-3/v2/home-1440-00.png` → `100.png` e `percurso-1440-reduced-motion.png`.

---

## 4. Tamanhos de bundle (`dist/`, medição `gzip -9`, Ronda 3)

| Projeto | Ficheiros | Total raw | Total `gzip -9` | JS inicial (`raw / gz9`) | CSS inicial (`raw / gz9`) | Fontes `.woff2` | Worker (`--dry-run`) |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **V1** | 19 | `507,547 B` | **`241,836 B`** | `296,674 / 92,406 B` | `23,501 / 5,313 B` | `69,224 B` (3 fich.) | `4.93 KiB` (`1.72 KiB gz`) |
| **V2** | 21 | `495,829 B` | **`238,264 B`** | `293,256 / 92,193 B` | `24,959 / 5,156 B` | `68,792 B` (5 fich.) | `5.00 KiB` (`1.67 KiB gz`) |
| **Motion Lab** | 4 | `269,307 B` | **`81,429 B`** | `246,185 / 76,014 B` | `22,144 / 4,849 B` | sistema | — |

*(Zero imagens raster de conteúdo, zero URLs de CDNs externos, zero `data:font/` inline, `og-image.png` local `1200×630` em V1 `60,001 B` e V2 `60,771 B`.)*

---

## 5. Como publicar a versão vencedora nos Cloudflare Workers

Ambas as versões são independentes e usam Static Assets com `not_found_handling: "single-page-application"` e `src/worker.ts` (endpoint `POST /api/contact` com validação e fallback estático `mailto: geral@josefernandes.dev` funcional sem variáveis de ambiente).

Substitui `v1` por `v2` (ou `v3` quando existir):

```bash
cd versions/v1
npm install --no-audit --no-fund
npx tsc --noEmit && npm test && npm run build
npx wrangler deploy --dry-run
npx wrangler login
npx wrangler deploy
```

> **Nota sobre contacto no Worker**: sem segredos SMTP configurados, `POST /api/contact` responde honestamente com `501` e `mode: "mailto_fallback"`, e a interface oferece o botão direto `mailto:geral@josefernandes.dev` preservando a mensagem escrita.

## 6. Nota de segurança (repositório legado)
- O `HEAD` atual está limpo (`config.php` fora do Git). No entanto, o `@extrator` identificou um token literal `ipinfo.io` no **histórico antigo do Git** (`732ff81:test.php:3`, removido em `4da6150`). Recomenda-se rodar/revogar esse token na conta `ipinfo.io` antes de tornar o repositório público ou após o merge.
