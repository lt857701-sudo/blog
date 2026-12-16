# Guia de Deploy - GitHub e Vercel

## 1. Preparar o repositório no GitHub

1. Garanta que todos os arquivos validados (incluindo `package-lock.json`, `vercel.json`, `public/img/`, `public/og-default.webp`, `public/logo-treezy.png`, `public/apple-touch-icon.png`, `public/llms.txt`, `public/robots.txt` e `.github/`) estejam versionados na branch principal `main`. `_referencia/`, `.env*`, `node_modules/` e `dist/` não entram no repositório.
2. Comandos para envio inicial:

```bash
git init -b main
git add .
git commit -m "feat: blog Treezy com SEO, GEO e AdSense"
git remote add origin https://github.com/<SEU_USUARIO>/<SEU_REPOSITORIO>.git
git push -u origin main
```

A cada `git push` ou Pull Request para `main`, o workflow `.github/workflows/validate.yml` executa automaticamente:
- `npm ci` (usando `package-lock.json`)
- `npm run validate` (`scripts/validate-content.mjs`)
- `npm run build` (`astro build && npx pagefind --site dist`, com `prebuild` rodando `sync:redirects` e `validate`)

## 2. Conectar e publicar na Vercel

1. Crie um novo projeto na **Vercel** importando o repositório do GitHub (é a integração Git que garante deploy automático a cada push).
2. Confirme que as configurações abaixo são lidas de `vercel.json`:
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. A única função serverless é `api/gone.js`, publicada automaticamente pela Vercel em `/api/gone` e usada pelos rewrites de 410 das rotas antigas. Os 301/410 estão declarados em `vercel.json` (gerado por `npm run sync:redirects`).
4. Todas as imagens estáticas referenciadas em Markdown (`/img/...`), a imagem OG padrão (`/og-default.webp`), os ícones (`/favicon.svg`, `/apple-touch-icon.png`, `/logo-treezy.png`) ficam dentro de `public/`.

## 3. Variáveis de ambiente (opcionais)

Nenhuma variável é obrigatória para o blog funcionar. Configure na Vercel (*Settings → Environment Variables*) e gere um novo deploy quando quiser ativar análise ou anúncios:

| Variável | Para que serve |
| --- | --- |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Código de verificação da propriedade no Google Search Console. Quando configurado, injeta `<meta name="google-site-verification" content="...">` em todas as páginas. |
| `PUBLIC_BING_SITE_VERIFICATION` | Código de verificação da propriedade no Bing Webmaster Tools. Quando configurado, injeta `<meta name="msvalidate.01" content="...">` em todas as páginas. |
| `PUBLIC_GA_ID` | ID do Google Analytics 4 (`G-XXXXXXXXXX`). O script só é carregado depois que o visitante autoriza "Análise e desempenho". |
| `PUBLIC_ADSENSE_CLIENT` | Identificador do Google AdSense (`ca-pub-XXXXXXXXXXXXXXXX`). Ativa a meta `google-adsense-account`, o script do AdSense, a linha do `/ads.txt` e os espaços publicitários. |
| `PUBLIC_ADSENSE_SLOT_ARTIGO` | ID numérico do bloco de anúncio exibido ao fim dos artigos. |
| `PUBLIC_ADSENSE_SLOT_LISTAGEM` | ID numérico do bloco de anúncio exibido no blog e nas categorias. |

## 4. Google AdSense: o que já está pronto

- **`/ads.txt`** (`src/pages/ads.txt.ts`): gerado no build a partir de `PUBLIC_ADSENSE_CLIENT`. Com um `ca-pub-` válido, publica `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`; sem a variável, publica apenas um comentário inerte.
- **Meta `google-adsense-account`**: incluída no `<head>` quando `PUBLIC_ADSENSE_CLIENT` está configurado.
- **Script do AdSense**: carregado no `<head>` com `async` e `crossorigin="anonymous"` quando o cliente é válido.
- **Consent Mode v2**: o `<head>` define `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` como `denied` por padrão; o banner e a central de cookies atualizam o consentimento e só então liberam os espaços publicitários (`html.ads-enabled` e `adsbygoogle.push`).
- **Componente `AdSlot.astro`**: os blocos só são renderizados quando `PUBLIC_ADSENSE_CLIENT` e o slot numérico correspondente são válidos; sem isso, nenhum espaço vazio aparece na página.

### Passo a passo para ativar de verdade

1. No painel do **Google AdSense**, cadastre o site `treezy.com.br` e copie o código `ca-pub-...`.
2. Crie dois blocos de anúncio (por exemplo, "Artigo — fim" e "Listagem — blog") e anote os IDs numéricos.
3. Na Vercel, cadastre `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_SLOT_ARTIGO` e `PUBLIC_ADSENSE_SLOT_LISTAGEM` em *Production* (e *Preview*, se desejar).
4. Faça um novo deploy e confirme:
   - `https://treezy.com.br/ads.txt` retorna a linha `google.com, pub-..., DIRECT, f08c47fec0942fa0`;
   - o `<head>` contém `<meta name="google-adsense-account" content="ca-pub-...">`;
   - ao aceitar "Publicidade" no banner, os espaços de anúncio aparecem com o rótulo "Publicidade".
5. Envie o site para análise no AdSense. Enquanto a análise estiver pendente, mantenha o script e a meta ativos (o site não exibe anúncios antes do consentimento).

## 5. Domínio e Deploy Hook para agendamentos

1. Em *Settings → Domains*, adicione `treezy.com.br` como domínio principal e redirecione `www.treezy.com.br` para `treezy.com.br` (308). Siga a skill `vercel-github-dominio` para DNS no Registro.br, certificado e validação final.
2. Em *Settings → Git → Deploy Hooks*, gere um hook para a branch `main`.
3. No GitHub (*Settings → Secrets and variables → Actions*), cadastre `VERCEL_DEPLOY_HOOK_URL` para habilitar o rebuild diário automático de conteúdos agendados (`.github/workflows/scheduled-build.yml`).
4. Depois que o DNS estiver apontado, force um novo deploy de produção para a Vercel atribuir os domínios e emitir o certificado HTTPS.
5. Valide no domínio real: `https://treezy.com.br/` (200), `https://www.treezy.com.br/` (308 → raiz), `/servicos/` e as 3 páginas de serviço (200), `/ads.txt`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, `/rss.xml` e os 301/410 descritos em `docs/MAPA-DE-PAGINAS.md`.

## 6. Google Search Console (indexação)

1. Acesse o [Google Search Console](https://search.google.com/search-console) com a conta Google responsável pelo site e adicione a propriedade do tipo **Prefixo do URL**: `https://treezy.com.br/`.
2. Escolha a verificação por **Tag HTML**. Copie apenas o valor do atributo `content` (ex.: `abc123...`, sem aspas).
3. Cadastre esse valor na Vercel como `PUBLIC_GOOGLE_SITE_VERIFICATION` (*Settings → Environment Variables*, em Production) e gere um novo deploy. O `<head>` de todas as páginas passará a incluir `<meta name="google-site-verification" content="...">`.
4. Clique em **Verificar** no Search Console.
5. Em **Sitemaps**, envie `https://treezy.com.br/sitemap-index.xml`.
6. Use **Inspeção de URL** nas páginas principais (`/`, `/blog/`, `/servicos/` e nos 6 artigos) e clique em **Solicitar indexação**.
7. Alternativa sem variável: verificação por **Registro TXT** no Registro.br (adicione o TXT `google-site-verification=...` sem apagar o SPF existente).

O site já entrega: `robots.txt` liberando busca (bloqueando só `/busca/` e `/api/`), `sitemap-index.xml`, canonicals, `meta robots` com `max-image-preview:large`, Open Graph/Twitter Card, JSON-LD (Organization, WebSite, BreadcrumbList, BlogPosting, Service, CollectionPage, ProfilePage, AboutPage), RSS e `llms.txt`.

## 7. Bing Webmaster Tools e IndexNow

1. A chave IndexNow do Treezy está publicada em `public/` como um arquivo `.txt` próprio do domínio (o mesmo conteúdo do nome do arquivo). Ela não deve ser compartilhada com outros sites.
2. Depois de qualquer deploy, o envio das URLs do Treezy é feito com `POST https://api.indexnow.org/indexnow` informando `host: "treezy.com.br"`, a `key`, `keyLocation` e a `urlList` extraída de `https://treezy.com.br/sitemap-0.xml`.
3. No Bing Webmaster Tools, adicione `https://treezy.com.br/` e escolha uma das verificações:
   - **Meta tag:** copie o valor de `msvalidate.01`, cadastre como `PUBLIC_BING_SITE_VERIFICATION` na Vercel e gere novo deploy; ou
   - **Importar do Google Search Console:** disponível depois que a propriedade do Treezy estiver verificada no Search Console.
4. Envie o sitemap `https://treezy.com.br/sitemap-index.xml` no Bing Webmaster Tools.
