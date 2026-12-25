# CONTENT.md — Inventário Exaustivo de Conteúdo Real

> Documento gerado exclusivamente a partir do conteúdo versionado no repositório `JoseFernandes15/Portfolio` (branch `redesign/swarm-v1-v2`, commit base `08b35e7`).
> **Regra editorial**: nenhum facto, projeto, métrica, cliente, fotografia ou data não documentada neste repositório pode ser inventado no redesign.
> **Norma linguística**: Português Europeu (PT-PT), pré-redesign e pós-revisão ortográfica rigorosa.

---

## 1. Identidade e Factos Reais

| Campo | Valor real exato | Fonte no repositório |
| --- | --- | --- |
| Nome completo | José Pedro Sampaio Fernandes | `locales/pt_pt/LC_MESSAGES/texto.po:73`, `locales/en_en/LC_MESSAGES/texto.po:73`, `head.php:8`, `manifest.json:6` |
| Nome de apresentação | José Pedro Fernandes | `index.php:32,38`, `head.php:9`, `components/footer.php:90`, `manifest.json:2` |
| Nome curto no `<title>` | José Fernandes (`José Fernandes - Portfólio`) | `head.php:15` |
| Utilizador GitHub | `JoseFernandes15` | `components/footer.php:92` |
| Nome de pacote / autor Composer | `josefernandes/portfolio` / `JosePedroFernandes` | `composer.json:2,13` |
| Título / papel declarado | Desenvolvedor Full-Stack (`Full-Stack developer` / `Programador Full-Stack`) | `locales/pt_pt/LC_MESSAGES/texto.po:24`, `head.php:7-8`, `manifest.json:6` |
| Localidade (nascimento e residência) | Guimarães, Portugal | `locales/pt_pt/LC_MESSAGES/texto.po:76`, `locales/en_en/LC_MESSAGES/texto.po:76` |
| Fuso horário configurado | `Europe/Lisbon` | `.htaccess:3` |
| Domínio atual | `josefernandes.dev` (`www.josefernandes.dev` em `responsive.php` e `.htaccess`) | `.htaccess:4-5,24,39`, `send_mail.php:12`, `setLanguage.php:5,49`, `sitemap.xml` |
| Domínio legado anterior | `josefernandes.pt` (migrado no commit `08b35e7`, `2025-10-20`) | Histórico Git (`08b35e7`) |
| Data de nascimento | `2004-09-15` | `index.php:5` |
| Início da experiência contabilizada | `2022-04-01` | `index.php:4` |
| Idade calculada em `2026-12-25` | **22 anos** | Cálculo dinâmico a partir de `2004-09-15` |
| Experiência calculada em `2026-12-25` | **4 anos** | Cálculo dinâmico a partir de `2022-04-01` |
| Idiomas suportados no site legado | Português (`pt_pt`) e Inglês (`en_en`) | `locales/pt_pt/LC_MESSAGES/texto.po`, `locales/en_en/LC_MESSAGES/texto.po` |
| Cores de marca legadas | `#00204a` (azul-marinho), `#00bbf0` (ciano), `#0f054c` / `#231a6f` (índigo/roxo escuro — `theme-color: #0f054c`) | `head.php:10`, `css/style.css:274,284,391`, `css/style.scss:1` |
| Objetivo / proposta de valor | Criar soluções funcionais e eficientes que tenham um impacto positivo na vida das pessoas; envolvimento em todo o processo de desenvolvimento, desde o planeamento até à publicação do website. | `locales/pt_pt/LC_MESSAGES/texto.po:30,38` |

### 1.1 Fórmulas Dinâmicas de Idade e Experiência

Código legado exato (`index.php:4-10`):

```php
$anoInicial = new DateTime("2022-04-01");
$DataNascimento = new DateTime("2004-09-15");
$dataAtual = new DateTime();
$experiencia_real = $dataAtual->diff($anoInicial);
$idade_real = $dataAtual->diff($DataNascimento);
$experiencia = $experiencia_real->y;
$idade = $idade_real->y;
```

Equivalente determinístico para frontend estático (TypeScript/JavaScript, respeitando anos completos):

```ts
function calcularAnosCompletos(dataISO: string, referencia: Date = new Date()): number {
  const [ano, mes, dia] = dataISO.split("-").map(Number);
  const anoAtual = referencia.getFullYear();
  const mesAtual = referencia.getMonth() + 1;
  const diaAtual = referencia.getDate();

  let anos = anoAtual - ano;
  if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
    anos -= 1;
  }
  return Math.max(0, anos);
}

const idade = calcularAnosCompletos("2004-09-15");        // 22 em 2026-12-25
const experiencia = calcularAnosCompletos("2022-04-01");  // 4 em 2026-12-25
```

> Nota: num build estático puro, se o cálculo for executado apenas em tempo de build, os valores ficam congelados até novo deploy; para manter atualização automática como no PHP legado, deve ser avaliado no cliente (ou recalculado periodicamente via build). Idealmente usar o fuso horário `Europe/Lisbon` (`Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' })`).

---

## 2. Biografia Cronológica Integral (2019–2023+)

Todos os factos abaixo provêm de `locales/pt_pt/LC_MESSAGES/texto.po:78-112` e `locales/en_en/LC_MESSAGES/texto.po:78-112`:

| Período | Marco real | Detalhes exatos | Avaliação / Certificação |
| --- | --- | --- | --- |
| **2019** | Início do Ensino Secundário Profissional | Início do **Curso Técnico de Programação e Gestão de Sistemas Informáticos** na **Escola Secundária Francisco de Holanda** (Guimarães). | — |
| **2020** | Início em desenvolvimento web | Estudo de programação web e desenvolvimento de páginas web com **HTML, CSS e JavaScript**. | — |
| **2021** | Primeira aplicação web | Conclusão da primeira aplicação web própria, envolvendo **base de dados**, **interface de utilizador** e **lógica interna da aplicação**. *(Sem nome, stack detalhada, URL ou screenshots no repo.)* | — |
| **2022** | Último ano + **PAP** na **Casual Design** | Acordo com a empresa **Casual Design** para a **Prova de Aptidão Profissional (PAP)**: desenvolvimento de uma **página web institucional** (com informações da empresa) e de uma **aplicação web para gestão interna**. O projeto foi bem recebido pela empresa. | **19/20 valores** |
| **2022** | **Estágio (Formação em Contexto de Trabalho)** | Aprendizagem de **AngularJS**, **Node** e **APIs RESTful**. Introdução ao «mundo do trabalho» e ganho de responsabilidade. *(Nota: o nome da empresa de estágio NÃO consta no repo.)* | **18/20 valores** |
| **2022** | Conclusão do Curso Técnico | Conclusão do Curso Técnico de Programação e Gestão de Sistemas Informáticos. | **Média final: 16/20 valores**; **Nível 4 QNQ e QEQ (EQF)** |
| **2023+** | Ensino Superior Politécnico (**CTeSP**) | Início do **Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia** no **Instituto Politécnico do Cávado e do Ave (IPCA)**. Desde então, aprendizagem e prática contínua de vários conceitos, metodologias e frameworks. *(Nota: não existe data de conclusão nem marcos pós-2023 no repo.)* | — |

---

## 3. Competências Reais (Estrutura Exata do Site Legado)

O site legado apresenta **3 categorias** na página inicial (`index.php:95-152`) e **4 categorias** na página dedicada (`skills.php:18-147`):

### 3.1 Base de Dados (`bd`) — `index.php` e `skills.php:19-43`
- **Descrição original (PT-PT)**: *"Consigo desenvoler bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente."*
- **Subcategoria `SQL:`**:
  - `MySql` (MySQL)
  - `MariaDB`
  - `PostgreSQL`

### 3.2 Desenvolvimento Front-End (`front`) — `index.php` e `skills.php:44-83`
- **Descrição original (PT-PT)**: *"Consigo desenvolver a interface do utilizador, em várias linguagens. Podendo escolher a mais indicada para cada projeto. "*
- **Subcategoria `Linguagens`**:
  - `HTML`
  - `CSS`
  - `JavaScript`
  - `TypeScript`
- **Subcategoria `Frameworks`**:
  - `Angular` *(ver nota sobre `AngularJS` na secção 3.5)*
  - `Laravel(Blade)`

### 3.3 Desenvolvimento Back-End (`back`) — `index.php` e `skills.php:84-122`
- **Descrição original (PT-PT)**: *"Consigo desenvolver a lógica interna da aplicação em várias linguagens. Podendo escolher a mais indicada para cada projeto."*
- **Subcategoria `Linguagens`**:
  - `PHP`
  - `Javascript` (JavaScript)
- **Subcategoria `Frameworks`** *(rótulo exato do legado, embora `Node.js` seja runtime e `Jest` framework de testes)*:
  - `Laravel`
  - `Node.js`
  - `ExpressJS`
  - `Jest`

### 3.4 Extra (`extra`) — apenas em `skills.php:123-146`
- **Descrição original (PT-PT)**: *"Alguns conhecimentos sem categoria. Como design de UI, repositórios git e metodologia ágil."*
- **Subcategoria `Conhecimentos Extra`**:
  - `Figma`
  - `GitHub`
  - `GitLab`
  - `Metodologia ágil Scrum` *(na versão EN aparece apenas `"Agil metodology"`, sem mencionar Scrum)*

### 3.5 Outras Tecnologias/Termos Mencionados Fora de `skills.php`

| Tecnologia / Termo | Onde aparece | Nota de fidelidade |
| --- | --- | --- |
| `AngularJS` | `locales/pt_pt/LC_MESSAGES/texto.po:97`, `en_en:97` | Aprendido no estágio de 2022. Distinto de `Angular` (v2+) listado em `skills.php:75` — não fundir sem esclarecimento. |
| `Node` / `NodeJs` | `texto.po:97`, `head.php:7` | Corresponde a `Node.js` em `skills.php:113`. |
| `APIs Restful` (`RESTful APIs`) | `texto.po:97`, `en_en:97` | Praticado no estágio de 2022. |
| `SQL` | `skills.php:32`, `head.php:7` | Termo guarda-chuva para MySQL, MariaDB e PostgreSQL. |
| `HTML`, `CSS`, `Javascript` | `texto.po:82`, `skills.php:63-65,104` | Coincide com a lista de Front-End/Back-End. |
| `PHP`, `Laravel`, `Angular` | `head.php:7` | Coincide com `skills.php`. |
| **Stack do próprio repositório legado** *(evidência técnica, não declarada em `skills.php`)* | `composer.json`, `composer.lock`, `send_mail.php`, `components/footer.php`, `.htaccess`, `css/` | Composer, PHPMailer `v6.9.2`, `gettext/gettext` `v4.8.12`, Cloudflare Turnstile, Bootstrap `4.3.1`, jQuery `3.4.1`, Font Awesome `4.7.0`, OwlCarousel2 `2.3.4`, Popper.js `1.16.0`, SCSS, Apache `.htaccess`, SMTP Zoho (`smtp.zoho.eu`), `ipinfo.io`. *(Em `732ff81` usava ElasticEmail.)* |

> **Atenção**: NÃO existem percentagens de domínio, anos individuais por tecnologia, níveis (júnior/sénior) nem outras linguagens/frameworks (ex.: React, Vue, Next.js, Docker, Python, Java, C#, Tailwind, MongoDB, etc.) declaradas no repositório. Não inventar.

---

## 4. Secções de Responsividade e Projetos

### 4.1 Secção Responsividade (`responsive.php`)
- **Título PT-PT**: `Responsividade` (`EN`: `Mobile Devices`).
- **Texto PT-PT**: `"Teste o website em dispositivos móveis!"` (`EN`: `"Try my website on mobile devices!"`).
- **Comportamento legado**: página acessível apenas acima de `770px` no menu (`d-none-sm d-none-md`) e redirecionada à força para `/` quando a largura do ecrã é `< 1000px` (`verificarLargura()` em `js/custom.js:22-32`). Mostrava dois `<iframe>` para `https://www.josefernandes.dev/` em molduras CSS de telemóvel (`295×530px`) e tablet (`760×530px` / `630×530px`).
- **Aviso de fallback legado** (`responsive.php:48`, em inglês hardcoded): `"Not available on mobile devices!"`.

### 4.2 Secção Projetos (`index.php:224-337` e `portfolio.php`)
- **Estado explícito no repositório**: **NÃO existem projetos online publicados**.
- **Texto original PT-PT** (`projetos_text1`/`projetos_text2` e `project_p1`/`project_p2`):
  - `"Os meus projetos ainda não estão disponíveis online!"`
  - `"Estou neste momento a configurar os servidores e domínios para estes ficarem disponíveis!"`
- **Texto original EN**:
  - `"My projects are not available yet!"`
  - `"I'm currently configuring the servers and domains for the projects to become available!"`
- **Resíduo de template comentado** (`index.php:231-324`): carrossel `owl-carousel` comentado com cartões fictícios `LusDen` / `Zen Court` e texto *Lorem ipsum* — **não são projetos nem clientes reais**.
- **Únicas obras reais referidas em todo o repositório**:
  1. **PAP — Casual Design (2022)**: página web com informações da empresa + aplicação web de gestão interna (classificação 19/20 valores). *Sem URL, screenshots, stack especificada ou repositório no repo.*
  2. **Primeira aplicação web (2021)**: base de dados, interface de utilizador e lógica interna. *Sem nome, cliente, URL, screenshots ou stack especificada.*
  3. **Este próprio Portfólio**: código público em `https://www.github.com/JoseFernandes15/portfolio` (`components/footer.php:92`).

---

## 5. Contactos e Ligações Sociais Reais

| Canal | Valor exato no repositório | Onde aparece | Observação |
| --- | --- | --- | --- |
| **Email exibido no footer** | `geral@josefernandes.dev` | `components/footer.php:49,67` | Atualizado no commit `08b35e7` (`2025-10-20`). |
| **Email no `mailto:` (JS)** | `mailto:zepedrofernandessampaio@gmail.com` | `js/custom.js:75` (chamado em `index.php:62` e `components/footer.php:46,65`) | **Discrepância**: clicar no texto `geral@josefernandes.dev` ou no ícone Gmail abre `zepedrofernandessampaio@gmail.com`. |
| **Email remetente SMTP** | `contacto@josefernandes.dev` | `send_mail.php:70,76` | Servidor `smtp.zoho.eu`, porta `587`, TLS (`ZOHO_APP_PWD` em `config.php` externo). |
| **Email destinatário SMTP** | `zepedrofernandessampaio@gmail.com` | `send_mail.php:78` | Também coincide com o email de autor do commit `08b35e7`. |
| **LinkedIn** | `https://www.linkedin.com/in/josé-pedro-fernandes` | `js/custom.js:79` (chamado em `index.php:66` e `components/footer.php:56,74`) | Contém acento `é` não codificado; forma percent-encoded: `https://www.linkedin.com/in/jos%C3%A9-pedro-fernandes`. |
| **GitHub (repositório)** | `https://www.github.com/JoseFernandes15/portfolio` | `components/footer.php:92` | O nome real do repositório em GitHub usa `P` maiúsculo (`Portfolio`); perfil implícito: `https://github.com/JoseFernandes15`. |
| **Formulário de contacto** | Campos `email` + `conteudoEmail` | `components/footer.php:14-40`, `send_mail.php` | Protegido por CSRF + Cloudflare Turnstile (sitekey pública em `footer.php:32`). Limite JS: email ≤ 256 car., mensagem ≤ 250 car. |

> **Nota para o redesign**: confirmar qual deve ser o endereço público único exibido e usado no `mailto:` (provavelmente `geral@josefernandes.dev`, coerente com o footer atualizado em outubro de 2025, evitando expor o Gmail pessoal se não for desejado).

---

## 6. Textos PT-PT Originais vs. Versão PT-PT Natural Corrigida

Revisão de todas as strings de `locales/pt_pt/LC_MESSAGES/texto.po`, `index.php`, `portfolio.php`, `components/footer.php`, `js/custom.js`, `send_mail.php`, `head.php` e `manifest.json`, sem acrescentar factos novos.

### 6.1 Tabela de Revisão PT-PT (`locales/pt_pt/LC_MESSAGES/texto.po` e código)

| Chave / Local | Texto original exato | Problema / gralha identificada | Proposta PT-PT natural corrigida |
| --- | --- | --- | --- |
| `lingua_en` / `lingua_pt` (`:3-7`) | `en` / `PT` | Coerente como estado ativo/inativo; no redesign usar rótulo acessível claro (`Português` / `English`). | `PT` / `EN` (com `aria-label` e estado `aria-pressed` / `aria-current`) |
| `inicio`, `competencias`, `responsividade`, `projetos` | `Início`, `Competências`, `Responsividade`, `Projetos` | Sem erros. | Manter |
| `sobre1` + `{exp}` + `sobre2` (`:23-27`) | `Sou um desenvolvedor Full-Stack com {exp} anos de experiência no desenvolvimento de páginas e aplicações Web.` | `Web` com maiúscula isolada (inconsistente com `web` em `sobremim_p2/p3/p5`). | `Sou um desenvolvedor Full-Stack com {exp} anos de experiência no desenvolvimento de páginas e aplicações web.` |
| `sobre3` (`:29-30`) | `Tenho como objetivo criar soluções funcionais e eficientes que impactem positivamente na vida das pessoas.` | Regência menos natural em PT-PT (`impactem positivamente na`). | `Tenho como objetivo criar soluções funcionais e eficientes que tenham um impacto positivo na vida das pessoas.` |
| `btn_sobre`, `btn_saber_mais` | `Saber mais` | Sem erros. | Manter |
| `competencias_texto` (`:37-38`) | `Como desenvolvedor Full Stack, posso estar envolvido em todo o processo de desenvolvimento, desde o planeamento até à publicação do website.` | Inconsistência de hífen: `Full Stack` vs `Full-Stack` (`sobre1`). | `Como desenvolvedor Full-Stack, posso estar envolvido em todo o processo de desenvolvimento, desde o planeamento até à publicação do website.` |
| `bd`, `front`, `back`, `extra` | `BASE DE DADOS`, `DESENVOLVIMENTO FRONT-END`, `DESENVOLVIMENTO BACK-END`, `EXTRA` | Tudo em maiúsculas na string (preferível aplicar via CSS `text-transform` se desejado). | `Base de Dados`, `Desenvolvimento Front-End`, `Desenvolvimento Back-End`, `Extra` |
| `db_text` (`:49-50`) | `Consigo desenvoler bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.` | **Gralha**: `desenvoler` (falta `v`). | `Consigo desenvolver bases de dados personalizadas com base nos requisitos recolhidos em reuniões com o cliente.` |
| `front_text` (`:52-53`) | `Consigo desenvolver a interface do utilizador, em várias linguagens. Podendo escolher a mais indicada para cada projeto. ` | Frase fragmentada (ponto antes de gerúndio) + vírgula desnecessária + espaço final extra. | `Consigo desenvolver a interface do utilizador em várias linguagens, podendo escolher a mais indicada para cada projeto.` |
| `back_text` (`:55-56`) | `Consigo desenvolver a lógica interna da aplicação em várias linguagens. Podendo escolher a mais indicada para cada projeto.` | Frase fragmentada (ponto antes de gerúndio). | `Consigo desenvolver a lógica interna da aplicação em várias linguagens, podendo escolher a mais indicada para cada projeto.` |
| `btn_ver_tudo` (`:61-62`) | `Ver Tudo` | Capitalização de título. | `Ver tudo` |
| `sobre_titulo` / `mim_titulo` (`:66-70`) | `Sobre` / `Mim` | Sem erros. | `Sobre mim` |
| `sobremim_h2_1` + `{idade}` + `sobremim_h2_2` (`:72-76`) | `Chamo-me José Pedro Sampaio Fernandes. Tenho {idade} anos. Nasci e vivo em Guimarães, Portugal.` | Frases curtas corretas; opcional juntar suavemente. | `Chamo-me José Pedro Sampaio Fernandes. Tenho {idade} anos e nasci e vivo em Guimarães, Portugal.` |
| `sobremim_p1` (`:78-79`) | `Em 2019, comecei a frequentar Curso Técnico de programação e gestão de sistemas informáticos da Escola Secundária Francisco de Holanda.` | Falta artigo `o` antes de `Curso` e maiúsculas na designação oficial do curso. | `Em 2019, comecei a frequentar o Curso Técnico de Programação e Gestão de Sistemas Informáticos da Escola Secundária Francisco de Holanda.` |
| `sobremim_p2` (`:81-82`) | `Em 2020, comecei a estudar programação web e a desenvolver páginas web com HTML, CSS e Javascript.` | Grafia `Javascript` (nome oficial: `JavaScript`). | `Em 2020, comecei a estudar programação web e a desenvolver páginas web com HTML, CSS e JavaScript.` |
| `sobremim_p3` (`:84-85`) | `Em 2021, concluí minha primeira aplicação web, onde desenvolvi uma base de dados, a interface do utilizador e a lógica interna da aplicação.` | Falta artigo antes do possessivo (`a minha`, norma PT-PT). | `Em 2021, concluí a minha primeira aplicação web, onde desenvolvi uma base de dados, a interface do utilizador e a lógica interna da aplicação.` |
| `sobremim_p4` (`:87-88`) | `Em 2022, estava no último ano do curso técnico de programação e gestão de sistemas informáticos.` | Maiúsculas inconsistentes face a `p1`. | `Em 2022, estava no último ano do Curso Técnico de Programação e Gestão de Sistemas Informáticos.` |
| `sobremim_p5` (`:90-91`) | `Com a necessidade de realizar a PAP (Prova de Aptidão Profissional), cheguei a um acordo com a empresa Casual Design para desenvolver uma página web com informações da empresa e uma aplicação web para gestão interna.` | Correto; ligeiro polimento de leitura sem mudar factos. | `No âmbito da PAP (Prova de Aptidão Profissional), cheguei a um acordo com a empresa Casual Design para desenvolver uma página web com informações da empresa e uma aplicação web de gestão interna.` |
| `sobremim_p6` (`:93-94`) | `Este projeto além de ser bem recebido pela empresa, garantiu-me uma nota de 19 valores (0 a 20) na apresentação da PAP.` | Falta vírgula antes de `além`; `ser` → `ter sido` mais natural. | `Este projeto, além de ter sido bem recebido pela empresa, garantiu-me uma classificação de 19 valores (em 20) na apresentação da PAP.` |
| `sobremim_p7` (`:96-97`) | `Ainda no mesmo ano, realizei um estágio (formação em contexto de trabalho) onde tive a oportunidade de aprender a framework AngularJS, Node e APIs Restful.` | Grafia `Restful` → `RESTful`; `Node` → `Node.js` (opcional). | `Ainda no mesmo ano, realizei um estágio (formação em contexto de trabalho), onde tive a oportunidade de aprender a framework AngularJS, Node.js e APIs RESTful.` |
| `sobremim_p8` (`:99-100`) | `Foi uma ótima experiência que me fez ganhar responsabilidade e introduziu-me ao "mundo do trabalho".` | **Erro de sintaxe `.po`**: aspas duplas não escapadas em `"mundo do trabalho"`. Em PT-PT prefere-se `introduziu-me no` + aspas tipográficas/« ». | `Foi uma ótima experiência, que me fez ganhar responsabilidade e me introduziu no «mundo do trabalho».` |
| `sobremim_p9` (`:102-103`) | `Nesta etapa da minha formação foram-me atribuidos 18 valores (0 a 20).` | **Gralha**: `atribuidos` (falta acento agudo) + vírgula após adjunto antecipado. | `Nesta etapa da minha formação, foram-me atribuídos 18 valores (em 20).` |
| `sobremim_p10` (`:105-106`) | `Após estagiar, o curso foi concluído com média de 16 valores (0 a 20) e foi me garantido o nível 4 de qualificação do Quadro Nacional de Qualificações e do Quadro Europeu de Qualificações.` | **Erro de hífen**: `foi me garantido` → `foi-me garantido` (melhor: `foi-me atribuído` / `obtive`). | `Após o estágio, concluí o curso com média de 16 valores (em 20) e obtive o nível 4 de qualificação do Quadro Nacional de Qualificações e do Quadro Europeu de Qualificações.` |
| `sobremim_p11` (`:108-109`) | `Em 2023 comecei a frequentar o Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia do Institudo Politécnico do Cávado e do Ave (IPCA).` | **Gralha**: `Institudo` → `Instituto`; falta vírgula após `Em 2023`. | `Em 2023, comecei a frequentar o Curso Técnico Superior Profissional (CTeSP) em Desenvolvimento Web e Multimédia do Instituto Politécnico do Cávado e do Ave (IPCA).` |
| `sobremim_p12` (`:111-112`) | `Desde então tenho aprendido e posto em prática vários conceitos, metedologias e frameworks.` | **Gralha**: `metedologias` → `metodologias`; falta vírgula após `Desde então`. | `Desde então, tenho aprendido e posto em prática vários conceitos, metodologias e frameworks.` |
| `projetos_text1` / `project_p1` (`:114-115, 143-144`) | `Os meus projetos ainda não estão disponíveis online!` | Chaves duplicadas. | Manter uma única chave: `Os meus projetos ainda não estão disponíveis online.` *(tom mais sóbrio, opcional)* |
| `projetos_text2` / `project_p2` (`:117-118, 146-147`) | `Estou neste momento a configurar os servidores e domínios para estes ficarem disponíveis!` | Chaves duplicadas; `para estes ficarem disponíveis` pode soar mais natural. | `Estou neste momento a configurar os servidores e domínios para os disponibilizar.` |
| `contacto`, `email_h2`, `mensagem`, `btn_contacto`, `btn_voltar`, `btn_home` | `Contacto`, `Envie-me um email:`, `Mensagem`, `Enviar`, `Voltar`, `Página Inicial` | Sem erros graves (`Página Inicial` → `Página inicial` opcional). | Manter (`Página inicial`) |
| `email` (`:125-126`) | `Endereço Email` | Falta preposição `de`. | `Endereço de email` |
| `responsividade_texto` (`:140-141`) | `Teste o website em dispositivos móveis!` | Sem erros. | `Teste o website em dispositivos móveis.` |
| `404` (`:149-150`) | `Página não encontrada` | Sem erros. | Manter |
| `403` (`:152-153`) | `Acesso Negado` | Capitalização inconsistente face a `404`. | `Acesso negado` |
| `403_text` (`:155-156`) | `Não tem permissão para aceder a este ficheiro!` | Sem erros (ou `a este recurso` se genérico). | `Não tem permissão para aceder a este recurso.` |
| `extra_texto_1` + `extra_texto_2` (`:166-170`) | `Alguns conhecimentos sem categoria.` `<br>` `Como design de UI, repositórios git e metodologia ágil.` | Frase fragmentada; `git` minúsculo. | `Alguns conhecimentos complementares, como design de UI, repositórios Git e metodologia ágil.` |
| `extra_h2` (`:172-173`) | `Conhecimentos Extra` | Sem erros (minúscula opcional em `extra`). | `Conhecimentos extra` |
| `linguagens`, `agil`, `sucesso` | `Linguagens`, `Metodologia ágil Scrum`, `A sua mensagem foi enviada com sucesso!` | Sem erros. | Manter |
| `index.php:327`, `portfolio.php:18` | `alt="Em contrução"` | **Gralha**: `contrução` (falta `s`). | `Em construção` |
| `index.php:63`, `components/footer.php:56,74` | `alt="Linkdin Link"` | **Gralha**: `Linkdin` (falta `e`). | `Perfil no LinkedIn de José Pedro Fernandes` |
| `send_mail.php:76` | `'Contacto - PortfÓlio'` | **Gralha**: `Ó` maiúsculo indevido. | `'Contacto - Portfólio'` |
| `js/custom.js:15,105,107` | `"Por favor confirme..."`, `"Por favor introduza..."` | Falta vírgula após `"Por favor"`. | `"Por favor, confirme que não é um robô."` / `"Por favor, introduza um email válido."` / `"Por favor, introduza uma mensagem."` |
| `components/footer.php:1` (comentário) | `Seção de contacto` | Grafia PT-BR (resto do repo usa `Secção`). | `Secção de contacto` |
| `.htaccess:22,33`, `js/custom.js:8,83` (comentários) | `acveso`, `exluindo`, `esso`, `espeficiada` | Gralhas em comentários. | `acesso`, `excluindo`, `erro`, `especificada` |

### 6.2 Gralhas Identificadas na Versão EN (`locales/en_en/LC_MESSAGES/texto.po`, `head.php`, `manifest.json`)

Úteis caso o redesign mantenha versão bilingue PT/EN:
- `head.php:8` e `manifest.json:6`: `"porfolio"` → `"portfolio"`.
- `en_en:27`: `"webpages and applications development"` → `"web page and application development"`.
- `en_en:30`: `"My goal is developing"` → `"My goal is to develop"`.
- `en_en:97`: `"Restful APIs"` → `"RESTful APIs"`.
- `en_en:103`: `"formation"` + `"18 out of 20 values"` (decalque literal de *valores* PT) → `"training"` / `"education"` e `"18 out of 20"`.
- `en_en:123`: `"Contact <span>Me</span>"` (contém HTML cru na tradução).
- `en_en:129`: `"Send me a mail:"` → `"Send me an email:"`.
- `en_en:171`: `"As UI design, git repositories and agil metodology."` → `"Such as UI design, Git repositories, and agile methodology."`.
- `en_en:180`: `"Agil metodology"` → `"Agile methodology (Scrum)"` (faltava `Scrum`, presente em PT-PT).

---

## 7. Lacunas Explícitas (O que NÃO Existe no Repositório e NÃO Deve Ser Inventado)

1. **Fotografia pessoal real do autor**: não existe em `images/` nem em qualquer outra pasta do repositório (ver inventário visual completo em `AUDIT_OLD.md`). Não usar retrato fictício gerado por IA como se fosse foto do autor.
2. **Projetos online publicados**: o próprio site declara explicitamente que ainda não há projetos publicados online. Não inventar títulos, descrições, capturas de ecrã, métricas de tráfego/conversão, repositórios ou URLs.
3. **Empresas e clientes além da Casual Design**: a **Casual Design** (PAP de 2022) é a única empresa cliente mencionada em todo o repositório. Não existe URL, logótipo, descrição de negócio ou testemunho real dela.
4. **Entidade de estágio (2022)**: o estágio (FCT) com nota 18/20 não identifica o nome da empresa nem as datas exatas de início/fim (apenas o ano de 2022 e o marco geral de experiência `2022-04-01`).
5. **Detalhes da primeira aplicação web (2021)**: sem nome, stack específica, contexto ou capturas.
6. **Evolução académica e profissional pós-2023**: o repo não informa se o CTeSP no IPCA (iniciado em 2023) já foi concluído, nem lista empregos, funções, estágios posteriores ou projetos recentes.
7. **Métricas quantitativas e níveis de competência**: não existem percentagens (ex.: "90% PHP"), contagens de clientes, projetos entregues, horas ou prémios além das notas escolares reais (PAP 19/20, estágio 18/20, média 16/20, Nível 4 QNQ/QEQ).
8. **Testemunhos reais**: os cartões `LusDen` / `Zen Court` comentados em `index.php` são *Lorem ipsum* do template original.
9. **Currículo (CV) em PDF**: nenhum ficheiro PDF ou link de download existe no repo.
10. **Outras redes sociais e contactos**: não existem X/Twitter, Instagram, Discord, telefone, morada física exata ou horário/disponibilidade (freelance, remoto, contrato).
11. **Certificações adicionais e proficiência linguística formal**: apenas o Nível 4 QNQ/QEQ é documentado (e o site é bilingue PT/EN).
12. **Política de privacidade / aviso RGPD e cookies**: inexistentes, apesar de o site legado definir cookies, consultar `ipinfo.io` e carregar Cloudflare Turnstile.
13. **Confirmação do email preferencial**: `geral@josefernandes.dev` (visível no footer), `contacto@josefernandes.dev` (remetente SMTP) e `zepedrofernandessampaio@gmail.com` (`mailto:` e destinatário SMTP) coexistem — deve confirmar-se qual expor publicamente.
