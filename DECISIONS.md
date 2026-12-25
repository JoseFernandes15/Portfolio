# DECISIONS.md — Decisões Transversais, Arquitetónicas e de Conteúdo

> Documento normativo de arquitetura e produto para o redesign do portfólio de **José Pedro Sampaio Fernandes** (`JoseFernandes15/Portfolio`, branch `redesign/swarm-v1-v2`).
> Todas as decisões aqui registadas vinculam `versions/v1/` e `versions/v2/` e derivam estritamente dos factos inventariados em `CONTENT.md` e da auditoria técnica de `AUDIT_OLD.md`.
> **Norma linguística obrigatória**: Português Europeu (`pt-PT`) natural, direto e sem clichés.

---

## 1. Fidelidade de Conteúdo e Fronteira de Factos

1. **Fonte única de verdade**: todo o texto de perfil, biografia, formação, notas, competências e ligações sociais provém exclusivamente de `CONTENT.md`.
2. **Proibição de invenção**:
   - **Sem fotografia pessoal**: não existe nenhuma fotografia real do autor no repositório (`images/` contém apenas 3 ilustrações AI pesadas — 1,89 MiB — e ícones). É proibido gerar retratos fictícios por IA ou simular fotos de perfil.
   - **Sem tecnologias inventadas nas competências**: a página `/competencias` exibe apenas as tecnologias declaradas no repositório (`MySQL`, `MariaDB`, `PostgreSQL`, `HTML`, `CSS`, `JavaScript`, `TypeScript`, `Angular`, `Laravel (Blade)`, `PHP`, `Laravel`, `Node.js`, `ExpressJS`, `Jest`, `Figma`, `GitHub`, `GitLab`, `Metodologia ágil Scrum`, além da menção factual a `AngularJS` e `APIs RESTful` no estágio de 2022). **A stack usada para construir este redesign (React, Vite, Vitest, Cloudflare Workers) NÃO deve ser listada como competência pessoal do autor.**
   - **Sem métricas fictícias**: zero barras de percentagem ("90% PHP"), zero contagens inventadas de clientes/projetos, zero testemunhos (`LusDen` e `Zen Court` eram *Lorem ipsum* do template legado Finexo), zero links para CV em PDF, zero conclusão declarada do CTeSP no IPCA (apenas início em 2023 e aprendizagem contínua).
   - **Sem nomes de empresas não documentados**: a única empresa cliente nomeada é a **Casual Design** (PAP de 2022, 19/20 valores). A entidade do estágio de 2022 (18/20 valores) não consta no repositório e permanece anónima.

---

## 2. Padronização do Email Público e Ligações Sociais

### 2.1 Resolução da Discrepância Legada de Emails
No site legado coexistiam três endereços com comportamento contraditório (`AUDIT_OLD.md §4`):
- Rodapé visível: `geral@josefernandes.dev` (atualizado no commit `08b35e7`, outubro de 2025).
- Ligação `mailto:` em `js/custom.js:75`: `zepedrofernandessampaio@gmail.com` (com ícone oficial da marca Gmail).
- Remetente SMTP em `send_mail.php:70`: `contacto@josefernandes.dev` (entregue para o Gmail pessoal).

**Decisão**:
- **Endereço público único**: **`geral@josefernandes.dev`** em todo o site (texto visível, botão de cópia rápida, ligação `mailto:geral@josefernandes.dev`, metadados JSON-LD e fallback do formulário).
- **Remoção do Gmail pessoal do frontend**: `zepedrofernandessampaio@gmail.com` e o logótipo do Gmail são eliminados da camada pública, alinhando a identidade com o domínio `josefernandes.dev`.
- **Endereço SMTP de servidor** (quando o Worker de email for ativado em produção): `contacto@josefernandes.dev` mantém-se como remetente técnico configurável via variável de ambiente, sem exposição obrigatória no frontend.

### 2.2 URLs Canónicos Externos Corrigidos
| Canal | URL canónico obrigatório | Correção face ao legado |
| --- | --- | --- |
| Domínio do site | `https://josefernandes.dev` | Elimina alternância `www` vs não-`www` (`responsive.php` vs `send_mail.php`). |
| Email direto | `mailto:geral@josefernandes.dev` | Corrige desvio para o Gmail pessoal. |
| LinkedIn | `https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes` | Percent-encoding válido para o acento `é` + `rel="noopener noreferrer"`. |
| GitHub (repositório) | `https://github.com/JoseFernandes15/Portfolio` | Corrige `P` maiúsculo (`portfolio` → `Portfolio`) e remove `www.`. |
| GitHub (perfil) | `https://github.com/JoseFernandes15` | Ligação direta ao perfil público do autor. |

---

## 3. Cálculo Dinâmico de Idade e Experiência (`Europe/Lisbon`)

Os valores de idade e anos de experiência **nunca podem ficar hardcoded** em JSX, JSON ou constantes de build. Tal como no `index.php:4-10` legado, têm de atualizar-se automaticamente com base nas datas reais:
- Data de nascimento: **`2004-09-15`** (`22 anos` em `2026-12-25`).
- Início da experiência contabilizada: **`2022-04-01`** (`4 anos` em `2026-12-25`).

### Contrato Determinístico Obrigatório (`src/utils/dates.ts`)
Ambas as versões implementam funções puras testáveis em Vitest, avaliadas no cliente com fuso horário **`Europe/Lisbon`** (evitando desvios de 1 dia em visitantes noutros fusos horários nas vésperas de aniversário):

```ts
export const DATA_NASCIMENTO_ISO = "2004-09-15";
export const DATA_INICIO_EXPERIENCIA_ISO = "2022-04-01";
export const FUSO_REFERENCIA = "Europe/Lisbon";

export function extrairDataLisboa(referencia: Date = new Date()): {
  ano: number;
  mes: number;
  dia: number;
} {
  const formatador = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_REFERENCIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const partes = formatador.formatToParts(referencia);
  const ano = Number(partes.find((p) => p.type === "year")?.value);
  const mes = Number(partes.find((p) => p.type === "month")?.value);
  const dia = Number(partes.find((p) => p.type === "day")?.value);
  return { ano, mes, dia };
}

export function calcularAnosCompletos(
  dataISO: string,
  referencia: Date = new Date()
): number {
  const [anoInicio, mesInicio, diaInicio] = dataISO.split("-").map(Number);
  const { ano, mes, dia } = extrairDataLisboa(referencia);

  let anos = ano - anoInicio;
  if (mes < mesInicio || (mes === mesInicio && dia < diaInicio)) {
    anos -= 1;
  }
  return Math.max(0, anos);
}
```

**Casos de teste obrigatórios em Vitest**:
- `2026-12-25T12:00:00Z` → idade `22`, experiência `4`.
- `2026-09-14T22:59:00Z` (23:59 em Lisboa, véspera) → idade `21`; `2026-09-14T23:05:00Z` (00:05 de dia 15 em Lisboa, verão `WEST/+01:00`) → idade `22`.
- `2026-03-31T22:59:00Z` (23:59 em Lisboa) → experiência `3`; `2026-03-31T23:05:00Z` (00:05 de 1 de abril em Lisboa) → experiência `4`.

---

## 4. Estratégia Editorial Honesta para Projetos e Segurança do Histórico Git

### 4.1 Ausência de Projetos Publicados Online
Em vez de esconder a secção `/projetos` ou preenchê-la com cartões fictícios (ou ilustrações AI defeituosas como `OIG4.webp`, onde aparecia *"WOMK IN PNVIEILASS"*), a rota `/projetos` segue uma estratégia editorial de **transparência técnica em três camadas**:
1. **Estado real de publicação em primeiro plano**: declaração clara e serena de que os projetos ainda não se encontram publicados online por estarem a decorrer configurações de servidores e domínios.
2. **Registo factual das obras documentadas no percurso**:
   - **PAP — Casual Design (2022)**: página web institucional com informações da empresa e aplicação web de gestão interna, distinguida com **19/20 valores**.
   - **Primeira aplicação web (2021)**: desenvolvimento integral de base de dados, interface de utilizador e lógica interna da aplicação.
   - **Este Portfólio (código aberto)**: disponível para inspeção em `https://github.com/JoseFernandes15/Portfolio`.
3. **Demonstração técnica viva sem invenção de clientes**: uma oficina interativa de arquitetura Full-Stack e simulação de leitura responsiva em SVG/CSS puro (ver §4.2), permitindo avaliar o rigor de engenharia diretamente na página sem recorrer a projetos falsos.

### 4.2 Substituição da Antiga Rota `/responsive`
A rota legada `responsive.php` carregava dois `<iframe>` apontando para `https://www.josefernandes.dev/` (causando risco de recursão, triplicação de pedidos HTTP e expulsão forçada abaixo de `1000px` via `verificarLargura()`).
- **Decisão**: `/responsive` é **descontinuada como página de iframes**. Todo o site é nativamente fluido de `390px` a `1440px+` sem bloqueios de largura, e a inspeção de responsividade/camadas passa a viver como componente interativo leve (zero `<iframe>`) dentro de `/projetos`.

### 4.3 Nota de Segurança — Histórico Git Legado (`ipinfo.io`)
A auditoria de `AUDIT_OLD.md §7` confirmou que:
- O `HEAD` atual (`08b35e7`) está **limpo de credenciais privadas** (`config.php` permanece ignorado pelo `.gitignore`; `components/footer.php:32` contém apenas a *sitekey* pública do Cloudflare Turnstile).
- O commit inicial `732ff81` (`test.php`, linha 3) contém um **token literal da API `ipinfo.io`** (removido no commit `4da6150`, mas ainda presente no histórico Git).

**Decisão**:
- **Não reescrever o histórico Git** nesta branch (para preservar rastreabilidade e evitar *force-push* não autorizado).
- **Não imprimir nem reutilizar** qualquer token legado.
- **Abandonar definitivamente `ipinfo.io`** no redesign (zero geolocalização por IP, zero latência bloqueante no TTFB).
- **Ação recomendada ao proprietário**: revogar/rodar o token antigo no painel da `ipinfo.io`, remover `test.php` do servidor PHP legado e, após rotação, avaliar limpeza do histórico com `git filter-repo` se o repositório permanecer público.

---

## 5. Stack Técnica, Isolamento de Versões e Orçamento de Desempenho

### 5.1 Versões Verificadas e Fixação de TypeScript
Verificação efetuada no registo npm em `2026-12-25` (ambiente Node `v22.23.5`, npm `12.2.2`):

| Dependência | Versão recomendada | Justificação |
| --- | --- | --- |
| `react` / `react-dom` | `^19.3.1` | Versão atual estável; suporte nativo a metadados e `StrictMode` rigoroso. |
| `vite` | `^8.4.6` | Build rápido, bundling otimizado de CSS Modules e assets WOFF2 com hash. |
| `@vitejs/plugin-react` | `^6.4.0` | Integração oficial React + Vite 8. |
| `typescript` | `^5.8.3` *(ou `~5.9.3`)* | **Nota TS 5.8 vs TS 7**: o tag `latest` no npm é atualmente `7.1.2` (transição de compilador nativo). Por cautela de compatibilidade com plugins Vite/Vitest/ESLint e determinismo no `npx tsc --noEmit`, fixa-se a linha estável **TypeScript 5.8** (`^5.8.3`), alinhada com `motion-lab/`. |
| `react-router-dom` | `^7.18.8` | Routing SPA declarativo com rotas reais, suporte a hash e fallback `*` (404). |
| `vitest` | `^5.1.2` | Runner nativo Vite para testes unitários (datas `Europe/Lisbon`, formulário, rotas). |
| `@testing-library/react` + `jsdom` | `^16.3.3` + `^31.3.0` | Testes de comportamento e acessibilidade de componentes sem browser pesado. |
| `@fontsource/*` | `^5.3.1` / `^5.3.2` | Tipografia auto-alojada sem CDNs externos e com `unicode-range` (`latin` + `latin-ext`). |
| `wrangler` *(devDep opcional)* | `^4.177.0` | Validação local de deploy em Cloudflare Workers Static Assets. |

### 5.2 Estratégia de CSS e Motion
- **Styling**: **CSS Modules (`*.module.css`)** + ficheiros dedicados de tokens `:root` (`tokens.css`) e arquitetura `@layer reset, tokens, base, layout, components, utilities`.
  - *Porquê*: elimina totalmente Bootstrap 4.3.1 (127 KB), jQuery 3.4.1 (88 KB), OwlCarousel2 e Font Awesome (107 KB para 1 ícone), evita a homogeneidade visual de utilitários genéricos e impede colisões de especificidade entre regras de secção e componentes.
- **Motion nativo (zero Framer Motion / zero GSAP)**:
  - Cada versão importa apenas os módulos autocontidos necessários em `src/motion/` a partir de `motion-lab/src/motion/` (`math.ts`, `motionContext.tsx`, `supportsScrollDrivenCss.ts`, `usePrefersReducedMotion.ts`, `useInViewport.ts`, `useScrollProgress.ts` + os protótipos específicos de cada identidade — ~7–8 kB gzip deduplicados).
  - Apenas propriedades compostas em GPU (`transform`, `opacity`, `clip-path`) ou desenho SVG/Canvas throttled por `requestAnimationFrame` com `emitState: false` em `useScrollProgress` (evitando re-renders React a 60Hz). Zero animação de `width`, `height`, `top` ou `margin`.
  - **Regra obrigatória de layout para `position: sticky`**: usar sempre `overflow-x: clip` (e **nunca** `overflow: hidden` nem `overflow-x: hidden`) em `html`, `body` e contentores ascendentes das secções `sticky`.

### 5.3 Regras Críticas de Importação `@fontsource/*`
Verificação direta dos tarballs npm (`@fontsource/bricolage-grotesque@5.3.2`, `@fontsource/ibm-plex-sans@5.3.1`, `@fontsource/syne@5.3.1`, `@fontsource/hanken-grotesk@5.3.1`):
- **IMPORTAR SEMPRE por peso genérico** (ex.: `@fontsource/ibm-plex-sans/400.css`, `@fontsource/syne/700.css`), porque estes ficheiros incluem `unicode-range` por subset (`U+0000-00FF` cobre todos os caracteres PT-PT `áàâãçéêíóôõúÁÀÂÃÇÉÊÍÓÔÕÚ`, mais `latin-ext` `U+0100-02BA`). O navegador descarrega **apenas** `latin` (e `latin-ext` se necessário), ignorando subsets cirílico/grego/vietnamita na rede.
- **NUNCA importar `latin-400.css` e `latin-ext-400.css` em simultâneo**: esses subficheiros individuais não definem `unicode-range`, fazendo o segundo sobrescrever o primeiro e partir os glifos ASCII básicos.

### 5.4 Orçamento de Bundle e Desempenho (V1 e V2)
| Métrica | Legado (`AUDIT_OLD.md`) | Orçamento alvo V1 / V2 |
| --- | --- | --- |
| JavaScript inicial (gzip) | ~180+ KB (jQuery + Bootstrap + Popper + OwlCarousel) | **≤ 95 KB gzip** (alvo ideal ≤ 80 KB) |
| CSS total compilado (gzip) | ~40+ KB (Bootstrap + Font Awesome + `style.css`) | **≤ 18 KB gzip** |
| Imagens rasterizadas | **2,03 MiB** (1,89 MiB em 3 WebP lossless AI) | **0 KB** (100% tipografia + SVG técnico + Canvas 2D) |
| Fontes transferidas no 1.º ecrã | Roboto Google Fonts não usada (~60 KB desperdiçados) | **≤ 90 KB WOFF2** (`latin` para os 2–3 pesos ativos) |
| Pedidos a CDNs externos | 3+ (Google Fonts, cdnjs Popper/OwlCarousel, Turnstile) | **0 pedidos externos** |
| Layout Shift (CLS) | Sem dimensões em imagens, fonte sem fallback | **≤ 0.02** |

---

## 6. Deploy em Cloudflare Workers Static Assets, Segurança e Contacto

### 6.1 Configuração `wrangler.jsonc` e `vite.config.ts`
- `vite.config.ts`: definir `base: "/"` (compatível com deploy na raiz de `https://josefernandes.dev` e com o servidor de comparação local `serve-compare.mjs`).
- `wrangler.jsonc` em cada versão:
  ```jsonc
  {
    "$schema": "node_modules/wrangler/config-schema.json",
    "name": "josefernandes-portfolio-v1",
    "compatibility_date": "2026-12-01",
    "main": "src/worker.ts",
    "assets": {
      "directory": "./dist",
      "binding": "ASSETS",
      "not_found_handling": "single-page-application",
      "run_worker_first": ["/api/*"]
    }
  }
  ```
  *(Em V2, `"name": "josefernandes-portfolio-v2"`. Se o Worker não for necessário numa variante puramente estática, omitir `main`, `binding` e `run_worker_first` mantendo `not_found_handling: "single-page-application"`.)*

### 6.2 Cabeçalhos de Segurança (`public/_headers`)
Substitui integralmente o `.htaccess` legado defeituoso, com CSP estrita compatível com **zero scripts inline** e **zero CDNs externos**:

```text
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/index.html
  Cache-Control: no-cache
```

> Nota: `style-src 'self'` sem `'unsafe-inline'` exige que estilos dinâmicos do scroll (como progresso `--scroll-progress` ou transformações) evitem injeção de `<style>` inline insegura e privilegiem atributos CSSOM (`element.style.setProperty(...)`), classes CSS Modules ou atributos SVG (`strokeDashoffset`, `transform`), todos permitidos sob `style-src 'self'`. Se algum componente exigir atributos `style=""` literais no HTML serializado, avaliar apenas estilos via JS CSSOM ou documentar explicitamente.

### 6.3 Endpoint `src/worker.ts` (`/api/contact`) + Fallback Estático Funcional
Para resolver todos os defeitos críticos de `send_mail.php` (`AUDIT_OLD.md §3`) mantendo a app 100% funcional sem variáveis de ambiente em previews estáticos:
1. **Validação uniforme (cliente + Worker)**:
   - `email`: obrigatório, formato RFC válido, máximo `254` caracteres.
   - `mensagem`: obrigatória, mínimo `10` caracteres, máximo `2000` caracteres (eliminando o teto restritivo legado de 250 caracteres).
   - `website` (*honeypot* oculto visualmente e para leitores de ecrã): se preenchido, rejeitar silenciosamente.
2. **Handler `POST /api/contact` em `src/worker.ts`**:
   - Aceita `Origin` de `https://josefernandes.dev`, `https://www.josefernandes.dev` e origens `http://localhost:*` / `http://127.0.0.1:*` em desenvolvimento (corrigindo o bug `403` do legado em `www.`).
   - Se existirem segredos de entrega configurados no Worker (ex.: `RESEND_API_KEY` ou webhook configurado em `env`), encaminha o email para `geral@josefernandes.dev` com `Reply-To` do remetente e devolve `200 { ok: true }`.
   - **Sem segredos configurados**: devolve `501 { ok: false, mode: "mailto_fallback", email: "geral@josefernandes.dev" }` (nunca vaza stack traces nem finge envio falso).
3. **Comportamento no frontend (preview estático / `serve-compare.mjs` / Worker sem env vars)**:
   - Valida os campos com feedback claro em PT-PT (`aria-invalid`, `aria-describedby`, `role="status"`).
   - Envia `POST /api/contact`. Se o servidor devolver `200`, apresenta confirmação real.
   - Se o endpoint não existir (`404`) ou devolver `501` (`mailto_fallback`), mantém a mensagem escrita no formulário, informa com transparência que o servidor de envio automático não está ligado neste ambiente e apresenta de imediato duas ações diretas: **"Abrir no cliente de email"** (`mailto:geral@josefernandes.dev?subject=...&body=...` já preenchido com o texto do utilizador) e **"Copiar endereço"** (`geral@josefernandes.dev`).

---

## 7. Decisão de Idioma (`pt-PT`)

- **Idioma único ativo nesta entrega**: **Português Europeu (`pt-PT`)** rigoroso em 100% da interface, metadados (`<html lang="pt-PT">`, `<title>`, `<meta name="description">`, `aria-label`, mensagens de erro, 404).
- **Porquê não manter o seletor PT/EN legado nesta fase**:
  1. O mecanismo legado dependia de `ipinfo.io` (bloqueante, com token comprometido no histórico e variável `$api_key` não interpolada) e servia PT e EN no mesmo URL sem `hreflang`, prejudicando SEO.
  2. Traduzir pela metade ou deixar chaves em inglês na UI degrada a coesão editorial.
- **Preparação arquitetónica limpa**: toda a copy e dados estruturados vivem num módulo centralizado e tipado (`src/data/portfolio.ts`), permitindo adicionar no futuro suporte bilingue correto por rota (`/en/...` com `<link rel="alternate" hreflang="...">`) sem refatorizar componentes.

---

## 8. Mapa Comum de Rotas, Metadados e Acessibilidade

Ambas as versões implementam as mesmas **4 rotas funcionais + rota 404 (`*`)** para garantir comparabilidade direta em `compare.html` e QA:

| Rota | Papel | `<title>` padrão |
| --- | --- | --- |
| `/` | Início, apresentação e percurso cronológico (`2019–2023+`) | `José Fernandes — Desenvolvedor Full-Stack` |
| `/competencias` | Stack técnica real organizada por domínio (com âncoras `#base-de-dados`, `#front-end`, `#back-end`, `#extra`) | `Competências — José Fernandes` |
| `/projetos` | Estado honesto de publicação, obras documentadas e oficina interativa | `Projetos — José Fernandes` |
| `/contacto` | Canais diretos (`geral@josefernandes.dev`, LinkedIn, GitHub) e formulário | `Contacto — José Fernandes` |
| `*` | Página 404 dedicada (`noindex`) | `Página não encontrada — José Fernandes` |

**Requisitos transversais obrigatórios em ambas as versões**:
- `<ScrollToTop />` automático na mudança de rota (suportando âncoras `#id` e respeitando `prefers-reduced-motion`).
- Hook `useDocumentMeta` que atualiza `document.title`, `<meta name="description">`, `<link rel="canonical">` e `<meta name="robots">` (`noindex` na 404).
- Link "Saltar para o conteúdo principal" (*skip link*) visível ao foco de teclado.
- Um único `<h1>` por rota, hierarquia sequencial de cabeçalhos sem saltos (`h1 → h2 → h3`), `:focus-visible` nítido com contraste ≥ 3:1, `aria-current="page"` na navegação ativa, `rel="noopener noreferrer"` em todos os links externos, e suporte completo a `prefers-reduced-motion: reduce`.
- Dados estruturados JSON-LD (`Person`) no `index.html` apenas com factos reais (nome, localidade Guimarães, domínio `https://josefernandes.dev`, `sameAs` GitHub e LinkedIn).

---

## Extensão V3

Com **V1** (`9,18/10`) e **V2** (`9,25/10`) acima de `9,0/10` em todos os 6 critérios do Gatekeeper e prontas para congelamento após a Ronda 5, o projeto expande-se com uma **terceira identidade independente (`versions/v3/`)** — **«Monografia Penha & Pinho»** — especificada integralmente em `DESIGN_V3.md`.

### 1. Diferenciação Estrutural do Tríptico (V1 vs V2 vs V3)

| Eixo | V1 — «Planta & Cantaria» | V2 — «Estúdio de Precisão Abissal» | V3 — «Monografia Penha & Pinho» |
| --- | --- | --- | --- |
| **Polaridade** | Claro mineral (`#F2F4F7` / `#FFFFFF`) | Escuro abissal (`#0A151B` / `#11222B`) | **Duotone 50/50** Pinho Atlântico (`#10261F`) + Pedra-Sabão (`#EDF1EC`) |
| **Acento** | Cobalto Cianótipo (`#1446A0`) | Âmbar-Latão Sóbrio (`#E0AB5E`) | **Borgonha-Lacre (`#8C1D40`)** / Quartzo-Rosa em Pinho (`#F2B8C6`) |
| **Tipografia (`@fontsource`)** | `Bricolage Grotesque` + `IBM Plex Sans` | `Syne` + `Hanken Grotesk` | **`Bitter@5.3.1`** (slab técnico) + **`Instrument Sans@5.3.1`** |
| **Navegação** | Barra horizontal fixa no topo | Calha lateral esquerda (`210px` desktop) + menu móvel | **Cabeçalho corrido estático + Dock de Índice Inferior sólido (`#10261F`)** |
| **Peças centrais no scroll** | `StickyChapterMorph` + `BlueprintPathDiagram` (SVG isométrico) | `ScrollReactiveCanvasField` (Canvas 2D) + `StickyChapterMorph` | **`#6 HorizontalEditorialTrack`** (fólio horizontal `2019–2023+`) + **`#7 SplitDepthCurtain`** (inversão duotone SVG) |

### 2. Padrão de Excelência Consolidado desde o Dia 1 em `versions/v3/`
Todas as melhorias descobertas nas Rondas 1–5 de V1 e V2 são obrigatórias na construção inicial de V3:
1. **Bundle e LCP**:
   - `vite.config.ts` com `base: "/"` e `build.rollupOptions.output.manualChunks` (função compatível com Vite 8/Rolldown) isolando `vendor-react` (`react`, `react-dom`, `react-router`, `scheduler`): chunk aplicacional `index-*.js <= 25 KB gz9` e soma inicial JS (`index + vendor-react + runtime`) `<= 95 KB gz9`.
   - Plugin Vite injetando `<link rel="preload" as="font" type="font/woff2" crossorigin>` **apenas** para as 2 fontes críticas acima da dobra (`bitter-latin-700-normal.woff2` e `instrument-sans-latin-400-normal.woff2`), garantindo `0` warnings *unused preload* e `0` fontes inlined em `data:font/`.
   - **Lazy loading** de rotas secundárias (`/competencias`, `/projetos`, `/contacto`, `*`) com `Suspense` e fallback mínimo sem CLS.
2. **Cloudflare Workers e SEO Técnico**:
   - `wrangler.jsonc` com `"name": "josefernandes-portfolio-v3"`, `main: "src/worker.ts"`, `assets: { directory: "./dist", binding: "ASSETS", not_found_handling: "single-page-application", run_worker_first: ["/api/*"] }`, validado com `npx wrangler deploy --dry-run`.
   - `public/_headers` idêntico ao contrato CSP estrito (§6.2) sem `'unsafe-inline'`, compatível com JSON-LD `@graph` (`Person` com `knowsAbout` estritamente de `CONTENT.md` + `sameAs` apenas perfis pessoais + `WebSite` em `pt-PT`).
   - `public/favicon.svg`, `public/og-image.png` (`1200×630` dedicado à identidade Pinho/Pedra-Sabão), `public/robots.txt`, `public/sitemap.xml`, e sincronização em `useDocumentMeta.ts` de `og:image:type="image/png"`, `og:image:alt` e `twitter:image:alt`.
3. **Ergonomia Mobile `390×844`, Transições e Contacto**:
   - **Alvos táteis `>= 44×44px` nativos** em 100% dos botões, links do Dock inferior, links do rodapé, seletores de ano/camada e canais de contacto em `390px`.
   - Reserva obrigatória `padding-bottom: calc(5.75rem + env(safe-area-inset-bottom))` no `<footer>` para o Dock inferior nunca cobrir links ou texto.
   - Transição discreta por rota (`key={pathname}`, `160ms`, `opacity 0.94 → 1` + `translateY 4px → 0`, `animation: none` em `prefers-reduced-motion`).
   - Foco automático no 1.º campo inválido (`emailInputRef` / `messageInputRef`) em `ContactPage.tsx`, mantendo `POST /api/contact` + fallback estático `mailto:geral@josefernandes.dev` funcional sem env vars.
4. **Protótipos `#6` e `#7` e Suite Vitest**:
   - `@motion-lab` implementa e mede **`HorizontalEditorialTrack` (#6)** e **`SplitDepthCurtain` (#7)** em `motion-lab/src/motion/` (com `emitState: false`, `overflow-x: clip`, `ResizeObserver`, `aria-hidden="true"` na camada duplicada da cortina, degradação limpa em `390px` e `prefers-reduced-motion`), copiáveis diretamente para `versions/v3/src/motion/`.
   - Suite Vitest inicial em `versions/v3/` com **`>= 28` testes** cobrindo datas `Europe/Lisbon`, validação/foco do formulário, rotas + 404 + `useDocumentMeta` + JSON-LD `@graph`, acessibilidade do Dock inferior e comportamento/fallback `reduced-motion` de `#6` e `#7`.
5. **Comparação local (`serve-compare.mjs` e `compare.html`)**:
   - `versions/v3/dist` preparada para ser servida numa porta dedicada (ex.: `http://localhost:4174` ou porta definida pelo coordenador/QA) mantendo `base: "/"`, comparável lado a lado com V1 e V2.

