# Mapa de Páginas - Treezy

Todas as rotas utilizam barra final (`trailingSlash: 'always'`) e domínio canônico `https://treezy.com.br`. A copy foi reescrita com base em intenção de busca (ver `docs/SEO-GEO-COPY.md`).

| Rota | Origem / Coleção | Indexação | Dados estruturados | Observação |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Indexável | `Organization` (com `hasOfferCatalog`), `WebSite` | Hero editorial, artigos em destaque, últimos artigos, seção compacta de serviços e categorias |
| `/servicos/` | `src/pages/servicos/index.astro` | Indexável | `BreadcrumbList`, `CollectionPage` | Hub dos Serviços Treezy (Sites, CRM e automação com IA) + processo + contato por WhatsApp |
| `/servicos/{slug}/` | `src/pages/servicos/[slug].astro` | Indexável | `BreadcrumbList`, `Service` | Páginas de Criação de sites, CRM e sistemas e Automação com IA (escopo, etapas, FAQ e conteúdos relacionados); sem AdSlot |
| `/blog/` | `src/pages/blog/index.astro` | Indexável | `BreadcrumbList`, `CollectionPage` | Listagem paginada + sidebar com busca e categorias |
| `/blog/pagina/{n}/` | `src/pages/blog/pagina/[pagina].astro` | Indexável | `BreadcrumbList` | Páginas adicionais do blog (surge quando houver mais de 6 artigos) |
| `/blog/{categoria}/` | `src/pages/blog/[slug].astro` | Condicional | `BreadcrumbList`, `CollectionPage` | `noindex` e fora do sitemap se a categoria estiver vazia |
| `/blog/{slug}/` | `src/pages/blog/[slug].astro` | Indexável | `BreadcrumbList`, `BlogPosting` | Artigo com sumário, autor, fontes, data de atualização e relacionados |
| `/autores/` | `src/pages/autores/index.astro` | Indexável | `BreadcrumbList`, `CollectionPage` | Lista de autores |
| `/autores/{slug}/` | `src/pages/autores/[slug].astro` | Indexável | `BreadcrumbList`, `ProfilePage` | Perfil e artigos do autor |
| `/sobre/` | `src/pages/sobre.astro` | Indexável | `AboutPage` | Apresentação, método de produção e identificação |
| `/contato/` | `src/pages/contato.astro` | Indexável | `ContactPage` | Canais diretos (sem formulário) |
| `/politica-editorial/` | `src/pages/politica-editorial.astro` | Indexável | `WebPage` | Critérios editoriais, uso de IA, correções e publicidade |
| `/privacidade/` | `src/pages/privacidade.astro` | Indexável | `WebPage` | Política LGPD e Consent Mode |
| `/termos-de-uso/` | `src/pages/termos-de-uso.astro` | Indexável | `WebPage` | Condições de uso do blog |
| `/politica-de-cookies/` | `src/pages/politica-de-cookies.astro` | Indexável | `WebPage` | Central de preferências de consentimento |
| `/busca/` | `src/pages/busca.astro` | `noindex` | `BreadcrumbList` | Busca estática via Pagefind |
| `/404/` | `src/pages/404.astro` | `noindex` | — | Página de erro personalizada |
| `/rss.xml` | `src/pages/rss.xml.ts` | Feed | — | Artigos publicados (título, resumo, data, tags) |
| `/ads.txt` | `src/pages/ads.txt.ts` | Texto | — | Linha do Google AdSense gerada a partir de `PUBLIC_ADSENSE_CLIENT` (comentário inerte sem a variável) |
| `/sitemap-index.xml` | `@astrojs/sitemap` | XML | — | Exclui `/busca/`, `/404` e categorias vazias |
| `/llms.txt` | `public/llms.txt` | Texto | — | Mapa do site para sistemas de IA (opcional; Google Search não usa como sinal de ranking) |
| `/robots.txt` | `public/robots.txt` | Texto | — | Libera rastreamento, bloqueia `/busca/` e `/api/`, declara o sitemap |
| `/api/gone` | `api/gone.js` | API 410 | — | Destino dos rewrites das rotas antigas removidas |

## Variáveis de ambiente e anúncios

- `PUBLIC_ADSENSE_CLIENT` ativa a meta `google-adsense-account`, o script `adsbygoogle.js` e a linha do `/ads.txt`.
- `PUBLIC_ADSENSE_SLOT_ARTIGO` e `PUBLIC_ADSENSE_SLOT_LISTAGEM` ativam os blocos `AdSlot` (no fim dos artigos e nas listagens).
- Os anúncios só são solicitados após o visitante autorizar "Publicidade" na central de cookies (`html.ads-enabled` + Consent Mode v2).
- O hub e as páginas de `/servicos/` não exibem `AdSlot`; o CTA comercial é o WhatsApp configurado em `src/data/site.json` (`contato.whatsappNumero` / `whatsappExibicao`).

## Rotas legadas (ver `vercel.json`)

- **301:** `/en`, `/en/` → `/`; `/en/blog`, `/en/blog/` → `/blog/`; `/en/blog/feed`, `/en/blog/feed/` → `/rss.xml` (6 regras).
- **410:** `/en/directory` (+ subcaminhos), `/en/affiliate` (+ subcaminhos), `/en/login`, `/en/register`, `/en/lost-password`, `/en/api-documentation`, `/en/pages` (com e sem barra), `/en/tools` (+ subcaminhos) e `/franziska2` (com e sem barra) — 21 rewrites para `/api/gone`.
- **404 natural:** rotas que existiram apenas em etapas locais e nunca foram publicadas no domínio (`/ferramentas/*`, `/solucoes/*`, `/novidades/*`, `/empresas-parceiras/*`, `/anuncie/`, endpoints `/api/meu-ip`, `/api/ssl-check`, `/api/whois-lookup`).
