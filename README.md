# Treezy (`https://treezy.com.br`)

Portal estático de tecnologia, marketing, negócios e soluções digitais construído com **Astro**, usando o próprio repositório Git como base de conteúdo (arquivos Markdown com schema validado), sem banco de dados e sem painel administrativo.

## Pilares do portal

1. **Blog editorial e novidades** (`src/content/blog/`, `src/content/novidades/`).
2. **Central de ferramentas digitais gratuitas** (`src/content/ferramentas/` + componentes client-side e `api/meu-ip.js`).
3. **Soluções digitais para empresas** (`src/content/solucoes/`).
4. **Publicidade e empresas parceiras** (`src/content/campanhas/`, `src/content/parceiros/`, `/anuncie/`).

## Comandos principais

```bash
npm install
npm run dev       # Servidor de desenvolvimento na porta 3000 (exibe itens com rascunho: true)
npm run validate  # Valida slugs, categorias, imagens, patrocinios e referencias
npm run build     # Executa validate, gera dist/ estatico e indexa busca com Pagefind
npm run preview   # Preview local do build estatico na porta 3000
```

## Dependências utilizadas

Somente as dependências previstas na especificação técnica: `astro`, `@astrojs/sitemap`, `@astrojs/rss`, `pagefind` e `qrcode`.

## Documentação adicional

- `docs/GUIA-DE-CONTEUDO.md`: publicação, edição e remoção de conteúdo via Markdown.
- `docs/GUIA-DE-DEPLOY.md`: publicação na Vercel, variáveis de ambiente e deploy agendado.
- `docs/MAPA-DE-PAGINAS.md`: inventário de rotas e política de indexação.

---

## Lista de `[PLACEHOLDER]` pendentes de confirmação

Substitua os marcadores abaixo antes da divulgação comercial ou cadastramento fiscal definitivo:

1. **Dados empresariais e LGPD** (`src/data/site.json`, `src/content/paginas/sobre.md`, `src/content/paginas/privacidade.md`, `src/content/paginas/termos-de-uso.md`):
   - `[PLACEHOLDER: Razão social da operação]`
   - `[PLACEHOLDER: CNPJ]`
   - `[PLACEHOLDER: Endereço comercial confirmado, quando existir]`
   - `[PLACEHOLDER: Nome do encarregado de dados (LGPD)]`
2. **Canais de contato e redes sociais** (`src/data/site.json`, `src/content/paginas/politica-editorial.md`, `src/content/paginas/privacidade.md`):
   - `[PLACEHOLDER: email editorial, ex: redacao@treezy.com.br]`
   - `[PLACEHOLDER: email comercial, ex: comercial@treezy.com.br]`
   - `[PLACEHOLDER: email DPO/privacidade, ex: privacidade@treezy.com.br]`
   - `[PLACEHOLDER: numero WhatsApp com DDI, ex: 5511999999999]`
   - `[PLACEHOLDER: WhatsApp comercial]`
   - `[PLACEHOLDER: Rede social oficial 1]` e `[PLACEHOLDER: Rede social oficial 2]`
3. **Pacotes comerciais** (`src/pages/anuncie.astro`):
   - `[PREÇO]` nos pacotes de 7, 15 e 30 dias em `/anuncie/`
4. **Variáveis de ambiente opcionais** (Vercel, apenas quando desejar ativar):
   - `PUBLIC_GA_ID`, `PUBLIC_ADSENSE_CLIENT`.
