# Treezy (`https://treezy.com.br`)

Blog editorial estático sobre SEO, marketing digital, inteligência artificial, produtividade e negócios digitais, construído com **Astro**, usando o próprio repositório Git como base de conteúdo (arquivos Markdown com schema validado), sem banco de dados e sem painel administrativo. Deploy automático na Vercel a cada push na branch `main`.

## Estrutura

1. **Blog** (`src/content/blog/`): artigos, tutoriais, guias, comparativos e análises, organizados em 6 categorias (`src/data/categorias-blog.json`).
2. **Serviços** (`src/content/servicos/` + `src/pages/servicos/`): hub `/servicos/` e páginas de Criação de sites, CRM e sistemas e Automação com IA, com escopo, etapas, FAQ, `Service` JSON-LD e CTA por WhatsApp.
3. **Autores** (`src/content/autores/`): perfis e autoria dos conteúdos.
4. **Páginas institucionais** (`src/content/paginas/`): sobre, contato, política editorial, privacidade, termos de uso e política de cookies.
5. **Legado** (`scripts/lib/legado.mjs`, `src/data/redirects.json`, `src/data/removidos.json`, `api/gone.js`): 301 da home/blog/feed antigos e 410 para rotas removidas do domínio antigo.
6. **SEO e GEO**: títulos e descriptions únicos, canonical, Open Graph/Twitter, JSON-LD (`Organization`, `WebSite`, `CollectionPage`, `BlogPosting`, `ProfilePage`, `AboutPage`, `ContactPage`, `WebPage`, `BreadcrumbList`), sitemap, RSS, `robots.txt`, `llms.txt` e conteúdo estático com respostas diretas e fontes oficiais.
7. **Google AdSense e privacidade**: `Consent Mode v2` (negado por padrão), banner/central de cookies, `/ads.txt` gerado no build, meta `google-adsense-account`, script do AdSense e blocos `AdSlot` exibidos somente após consentimento.

## Comandos principais

```bash
npm install
npm run dev              # Servidor de desenvolvimento (porta 3000; exibe itens com rascunho: true)
npm run validate         # Valida slugs, categorias, imagens, autores, links, meta lengths e sincronia do vercel.json
npm run sync:redirects   # Regenera redirects/rewrites do vercel.json a partir do legado
npm run build            # Executa sync + validate, gera dist/ estático e indexa a busca com Pagefind
npm run preview          # Preview local do build estático (porta 3000)
```

## Dependências utilizadas

`astro`, `@astrojs/sitemap`, `@astrojs/rss` e `pagefind` (busca estática).

## Variáveis de ambiente (opcionais)

- `PUBLIC_GA_ID`: ID do Google Analytics 4 (carregado só após consentimento de análise).
- `PUBLIC_ADSENSE_CLIENT`: `ca-pub-XXXXXXXXXXXXXXXX` (ativa meta, script, `/ads.txt` e espaços de anúncio).
- `PUBLIC_ADSENSE_SLOT_ARTIGO` e `PUBLIC_ADSENSE_SLOT_LISTAGEM`: IDs numéricos dos blocos de anúncio.

Detalhes em `.env.example` e `docs/GUIA-DE-DEPLOY.md`.

## Documentação adicional

- `docs/SEO-GEO-COPY.md`: pesquisa de intenção de busca, mapa de palavras-chave, decisões de copy e checklist de SEO/GEO/AdSense.
- `docs/PLANO-SERVICOS.md`: plano executado da camada comercial (Sites, CRM e sistemas, Automação com IA), home equilibrada e CTA por WhatsApp.
- `docs/GUIA-DE-CONTEUDO.md`: publicação, edição e remoção de conteúdo via Markdown.
- `docs/GUIA-DE-DEPLOY.md`: publicação na Vercel, AdSense, Consent Mode, variáveis de ambiente e deploy agendado.
- `docs/MAPA-DE-PAGINAS.md`: inventário de rotas, dados estruturados e política de indexação.
- `docs/PLANO-LIMPEZA-BLOG.md`: plano executado de remoção das áreas fora do escopo do blog.

---

## Dados legais e pendências de configuração

Os dados societários fictícios foram removidos das páginas institucionais em 17/12/2026. `sobre.md`, `privacidade.md` e `termos-de-uso.md` descrevem a operação editorial e usam os canais oficiais já confirmados:

- **Contato editorial e privacidade/LGPD (DPO):** `treezyblog@proton.me`
- **WhatsApp comercial:** `(21) 99775-1173` (`5521997751173`) em `src/data/site.json`
- **Redes sociais:** Instagram (`@treezyblog`) e Facebook (Treezy)

Se a operação passar a exibir razão social, CNPJ ou endereço comercial, atualize `sobre.md`, `privacidade.md` e `termos-de-uso.md`, revise a data de atualização e remova esta nota.

**Serviços opcionais** (Vercel, apenas quando desejar ativar): `PUBLIC_GA_ID`, `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_SLOT_ARTIGO`, `PUBLIC_ADSENSE_SLOT_LISTAGEM`. O script de CSP (`scripts/apply-csp.mjs`) só libera os hosts do Google Analytics e do AdSense quando as variáveis correspondentes estão configuradas no build.
