# Plano de Remoção — Foco exclusivo no blog

Status: **concluído (executado e verificado em 2026-12-15)**
Data: 2026-12-15

> **Nota posterior (2026-12-15):** a operação reincorporou uma camada comercial com 3 serviços em `/servicos/` (Criação de sites, CRM e sistemas, Automação com IA) e uma seção compacta na home, conforme `docs/PLANO-SERVICOS.md`. As demais áreas removidas nesta limpeza (central de ferramentas, novidades, empresas parceiras, anuncie/banners, APIs) continuam fora do escopo.

Este plano substitui o escopo híbrido (portal + ferramentas + soluções + publicidade) das etapas anteriores. O Treezy passa a ser um **blog editorial independente**, estático, com conteúdo em Markdown no GitHub e deploy automático na Vercel.

Regra desta etapa: apenas **remover** o que não pertence ao blog, **enxugar** o que ficou dependente dessas áreas e **reescrever os textos institucionais** para descrever a operação somente-blog. O redesenho visual fino e a produção dos artigos reais ficam para as etapas seguintes.

---

## 1. Diagnóstico (antes da limpeza)

| Bloco | Páginas no build | Situação |
| :--- | :---: | :--- |
| Central de Ferramentas | 40 | 30 ferramentas ativas + 1 "em breve" + hub + 8 grupos |
| Soluções | 6 | Hub + 5 serviços com textos comerciais |
| Anuncie | 1 | Preços e formatos ainda como `[PREÇO]` |
| Novidades | 1 | Só rascunho de exemplo |
| Empresas parceiras | 1 | Só rascunho de exemplo |
| Blog | 13 | 6 artigos de exemplo + 1 rascunho + 6 categorias + índice |
| Institucional / autores / busca / home | 10 | Home, 404, busca, sobre, contato, 3 políticas, política editorial, autores |

Total: **72 páginas**, 65 indexadas no Pagefind, `vercel.json` com 66 redirects e 18 rewrites.

Legado do domínio antigo (auditoria em `_referencia/TREEZY_DOCUMENTO_MESTRE_AUDITORIA.txt`):
o blog antigo era vazio; o que tem valor real é a home antiga, o feed e o blog (301), além dos slugs de ferramentas antigas como referência de pautas futuras.

---

## 2. O que será removido

### 2.1 Central de Ferramentas (40 páginas)
- Rotas: `/ferramentas/`, 8 páginas de grupo e 31 páginas de ferramenta (30 ativas + `encurtador-de-links` em "em breve").
- Código: `src/components/tools/**`, `src/components/CardFerramenta.astro`, `src/scripts/tools/utils.ts`.
- Conteúdo: `src/content/ferramentas/*.md` (31 arquivos).
- Dados: `src/data/categorias-ferramentas.json`, `src/data/ferramentas-legado.json`.
- Endpoints: `api/meu-ip.js`, `api/ssl-check.js`, `api/whois-lookup.js` (mantém `api/gone.js`).
- `astro.config.mjs`: `devApiPlugin`, imports dos handlers, filtro de sitemap por grupo de ferramenta.
- `src/content.config.ts`: coleção `ferramentas`, enum de grupo e enum `componente`.
- `src/lib/conteudo.ts`: `getActiveTools`, `getToolGroupBySlug` e import de `categorias-ferramentas.json`.
- `src/lib/seo.ts`: `buildToolJsonLd`.
- `package.json` / lockfile: dependência `qrcode`.
- CSS: blocos `.tool-*`, `.dns-*`, `.ssl-*`, `.whois-*`, `.txt-*`, `.faq-*`, `.grid-cards--tools`, `.tool-icon-box`.
- Legado: saem os 6 redirects 301 de `/en/tools` e `/en/tools/{slug}`; `/en/tools`, `/en/tools/` e `/en/tools/:path*` passam a responder **410** via `/api/gone`.

### 2.2 Soluções (6 páginas)
- Rotas: `/solucoes/` e os 5 serviços; `src/content/solucoes/*.md`.
- `src/components/CtaSolucao.astro`; CTA no fim dos artigos; seção "Soluções Treezy" da home; item do menu; botão "Soluções →" do cabeçalho; `solucaoRelacionada` nos artigos e no schema; `buildServiceJsonLd`.

### 2.3 Novidades (1 página + rascunho)
- Rotas: `/novidades/` e `/novidades/{slug}/`; coleção `novidades`; rascunho `novidade-exemplo-ia.md` e imagem; seção da home; item de menu/rodapé; entrada no RSS; `getPublishedNovidades`.

### 2.4 Empresas parceiras (1 página + rascunho)
- Rotas: `/empresas-parceiras/` e perfil; coleção `parceiros`; rascunho `empresa-exemplo.md` e imagem; bloco "Empresas patrocinadas da semana" na sidebar do blog; item de menu/rodapé; `getPublishedParceiros`.

### 2.5 Anuncie e publicidade
- Rota `/anuncie/` (preços e formatos placeholder).
- `src/components/Banner.astro`, coleção `campanhas` + rascunho `banner-home-exemplo.md` e imagem, `getActiveCampanhas`.
- Banners 300×250 na home, no blog, nas categorias e nos artigos; seção "Espaço patrocinado" da home.
- CSS `.ad-*` e `.hero-showcase*`/`.hero-dock*`/`.s--hero-mag` (hero atual com `public/img/hero-portal.webp`).

### 2.6 Conteúdo de exemplo e rascunhos
- Removidos: rascunho `src/content/blog/guia-exemplo-seo-tecnico.md` + capa; imagens de exemplo `public/img/parceiros/`, `public/img/novidades/`, `public/img/campanhas/`, `public/img/hero-portal.webp`.
- Mantidos por decisão: os **6 artigos publicados de exemplo** em `src/content/blog/` e suas 6 capas em `public/img/blog/` seguem no ar como conteúdo inicial do blog até a etapa de produção editorial substituí-los por artigos reais. O frontmatter deles foi limpo de `ferramentaRelacionada`/`solucaoRelacionada` (nenhum campo ou link aponta para áreas removidas).

### 2.7 Templates e documentação
- `_templates/`: remover `campanha.md`, `ferramenta.md`, `novidade.md`, `parceiro.md`, `solucao.md`; atualizar `artigo.md` (sem `ferramentaRelacionada`/`solucaoRelacionada`).
- Atualizar: `README.md`, `docs/MAPA-DE-PAGINAS.md`, `docs/GUIA-DE-CONTEUDO.md`, `docs/GUIA-DE-DEPLOY.md`, `docs/PLANO-IMPLEMENTACAO.md`, `DESIGN.md`.
- Remover referências a novidades/parceiros nos templates do GitHub (`.github/pull_request_template.md`).

### 2.8 Textos institucionais (reescrita, não é remoção de página)
- `sobre.md`, `contato.md`, `privacidade.md`, `termos-de-uso.md`, `politica-de-cookies.md`, `politica-editorial.md`.
- `contato.astro` (sem comercial/WhatsApp), `busca.astro`, `404.astro`, `politica-de-cookies.astro`.
- Deixam de citar ferramentas, APIs, soluções, parceiros e anúncios.

---

## 3. O que fica (núcleo do blog)

- **Home** limpa: hero editorial (sem foto de "portal"), matéria em destaque, últimos artigos + sidebar (Redação Treezy, categorias), grade "Explore por categoria".
- **Blog**: `/blog/`, paginação, 6 categorias (indexam só quando têm artigo publicado), artigos com sumário, autor, fontes e relacionados.
- **Busca** (`/busca/` com Pagefind), **RSS** (só blog), **404**, sitemap e robots.
- **Institucional**: Sobre, Contato, Autores, Política editorial, Privacidade, Termos de uso, Política de cookies.
- **CookieBanner** (LGPD) — mantido, inclusive para GA/AdSense futuros.
- **Motor de redirects/410** simplificado (`scripts/lib/legado.mjs`, `scripts/sync-redirects.mjs`, `api/gone.js`, `devLegadoPlugin`).
- **Redirects 301**: `/en` e `/en/` → `/`; `/en/blog` e `/en/blog/` → `/blog/`; `/en/blog/feed` e `/en/blog/feed/` → `/rss.xml` (6).
- **410** (21 rewrites para `/api/gone`): `/en/directory` (+ subcaminhos), `/en/affiliate` (+ subcaminhos), `/en/login`, `/en/register`, `/en/lost-password`, `/en/api-documentation`, `/en/pages` (cada um com e sem barra final), `/en/tools` (+ subcaminhos) e `/franziska2` (com e sem barra). Subrotas que nunca existiram no domínio antigo (ex.: `/en/pages/sobre`) respondem 404 natural.
- **Menu**: Início · Blog · Sobre · Contato + busca.
- **Rodapé**: Explorar (Blog, Autores, Feed RSS), Institucional (Sobre, Contato, Política editorial), Legal (Privacidade, Termos de uso, Política de cookies, Configurar privacidade e cookies).

### Destino das rotas removidas do site novo
- `/ferramentas/*`, `/solucoes/*`, `/novidades/*`, `/empresas-parceiras/*`, `/anuncie/` e `/api/*` removidos: **404 natural** (nunca chegaram a ser publicados no domínio, não têm link externo nem indexação).
- `/en/tools*` (legado real): **410**.
- `/api/gone` é a função serverless da Vercel usada pelos rewrites; no `astro dev` as rotas legadas chamam o mesmo handler direto pelo `devLegadoPlugin` (por isso `/api/gone` isolado responde 404 apenas em desenvolvimento).

---

## 4. Ordem de execução

1. Remover páginas, componentes, conteúdo, dados, endpoints, scripts e imagens das seções eliminadas.
2. Atualizar `package.json` (remover `qrcode`) e o lockfile (`npm install`).
3. Enxugar `src/content.config.ts`, `src/lib/conteudo.ts`, `src/lib/seo.ts`, `astro.config.mjs`.
4. Atualizar `scripts/lib/legado.mjs`, `src/data/redirects.json`, `src/data/removidos.json`, `scripts/validate-content.mjs` e regenerar `vercel.json` (`npm run sync:redirects`).
5. Reescrever `src/data/site.json`, `src/data/navegacao.json`, `Header.astro`, `Footer.astro`.
6. Reescrever `index.astro`, `blog/index.astro`, `blog/[slug].astro`, `blog/pagina/[pagina].astro`, `layouts/Artigo.astro`, `busca.astro`, `404.astro`, `rss.xml.ts`.
7. Atualizar textos institucionais e páginas legais; `contato.astro` e `politica-de-cookies.astro`.
8. Limpar CSS (`src/styles/global.css`), templates, docs e GitHub.
9. Validar: `npm run sync:redirects`, `npm run validate`, `npm run build`; conferir `dist`, sitemap, Pagefind e `vercel.json`; testar 301/410/200 com `astro dev`.

## 5. Critérios de aceite

- `npm run validate` sem erros e `npm run build` concluindo com Pagefind.
- `vercel.json` sincronizado: **6 redirects** e **21 rewrites**.
- Nenhuma referência pendente a ferramentas/soluções/novidades/parceiros/anúncios no conteúdo ou páginas geradas.
- `/en` → 301 `/`; `/en/blog` → 301 `/blog/`; `/en/blog/feed` → 301 `/rss.xml`; `/en/tools` e `/en/tools/dns-lookup` → 410; rotas removidas → 404; home, blog, sobre e contato → 200.
- Sitemap contém apenas home, blog, categorias com artigo, autores, institucional e políticas.

## 6. Impacto verificado

- **Páginas:** de 72 para **24** (home, blog, 6 categorias, 6 artigos, autores, perfil do autor, sobre, contato, política editorial, privacidade, termos de uso, política de cookies, busca, 404) — **22 indexadas no Pagefind** e 22 URLs no sitemap (fora `/busca/`, `/404` e `/rss.xml`). O total cresce conforme os artigos reais forem publicados.
- **Redirects:** 66 → **6**; **rewrites:** 18 → **21**.
- **Dependências:** `qrcode` removido do `package.json` e do lockfile (32 pacotes a menos).
- **Peso:** saem ~314 KB de conteúdo/código de ferramentas, 3 endpoints serverless, os dados de ferramentas e o CSS correspondente.

## 7. Resultado verificado (2026-12-15)

- `npm run sync:redirects`: `vercel.json` com 6 redirects e 21 rewrites; `npm run check:redirects` em sincronia.
- `npm run validate`: 13 arquivos verificados (6 artigos, 1 autor, 6 páginas), sem erros nem avisos.
- `npm run build`: 24 páginas geradas; Pagefind indexou 22 páginas (1050 palavras); `dist/sitemap-0.xml` com 22 URLs; `dist/rss.xml` com 6 itens.
- `astro dev --port 4325` (script `probe-limpeza.mjs`, **80 asserções aprovadas, 0 falhas**):
  - **301:** `/en` e `/en/` → `/`; `/en/blog` e `/en/blog/` → `/blog/`; `/en/blog/feed` e `/en/blog/feed/` → `/rss.xml`.
  - **410** com HTML "Esta página foi removida": `/en/tools`, `/en/tools/`, `/en/tools/dns-lookup`, `/en/tools/qualquer/coisa`, `/en/directory/perfil-123`, `/en/affiliate/abc`, `/en/login`, `/en/register/`, `/en/lost-password`, `/en/api-documentation`, `/en/pages/`, `/franziska2/`.
  - **404 natural:** `/enxame`, `/ferramentas/`, `/ferramentas/dns-lookup/`, `/solucoes/`, `/novidades/`, `/empresas-parceiras/`, `/anuncie/`, `/api/meu-ip`, `/api/ssl-check`, `/api/whois-lookup`, `/blog/guia-exemplo-seo-tecnico/`, `/blog/pagina/2/`, `/en/pages/sobre`, `/en/toolsx`.
  - **200:** home, blog, 6 artigos, 6 categorias, autores, perfil do autor, 6 páginas institucionais/legais, busca, RSS e capas.
  - **HTML:** home sem links para áreas removidas e sem CTA "Soluções"; artigo com `BlogPosting` e sem bloco de ferramenta/solução; contato sem WhatsApp/comercial; privacidade sem "ferramentas online".
