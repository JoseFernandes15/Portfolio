# PROGRESS.md — Estado de Execução do Swarm

- **Repositório**: `JoseFernandes15/Portfolio`
- **Branch**: `redesign/swarm-v1-v2`
- **Idioma alvo**: Português Europeu (`pt-PT`)

## Histórico de Fases

| Fase | Estado | Resumo | Commit |
| --- | --- | --- | --- |
| Fase 0 — Setup e Extração | Concluída | Branch `redesign/swarm-v1-v2` criado, `.gitignore` atualizado (`node_modules/`, `dist/`, `.wrangler/`, `qa-screenshots/`), `CONTENT.md` (262 linhas) e `AUDIT_OLD.md` (206 linhas) gerados por `@extrator` com leitura integral do legado e inspeção visual das 12 imagens. Zero ficheiros legados alterados. | *a registar neste commit* |
| Fase 1 — Direção Criativa + Motion Lab | Pendente | `@diretor-design` (`DESIGN_V1.md`, `DESIGN_V2.md`, `DECISIONS.md` em 2 passos) e `@motion-lab` (sandbox + 4 protótipos) | — |
| Fase 2 — Construção Inicial V1 e V2 | Pendente | `@motion-lab` (`MOTION_NOTES.md`), `@builder-v1` (`versions/v1/`), `@builder-v2` (`versions/v2/`) | — |
| Fase 3 — QA Ronda 1 | Pendente | `scripts/serve-compare.mjs`, `compare.html`, `QA_REPORT.md`, `qa-screenshots/ronda-1/` | — |
| Fase 4 — Gatekeeper Ronda 1 | Pendente | `REVIEWS.md` (>= 10 tickets por versão) | — |
| Fase 5 — Refação, QA e Crítica (Rondas 2 e 3) | Pendente | Rondas obrigatórias 2 e 3 + `SUMMARY.md` | — |
| Fase 6 — Excelência (Rondas 4, 5 e 6+) | Pendente | Perf/SEO/A11y/Vitest (R4), Mobile 390/Transições/404/Contacto (R5), Congelamento V1/V2 + expansão V3 (R6+) | — |

## Nota de Segurança (Histórico Git Legado)
- O `HEAD` atual está limpo (`config.php` ignorado no Git; apenas a `sitekey` pública Turnstile existe em `components/footer.php`).
- `@extrator` detetou um token literal `ipinfo.io` no histórico antigo do Git (`732ff81:test.php:3`, removido em `4da6150`). Nenhum valor foi impresso. O histórico não foi reescrito; recomenda-se rotação do token pelo proprietário.
