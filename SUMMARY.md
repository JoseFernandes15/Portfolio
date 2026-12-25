# SUMMARY.md — Guia de Decisão (V1 vs V2)

> Estado atualizado no fecho da **Ronda 4** (branch `redesign/swarm-v1-v2`). Este ficheiro é atualizado novamente no fim de cada ronda da Fase 6.

## 1. Como abrir o portal de comparação localmente

Na raiz do repositório:

```bash
node scripts/serve-compare.mjs
```

| Porta | Aplicação | Pasta servida |
| --- | --- | --- |
| `http://localhost:4170` | **Portal de comparação** (lado a lado, alternância de larguras e galeria QA) | `compare.html` (+ `/qa-screenshots/*`) |
| `http://localhost:4171` | **V1 — «Planta & Cantaria»** (polo claro arquitetónico) | `versions/v1/dist` |
| `http://localhost:4172` | **V2 — «Estúdio de Precisão Abissal»** (polo escuro atmosférico) | `versions/v2/dist` |
| `http://localhost:4173` | **Motion Lab** (sandbox com 5 protótipos independentes) | `motion-lab/dist` |
| `http://localhost:4174` | *Slot reservado para V3 (após congelamento de V1 e V2 na Ronda 6+)* | `versions/v3/dist` |

Para parar o servidor, prime `Ctrl+C`.

---

## 2. Evolução das notas do `@diretor-critico` (`R1 → R2 → R3 → R4`, escala 0–10)

| Critério | V1 (`R1 → R2 → R3 → R4`) | V2 (`R1 → R2 → R3 → R4`) |
| --- | :---: | :---: |
| 1. Originalidade e anti-cliché | `7,0 → 8,6 → 9,0 →` **9,1** | `7,8 → 9,0 → 9,2 →` **9,3** |
| 2. Tipografia e hierarquia | `6,8 → 8,4 → 9,1 →` **9,2** | `6,6 → 8,6 → 9,2 →` **9,3** |
| 3. Coreografia de scroll e impacto visual | `4,5 → 8,2 → 8,8 →` **9,1** | `4,8 → 8,5 → 8,9 →` **9,2** |
| 4. Consistência entre rotas e micro-interações | `6,5 → 8,7 → 9,0 →` **9,1** | `6,4 → 9,0 → 9,2 →` **9,2** |
| 5. Mobile, acessibilidade e higiene React | `5,8 → 8,5 → 9,0 →` **9,2** | `4,4 → 8,7 → 8,9 →` **9,1** |
| 6. Copy PT-PT, fidelidade e Cloudflare Workers | `7,2 → 8,8 → 9,2 →` **9,4** | `6,3 → 8,9 → 9,2 →` **9,4** |
| **Média global** | **`6,30 → 8,53 → 9,02 → 9,18`** | **`6,05 → 8,78 → 9,10 → 9,25`** |

- **Estado atual dos tickets**: **43/43 tickets de R1, R2 e R3 `FECHADO`**; ambas V1 e V2 atingem `>= 9,0/10` em todos os 6 critérios; `motion-lab/` aprovado definitivamente; 6 tickets finais de polimento abertos para a Ronda 5 (`V1-R4-01..03`, `V2-R4-01..03`).
- **Verificações transversais Ronda 4**: `0` erros CSP/warnings (incluindo JSON-LD `@graph` e 2/2 font preloads `.woff2` HTTP `200`), `0` erros de consola, `0` falhas WCAG AA, `0` overflow em `1440/1280/768/390`, `index-*.js` isolado (`12,4–12,5 kB gz9`), `vendor-react` separado (`~80 kB gz9`), Vitest `28/28` (V1) e `31/31` (V2).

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
