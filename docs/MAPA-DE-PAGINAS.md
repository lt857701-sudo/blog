# Mapa de Páginas — Treezy

Todas as rotas utilizam barra final (`trailingSlash: 'always'`) e domínio canônico `https://treezy.com.br`.

| Rota | Origem / Coleção | Indexação | Observação |
| :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Indexável | Seções do wireframe em ordem |
| `/blog/` | `src/pages/blog/index.astro` | Indexável | Listagem paginada + sidebar |
| `/blog/pagina/{n}/` | `src/pages/blog/pagina/[pagina].astro` | Indexável | Páginas adicionais do blog |
| `/blog/{categoria}/` | `src/pages/blog/[slug].astro` | Condicional | `noindex` se categoria estiver vazia |
| `/blog/{slug}/` | `src/pages/blog/[slug].astro` | Indexável | Artigo completo com JSON-LD |
| `/ferramentas/` | `src/pages/ferramentas/index.astro` | Indexável | Central com busca e grupos |
| `/ferramentas/{grupo}/` | `src/pages/ferramentas/[slug].astro` | Condicional | `noindex` se grupo estiver vazio |
| `/ferramentas/{slug}/` | `src/pages/ferramentas/[slug].astro` | Indexável | Página funcional da ferramenta |
| `/solucoes/` | `src/pages/solucoes/index.astro` | Indexável | Hub comercial + formulário |
| `/solucoes/{slug}/` | `src/pages/solucoes/[slug].astro` | Indexável | 5 frentes comerciais |
| `/novidades/` | `src/pages/novidades/index.astro` | Condicional | Oculta no menu se vazia (`noindex`) |
| `/novidades/{slug}/` | `src/pages/novidades/[slug].astro` | Indexável | Matéria com fonte e data |
| `/empresas-parceiras/` | `src/pages/empresas-parceiras/index.astro` | Condicional | Oculta no menu se vazia (`noindex`) |
| `/empresas-parceiras/{slug}/` | `src/pages/empresas-parceiras/[slug].astro` | Indexável | Perfil autorizado |
| `/anuncie/` | `src/pages/anuncie.astro` | Indexável | Formatos, pacotes e formulário |
| `/autores/` | `src/pages/autores/index.astro` | Indexável | Lista de autores |
| `/autores/{slug}/` | `src/pages/autores/[slug].astro` | Indexável | Perfil e artigos do autor |
| `/sobre/` | `src/pages/sobre.astro` | Indexável | Apresentação institucional |
| `/contato/` | `src/pages/contato.astro` | Indexável | Canais e formulário LGPD |
| `/politica-editorial/` | `src/pages/politica-editorial.astro` | Indexável | Regras de conteúdo e revisão |
| `/privacidade/` | `src/pages/privacidade.astro` | Indexável | Política LGPD |
| `/termos-de-uso/` | `src/pages/termos-de-uso.astro` | Indexável | Regras de uso do portal |
| `/politica-de-cookies/` | `src/pages/politica-de-cookies.astro` | Indexável | Preferências de consentimento |
| `/busca/` | `src/pages/busca.astro` | `noindex` | Busca estática via Pagefind |
| `/404` | `src/pages/404.astro` | `noindex` | Página de erro personalizada |
| `/rss.xml` | `src/pages/rss.xml.ts` | Feed | Blog e novidades publicadas |
| `/sitemap-index.xml` | `@astrojs/sitemap` | XML | Exclui `/busca/` e `/404` |
| `/api/meu-ip` | `api/meu-ip.js` | API JSON | Sem armazenamento nem logs |
