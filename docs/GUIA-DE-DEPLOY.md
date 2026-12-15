# Guia de Deploy — GitHub e Vercel

## 1. Preparar o repositório no GitHub

1. Garanta que todos os arquivos validados (incluindo `package-lock.json`, `vercel.json`, `public/img/`, `src/assets/` e `.github/`) estejam versionados na branch principal `main`.
2. Comandos para envio inicial:

```bash
git init -b main
git add .
git commit -m "feat: portal Treezy pronto para produção"
git remote add origin https://github.com/<SEU_USUARIO>/<SEU_REPOSITORIO>.git
git push -u origin main
```

A cada `git push` ou Pull Request para `main`, o workflow `.github/workflows/validate.yml` executa automaticamente:
- `npm ci` (usando `package-lock.json`)
- `npm run validate` (`scripts/validate-content.mjs`)
- `npm run build` (`astro build && npx pagefind --site dist`)

## 2. Conectar e publicar na Vercel

1. Crie um novo projeto na **Vercel** importando o repositório do GitHub.
2. Confirme que as configurações abaixo são lidas de `vercel.json`:
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. A função serverless `api/meu-ip.js` é publicada automaticamente pela Vercel em `/api/meu-ip`.
4. Todas as imagens estáticas referenciadas em Markdown (`/img/...` e `/og-default.png`) ficam dentro de `public/`, garantindo carregamento sem dependência externa no deploy estático.

## 3. Variáveis de ambiente opcionais (apenas quando desejar ativar)

Nenhuma variável é obrigatória para o portal funcionar no ar. Configure na Vercel (*Settings → Environment Variables*) somente quando quiser ativar métricas ou anúncios:

- `PUBLIC_SITE_URL`: `https://treezy.com.br`
- `PUBLIC_GA_ID`: ID do Google Analytics 4 (carregado somente após autorização no pop-up LGPD)
- `PUBLIC_ADSENSE_CLIENT`: identificador Google AdSense (carregado somente após autorização no pop-up LGPD)

## 4. Domínio e Deploy Hook para agendamentos

1. Em *Settings → Domains*, adicione `treezy.com.br` como domínio principal e redirecione `www.treezy.com.br` para `treezy.com.br`.
2. Em *Settings → Git → Deploy Hooks*, gere um hook para a branch `main`.
3. No GitHub (*Settings → Secrets and variables → Actions*), cadastre `VERCEL_DEPLOY_HOOK_URL` para habilitar o rebuild diário automático de conteúdos agendados (`.github/workflows/scheduled-build.yml`).
