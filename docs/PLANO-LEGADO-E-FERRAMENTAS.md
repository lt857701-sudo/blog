# Plano de Recuperação do Legado - URLs antigas e catálogo de ferramentas

> **Nota (2026-12-15):** documento histórico. Com o foco exclusivo no blog (`docs/PLANO-LIMPEZA-BLOG.md`), o catálogo de ferramentas foi removido do site e `/en/tools*` passou a responder 410. Permanecem apenas os 301 de `/en`, `/en/blog` e `/en/blog/feed`, além dos 410 das rotas descartadas. O inventário de slugs de ferramentas antigas segue disponível em `_referencia/TREEZY_DOCUMENTO_MESTRE_AUDITORIA.txt` como referência de pautas.

Base: `_referencia/TREEZY_DOCUMENTO_MESTRE_AUDITORIA.txt` (seções 2, 3, 9 e 15) + inventário real coletado no Wayback Machine (CDX API) em dez/2026.
Artefato de dados já criado: `src/data/ferramentas-legado.json` (126 ferramentas mapeadas, validado contra o Wayback).

## 1. Inventário real do site antigo (Wayback Machine)

### Rotas em `/en/`
| URL antiga | Capturas 200 | Conteúdo |
| :--- | :--- | :--- |
| `/en/` | sim | Home da plataforma ("Your all-in-one social tool - Treezy") |
| `/en/tools` | sim | Hub do catálogo |
| `/en/tools/{slug}` | 126 slugs únicos | Catálogo anunciado de 126 ferramentas |
| `/en/blog` | sim | Blog vazio ("não há publicações") |
| `/en/blog/feed` | sim | Feed RSS |
| `/en/affiliate` | sim | Programa de afiliados |
| `/en/directory` + `/en/directory/{perfil}` | ~2.039 perfis | Diretório de páginas de bio de terceiros |
| `/en/login`, `/en/register`, `/en/lost-password` | sim | Autenticação da plataforma |
| `/en/api-documentation` | sim | Documentação da API antiga |
| `/en/pages` | sim | Páginas da plataforma |

### Fora de `/en/`
- **Perfis de bio na raiz** (ex.: `/abbeytull`, `/adhd-test-online-uk2758`): mais de 1.400 slugs distintos (nomes aleatórios e spintax de SEO).
- **Links curtos** com código de 5 caracteres (ex.: `/0a4w2`): milhares de URLs; o destino ficava no banco antigo e **não é recuperável**.
- `/franziska2`: página de cassino/turismo identificada na auditoria como spam; não reaproveitar.

### Catálogo antigo (126 ferramentas, por grupo)
- Verificadores (17), Texto (19), Conversores (14), Geradores (27), Desenvolvimento (11), Imagens (31), Data e hora (2), Outros (5).
- Lista completa com slug antigo → slug novo → situação: `src/data/ferramentas-legado.json`.

## 2. Diagnóstico: o que existe hoje × o que falta

| Ativo antigo | URLs antigas | Situação hoje no projeto | Falta |
| :--- | :--- | :--- | :--- |
| Home | `/en/`, `/en` | Sem regra de redirect | 301 → `/` |
| Hub de ferramentas | `/en/tools` | Sem regra | 301 → `/ferramentas/` |
| Catálogo | `/en/tools/{slug}` (126) | Só **7** slugs antigos têm página ativa equivalente; **3** estão `em-breve` (não geram página → 404); **116** não existem | Implementar 116 ferramentas + ativar 3 e gerar 301 de cada slug |
| Blog | `/en/blog` | Sem regra | 301 → `/blog/` (blog antigo era vazio; não há conteúdo editorial a importar) |
| Feed | `/en/blog/feed` | Sem regra | 301 → `/rss.xml` |
| Diretório/perfis | `/en/directory` (+2.039), perfis na raiz | Nenhum | 410 no diretório; perfis na raiz caem no 404 (não importar, conforme doc) |
| Afiliados | `/en/affiliate` | Nenhum | 410 (programa não existe) |
| Login/conta | `/en/login`, `/en/register`, `/en/lost-password` | Nenhum | 410 (portal não tem contas) |
| API antiga / pages | `/en/api-documentation`, `/en/pages` | Nenhum | 410 |
| Spam | `/franziska2` | Nenhum | 410 |
| Links curtos | `/{codigo}` | Nenhum | 404 (destino perdido no banco antigo) |
| Recursos da plataforma | links curtos, bio, QR, vCard, splash, pixels, sites HTML, analytics, projetos | Só QR Code e UTM (como ferramentas) | Recriar como ferramentas standalone os que fazem sentido (encurtador, vCard, bio, splash, pixel) |
| Ferramentas prioritárias (doc 9.1) | 12 | 8 ativas + 4 em-breve (Encurtador, DNS, SSL, Whois) | Concluir as 4 |

**Números do catálogo:** 126 antigas = 7 publicadas + 3 em-breve + 116 planejadas.
Além disso, o portal já tem 2 ferramentas novas que não existiam no catálogo antigo: `gerador-de-qr-code` e `encurtador-de-links`.

## 3. Política de URLs legadas (o que "funcionar" significa)

O documento mestre é explícito: **não redirecionar tudo para a home**, não importar os 2.039 perfis, não tratar backlinks como autoridade e evitar soft-404. Portanto:

1. **URLs com equivalente real → 301 (permanente) para a página equivalente.**
   - `/en/`, `/en` → `/`
   - `/en/tools`, `/en/tools/` → `/ferramentas/`
   - `/en/blog`, `/en/blog/` → `/blog/`
   - `/en/blog/feed`, `/en/blog/feed/` → `/rss.xml`
   - `/en/tools/{slugAntigo}` (e com barra final) → `/ferramentas/{slugNovo}/` **somente quando a ferramenta nova estiver `ativa`**.
2. **URLs sem equivalente legítimo → 410 Gone.** Diretório (`/en/directory` e tudo abaixo), `/en/affiliate`, `/en/login`, `/en/register`, `/en/lost-password`, `/en/api-documentation`, `/en/pages`, `/franziska2`.
3. **Perfis aleatórios na raiz e códigos curtos antigos → 404** (resposta natural do site; não são recriados nem redirecionados para a home).
4. **robots.txt não bloqueia URLs antigas** — o Google precisa rastreá-las para ver o 301/410.
5. O sitemap contém apenas URLs novas.

### Observação estratégica sobre o "histórico"
O documento mestre registra que não há evidência confiável de tráfego orgânico histórico; os backlinks levantados estão concentrados (~90%) em três domínios de spam, DA 8 (Moz) e DR 0 (Ahrefs grátis). O ganho real vem de: (a) reimplementar as ferramentas com demanda de busca comprovada (ex.: "meu ip" 301 mil/mês, "gerador de QR Code" 74 mil, "gerador de senha" 74 mil, "link WhatsApp" 33 mil), (b) preservar as URLs antigas com 301 para equivalentes reais e (c) produzir conteúdo original novo. Não fazer disavow em massa; avaliar somente com evidência no Search Console após publicação.

## 4. Arquitetura da implementação

### 4.1 Motor de redirects
- `src/data/ferramentas-legado.json` — inventário (já criado).
- `src/data/redirects.json` — regras fixas (`/en/` → `/`, `/en/tools` → `/ferramentas/`, `/en/blog` → `/blog/`, `/en/blog/feed` → `/rss.xml`, etc.).
- `scripts/sync-redirects.mjs` (executado no `prebuild`): lê os dois arquivos, cruza com as ferramentas `ativa` em `src/content/ferramentas/` e grava/atualiza `vercel.json`:
  - `redirects` (301) com variantes com e sem barra final;
  - `rewrites` das rotas 410 para `/api/gone` (a função `api/gone.js` responde HTTP 410 com HTML simples; na Vercel, `redirects` só aceita 3xx, por isso o rewrite para função).
- Dev local: plugin no `astro.config.mjs` (mesmo padrão do `meu-ip`) para testar 301/410 sem a Vercel.
- `scripts/validate-content.mjs`: passa a validar que todo slug antigo tem destino existente/planejado e que não há regra apontando para página inexistente.

### 4.2 Ativação automática do 301 por ferramenta
Cada ferramenta nova entra como `src/content/ferramentas/{slugNovo}.md` + componente, com `status: ativa`.
No build seguinte, o `sync-redirects` passa a incluí-la no `vercel.json` e o 301 antigo → novo começa a valer sem edição manual. Antes disso, o slug antigo continua 404 (nunca 301 para 404).

### 4.3 Componentes reutilizáveis (evita 100 componentes duplicados)
- `ConversorImagem` parametrizado por formato de saída (30 conversões) — canvas + codificadores locais (PNG/JPG/WebP nativos; BMP/ICO implementados em JS; GIF estático).
- `GeradorHash` parametrizado por algoritmo — Web Crypto (SHA-1/256/384/512) + libs pequenas para SHA-224/512-224/512-256/SHA-3/MD5/Whirlpool/MD2/MD4/bcrypt. Aviso visível para algoritmos legados.
- `FerramentaTexto`/`FerramentaConversor` com shell comum (entrada, saída, copiar, limpar) e script por ferramenta.
- `FerramentaServidor` para os verificadores de rede (fetch no endpoint `/api/...`).
- Todos processam no navegador quando possível, alinhado às regras de privacidade do doc (seção 9.10).

### 4.4 Verificadores de rede (proteção obrigatória)
- DNS via DNS-over-HTTPS público; SSL via certificados públicos (ex.: crt.sh) e/ou handshake; WHOIS via RDAP.
- Endpoints serverless (`api/`) com: validação de host, bloqueio de IPs privados/loopback/link-local/metadata (SSRF), timeout curto, limite de redirecionamentos, limite de tamanho de resposta, rate limit e sem logs de dados sensíveis.
- `ping`: serverless não envia ICMP → medir latência HTTP e deixar claro na página.
- `google-cache-checker`: Google descontinuou o cache → reavaliar como "verificador de indexação" ou 410.

## 5. Fases de execução (ordem recomendada)

### Fase 1 — Motor de redirects e rotas fixas (sem depender de ferramentas) — CONCLUÍDA (Etapa 1)
- [x] `src/data/redirects.json` com rotas fixas.
- [x] `scripts/sync-redirects.mjs` + integração no `prebuild`/`validate-content.mjs`.
- [x] `api/gone.js` + `rewrites` para os prefixos 410.
- [x] Testes locais: 301 e 410 de todas as rotas fixas; variantes com/sem barra (teste em domínio real via Vercel fica na Etapa 16).
- Entrega: `/en/`, `/en/tools`, `/en/blog`, feed e todos os 410 funcionando; 7 redirecionamentos de ferramentas já publicadas no ar.

### Fase 2 — Prioridade 9.1 (destrava 3 URLs antigas)
- [x] `dns-lookup` (DoH) → ativa `/en/tools/dns-lookup` (Etapa 2).
- [x] `verificador-ssl` (docs 9.2: `ssl-lookup`) → `/en/tools/ssl-lookup` (Etapa 3).
- [x] `whois-lookup` (RDAP) → `/en/tools/whois-lookup` (Etapa 4).
- [x] Grupo Texto (19 ferramentas) → 38 redirecionamentos de slugs antigos (Etapa 6).
- [ ] `encurtador-de-links` (decisão pendente: API pública de encurtamento × links estáticos via GitHub sem banco).
- [ ] Revisar as 8 ferramentas ativas atuais (funcionamento, acessibilidade, conteúdo de apoio).

### Fase 3 — Lote client-side (≈103 ferramentas)
Implementação em sub-lotes, cada um com conteúdo único revisado (sem geração em massa sem revisão):
1. **Texto (19) — CONCLUÍDO (Etapa 6)**: separador, extrator de e-mails/URLs, tamanho de texto, remover duplicadas, TTS (Web Speech), IDN/punycode, maiúsculas/minúsculas, contador de caracteres, sorteador, inversões de palavras/letras/lista, remover emojis, ordenar lista, texto invertido, old english, cursivo, palíndromo. Todas ativas via `FerramentaTexto`/`src/components/tools/texto/`, 19 MDs publicados e 38 redirects `/en/tools/<antigo>` (com e sem barra) gerados.
2. **Conversores (14)**: Base64 (codificar/decodificar/imagem↔Base64), URL (codificar/decodificar), cores, bases numéricas (binário/hex/ASCII/decimal/octal), Morse, número por extenso.
3. **Geradores (24)**: links (PayPal, mailto, YouTube com tempo), assinatura de e-mail, slug, lorem ipsum, números aleatórios, UUID v4, hashes (bcrypt, MD2, MD4, MD5, Whirlpool, SHA-1/224/256/384/512/512-224/512-256, SHA3-224/256/384/512).
4. **Imagens (29)**: todas as conversões entre PNG/JPG/WebP/BMP/ICO/GIF via `ConversorImagem`.
5. **Desenvolvimento (10)**: minificadores HTML/CSS/JS, formatador SQL, entidades HTML, BBCode→HTML, Markdown→HTML, remover tags HTML, parser de User-Agent, parser de URL.
6. **Data/hora (2)**: timestamp ↔ data.
7. **Outros (5)**: thumbnail do YouTube, leitor de QR Code, leitor de código de barras, leitor de EXIF, seletor de cores; + verificador de força de senha, MIME e Gravatar (client-side).

### Fase 4 — Verificadores de rede restantes (10 server-side)
`ping`, `http-headers-lookup`, `http2-checker`, `brotli-checker`, `safe-url-checker`, `url-redirect-checker`, `meta-tags-checker`, `website-hosting-checker`, `reverse-ip-lookup`, `google-cache-checker` (adaptar/decidir).
Cada um: endpoint com proteção SSRF/rate limit + página + FAQ + teste com entradas maliciosas.

### Fase 5 — Recursos da plataforma antiga como ferramentas novas
- [ ] `gerador-de-vcard` (arquivo .vcf no navegador).
- [ ] `gerador-de-pagina-de-bio` (exporta HTML estático da bio) — substitui a ideia das antigas páginas de perfil, sem hospedar perfis de terceiros.
- [ ] `gerador-de-splash-page` / `gerador-de-pixel` (avaliar demanda e escopo).
- [ ] `encurtador-de-links` conforme decisão da Fase 2.
- Não voltam: contas/login, painel, analytics de links, hospedagem de sites HTML, links para arquivos, diretório, afiliados → 410.

### Fase 6 — SEO do catálogo
- [ ] Títulos/descrições únicos; H1 correto; conteúdo de apoio + FAQ por ferramenta.
- [ ] Schema: `SoftwareApplication` (já existe) + `FAQPage` quando houver FAQ visível + `BreadcrumbList` + `ItemList` nos grupos.
- [ ] Links internos: hub → grupo → ferramenta → relacionadas; artigos do blog linkando para ferramentas.
- [ ] Sitemap automático com todas as ativas; grupos só indexam quando têm ferramenta ativa (já implementado).
- [ ] Revisão de `scripts/validate-content.mjs` para pegar links internos quebrados e ferramentas incompletas.
- [ ] Após deploy: Search Console (verificar domínio, enviar sitemap, inspecionar URLs antigas), conferir 301/410 com `curl -I`.

### Fase 7 — Publicação (skill `vercel-github-dominio`)
- [ ] Repositório GitHub sem `_referencia/`, `.agents/`, `.env*`, `node_modules/`, `dist/`.
- [ ] Vercel conectada ao GitHub (deploy automático a cada push).
- [ ] Domínio `treezy.com.br` + `www` (308 → raiz), HTTPS emitido, `www`/http redirecionando.
- [ ] Validar no domínio real: `/en/tools/ip-lookup` → 301 `/ferramentas/meu-ip/`; `/en/directory/qualquer` → 410; `/en/tools` → 301 `/ferramentas/`.

## 6. Decisões pendentes

1. **Encurtador de links**: (a) API pública de terceiros (ex.: is.gd/TinyURL) com aviso de privacidade, (b) links estáticos cadastrados no repositório (sem banco, exige deploy para cada link), ou (c) adiar. O doc também pergunta se haverá domínio próprio e política contra abuso.
2. **Perfis antigos**: confirmar 410 para `/en/directory*` e 404 para perfis na raiz (recomendado pelo documento mestre).
3. **Hashes legados** (MD2, MD4, MD5, Whirlpool, SHA-1): publicar com aviso de que não são recomendados para senhas?
4. **Google cache checker**: adaptar para verificador de indexação, manter nome antigo ou marcar como descontinuado (410)?
5. **Bio pages**: recriar apenas como gerador exportável (recomendado) ou tentar algo mais?
6. **Prioridade de execução**: começar pela Fase 1 (redirects) e Fase 2 (4 ferramentas prioritárias) antes do lote grande da Fase 3?
