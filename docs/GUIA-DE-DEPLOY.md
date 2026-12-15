# Guia de Deploy - GitHub e Vercel

## 1. Preparar o repositório no GitHub

1. Garanta que todos os arquivos validados (incluindo `package-lock.json`, `vercel.json`, `public/img/`, `public/og-default.png`, `public/llms.txt`, `public/robots.txt` e `.github/`) estejam versionados na branch principal `main`. `_referencia/`, `.env*`, `node_modules/` e `dist/` não entram no repositório.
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
4. Todas as imagens estáticas referenciadas em Markdown (`/img/...`, `/og-default.png` e `/favicon.svg`) ficam dentro de `public/`.

## 3. Variáveis de ambiente (opcionais)

Nenhuma variável é obrigatória para o blog funcionar. Configure na Vercel (*Settings → Environment Variables*) e gere um novo deploy quando quiser ativar análise ou anúncios:

| Variável | Para que serve |
| --- | --- |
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
