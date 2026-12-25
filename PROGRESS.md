# PROGRESS.md — Estado de Execução do Swarm

- **Repositório**: `JoseFernandes15/Portfolio`
- **Branch**: `redesign/swarm-v1-v2`
- **Idioma alvo**: Português Europeu (`pt-PT`)

## Histórico de Fases

| Fase | Estado | Resumo | Commit |
| --- | --- | --- | --- |
| Fase 0 — Setup e Extração | Concluída | Branch `redesign/swarm-v1-v2` criado, `.gitignore` atualizado (`node_modules/`, `dist/`, `.wrangler/`, `qa-screenshots/`), `CONTENT.md` (262 linhas) e `AUDIT_OLD.md` (206 linhas) gerados por `@extrator` com leitura integral do legado e inspeção visual das 12 imagens. Zero ficheiros legados alterados. | `6746212` |
| Fase 1 — Direção Criativa + Motion Lab | Concluída | `@diretor-design` entregou `DESIGN_V1.md` («Planta & Cantaria», claro arquitetónico), `DESIGN_V2.md` («Estúdio de Precisão Abissal», escuro atmosférico) e `DECISIONS.md` com Passo 2 anti-cliché auditado (`APROVADO PARA BUILDERS`). `@motion-lab` construiu `motion-lab/` (5 protótipos independentes + sandbox, `tsc` + `build` limpos: 268,9 kB raw / 81,3 kB gz; módulos `src/motion/` 11,67 kB gz) e `MOTION_NOTES.md`. | `1f646e4` |
| Fase 2 — Construção Inicial V1 e V2 | Concluída | `MOTION_NOTES.md` alinhado com `DESIGN_V2.md`; `versions/v1/` (18/18 Vitest, JS inicial 94,35 kB gz, CSS inicial 6,38 kB gz / total 10,28 kB gz) e `versions/v2/` (15/15 Vitest, JS inicial 93,10 kB gz, CSS inicial 12,92 kB gz / total 17,95 kB gz) independentes, CSP estrita e Workers prontos. Zero imports cross-folder e zero ficheiros legados alterados. | `4210b96` |
| Fase 3 — QA Ronda 1 | Concluída | `scripts/serve-compare.mjs`, `compare.html`, `QA_REPORT.md` e 37 screenshots em `qa-screenshots/ronda-1/`. Wrangler `--dry-run` verde em V1 (`4.64 KiB`) e V2 (`4.76 KiB`). Descoberto bug **Alta** em V2 (6 fontes `data:` inline violam `font-src 'self'` → 30 erros CSP) e bugs **Média** visuais em SVGs de V1. | `c225c32` |
| Fase 4 — Gatekeeper Ronda 1 | Concluída | `REVIEWS.md` publicado por `@diretor-critico`. Ambas rejeitadas na Ronda 1 (**V1 média 6,30**, **V2 média 6,05**). **25 tickets reais abertos**: 11 para `@builder-v1`, 11 para `@builder-v2` e 3 para `@motion-lab`. | `e80ac53` |
| Fase 5 — Refação, QA e Crítica (Rondas 2 e 3) | Concluída | R1 (`a71d7a5`), QA R2 (`9801901`), Gatekeeper R2 (`2f07b5a`), Refação R2 (`76e94d4`), QA R3 (`06e1911`) e **Gatekeeper R3 concluído**: **10/10 R2 fechados** (35/35 acumulados), **`motion-lab/` aprovado definitivamente**, **V1 `9,02`**, **V2 `9,10`**. Criado `SUMMARY.md`. | `d8014fb` |
| Fase 6 — Excelência (Rondas 4, 5 e 6+) | Em curso | **V1 (`9,35 / 10`) e V2 (`9,40 / 10`) APROVADAS E CONGELADAS** na Ronda 5 (**49/49 tickets fechados**, `0` erros CSP/AA/overflow). `@motion-lab` entregou **#6 `HorizontalEditorialTrack`** e **#7 `SplitDepthCurtain`** (`288,2 kB raw / 85,8 kB gz9`). A arrancar **`versions/v3/` («Monografia Penha & Pinho», porta `4174`)**. | `f4f3d24` + *freeze & ML V3 neste commit* |

## Nota de Segurança (Histórico Git Legado)
- O `HEAD` atual está limpo (`config.php` ignorado no Git; apenas a `sitekey` pública Turnstile existe em `components/footer.php`).
- `@extrator` detetou um token literal `ipinfo.io` no histórico antigo do Git (`732ff81:test.php:3`, removido em `4da6150`). Nenhum valor foi impresso. O histórico não foi reescrito; recomenda-se rotação do token pelo proprietário.
