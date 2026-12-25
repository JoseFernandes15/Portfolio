# AUDIT_OLD.md — Auditoria Técnica, Visual e de Segurança do Site Legado

> Auditoria realizada exclusivamente sobre o repositório `JoseFernandes15/Portfolio` (branch `redesign/swarm-v1-v2`, commit base `08b35e7`, `2025-10-20`).
> Nenhum ficheiro legado foi modificado. Nenhum valor secreto é impresso neste documento.

---

## 1. Resumo Executivo

O site legado é um portfólio PHP monolítico adaptado do template comercial *Finexo*, com i18n via `gettext/gettext` (`.po`), envio de email via PHPMailer/SMTP Zoho protegido por CSRF + Cloudflare Turnstile, e assets estáticos (Bootstrap 4.3.1, jQuery 3.4.1, Font Awesome 4.7.0, OwlCarousel2 2.3.4).

Principais riscos encontrados:
1. **Segurança (Histórico Git — Crítico)**: um token literal da API `ipinfo.io` foi versionado no commit inicial `732ff81` (`test.php`, linha 3). Embora removido em `4da6150`, continua no histórico Git.
2. **Arquitetura / Produção (Alto)**: `test.php` (debug) permanece acessível em produção; `output_buffering` é obrigatório em **todas** as páginas porque `head.php` envia HTML antes de `setLanguage.php` chamar `session_start()` e `setcookie()`.
3. **Formulário de contacto (Alto)**: falha com `403` para utilizadores em `https://www.josefernandes.dev`; executa `echo` antes de `header()` (quebra o redirect sem output buffering); expõe `$mail->ErrorInfo`; não valida email/tamanhos no servidor; usa `!==` em vez de `hash_equals()`.
4. **Discrepâncias funcionais e de marca (Alto)**: 3 endereços de email distintos (o link `geral@josefernandes.dev` abre `mailto:zepedrofernandessampaio@gmail.com`); `$api_key` nunca é interpolado em `?token=` (`ipinfo.io` chamado sem chave); idioma padrão `en_en` contradiz `<title>`/`keywords` em PT-PT e `<meta name="description">` em EN.
5. **Desempenho e Assets (Alto)**: 3 ilustrações AI em WebP *lossless* somam **1,89 MiB** (93,0% de `images/`); **não existe fotografia pessoal real do autor**; carrega OwlCarousel2, jQuery 3.4.1, Bootstrap 4.3.1, Font Awesome inteiro (só 1 ícone ativo) e fonte Google `Roboto` nunca utilizada (CSS pede `Open Sans`).
6. **SEO, `.htaccess` e Acessibilidade (Médio–Alto)**: `ErrorDocument` com URLs absolutos gera `302` (*soft 404*); bloqueio por `Referer` parte carregamento legítimo de CSS/fontes/imagens; sem `lang` em `<html>`, sem `canonical`/`hreflang`, HTML inválido (`<!DOCTYPE>` duplicado, `</span>` órfãos, `<p>` não fechados, `<not-available>`).

---

## 2. Arquitetura, Rotas PHP Legadas e `.htaccess`

### 2.1 Estrutura e Fluxo de Execução

| Ficheiro | Função | Problemas observados |
| --- | --- | --- |
| `index.php` | Landing page (`hero`, `competencias`, `sobremim`, `projetos`) | Sem `<!DOCTYPE>` (depende de `head.php`); inclui `navbar.php` (logo `setLanguage.php`) **depois** de emitir `<head>` e `<body>`; contém carrossel comentado *Lorem ipsum* (`:231-324`). |
| `skills.php` | Competências detalhadas (4 cartões) | **Duplica `<!DOCTYPE html><html>`** na linha 1–2 (reemitido em `head.php:1-2`). |
| `responsive.php` | Pré-visualização em dois `<iframe>` | `iframe` para `https://www.josefernandes.dev/` (risco de recursão se o utilizador navegar dentro dele); redireciona `< 1000px` via JS. |
| `portfolio.php` | Página de projetos ("em construção") | Conteúdo idêntico à secção `#projetos` de `index.php`; `<p>` não fechado (`:20-24`). |
| `404.php`, `403.php` | Páginas de erro | `403.php:1` emite `<!-- perigo -->` antes de `head.php` (`<!DOCTYPE>`). Não definem explicitamente `http_response_code(404/403)`. |
| `head.php` | Cabeçalho HTML comum | Sem `<html lang="...">`; mistura PT e EN; `async defer` inválidos em `<link rel="stylesheet">`. |
| `setLanguage.php` | Bootstrap de sessão, CSRF e traduções (`gettext`) | Executado dentro de `components/navbar.php:2` **após envio de HTML**; depende de `config.php` inexistente no repo; faz chamada HTTP síncrona bloqueante a `ipinfo.io` sem timeout nem token. |
| `send_mail.php` | Handler `POST` do formulário | Ver secção 3. |
| `components/navbar.php` | Barra de navegação + seletor de idioma + include de `modal.php` | Seletor de idioma com `<div>` + `onclick`; `sr-only (current)` só funciona para `index.php`, falhando em `/` e `/index`. |
| `components/footer.php` | Formulário de contacto, links, scripts | `target="_blank"` sem `rel="noopener noreferrer"` (`:92`); CDN OwlCarousel2 sem SRI (`:102`); sitekey Turnstile pública em `:32`; `turnstileCallback` inexistente. |
| `components/modal.php` | Toast de sucesso (duplicado desktop/mobile) | Duas `<div>` para o mesmo efeito; `</span>` órfãos (`:5,16`); `alt="icon_sucesso"` em PT. |
| `test.php` | Script de diagnóstico de geolocalização por IP | **Exposto em produção** sem autenticação; imprime resposta bruta da API `ipinfo.io` e código de país; usa `HTTP_CF_CONNECTING_IP` sem validação. |
| `composer.json` / `composer.lock` | Dependências PHP (`gettext/gettext` `v4.8.12`, `phpmailer/phpmailer` `v6.9.2`) | Declara PSR-4 `"Josefernandes\\Portfolio\\": "./"` sem qualquer classe própria; sem script de testes nem `config.example.php`. |
| `.github/workflows/php.yml` | CI GitHub Actions | Só valida `composer.json`/`composer.lock` e instala dependências em `master` (sem lint PHP `php -l`, sem testes; `actions/cache@v3` desatualizada). A branch de trabalho atual nem sequer se chama `master`. |

### 2.2 Auditoria do `.htaccess`

| Linha(s) | Diretiva | Problema técnico |
| --- | --- | --- |
| `1-3` | `php_value display_errors Off`, `mbstring.http_input auto`, `date.timezone Europe/Lisbon` | Sem `<IfModule mod_php*.c>`: gera **HTTP 500** em alojamentos PHP-FPM/CGI/LiteSpeed; `mbstring.http_input` está depreciado no PHP 7.4+/8.x. |
| `4-5` | `ErrorDocument 404 https://josefernandes.dev/404` e `403 https://josefernandes.dev/403` | URLs **absolutos** forçam redirect HTTP **302** em vez de devolver códigos reais `404`/`403` (*soft 404* para SEO). Devia usar `/404.php` e `/403.php`. |
| `10` | `Header set Server "Apache"` | Não mascara o header real (gerido pelo core do Apache em muitas configs) e expõe software. |
| `14` | `Content-Security-Policy` | Inclui `'unsafe-inline'` em `script-src` e `style-src` (enfraquece proteção XSS); wildcard `https://*.cloudflare.com` amplo; sem `connect-src` nem `object-src 'none'` nem `base-uri 'self'` nem `frame-ancestors`. |
| `17-20` | `<IfModule mod_version.c>` com `ServerTokens Prod` e `ServerSignature Off` | `ServerTokens` e `ServerSignature` **não são permitidas em `.htaccess`** (contexto *server config*) — se `mod_version` estiver ativo, causam **HTTP 500**. |
| `22-28` | `<FilesMatch "\.(css\|png\|jpg\|...\|webp)$">` com `Order Deny,Allow` / `Deny from all` / `Allow from env=internal_ref` | 1) Sintaxe obsoleta **Apache 2.2** (`Order/Deny/Allow`). 2) **Bloqueia assets legítimos** quando o `Referer` está ausente (extensões de privacidade, proxies, acesso direto, *crawlers*, Lighthouse, ícone de `manifest.json`). 3) Regra **duplicada** logo abaixo nas linhas `38-40`. |
| `34-35` | `RewriteRule ^.*\.(gitignore\|json\|lock\|po\|mo)$ /403 [L,R=403]` | Protege bem esses sufixos (exceto `manifest.json`), mas **não protege** `.git/`, `config.php` (se existir), `css/style.scss`, `css/style.css.map`, `test.php`, nem diretórios `components/`, `locales/`, `vendor/`. Falta `Options -Indexes`. |
| `43-46` | Rewrite para ocultar `.php` | Não faz redirect 301 de `/*.php` para `/*`, gerando **URLs duplicadas** (`/skills` e `/skills.php`, ambas acessíveis e presentes no `sitemap.xml`). |
| *(ausente)* | Compressão / Cache / HTTPS redirect | Sem `RewriteCond %{HTTPS} off` → 301 para HTTPS, sem canonicalização `www` vs não-`www`, sem `Cache-Control`/`Expires`, sem `mod_deflate`/`mod_brotli`, sem `Permissions-Policy`. |

---

## 3. Auditoria do Formulário de Contacto (`components/footer.php` + `send_mail.php` + `js/custom.js`)

| Área | Constatação exata | Severidade |
| --- | --- | --- |
| **Origem (`HTTP_ORIGIN`)** | `send_mail.php:12,16` exige `$_SERVER['HTTP_ORIGIN'] === "https://josefernandes.dev"`. Submissões vindas de `https://www.josefernandes.dev` (permitido no `.htaccess` e usado em `responsive.php`) recebem **403 Acesso não autorizado**. Também não trata `HTTP_REFERER` ou browsers sem `Origin`. | **Alta** |
| **CSRF** | `send_mail.php:22` compara com `!==` em vez de `hash_equals()`, não verifica `isset($_SESSION['csrf_token'])`, e só regenera o token no fim (`:107`) — se CSRF ou Turnstile falharem, o token antigo mantém-se. Além disso, `send_mail.php` chama `session_start()` (`:2`) **sem** os `session_set_cookie_params()` definidos em `setLanguage.php:2-9`. | **Média** |
| **Cloudflare Turnstile** | `send_mail.php:28-57`: `file_get_contents()` sem timeout, sem verificar `=== false`, sem validar JSON nem `isset($result['success'])` (risco de fatal/warning em PHP 8). No frontend (`components/footer.php:33`), `data-callback="turnstileCallback"` aponta para uma **função inexistente**. | **Alta** |
| **Validação server-side** | `send_mail.php:61-62` usa `FILTER_SANITIZE_EMAIL` (deprecated/não valida) sem `FILTER_VALIDATE_EMAIL`, não rejeita campos vazios nem verifica tamanho máximo no servidor (os limites `256`/`250` existem só no JS `custom.js:116,122`). Não usa `?? ''` em `$_POST`. | **Alta** |
| **PHPMailer / SMTP Zoho** | Configura `smtp.zoho.eu`, porta `587`, `SMTPSecure = 'tls'` (preferível constante `PHPMailer::ENCRYPTION_STARTTLS`), `Username = 'contacto@josefernandes.dev'`, `Password = ZOHO_APP_PWD`. **Não define `$mail->CharSet = 'UTF-8'`** (risco de acentos corrompidos — default é `iso-8859-1`). Não usa `addReplyTo($email)` (põe email só no texto). `htmlspecialchars` sem `nl2br()` perde quebras de linha no HTML. `setFrom` tem gralha `'Contacto - PortfÓlio'` (`:76`). | **Média** |
| **Headers já enviados / Redirect** | `send_mail.php:88-95` executa `echo 'Email enviado com sucesso!';` **antes** de `header("location:./?sucesso=1");` — sem `output_buffering`, o redirecionamento falha! Também faltam `exit;` após linhas `89, 92, 95, 103`. | **Alta** |
| **Fuga de erro SMTP** | `send_mail.php:99`: `echo "Erro ao enviar o email: {$mail->ErrorInfo}";` expõe detalhes internos ao utilizador final. | **Média** |
| **Feedback de erro no frontend** | `send_mail.php` redireciona para `?erro=csrf#contactos`, `?erro=turnstile#contactos` e `?robot=1`, mas `js/custom.js:10` **apenas trata `?erro=turnstile`** (e usa `url.includes("?erro=turnstile")`, que falha se houver outro parâmetro antes). `?erro=csrf` e `?robot=1` ficam silenciosos! | **Média** |
| **Perda de contexto & UX** | Submeter o formulário em `/skills`, `/portfolio` ou `/responsive` redireciona sempre para `./`, sem manter o utilizador na página nem preservar os campos escritos em caso de erro. O limite cliente de **250 caracteres** (`custom.js:122`) é excessivamente restritivo. Falta estado de envio/loading (risco de duplo submit). | **Média** |
| **Rate limiting / Abuse** | Não existe rate limit server-side por IP/sessão além do Turnstile, nem campo *honeypot*. | **Baixa–Média** |
| **Hardening JS** | `js/custom.js:117` usa `textContent` (correto), mas `:15,17,123,126,131` usam `innerHTML` (inconsistente; embora strings sejam hardcoded hoje). | **Baixa** |

---

## 4. Discrepâncias Encontradas

| # | Tema | Detalhe exato |
| --- | --- | --- |
| 1 | **Emails (3 diferentes)** | No commit `08b35e7` (`mudanca dominio e fornecedor email`), o autor atualizou o footer visível para `geral@josefernandes.dev` (`components/footer.php:49,67`) e o SMTP para `contacto@josefernandes.dev` (`send_mail.php:70,76`), mas **esqueceu-se** de atualizar `js/custom.js:75`, que continua com `mailto:zepedrofernandessampaio@gmail.com` (também destinatário em `send_mail.php:78`). Além disso, `index.php:59` usa o ícone do **Gmail** mesmo tendo migrado para Zoho/domínio próprio. |
| 2 | **Idioma padrão vs metadados** | `setLanguage.php:69` e `send_mail.php:63` definem `en_en` como idioma padrão. Porém `head.php:7` (`keywords`) e `head.php:15` (`title`) estão em **PT-PT**, enquanto `head.php:8` (`description`) e `manifest.json:6` estão em **EN** (com gralha `"porfolio"`). `<html>` não tem atributo `lang`. |
| 3 | **Textos fixos fora de `.po`** | `index.php:327` e `portfolio.php:18` (`alt="Em contrução"` em PT), `components/modal.php:4,13` (`alt="icon_sucesso"` em PT), `components/footer.php:90` (`Portfólio - José Pedro Fernandes` em PT) e `responsive.php:48` (`Not available on mobile devices!` em EN) ignoram o idioma selecionado. |
| 4 | **Token `ipinfo.io` não usado** | `setLanguage.php:23` e `test.php:4` atribuem `$api_key = IP_INFO_API_KEY;`, mas nas linhas `34` e `12` enviam `https://ipinfo.io/{$user_ip}/json?token=` (**vazio**!). A variável `$api_key` nunca é usada. Além disso, `setLanguage.php:40` acede a `$data['country']` sem `isset()` (erro em IPs privados/`bogon` ou erro de quota). |
| 5 | **Comentários enganadores** | `setLanguage.php:47` comenta `Expira em 1 hora`, mas define `14 * 24 * 60 * 60` (14 dias). `setLanguage.php:51` define `'httponly' => false` com o comentário `Não acessível via JavaScript` (exatamente o oposto!). `test.php:29` imprime `"br_br"` (locale inexistente), enquanto `setLanguage.php:66` devolve `pt_pt` para `BR`. |
| 6 | **`www` vs não-`www`** | `send_mail.php:12`, `setLanguage.php:5,49`, `custom.js:39` e `sitemap.xml` usam `josefernandes.dev`; `responsive.php:22,30` usa `www.josefernandes.dev` (quebrando consistência de cookies/origin/SEO). |
| 7 | **URL do repositório GitHub** | `components/footer.php:92` usa `https://www.github.com/JoseFernandes15/portfolio` (`p` minúsculo; repo real é `Portfolio`). |
| 8 | **`.php` no `sitemap.xml`** | `.htaccess:43-46` oculta `.php`, mas `sitemap.xml` lista `/`, `/index.php`, `/skills.php`, `/responsive.php` e `/portfolio.php` (incluindo duplicado `/` vs `/index.php`). |
| 9 | **`Angular` vs `AngularJS`** | Estágio de 2022 refere `AngularJS` (`texto.po:97`), enquanto `skills.php:75` lista `Angular`. São tecnologias distintas. |
| 10 | **Chaves `.po` / HTML em traduções** | `projetos_text1`/`projetos_text2` duplicam `project_p1`/`project_p2`; `en_en:123` tem HTML cru (`Contact <span>Me</span>`) ao contrário de PT-PT; `en_en:180` omite `Scrum`; `pt_pt:100` tem aspas duplas não escapadas (`"mundo do trabalho"`). |
| 11 | **Fonte descarregada vs usada** | `head.php:18` importa Google Fonts `Roboto`, mas `css/style.css:1` e `style.scss:1` usam `font-family: "Open Sans", sans-serif` (nunca carregada!). |
| 12 | **Domínio hardcoded em cookies** | `setLanguage.php:5,49` e `js/custom.js:39` fixam `domain=josefernandes.dev; secure`, impedindo troca de idioma e sessão em ambientes `localhost`/staging. |
| 13 | **`config.php` sem documentação** | `send_mail.php`, `setLanguage.php` e `test.php` fazem `require 'config.php'`, mas `config.php` está no `.gitignore` (correto) e não existe `config.example.php` nem `README.md`. |

---

## 5. Inventário Completo das Imagens (`images/` + `favicon.ico`)

Todas as 12 imagens de `images/` foram inspecionadas visualmente com `view_file`.
**Confirmação inequívoca**: **NÃO existe nenhuma fotografia pessoal real do autor** no repositório. Todos os recursos são ícones lineares/vetoriais rasterizados, logótipos de marcas, um fundo em gradiente ou ilustrações isométricas geradas por IA.

Tamanho total de `images/`: **2 130 962 bytes (~2,03 MiB)** — dos quais **1 981 964 bytes (~1,89 MiB, 93,0%)** pertencem apenas às 3 ilustrações AI em WebP *lossless*.

| Ficheiro | Formato real | Dimensões | Tamanho | Uso atual | Conteúdo real visualizado | Diagnóstico |
| --- | --- | --- | --- | --- | --- | --- |
| `images/slider-img.webp` | WebP lossless (`VP8L`) | 1024×1024 | 642 766 B (~628 KB) | `index.php:43,73` e `manifest.json:9` | Ilustração 3D/isométrica gerada por IA de computador/servidor escuro com janelas de código coloridas sobre fundo branco. | **Não é foto real**. Excessivamente pesada (VP8L lossless); mal dimensionada para ícone PWA `192×192`. |
| `images/OIG3.webp` | WebP lossless (`VP8L`) | 1024×1024 | 596 464 B (~582 KB) | `index.php:181` (Sobre mim) | Ilustração isométrica gerada por IA (padrão de nome *OIG3* do Bing/Designer) com figura masculina genérica de costas frente a dois monitores de código. | **Não é foto real**. Avatar genérico AI; muito pesada. |
| `images/OIG4.webp` | WebP lossless (`VP8L`) | 1024×1024 | 742 734 B (~725 KB) | `index.php:327`, `portfolio.php:18` | Ilustração isométrica gerada por IA com placa amarela `"WORK IN PROGRESS"`, miniaturas e **texto AI ilegível/distorcido** num monitor (*"WOMK IN PNVIEILASS"*). | Defeito visual visível; muito pesada; substituir por composição limpa/editorial. |
| `images/hero-bg.webp` | WebP (`VP8X`) | 1427×893 | 5 906 B (~5,8 KB) | `index.php:18` | Fundo em gradiente azul-índigo escuro com onda branca recortada na base. | Leve, mas pode ser substituído por CSS/SVG nítido em qualquer resolução. |
| `images/database.webp` | WebP (`VP8X`) | 512×512 | 13 040 B (~12,7 KB) | `index.php:99`, `skills.php:22` | Ícone linear preto de 3 cilindros de base de dados + cadeado (fundo transparente). | Oversized para exibição a 75px; preferível SVG inline (`lucide`/custom). |
| `images/local-na-rede-internet.webp` | WebP lossless (`VP8L`) | 512×512 | 3 870 B (~3,8 KB) | `index.php:118`, `skills.php:47` | Ícone linear preto de monitor com janela de browser e cursor (Front-End). | Oversized para 75px; nome genérico; preferível SVG inline. |
| `images/desenvolvedor-de-software.webp` | WebP (`VP8X`) | 512×512 | 8 218 B (~8,0 KB) | `index.php:136`, `skills.php:87` | Ícone linear preto de monitor com `</>` e roda dentada (Back-End). | Oversized para 75px; preferível SVG inline. |
| `images/extra.webp` | WebP (`VP8X`) | 512×512 | 6 582 B (~6,4 KB) | `skills.php:126` | Ícone linear preto de etiqueta diagonal com texto `"EXTRA"`. | Oversized para 75px; texto em imagem (mau para acessibilidade). |
| `images/Gmail-icon.webp` | WebP (`VP8X`) | 800×462 | 15 454 B (~15,1 KB) | `index.php:59` | Logótipo completo do Gmail (envelope vermelho + texto `"Gmail"`). | Oversized (exibido em `85×50px`); marca Gmail inconsistente com `geral@josefernandes.dev`. |
| `images/Gmail-icon.png` | PNG RGBA | 800×462 | 71 942 B (~70,3 KB) | **Não referenciado** | Cópia exata em PNG do logótipo Gmail acima. | **Ficheiro órfão** (70 KB desperdiçados). |
| `images/linkdin-icon.webp` | WebP lossless (`VP8L`) | 850×444 | 23 006 B (~22,5 KB) | `index.php:63`, `components/footer.php:56,74` | Logótipo oficial horizontal azul do LinkedIn (`"Linked in"`). | Oversized (exibido em `96×50px`); gralha no nome do ficheiro (`linkdin`); invertido via filtro CSS no footer. |
| `images/success.webp` | WebP lossless (`VP8L`) | 75×75 | 980 B | `components/modal.php:4,13` | Círculo verde plano com símbolo de visto branco. | Leve; substituível por SVG inline. |
| `favicon.ico` *(raiz)* | ICO (32-bit) | 32×32 | 4 286 B (~4,2 KB) | `head.php:12-13` | Favicon legado (apenas 1 resolução `32×32`). | Falta favicon SVG e `apple-touch-icon` (`180×180`) + ícones PWA `192`/`512`. |

---

## 6. Problemas de UX, Acessibilidade, SEO, Segurança e Desempenho

### 6.1 UX e Bugs HTML/CSS
- **`verificarLargura()` (`js/custom.js:22-32`) em `responsive.php`**: redireciona automaticamente para `/` sem aviso quando `innerWidth < 1000` (no `load` e em qualquer `resize`!). Mesmo utilizadores desktop em janela dividida são expulsos. Em paralelo, `responsive.php:46-50` declara `<not-available class="d-none-lg"><h1>Not available on mobile devices!</h1></not-available>` — tag não-padrão que nunca funciona como previsto (e fica oculta acima de `770px`, deixando um hiato `770–999px`).
- **Layout partido em `responsive.php`**: `.telemovel` (`295px`) dentro de `col-3` e `.tablet` (`760px` / `630px` abaixo de `1230px`) dentro de `col-8` excedem a largura das colunas em ecrãs entre `1000px` e `1230px`. Além disso, `.interior-telemovel` soma `padding` a `width: 295px` e `.scaled-iframe` usa `scale(0.82)` × `width: 123%` (`1.0086`).
- **Botão hero defeituoso (`index.php:56`)**: `<a href="#" onclick="scrollToSection('competencias')" class="btn1" disabled>` — `disabled` não é válido em `<a>`, e sem `preventDefault()` altera o URL para `#`.
- **Animação morta e excessiva**: `upDown` move a ilustração hero `±45px` continuamente (`90px` de amplitude); `animarTexto()` (`js/custom.js:157-169`) nunca é chamada e procura `id="sobre"` inexistente (`index.php:47` tem `id=""`).
- **Float inútil em flex**: `index.php:61,65` e `components/footer.php:56,74` usam `style="float: right"` dentro de contentores `display: flex`.
- **HTML inválido**:
  - `skills.php:1-3`: `<!DOCTYPE html><html>` duplicado (já está em `head.php:1-2`).
  - `403.php:1`: comentário HTML antes de `<!DOCTYPE html>`.
  - `index.php:89`, `portfolio.php:13`, `components/modal.php:5,16`: `</span>` órfãos.
  - `portfolio.php:20-24`: `<p>` aberto sem `</p>`.
  - `skills.php:132-134`: `<p>` seguido de outro `<p>` sem fechar o primeiro.
  - `404.php:12`: atributo `clasS="p404"`.
- **CSS legado/duplicado/quebrado**:
  - Media queries com **fronteiras sobrepostas** em `css/style.css:18,31,44,15`: `300px`, `615px` e `770px` ativam dois blocos em simultâneo.
  - `.box-interactive`, `.box-interactive-extra`, `.box-interactive-back`, `.box-interactive-front` (`css/style.css:78-243`) são **4 blocos idênticos** duplicados.
  - Regras mortas do template Finexo (`.why_section`, `.team_section`, `.client_section`, `.infoForm`) e `.g-recaptcha` (`css/style.css:26,39,56` — resíduo pré-Turnstile).
  - Propriedades duplicadas: `position: relative` (`:420`), `font-size:15px; font-size:14px` (`:424`).
  - `style.css` tem **28,4 KB** não minificados e não corresponde exatamente ao `style.scss` (7,6 KB).
- **Links de competências sem âncora**: os 3 botões `"Saber mais"` em `index.php:109,127,146` apontam todos para `skills` sem âncora específica.
- **Toast `ModalSucesso`**: desaparece ao fim de 5s sem botão fechar e deixa `?sucesso=1` / `?success=1` no URL.
- **Seleção bloqueada (`.no_select`)**: `user-select: none` impede copiar/selecionar títulos e controlos.

### 6.2 Acessibilidade (WCAG 2.1)
- `<html>` sem atributo `lang` (`head.php:2`).
- Elementos interativos feitos com **`<div>` e `<img>` + `onclick`** (`components/navbar.php:10,20`, `index.php:59-66`, `components/footer.php:46-57,65-75`): inacessíveis por teclado (`Tab`/`Enter`), sem `role="button"`/`<a>` nem foco visível.
- Dois `<h1>` no DOM em `index.php:31,37` (mobile/desktop).
- Saltos na hierarquia de cabeçalhos: `<h2>` → `<h5>` (`index.php:102,121,139`), `<h2>` → `<h4>` (`components/footer.php:11`).
- `<input>` e `<textarea>` do formulário (`components/footer.php:22,24`) **sem `<label>`** associado (placeholders com espaço inicial `" "`).
- `<iframe>` sem `title` e com atributos obsoletos `frameborder="0"` / `scrolling="auto"` (`responsive.php:22,30`).
- `alt=""` vazio em ilustrações informativas (`index.php:43,73,181`) e textos `alt` pobres/com gralha (`"Em contrução"`, `"Linkdin Link"`, `"gmail"`, `"icon_sucesso"`).
- `aria-label="Toggle navigation"` hardcoded em inglês (`components/navbar.php:28`).
- `outline: none` global em `.btn:focus`, `input` e `textarea` (`css/style.css:279,447,452`) sem `:focus-visible`.
- Animações sem `@media (prefers-reduced-motion: reduce)`.
- `ModalSucesso` sem `role="status"` / `aria-live="polite"`.

### 6.3 SEO
- Sem `<link rel="canonical">`, sem `hreflang` (PT e EN usam o **mesmo URL** dependente de cookie + GeoIP — crawlers fora de PT/BR veem quase sempre EN).
- Sem Open Graph (`og:*`), sem Twitter Cards (`twitter:*`) e sem dados estruturados JSON-LD (`Person`).
- `<title>` e `<meta name="description">` **idênticos em todas as páginas** (`index`, `skills`, `responsive`, `portfolio`, `404`, `403`).
- `description` em inglês com gralha (`"porfolio"`), `title` e `keywords` em português.
- `ErrorDocument` com URLs absolutos gera `302` (*soft 404*).
- `sitemap.xml` desatualizado (`2024-10-25`), com duplicados `/` vs `/index.php` e URLs `.php` em vez de URLs limpos; `robots.txt` não inclui `Sitemap:`.
- `manifest.json` sem `theme_color`, `background_color`, nem ícones `192×192`/`512×512` adequados.

### 6.4 Segurança
- **Bibliotecas JS desatualizadas**:
  - `js/jquery-3.4.1.min.js` — **jQuery v3.4.1** (2019), com CVEs conhecidos (ex.: CVE-2020-11022, CVE-2020-11023, CVE-2020-7656).
  - `js/bootstrap.js` — **Bootstrap v4.3.1** (2019), fim de ciclo 4.x e CVEs conhecidos (ex.: CVE-2019-8331).
- **CDN sem SRI**: `OwlCarousel2` (`components/footer.php:102`) sem atributo `integrity`. (`popper.js` em `:99` tem SRI.)
- **Links externos**: `components/footer.php:92` usa `target="_blank"` sem `rel="noopener noreferrer"`; `js/custom.js:79` usa `window.open(..., "_blank")` sem `noopener,noreferrer`.
- **Spoofing de IP**: `setLanguage.php:27` e `test.php:6` confiam cegamente em `HTTP_CF_CONNECTING_IP` (forjável se o servidor aceitar tráfego direto fora da Cloudflare).
- **`test.php` em produção**: permite provocar chamadas externas a `ipinfo.io` e expõe debug interno.
- **CSP permissiva**: `'unsafe-inline'` em `script-src`/`style-src`, sem `object-src 'none'`, sem `connect-src`.
- **Cabeçalhos em falta**: `Permissions-Policy`, `X-Frame-Options` / `frame-ancestors` (apesar de o próprio `/responsive` precisar de `SAMEORIGIN`).
- **Exposição de ficheiros**: `.htaccess` não bloqueia `.git/`, `style.scss`, `style.css.map`, `test.php` nem desativa listagem (`Options -Indexes`).

### 6.5 Desempenho
- **Imagens pesadas**: 3 WebP lossless (`OIG3`, `OIG4`, `slider-img`) totalizam **~1,89 MiB**; sem `width`/`height` (risco de CLS) nem `loading="lazy"`.
- **Recursos mortos/subutilizados em todas as páginas**:
  - `OwlCarousel2` carregado por CDN e inicializado (`custom.js:135-155`) sem nenhum carrossel ativo no DOM.
  - `jQuery 3.4.1` (**88 KB**), `Popper.js` (CDN), `Bootstrap JS` (**57 KB**), `Bootstrap CSS` (**127 KB**).
  - `Font Awesome 4.7.0` CSS (**30,5 KB**) + woff2 (**77 KB**) para renderizar **apenas 1 ícone** ativo (`fa-envelope` em `components/footer.php:47`).
  - `Google Fonts Roboto` (`head.php:18`) descarregada e **nunca aplicada** (CSS usa `Open Sans`); atributos `async defer` são inválidos em `<link>`.
  - `images/Gmail-icon.png` (**72 KB**) órfão no repositório.
- **TTFB bloqueado no 1.º acesso**: `setLanguage.php:34` faz `file_get_contents("https://ipinfo.io/...")` síncrono sem timeout nem cache quando falta o cookie `language`.
- **Carregamento em cascata no `/responsive`**: dois `<iframe>` completos da própria homepage triplicam downloads, JS e widgets Turnstile.
- **`window.onload` em `js/custom.js:1`**: atrasa inicialização do toast e validações até todas as imagens pesadas terminarem de transferir (deveria ser `DOMContentLoaded`).
- **Sem cache HTTP nem compressão** configurados no `.htaccess`.

---

## 7. Verificação de Segredos e Credenciais Versionadas

| Âmbito | Resultado | Detalhe (sem imprimir valores) |
| --- | --- | --- |
| **Working tree / `HEAD` (`08b35e7`)** | **Limpo de segredos privados** | `config.php` está em `.gitignore:9` e não existe no disco nem no repositório. `send_mail.php` referencia constantes externas (`CLOUDFLARE_API_KEY` na linha `10`, `ZOHO_APP_PWD` na linha `71`). `setLanguage.php:23` e `test.php:4` referenciam `IP_INFO_API_KEY`. `components/footer.php:32` contém apenas a `data-sitekey` **pública** do Cloudflare Turnstile (chave cliente, não secreta). |
| **Histórico Git (40 commits inspecionados)** | **1 credencial exposta encontrada** | Commit **`732ff81`** (`first commit`, `2024-10-23`), ficheiro **`test.php`, linha 3**: contém um **token literal da API `ipinfo.io`** diretamente no URL (`https://ipinfo.io/json?token=<REDIGIDO>`). O valor foi removido no commit seguinte `4da6150` (`bug linguagem resolvido`, `2024-10-24`), mas **permanece recuperável no histórico Git**. |

**Recomendação imediata**:
1. Revogar/rodar o token antigo no painel da `ipinfo.io` (assumir compromisso, pois esteve versionado no histórico).
2. Caso o repositório seja público ou venha a ser partilhado, avaliar limpeza do histórico Git (`git filter-repo`) após rotação da chave.
3. Remover `test.php` na versão de produção e, se o backend PHP legado ainda estiver ativo nalgum servidor, corrigir a interpolação de `$api_key` (ou abandonar a chamada síncrona a `ipinfo.io` em favor de `Accept-Language` / routing por URL `/pt/` e `/en/`).
