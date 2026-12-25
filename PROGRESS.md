# PROGRESS.md — Estado de Execução do Swarm

- **Repositório**: `JoseFernandes15/Portfolio`
- **Branch**: `redesign/swarm-v1-v2`
- **Idioma alvo**: Português Europeu (`pt-PT`)

## Histórico de Fases

| Fase | Estado | Resumo | Commit |
| --- | --- | --- | --- |
| Fase 0 — Setup e Extração | Concluída | Branch `redesign/swarm-v1-v2` criado, `.gitignore` atualizado (`node_modules/`, `dist/`, `.wrangler/`, `qa-screenshots/`), `CONTENT.md` (262 linhas) e `AUDIT_OLD.md` (206 linhas) gerados por `@extrator` com leitura integral do legado e inspeção visual das 12 imagens. Zero ficheiros legados alterados. | `6746212` |
| Fase 1 — Direção Criativa + Motion Lab | Concluída | `@diretor-design` entregou `DESIGN_V1.md` («Planta & Cantaria», claro arquitetónico), `DESIGN_V2.md` («Estúdio de Precisão Abissal», escuro atmosférico) e `DECISIONS.md` com Passo 2 anti-cliché auditado (`APROVADO PARA BUILDERS`). `@motion-lab` construiu `motion-lab/` (5 protótipos independentes + sandbox, `tsc` + `build` limpos: 268,9 kB raw / 81,3 kB gz; módulos `src/motion/` 11,67 kB gz) e `MOTION_NOTES.md`. | *a registar neste commit* |
| Fase 2 — Construção Inicial V1 e V2 | Em curso | `@builder-v1` (`versions/v1/`), `@builder-v2` (`versions/v2/`) e alinhamento V2 de `MOTION_NOTES.md` | — |
| Fase 3 — QA Ronda 1 | Pendente | `scripts/serve-compare.mjs`, `compare.html`, `QA_REPORT.md`, `qa-screenshots/ronda-1/` | — |
| Fase 4 — Gatekeeper Ronda 1 | Pendente | `REVIEWS.md` (>= 10 tickets por versão) | — |
| Fase 5 — Refação, QA e Crítica (Rondas 2 e 3) | Pendente | Rondas obrigatórias 2 e 3 + `SUMMARY.md` | — |
| Fase 6 — Excelência (Rondas 4, 5 e 6+) | Pendente | Perf/SEO/A11y/Vitest (R4), Mobile 390/Transições/404/Contacto (R5), Congelamento V1/V2 + expansão V3 (R6+) | — |

## Nota de Segurança (Histórico Git Legado)
- O `HEAD` atual está limpo (`config.php` ignorado no Git; apenas a `sitekey` pública Turnstile existe em `components/footer.php`).
- `@extrator` detetou um token literal `ipinfo.io` no histórico antigo do Git (`732ff81:test.php:3`, removido em `4da6150`). Nenhum valor foi impresso. O histórico não foi reescrito; recomenda-se rotação do token pelo proprietário.
