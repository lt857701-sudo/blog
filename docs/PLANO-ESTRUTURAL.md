# Plano Estrutural - Treezy

> **Nota (2026-12-15; atualizada em 2026-12-17):** documento histórico. O escopo híbrido (portal + ferramentas + publicidade) foi substituído pelo foco exclusivo no blog, com a camada de serviços em `/servicos/` — ver `docs/PLANO-LIMPEZA-BLOG.md` e `docs/PLANO-SERVICOS.md`. As fases de ferramentas, soluções e anúncios abaixo não serão executadas. Referências a Astro 5 e `api/meu-ip.js` são históricas: o projeto usa Astro 7 e a única função serverless atual é `api/gone.js`.

Documento vivo da reforma estrutural do portal. Atualizar o status de cada fase conforme for executado.

## Arquitetura escolhida (já em uso no projeto)

- **Astro 5** com `output: 'static'` e `trailingSlash: 'always'` — site 100% estático, sem banco de dados e sem CMS.
- **Conteúdo = arquivos Markdown** em `src/content/<coleção>/` com frontmatter validado por Zod (`src/content.config.ts`) e pelo script `scripts/validate-content.mjs` (`npm run validate`).
- **Publicação automática**: criar/editar `.md` → `git push` na `main` → Vercel integrada ao GitHub faz build (`npm run build`) e publica. Conteúdo agendado (`dataPublicacao` futura) entra com o rebuild diário via `.github/workflows/scheduled-build.yml` + Vercel Deploy Hook.
- **Única função de servidor**: `api/meu-ip.js` (Vercel Serverless, usada apenas pela ferramenta Meu IP).
- **Busca estática**: Pagefind, indexada no próprio build.

## Estrutura de pastas

```
/
├─ .github/workflows/        validate.yml (valida/builda) + scheduled-build.yml (rebuild diário)
├─ api/meu-ip.js             única função serverless
├─ docs/                     guias + este plano
├─ public/                   estáticos servidos na raiz (robots.txt, ads.txt, favicon, og, img/)
│  └─ img/{blog,novidades,ferramentas,autores,parceiros,campanhas}/
├─ scripts/validate-content.mjs
├─ src/
│  ├─ components/            SEO, Header, Footer, cards, Banner, CookieBanner, tools/
│  ├─ content/               blog, novidades, ferramentas, solucoes, parceiros, campanhas, autores, paginas
│  ├─ data/                  site.json, navegacao.json, categorias-*.json, tags.json, redirects.json
│  ├─ layouts/               Base, Pagina, Artigo
│  ├─ lib/                   conteudo.ts, seo.ts, slugs.ts
│  ├─ pages/                 rotas (ver docs/MAPA-DE-PAGINAS.md)
│  └─ styles/global.css
├─ _templates/               modelos de Markdown para cada coleção
└─ _referencia/              material de apoio (fora do Git)
```

## Fases

### Fase 1 — Fundação do repositório (CONCLUÍDA)
- [x] Projeto promovido de `extracted/blog-main/` para a raiz da pasta.
- [x] Materiais de referência movidos para `_referencia/` e adicionados ao `.gitignore`.
- [x] Removidos: `.agents/` (skills externas), `src/assets/` (imagens duplicadas e sem uso), `bun.lock`, `metadata.json`.
- [x] `package-lock.json` ressincronizado (`npm install`) — `npm ci` volta a funcionar no CI/Vercel.
- [x] `.gitignore` atualizado e repositório Git inicializado na branch `main`.
- [x] Build validado: 50 páginas, Pagefind indexando 42 páginas.

### Fase 2 — Configuração central e dados reais
- [ ] Ampliar `src/data/site.json`: marca, descrição, contatos (opcionais), redes sociais, dados legais, monetização (GA4/AdSense).
- [ ] Renderização condicional: nada de `[PLACEHOLDER]` visível no rodapé/contato/anuncie quando o dado não existir.
- [ ] `.env.example` definitivo: `PUBLIC_SITE_URL`, `PUBLIC_GA_ID`, `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_SLOT_*`, `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`.
- [ ] Preços dos pacotes em `/anuncie/` vindos de `site.json`.

### Fase 3 — SEO técnico completo
- [ ] `SEO.astro`: `robots` com `max-image-preview:large`, `theme-color`, `og:image:width/height/type`, `twitter:image:alt`, verification tags, vínculo `article:section/tag`, `author`.
- [ ] `lib/seo.ts`: Organization com `sameAs` e logo real; Article com `publisher.logo` + `isPartOf`; `Person` nas páginas de autor; `CollectionPage`/`ItemList` em listagens; `FAQPage` onde houver FAQ real; `WebPage` institucional.
- [x] Otimizar `og-default` para WebP 1200×630 (~47 KB) e gerar `logo-treezy.png` (512×512) + `apple-touch-icon.png` (180×180).
- [ ] Dimensões (`width`/`height`), `loading` e `decoding` em todas as imagens; `fetchpriority="high"` no hero; `preload` do LCP.
- [ ] `public/site.webmanifest` + `theme-color`.
- [ ] Fontes: avaliar auto-hospedagem (Fontsource) para eliminar requisições ao Google Fonts e melhorar LCP/privacidade.
- [ ] `public/llms.txt` e `public/llms-full.txt` (GEO — visibilidade em buscadores de IA).

### Fase 4 — Estrutura AdSense (completa)
- [ ] `src/components/ads/AdSlot.astro`: bloco `<ins class="adsbygoogle">` com formatos nomeados (topo, artigo, sidebar, ferramentas, rodapé), slot IDs via env, altura reservada para evitar CLS e fallback para campanha própria/placeholder.
- [ ] Consent Mode v2: `gtag('consent','default', …denied)` + script do AdSense no `<head>` (necessário para revisão/crawler) + liberação de anúncios personalizados só após aceite no banner LGPD.
- [ ] `src/pages/ads.txt.ts` (endpoint estático gerado no build a partir de `PUBLIC_ADSENSE_CLIENT`).
- [ ] `<meta name="google-adsense-account" content="ca-pub-…">` no `<head>`.
- [ ] `public/robots.txt`: liberar explicitamente `Mediapartners-Google`, `AdsBot-Google` e `Googlebot`.
- [ ] Inserir os blocos nas posições planejadas (home, blog, artigo, ferramenta) respeitando leitura e Core Web Vitals.
- [ ] Revisar páginas obrigatórias para aprovação: Sobre, Contato, Privacidade, Cookies, Termos, Política Editorial (já existem; revisar textos com dados reais).

### Fase 5 — Conteúdo e fluxo editorial
- [ ] Remover/arquivar conteúdo de demonstração quando os artigos reais entrarem (5 posts, 1 novidade, 1 campanha, 1 parceiro, autor `redacao-treezy`).
- [ ] Atualizar `_templates/*.md` e `docs/GUIA-DE-CONTEUDO.md` com o fluxo final (criar MD + imagem → push → publica).
- [ ] Ampliar `scripts/validate-content.mjs` (dimensões de título/resumo, links internos obrigatórios, etc.).
- [ ] Definir autores reais (substituir `redacao-treezy`) e política de agendamento.

### Fase 6 — Redirects e legado de URLs
- [ ] `scripts/sync-redirects.mjs` rodando no `prebuild`: lê `src/data/redirects.json` e grava `redirects` no `vercel.json` (301/308/410).
- [ ] Mapear URLs antigas (`/en/`, `/en/tools`, `/en/blog`, `/en/tools/{slug}`, `/en/directory` → 410, `/en/affiliate` → 410) conforme `TREEZY_DOCUMENTO_MESTRE_AUDITORIA.txt`.
- [ ] Testar cadeias/loops e validar com `npm run validate`.

### Fase 7 — Performance, acessibilidade e segurança
- [ ] `vercel.json`: cache longo para `/pagefind/(.*)`, `Strict-Transport-Security`, revisão de headers.
- [ ] Auditoria de contraste, foco, labels e navegação por teclado.
- [ ] Meta de Core Web Vitals: LCP < 2,5 s, INP < 200 ms, CLS < 0,1.
- [ ] Revisar peso de CSS/JS e imagens.

### Fase 8 — GitHub, Vercel, domínio e indexação
- [ ] Criar repositório no GitHub (sem `_referencia/`, `.agents/`, `.env*`, `node_modules/`, `dist/`).
- [ ] Push inicial na `main` + commit limpo.
- [ ] Projeto na Vercel já conectado ao repositório GitHub (deploy automático a cada push).
- [ ] Domínio `treezy.com.br` + `www` (308 → raiz), DNS no Registro.br, deploy de produção forçado para emitir HTTPS (seguir skill `vercel-github-dominio`).
- [ ] Variáveis de ambiente na Vercel (GA4, AdSense, verification).
- [ ] Google Search Console (verificação + envio do sitemap), Bing Webmaster + IndexNow, GA4 com eventos.
- [ ] Criar Vercel Deploy Hook e cadastrar `VERCEL_DEPLOY_HOOK_URL` nos secrets do GitHub.

## Dados pendentes (dependem de você)

1. Google AdSense: `ca-pub-…` (publisher ID) e IDs dos blocos de anúncio, se usar blocos manuais.
2. Google Analytics 4: `G-…`.
3. E-mails: editorial, comercial, privacidade/DPO.
4. WhatsApp comercial (DDI + número e texto de exibição).
5. Razão social, CNPJ, endereço comercial (se houver), responsável LGPD.
6. Redes sociais oficiais (nome + URL).
7. Preços dos pacotes em `/anuncie/` (7, 15 e 30 dias) — ou manter "sob consulta".
8. Newsletter/contato: manter sem formulário (atual) ou ativar endpoint (Buttondown/Formspree).
