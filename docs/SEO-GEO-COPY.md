# SEO, GEO e Copy — Treezy (2026-12-15)

Este documento registra a pesquisa de intenção de busca, o mapa de palavras-chave e as decisões de copy, SEO técnico, GEO (Generative Engine Optimization) e Google AdSense aplicadas ao blog. Todas as URLs e páginas existentes foram preservadas.

> **Nota de atualização (17/12/2026):** este é um registro histórico da coleta de 15/12/2026. As URLs de artigos antigos citadas nas seções 2 e 3 foram substituídas pelos 7 artigos publicados em 17/12/2026 (mapa atual em `public/llms.txt` e `docs/MAPA-DE-PAGINAS.md`); os termos de busca continuam válidos como referência de intenção. O mapa atual de SEO/GEO dos artigos está no próprio conteúdo e nas `fontes` de cada post.

## 1. Método e limites dos dados de volume

- **Data da coleta:** 15/12/2026. **Mercado:** Brasil, idioma `pt-BR`.
- **Autocomplete real do Google** (`suggestqueries.google.com/complete/search`, `hl=pt-BR`, `gl=br`): usado para descobrir consultas reais e intenção. As sugestões observadas estão citadas na tabela da seção 2.
- **Verificação de SERP via WebSearch:** usada para confirmar o tipo de página que ranqueia em cada tema (guias, tutoriais e ferramentas) e as intenções predominantes.
- **Volumes mensais de busca: `n/d` (não disponível).** Nenhuma ferramenta paga de palavras-chave estava acessível nesta sessão: não há credenciais DataForSEO/Semrush/Ahrefs/Google Ads configuradas; Keyword Surfer, Ubersuggest e o scraper Semrush responderam com timeout ou exigiram chave/token. Seguindo a regra de não inventar números, a coluna de volume fica como `n/d`. Com uma chave de ferramenta (DataForSEO, Semrush, Google Ads Keyword Planner), os volumes podem ser preenchidos nesta tabela sem alterar as URLs.
- **Priorização sem volume:** feita por (1) intenção e adequação ao conteúdo, (2) presença e tipo de sugestões no autocomplete, (3) concorrência observada na SERP (documentações oficiais e grandes portais x conteúdo de nicho).

## 2. Mapa de palavras-chave e intenção

| Palavra-chave / consulta | Intenção | Evidência observada (autocomplete BR ou SERP) | Volume/mês (BR) | URL alvo |
| --- | --- | --- | :---: | --- |
| treezy / blog treezy | Navegacional (marca) | Domínio próprio; sem volume medido | n/d | `/` |
| guias de seo e marketing digital | Informacional | Tema central do blog; consulta ampla de portfólio | n/d | `/` |
| blog de seo, marketing digital e tecnologia | Informacional | Consulta de portfólio para a listagem | n/d | `/blog/` |
| seo e marketing digital | Informacional | Categoria temática; SERP com guias e agências | n/d | `/blog/seo-marketing-digital/` |
| checklist seo | Informacional | Autocomplete: `checklist seo`, `seo checklist on page`, `checklist seo 2026`, `checklist seo onpage`, `checklist seo website`, `seo checklist 2025` | n/d | `/blog/checklist-seo-tecnico-publicacao/` |
| checklist seo técnico / seo técnico | Informacional | Tema principal do guia; SERP com guias de agências e ferramentas | n/d | `/blog/checklist-seo-tecnico-publicacao/` |
| seo para site novo | Informacional | Consulta de dúvida ("antes de publicar"); variação natural do título | n/d | `/blog/checklist-seo-tecnico-publicacao/` |
| como fazer seo | Informacional | Autocomplete: `como fazer seo no google`, `como fazer seo para site`, `como fazer seo para ia`, `como fazer seo local` | n/d | `/blog/checklist-seo-tecnico-publicacao/` + `/blog/seo-marketing-digital/` |
| auditoria seo | Informacional / comercial | Autocomplete: `auditoria seo completa`, `auditoria seo profissional`, `auditoria seo online gratis` | n/d | `/blog/checklist-seo-tecnico-publicacao/` |
| parâmetros utm | Informacional | Autocomplete: `parametros utm`, `parametros utm google analytics`, `parametros utm google ads`, `parametros utm meta ads` | n/d | `/blog/como-padronizar-parametros-utm/` |
| utm source / utm_source | Informacional | Autocomplete: `utm source significado`, `utm_source google`, `utm source medium campaign`, `utm_source facebook` | n/d | `/blog/como-padronizar-parametros-utm/` |
| como criar utm / link utm | Tutorial | Autocomplete: `como criar utm`, `como criar link utm`, `link utm`, `link utm google analytics` | n/d | `/blog/como-padronizar-parametros-utm/` |
| links e redes sociais | Informacional | Categoria temática; rastreamento de links e campanhas | n/d | `/blog/links-redes-sociais/` |
| core web vitals | Informacional | Autocomplete: `core web vitals test`, `core web vitals check`, `core web vitals in seo`, `core web vitals 2025`; SERP com web.dev e guias | n/d | `/blog/imagens-webp-e-core-web-vitals/` |
| imagem webp / webp | Transacional / informacional | Autocomplete: `imagem webp para jpg`, `imagem webp converter`, `webp para jpg`; intenção mista (converter x entender) | n/d | `/blog/imagens-webp-e-core-web-vitals/` |
| lcp cls / lcp cls inp | Informacional | Autocomplete: `lcp cls inp`, `lcp cls ttfb`, `lcp cls inp ttfb` | n/d | `/blog/imagens-webp-e-core-web-vitals/` |
| otimizar imagens para site | Informacional | Autocomplete: `otimizar imagens para site` | n/d | `/blog/imagens-webp-e-core-web-vitals/` |
| tecnologia e desenvolvimento web | Informacional | Categoria temática; DNS, hospedagem, performance | n/d | `/blog/tecnologia-desenvolvimento/` |
| senha segura | Informacional / comercial | Autocomplete: `senha segura gerador`, `senha segura cofre de senha`, `senha segura empresa`, `senha segura login` | n/d | `/blog/boas-praticas-para-senhas-e-acessos/` |
| como criar senha forte | Informacional | Autocomplete: `como criar senha forte`, `para email`, `para aplicativo`, `com 12 caracteres` | n/d | `/blog/boas-praticas-para-senhas-e-acessos/` |
| boas práticas senhas | Informacional | Autocomplete: `boas práticas senhas seguras autenticação em dois fatores backups`, `boas práticas para senhas e informações sensíveis` | n/d | `/blog/boas-praticas-para-senhas-e-acessos/` |
| gerenciador de senhas | Navegacional / informacional | Autocomplete: `gerenciador de senhas google`, `gerenciador de senhas salvas`, `gerenciador de senhas no celular` | n/d | `/blog/boas-praticas-para-senhas-e-acessos/` |
| produtividade digital | Informacional | Categoria temática; rotinas e acessos | n/d | `/blog/produtividade-digital/` |
| automação com ia | Informacional / comercial | Autocomplete: `automação com ia`, `automação com ia para empresas`, `automação com ia para whatsapp`, `automação com ia n8n` | n/d | `/blog/automacao-e-ia-com-supervisao-humana/` |
| inteligência artificial para empresas | Informacional | Autocomplete: `inteligência artificial para empresas`, `inteligência artificial nas empresas quais são os desafios`, `inteligencia artificial para empresas de serviços` | n/d | `/blog/automacao-e-ia-com-supervisao-humana/` |
| automação de processos com ia | Informacional | Autocomplete: `automação de processos com ia`, `automação de processos administrativos`, `automação de processos rpa` | n/d | `/blog/automacao-e-ia-com-supervisao-humana/` |
| ia no atendimento ao cliente | Informacional | Autocomplete: `ia no atendimento ao cliente`, `ia no atendimento whatsapp` | n/d | `/blog/automacao-e-ia-com-supervisao-humana/` |
| kpis marketing digital | Informacional | Autocomplete: `kpis marketing digital`, `principais kpis do marketing digital`, `tipos de kpis marketing digital`, `lista de kpis marketing digital` | n/d | `/blog/metricas-essenciais-para-negocios-digitais/` |
| métricas de marketing digital | Informacional | Autocomplete: `métricas de marketing digital`, `métricas de marketing exemplos`, `principais metricas de marketing` | n/d | `/blog/metricas-essenciais-para-negocios-digitais/` |
| indicadores de desempenho (kpis) | Informacional | Autocomplete: `indicadores de desempenho (kpis)`, `indicadores de desempenho exemplos` | n/d | `/blog/metricas-essenciais-para-negocios-digitais/` |
| métricas negócios digitais | Informacional | Autocomplete vazio na consulta exata; tema mantido no slug e no H1 por descritividade | n/d | `/blog/metricas-essenciais-para-negocios-digitais/` |
| negócios digitais | Informacional | Categoria temática; gestão e operação | n/d | `/blog/negocios-digitais/` |
| sobre treezy / contato treezy | Navegacional (marca) | Páginas institucionais; foco em E-E-A-T e conversão de confiança | n/d | `/sobre/`, `/contato/`, `/autores/` |
| política editorial / privacidade / cookies / termos | Informacional / legal | Páginas obrigatórias de confiança; intenção de leitura e conformidade | n/d | páginas institucionais |

## 3. Copy página por página

| Página | Title (aba/busca) | H1 | Intenção principal |
| --- | --- | --- | --- |
| `/` | Treezy — Guias de SEO, Marketing Digital e Serviços | Tecnologia, marketing e negócios digitais em um só lugar | Marca + portfólio temático (hero showcase com foto e dock de destaques) |
| `/blog/` | Blog de SEO, Marketing Digital e Tecnologia — Treezy | Blog de SEO, marketing digital e tecnologia | Listagem de artigos |
| `/blog/checklist-seo-tecnico-publicacao/` | Checklist de SEO técnico antes de publicar um site — Treezy | Checklist de SEO técnico antes de publicar um site novo | Checklist SEO / SEO técnico |
| `/blog/como-padronizar-parametros-utm/` | Parâmetros UTM: o que são e como padronizar — Treezy | Parâmetros UTM: o que são e como padronizar seus links | O que é UTM / como padronizar |
| `/blog/imagens-webp-e-core-web-vitals/` | WebP e Core Web Vitals: imagens, LCP e CLS — Treezy | Imagens WebP e Core Web Vitals: o que impacta o carregamento | Core Web Vitals / WebP |
| `/blog/boas-praticas-para-senhas-e-acessos/` | Senhas seguras: boas práticas para criar e guardar — Treezy | Senhas seguras: boas práticas para criar e guardar em equipes | Senha segura / 2FA |
| `/blog/automacao-e-ia-com-supervisao-humana/` | Automação com IA: onde manter supervisão humana — Treezy | Automação com IA em processos internos: onde manter supervisão humana | Automação com IA em empresas |
| `/blog/metricas-essenciais-para-negocios-digitais/` | Métricas e KPIs de marketing digital: o que acompanhar — Treezy | Métricas e KPIs para negócios digitais: o que acompanhar | KPIs / métricas de marketing |
| `/blog/seo-marketing-digital/` | SEO e Marketing Digital: guias práticos — Treezy | SEO e Marketing Digital | Categoria |
| `/blog/links-redes-sociais/` | Links e Redes Sociais: UTM, link na bio e QR Code — Treezy | Links e Redes Sociais | Categoria |
| `/blog/tecnologia-desenvolvimento/` | Tecnologia e Desenvolvimento: web, DNS e performance — Treezy | Tecnologia e Desenvolvimento | Categoria |
| `/blog/produtividade-digital/` | Produtividade Digital: senhas, organização e foco — Treezy | Produtividade Digital | Categoria |
| `/blog/inteligencia-artificial/` | Inteligência Artificial: automação com IA na prática — Treezy | Inteligência Artificial | Categoria |
| `/blog/negocios-digitais/` | Negócios Digitais: métricas, KPIs e gestão — Treezy | Negócios Digitais | Categoria |
| `/sobre/` | Sobre o Treezy: quem faz e como produzimos conteúdo | Sobre o Treezy | E-E-A-T / marca |
| `/contato/` | Contato — Treezy | Contato | Confiança / suporte |
| `/autores/` | Autores do Treezy — quem escreve e revisa o conteúdo | Autores e equipe editorial | E-E-A-T |
| `/autores/redacao-treezy/` | Redação Treezy — Autores Treezy | Redação Treezy | E-E-A-T |
| `/politica-editorial/` | Política editorial — Treezy | Política editorial | Transparência (inclui uso de IA) |
| `/privacidade/` | Política de privacidade — Treezy | Política de privacidade | LGPD / consentimento |
| `/termos-de-uso/` | Termos de uso — Treezy | Termos de uso | Legal |
| `/politica-de-cookies/` | Política de cookies — Treezy | Política de cookies | Consentimento / cookies |
| `/busca/` | Busca no Treezy — encontre artigos e guias | Buscar no blog Treezy | Busca interna (noindex) |
| `/404/` | Página não encontrada (404) — Treezy | Página não encontrada | Recuperação de navegação (noindex) |

Todas as meta descriptions foram reescritas com a palavra-chave principal, proposta de valor e limite de até 160 caracteres (auditado no HTML gerado). Todas as páginas têm um único `<h1>`.

### Mudanças de copy por arquivo

- **Home (`src/pages/index.astro`)**: hero showcase restaurado da referência (foto `hero-portal.webp` sem overlay; cards de texto e dock de 2 destaques em vidro líquido estilo Apple, com botões "Ler o blog" e "Ver serviços"), seções "Artigos em destaque", "Últimos artigos do blog", faixa compacta "Serviços Treezy", "Categorias do blog" e sidebar da Redação.
- **Blog (`src/pages/blog/index.astro`)**: H1 com palavras-chave, introdução com proposta editorial, sidebar com categorias e "Sobre o Treezy".
- **Categorias (`src/pages/blog/[slug].astro` + `src/data/categorias-blog.json`)**: `seoTitle`, `descricao` (meta) e `intro` (resposta direta) próprios para cada uma das 6 categorias.
- **Artigos (6 arquivos em `src/content/blog/`)**: títulos/H1 e resumos reescritos; abertura com resposta direta em 40–70 palavras; H2/H3 em formato de pergunta; tabelas comparativas; checklists; dados oficiais com fontes; links internos contextuais; `seoTitle`, `dataAtualizacao` e tags atualizadas.
- **Institucionais (`src/content/paginas/*.md`, `sobre.astro`, `contato.astro`, `politica-de-cookies.astro`, `privacidade.astro`, `termos-de-uso.astro`, `politica-editorial.astro`)**: textos reescritos para blog-only, com `seoTitle`, definição na primeira frase, seções em pergunta, transparência sobre IA e Consent Mode; a Política de cookies passou a citar a chave correta `treezy_privacy_consent_v3`.
- **Autor (`redacao-treezy.md`, `autores/index.astro`, `autores/[slug].astro`)**: bio, processo de trabalho, compromissos e seção de artigos.
- **Busca, 404, RSS, Header, Footer, CookieBanner, `site.json`**: textos, placeholders, títulos e descrições alinhados ao posicionamento e às palavras-chave.

## 4. SEO técnico e dados estruturados

- **`SEO.astro`**: título, description, canonical, robots (`index, follow, max-image-preview:large, max-snippet:-1` ou `noindex, follow`), Open Graph (inclui `og:image:width/height` para a imagem padrão 1200×630), Twitter Card, `article:section`, `article:tag`, `article:published_time` e `article:modified_time`.
- **JSON-LD**:
  - Home: `Organization` (com `publishingPrinciples`) e `WebSite` (com `SearchAction`).
  - Blog e categorias: `CollectionPage` + `ItemList` + `BreadcrumbList`.
  - Artigos: `BlogPosting` (autor, datas, imagem, editor, `articleSection`, `keywords`, `wordCount`, `isPartOf`) + `BreadcrumbList`.
  - Autor: `ProfilePage` + `Person` + `BreadcrumbList`.
  - Sobre/Contato: `AboutPage`/`ContactPage`; políticas: `WebPage` (com `dateModified`).
- **Sitemap**: apenas páginas indexáveis; `/busca/`, `/404` e categorias vazias ficam fora.
- **RSS**: somente artigos, agora com `<category>` das tags.
- **`robots.txt`**: libera rastreamento, bloqueia `/busca/` e `/api/`, declara o sitemap.
- **Validador (`scripts/validate-content.mjs`)**: avisos quando `seoTitle` > 65 caracteres, `resumo`/descrição de categoria > 160 caracteres, além das validações existentes de slugs, autores, tags, imagens, links internos e sincronia do `vercel.json`.

## 5. GEO (busca por IA)

- **Resposta direta**: cada artigo e página institucional começa com definição objetiva ("X é...") nas primeiras 40–70 palavras, formato que sistemas de IA conseguem citar sem contexto extra.
- **Estrutura extraível**: H2/H3 em pergunta, parágrafos curtos, listas, checklists e tabelas.
- **Dados verificáveis com fonte**: limites de Core Web Vitals, recomendações NIST/CISA, funções do NIST AI RMF, LGPD e documentação oficial do Google, com links em `fontes` e no corpo.
- **E-E-A-T**: autoria identificada (Redação Treezy e página de autor com `ProfilePage`), datas de publicação/atualização visíveis, `publishingPrinciples` no `Organization`, Política editorial com processo de produção e uso de IA.
- **`llms.txt`**: mapa curado em `public/llms.txt`. É um arquivo opcional para sistemas que queiram adotá-lo; o Google Search não o usa como sinal de ranking.
- **Rastreadores de IA**: `robots.txt` mantém `User-agent: *` com `Allow: /` (cobre Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot e PerplexityBot), bloqueando apenas busca e API.
- **Renderização**: todo o conteúdo é estático (SSR/SSG), visível no HTML inicial sem JavaScript.

## 6. Google AdSense, Consent Mode e privacidade

- **`src/pages/ads.txt.ts`**: gera `/ads.txt` no build; com `PUBLIC_ADSENSE_CLIENT` válido (`ca-pub-` + 16 dígitos), publica `google.com, pub-..., DIRECT, f08c47fec0942fa0`; sem a variável, publica apenas um comentário inerte (nunca um ID falso).
- **`SEO.astro`**: inclui `<meta name="google-adsense-account" content="ca-pub-...">` quando configurado.
- **`Base.astro`**: carrega `adsbygoogle.js` com `async` e `crossorigin="anonymous"` quando o cliente é válido; define Consent Mode v2 com `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` como `denied` por padrão; `ads_data_redaction` e `url_passthrough` ativos; função `treezyPushAds` só preenche blocos pendentes.
- **`CookieBanner.astro` e `politica-de-cookies.astro`**: gravam a escolha em `treezy_privacy_consent_v3`, atualizam `gtag('consent','update', ...)`, carregam o GA4 somente após consentimento de análise e só habilitam os anúncios (`html.ads-enabled`) após consentimento de publicidade.
- **`AdSlot.astro`**: renderiza `<ins class="adsbygoogle">` apenas quando cliente e slot numérico são válidos; usado no fim dos artigos (`PUBLIC_ADSENSE_SLOT_ARTIGO`) e nas listagens (`PUBLIC_ADSENSE_SLOT_LISTAGEM`). Sem IDs reais, nenhum espaço vazio aparece.
- **Documentação**: variáveis e passo a passo em `.env.example` e `docs/GUIA-DE-DEPLOY.md`.

## 7. Verificação executada

- `npm run validate`: 16 arquivos (6 artigos, 1 autor, 6 páginas e 3 serviços), sem erros nem avisos.
- `npm run build`: 28 páginas HTML, 26 indexadas no Pagefind, `/ads.txt` e `/llms.txt` presentes, sitemap com 26 URLs e RSS com 6 itens.
- Auditoria de HTML gerado: 28 páginas com um único `<h1>`, canonical presente, JSON-LD válido, descriptions ≤ 160 caracteres, titles ≤ 65 caracteres, nenhuma description duplicada e nenhum link interno quebrado.
- Serviços: `Service`/`CollectionPage` no JSON-LD, FAQ visível, CTA `wa.me/5521997751173`, sem `AdSlot`; probe de serviços no `astro dev` com 42 asserções aprovadas.
- Build com variáveis de teste (`PUBLIC_ADSENSE_CLIENT`, slots e `PUBLIC_GA_ID`): meta `google-adsense-account`, script do AdSense, `ads.txt` com a linha `google.com, pub-...`, blocos de anúncio nos artigos e nas listagens.
- Teste de consentimento em Edge headless (CDP): 20 asserções aprovadas — banner inicial, Consent Mode negado por padrão, GA não carregado antes do aceite, atualização para `granted` ao aceitar, `html.ads-enabled`, persistência em `localStorage` e revogação para "Apenas essenciais" com retorno para `denied`.
- Teste de rotas e copy no `astro dev` (`probe-limpeza.mjs`): **80 asserções aprovadas, 0 falhas** — 301/410/404/200 preservados, menu e rodapé corretos, artigos com `BlogPosting` e sem blocos removidos, contato sem WhatsApp/comercial e privacidade sem "ferramentas online".

## 8. Serviços Treezy — camada comercial (adicionada em 15/12/2026)

Depois da primeira rodada de copy, a operação reincorporou três serviços que serão vendidos. Para manter a home editorial e evitar canibalização, a camada comercial ficou separada do blog (detalhes em `docs/PLANO-SERVICOS.md`):

| Página | Palavra-chave principal | Secundárias (autocomplete BR) | Title | Schema |
| :--- | :--- | :--- | :--- | :--- |
| `/servicos/` | serviços digitais para empresas | serviços de tecnologia, criação de sites, CRM, automação | Serviços Treezy — Sites, CRM e Automação com IA | `CollectionPage` + `ItemList` |
| `/servicos/criacao-de-sites/` | criação de sites | criação de sites profissionais, criação de sites para empresas, criação de sites e landing pages, desenvolvimento de sites profissionais | Criação de Sites para Empresas e Negócios — Treezy | `Service` |
| `/servicos/crm-e-sistemas/` | CRM e sistemas sob medida | CRM para pequenas empresas, sistema CRM, CRM sob medida, sistema web sob medida, sistema de gestão para pequenas empresas | CRM e Sistemas Sob Medida para sua Empresa — Treezy | `Service` |
| `/servicos/automacao-com-ia/` | automação com IA para empresas | automação com IA, automação com IA para WhatsApp, automação de processos com IA, automação para pequenas empresas, agente de IA para WhatsApp, n8n | Automação com IA para Empresas: Processos e Atendimento — Treezy | `Service` |

- **Home**: a seção “Serviços Treezy” entra como 3ª seção (depois de “Últimos artigos”, antes de “Categorias do blog”), com 3 cards iguais e um link discreto; o H1 editorial e o destaque dos artigos foram preservados. O CTA secundário do hero passou a “Ver serviços”.
- **Menu e rodapé**: item “Serviços” no menu principal e na coluna Explorar do rodapé.
- **Links internos**: hub e serviços apontam para guias do blog; 4 artigos exibem card contextual “Serviço relacionado” via `servicoRelacionado` (checklist SEO e WebP → Criação de sites; Automação com IA → Automação com IA; Métricas → CRM e sistemas).
- **Organization**: `hasOfferCatalog` com as 3 frentes na home (sem preço). **GEO**: FAQ visível em `<details>` nas páginas de serviço, sem `FAQPage`.
- **Contato**: CTA por WhatsApp `(21) 99775-1173` (`5521997751173`, link `wa.me` com mensagem pronta) no bloco `#contato` do hub e dos serviços e na página `/contato/`.
- **Anúncios**: hub e serviços não exibem `AdSlot`; o blog continua com os blocos do AdSense.

## 9. Pendências para completar a otimização

1. **Volumes de busca reais**: informar credenciais de uma ferramenta de palavras-chave (DataForSEO, Semrush, Ahrefs ou Google Ads) para preencher a coluna `n/d` e priorizar pautas e serviços com dados de volume e dificuldade.
2. **AdSense real**: cadastrar `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_SLOT_ARTIGO` e `PUBLIC_ADSENSE_SLOT_LISTAGEM` na Vercel e concluir a análise do site no AdSense.
3. **Dados de produção**: `PUBLIC_GA_ID`, e-mails editorial/privacidade, razão social, CNPJ, DPO e endereço.
4. **Search Console**: enviar o sitemap, acompanhar indexação e Core Web Vitals de campo após o lançamento.
