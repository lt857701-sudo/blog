# Plano de Implementação - Legado, Redirects e Catálogo de Ferramentas

> **Nota (2026-12-15):** o escopo híbrido (ferramentas + soluções + publicidade) foi substituído pelo foco exclusivo no blog. As Etapas 5 e 7–16 abaixo estão **canceladas/substituídas**; a remoção executada está registrada em `docs/PLANO-LIMPEZA-BLOG.md` e na Etapa 17 no fim deste documento. As Etapas 1–4 e 6 permanecem como histórico do que foi construído e depois removido.

Complementa `docs/PLANO-LEGADO-E-FERRAMENTAS.md` e `docs/PLANO-ESTRUTURAL.md`.
Regra de execução: **uma etapa por vez**, cada etapa com escopo fechado, teste de aceite e sem alterar código fora do escopo.

## Regras de segurança para todas as etapas

1. Ao final de cada etapa rodar `npm run validate` e `npm run build` (50+ páginas, Pagefind ok).
2. Não misturar refatoração de layout/SEO com implementação de ferramenta.
3. Toda ferramenta nova obedece a mesma ordem: `content.config.ts` (se precisar de novo componente) → componente → MD em `src/content/ferramentas/` → teste manual no `astro dev`.
4. Redirect de ferramenta antiga só é gerado quando a página nova está com `status: ativa` (o `sync-redirects` lê o conteúdo real). Nunca 301 para 404.
5. Nada de segredo/token em código; endpoints serverless com validação de entrada e proteção SSRF.
6. Conteúdo de ferramenta é escrito/revisado (sem geração em massa sem revisão), conforme documento mestre.

## Etapas

### Etapa 1 — Motor de redirects e rotas fixas legadas (301/410) — CONCLUÍDA
- **Escopo:** apenas roteamento de URLs antigas. Nenhuma ferramenta ou layout é alterado.
- **Arquivos:** `scripts/lib/legado.mjs`, `scripts/sync-redirects.mjs`, `src/data/redirects.json`, `src/data/removidos.json`, `src/data/ferramentas-legado.json`, `api/gone.js`, `astro.config.mjs` (middleware de dev), `package.json`, `scripts/validate-content.mjs`.
- **Entrega:**
  - 301: `/en` e `/en/` → `/`; `/en/tools` e `/en/tools/` → `/ferramentas/`; `/en/blog` e `/en/blog/` → `/blog/`; `/en/blog/feed` e `/en/blog/feed/` → `/rss.xml`; `/en/tools/{slugAntigo}` → `/ferramentas/{slugNovo}/` para as 7 ferramentas já ativas.
  - 410: `/en/directory*`, `/en/affiliate*`, `/en/login`, `/en/register`, `/en/lost-password`, `/en/api-documentation`, `/en/pages`, `/franziska2`.
  - `scripts/sync-redirects.mjs` gera `redirects` (22) e `rewrites` (18) no `vercel.json`; o `prebuild` roda o sync antes da validação e o `validate-content.mjs` falha se o `vercel.json` estiver fora de sincronia (corrigir com `npm run sync:redirects`).
  - `astro.config.mjs`: middleware de dev reproduz os 301/410 antes do `trailingSlashMiddleware` do Astro; o plugin de dev do `/api/meu-ip` (que era bloqueado pelo mesmo middleware) foi movido para o topo da pilha e voltou a responder 200 no `astro dev`.
  - Validação ampliada: `redirects.json` (campos, loops, cadeias, duplicados), `removidos.json` (duplicados, conflito com redirects), `ferramentas-legado.json` (kebab-case, grupo, situação coerente com o status real do `.md` — publicada = `status: ativa`, em-breve = `status: em-breve`, planejada = sem MD ativo).
- **Aceite (verificado):**
  - `npm run validate` ok (34 arquivos, 22 redirects, 18 rewrites); `npm run check:redirects` ok; `npm run build` ok (50 páginas, 42 indexadas no Pagefind).
  - `astro dev`: `/en` → 301 `/`; `/en/tools` → 301 `/ferramentas/`; `/en/tools/ip-lookup` → 301 `/ferramentas/meu-ip/`; `/en/tools/json-validator-beautifier` → 301 `/ferramentas/formatador-json/`; `/en/blog/feed` → 301 `/rss.xml`; `/en/directory/perfil-123` → 410 com `X-Robots-Tag: noindex`; `/en/tools/dns-lookup` (em-breve) → 404; `/enxame` → 404; rotas atuais e `/api/meu-ip` → 200.

### Etapa 2 — Ferramenta: DNS Lookup (ativa) — CONCLUÍDA
- **Escopo:** consulta de registros A, AAAA, CNAME, MX, TXT e NS via DNS-over-HTTPS direto do navegador (sem backend e sem chave de API).
- **Arquivos:** `src/components/tools/DnsLookup.astro`, `src/content/ferramentas/dns-lookup.md`, `src/content.config.ts` (enum `DnsLookup`), `src/pages/ferramentas/[slug].astro` (import/render), `src/components/CardFerramenta.astro` (ícone), `src/styles/global.css` (estilos do resultado), `src/data/ferramentas-legado.json` (`dns-lookup` → `publicada`), `vercel.json` (via sync → 24 redirects).
- **Como funciona:** o navegador consulta `https://dns.google/resolve` (Google Public DNS); se falhar ou exceder 8 s, tenta `https://cloudflare-dns.com/dns-query` (Cloudflare 1.1.1.1), ambos com CORS liberado e resposta JSON no mesmo formato. O domínio é normalizado (aceita URL colada, remove porta/path, converte IDN para punycode) e validado; IPs, nomes internos e entradas vazias/inválidas são recusados antes de qualquer requisição. O Treezy não intermedia nem registra a consulta.
- **Interface:** campo de domínio + chips de tipo (A/AAAA/CNAME/MX/TXT/NS com `aria-pressed`) + Enter no formulário; resultado em cartões com tipo, TTL e valor (montados com `textContent`, sem `innerHTML` de dados DNS); resumo com quantidade, provedor e selo DNSSEC; estados de NXDOMAIN, resposta vazia, erro de rede e carregamento; botão Copiar resultados; contador de sequência para descartar respostas antigas em trocas rápidas de tipo.
- **Aceite (verificado em Edge headless via CDP no `astro dev`):**
  - `npm run validate` ok (34 arquivos); `npm run sync:redirects` → 24 redirects, 18 rewrites; `npm run build` ok (51 páginas, 43 indexadas no Pagefind).
  - Consultas reais: `example.com` em A, AAAA, MX, TXT e NS; `www.github.com` em CNAME; URL colada (`https://example.com/...`) → consulta `example.com`; IDN (`café.com.br`) → punycode `xn--caf-dma.com.br` com NXDOMAIN amigável.
  - Erros: domínio inexistente (NXDOMAIN), texto com espaços, IP (`8.8.8.8`), vazio e palavra solta (`localhost`) exibem mensagem amigável e mantêm o botão Copiar desabilitado.
  - Fallback: com `dns.google` bloqueado no navegador, a consulta foi concluída via Cloudflare 1.1.1.1; com os dois provedores bloqueados, aparece erro de conexão amigável. Nenhum erro não tratado no console.
  - Redirect: `/en/tools/dns-lookup` e `/en/tools/dns-lookup/` → 301 `/ferramentas/dns-lookup/`.

### Etapa 3 — Ferramenta: Verificador SSL (ativa) — CONCLUÍDA
- **Escopo:** leitura do certificado TLS de domínios públicos na porta 443 (validade, emissor, titular, domínios cobertos, protocolo/cifra, cadeia e impressão digital), com validação de identidade e classificação da situação.
- **Arquivos:** `api/ssl-check.js` (endpoint serverless), `astro.config.mjs` (plugin `devApiPlugin` com `/api/meu-ip` e `/api/ssl-check`), `src/components/tools/VerificadorSsl.astro`, `src/content/ferramentas/verificador-ssl.md`, `src/content.config.ts` (enum `VerificadorSsl`), `src/pages/ferramentas/[slug].astro` (import/render + texto de processamento no servidor), `src/components/CardFerramenta.astro` (ícone), `src/styles/global.css` (estilos `.ssl-*`), `src/data/ferramentas-legado.json` (`ssl-lookup` → `publicada`), `vercel.json` (via sync → 26 redirects).
- **Como funciona (backend):** `api/ssl-check.js` recebe `?host=`, normaliza (aceita URL colada, converte IDN para punycode, remove porta/caminho) e recusa IPs, domínios internos (`localhost`, `.local`, `.internal`, `.home.arpa`) e caracteres inválidos. Resolve o DNS com `dns.lookup(..., { all: true })`, exige que todos os endereços sejam públicos (bloqueio SSRF a faixas privadas, loopback, link-local, CGNAT, ULA, IPv4 mapeado em IPv6, NAT64 etc.) e então conecta via `tls.connect` no IP resolvido, porta 443, com SNI do domínio e `rejectUnauthorized: false` apenas para inspecionar o certificado. A validação é feita em seguida: `tls.checkServerIdentity` (domínio), datas (`expirado`, `aindaNaoValido`) e `socket.authorized`/`authorizationError` (cadeia confiável). Timeout de 8 s, limite de 30 consultas/min por IP (memória por instância, resposta 429 com `Retry-After`), `Cache-Control: no-store`, método apenas GET (405 nos demais).
- **Interface:** campo de domínio + Enter, estados de carregamento/erro, selo de situação (válido, expira em ≤15 dias, expirado, domínio divergente, autoassinado/não confiável, inválido), alertas contextuais sem duplicar causa de domínio/data com cadeia, grade com emissor, titular, validade em UTC, dias restantes, protocolo TLS, criptografia, cadeia, IP:porta, nº de série e SHA-256, lista de domínios cobertos (até 40 na tela, todos na cópia), botão Copiar resultados e proteção por sequência contra respostas fora de ordem. Conteúdo renderizado via `textContent`.
- **Aceite (verificado em Edge headless via CDP no `astro dev`):**
  - `npm run validate` ok (34 arquivos); `npm run sync:redirects` → 26 redirects, 18 rewrites; `npm run build` ok (52 páginas, 44 indexadas no Pagefind).
  - Casos reais: `example.com` → válido (TLSv1.3, SHA-256, 4 certificados na cadeia); URL colada (`https://example.com/...`) consultou `example.com`; `wrong.host.badssl.com` → `dominio-divergente` (Let's Encrypt, SAN `*.badssl.com`); `self-signed.badssl.com` → `invalido`/autoassinado (cadeia 1); `expired.badssl.com` e `untrusted-root.badssl.com` classificados na API como `expirado` e `invalido` (o badssl apresentou instabilidade de rede intermitente no ambiente, com sucesso em nova tentativa).
  - Erros amigáveis e Copiar desabilitado: domínio inexistente, domínio sem registro A (`treezy.com.br`), IP (`8.8.8.8`), `localhost`, texto com espaços e vazio. Nenhum erro JS no console (apenas os 4xx esperados das requisições de teste).
  - Redirect: `/en/tools/ssl-lookup` e `/en/tools/ssl-lookup/` → 301 `/ferramentas/verificador-ssl/`.
- **Observação para a Vercel:** o endpoint usa apenas módulos nativos (`node:dns`, `node:net`, `node:tls`), sem dependências novas; o tempo máximo de execução (DNS + TLS 8 s) cabe no limite padrão das funções (10 s).

### Etapa 4 — Ferramenta: Whois Lookup (ativa) — CONCLUÍDA
- **Escopo:** consulta de dados públicos de registro de domínios via RDAP (HTTPS/JSON), usando a lista oficial de servidores RDAP da IANA; sem fallback para WHOIS legado (porta 43), com mensagem clara para TLDs sem RDAP.
- **Arquivos:** `api/whois-lookup.js` (endpoint serverless), `astro.config.mjs` (plugin `devApiPlugin` com `/api/whois-lookup`), `src/components/tools/WhoisLookup.astro`, `src/content/ferramentas/whois-lookup.md`, `src/content.config.ts` (enum `WhoisLookup`), `src/pages/ferramentas/[slug].astro` (import/render), `src/components/CardFerramenta.astro` (ícone), `src/styles/global.css` (estilos `.whois-*`), `src/data/ferramentas-legado.json` (`whois-lookup` → `publicada`), `vercel.json` (via sync → 28 redirects).
- **Como funciona (backend):** `api/whois-lookup.js` normaliza o domínio (aceita URL colada, IDN para punycode via `new URL`, remove porta/caminho) e recusa IPs, nomes internos e entradas inválidas. Carrega `https://data.iana.org/rdap/dns.json` (cache em memória por 24 h), localiza as bases RDAP do TLD e consulta `{base}/domain/{dominio}`. Cada host RDAP é resolvido por DNS e todos os IPs precisam ser públicos (bloqueio SSRF a faixas privadas, loopback, link-local, CGNAT, ULA, IPv4 mapeado em IPv6, NAT64 etc.); a conexão é feita via `https.request` fixando o IP validado, com SNI/Host do servidor, `rejectUnauthorized: true`, somente HTTPS/porta 443, até 3 redirecionamentos validados, resposta limitada a 1 MB e prazo total de 8,5 s. Mapeia status, eventos (registro, expiração, última alteração, atualização da base, transferência), nameservers, DNSSEC, registrar + contato de abuso e até 20 contatos/entidades a partir do vCard. Limite de 30 consultas/min por IP (429 com `Retry-After`), `Cache-Control: no-store`, somente GET (405 nos demais). Sem dependências novas (`node:dns`, `node:https`, `node:net`).
- **Interface:** campo de domínio + Enter, selo "Registro encontrado", tags traduzidas de status (com aviso para hold/pending/redemption e expiração em ≤30 dias ou expirado), DNSSEC, grade com registrar + IANA ID, contato de abuso, datas (registro, expiração com contagem de dias, última alteração, atualização da base, transferência), handle e servidor RDAP, lista de servidores DNS, cartões de contatos/entidades (papéis, nome, organização, e-mail, telefone, endereço, IDs e handle), estados de carregamento/erro, botão Copiar resultados e proteção por sequência. Renderização via `textContent`.
- **Aceite (verificado em Edge headless via CDP no `astro dev`):**
  - `npm run validate` ok (34 arquivos); `npm run sync:redirects` → 28 redirects, 18 rewrites; `npm run build` ok (53 páginas, 45 indexadas no Pagefind).
  - Consultas reais: `example.com` → 200 via `rdap.verisign.com` (registrar IANA 376, 3 status, DNSSEC ativo, 2 nameservers, 2 entidades); `treezy.com.br` → 200 via `rdap.registro.br` (status Ativo, DNSSEC ativo, 2 nameservers, 3 contatos: titular/administrativo/técnico); URL colada (`https://example.com/algum/caminho?x=1`) → consultou `example.com`; `café.com.br` → punycode `cafe.com.br` retornou registro ativo (4 nameservers, DNSSEC não configurado).
  - Erros amigáveis com Copiar desabilitado: TLD sem RDAP (`example.ao` → explica que a IANA não lista RDAP para `.ao` e que WHOIS legado não é usado), domínio inexistente em `.com.br` e `.com`, IP `8.8.8.8`, `localhost`, texto com espaços e vazio. `POST` → 405 com `Allow: GET`. Nenhum erro JS no console (apenas os 4xx esperados das requisições de teste).
  - Redirect: `/en/tools/whois-lookup` e `/en/tools/whois-lookup/` → 301 `/ferramentas/whois-lookup/`.

### Etapa 5 — Ferramenta: Encurtador de links — CANCELADA (escopo somente-blog)
- **Escopo:** definir mecanismo (API pública × links estáticos via GitHub sem banco) e implementar `encurtador-de-links`.
- **Bloqueio:** depende da decisão do usuário (item 1 das pendências).
- **Aceite:** encurtamento funcional + política de privacidade/limites documentadas na página.

### Etapa 6 — Base de ferramentas client-side + grupo Texto (19) — CONCLUÍDA
- **Escopo:** criar utilitários compartilhados (feedback, cópia, números aleatórios seguros, grafemas, quebras de linha) e implementar as 19 ferramentas de texto, todas processadas no navegador (`processamento: "navegador"`, `grupo: "texto"`, `componente: "FerramentaTexto"`).
- **Arquivos:**
  - `src/scripts/tools/utils.ts` — helpers `el`, `setFeedback`, `clearFeedback`, `bindCopy`, `secureRandomInt` (amostragem sem viés com `crypto.getRandomValues`), `formatarNumero`, `normalizarQuebras`, `dividirLinhas`, `escaparHtml`, `preencherSaida`, `segmentarGrafemas` (`Intl.Segmenter` com fallback) e `inverterGrafemas`.
  - `src/components/tools/FerramentaTexto.astro` — dispatcher único por `ferramenta === '<slug>'`; importado e renderizado em `src/pages/ferramentas/[slug].astro`.
  - `src/components/tools/texto/` — 19 componentes `.astro` autocontidos (lógica em `<script>` TypeScript, sem dependências novas): `SeparadorTexto`, `ExtratorEmails`, `ExtratorUrls`, `CalculadoraTamanhoTexto`, `RemoverLinhasDuplicadas`, `TextoParaVoz`, `ConversorIdnPunycode`, `ConversorMaiusculasMinusculas`, `ContadorDeCaracteres`, `SorteadorDeLista`, `InverterOrdemDasPalavras`, `InverterLetras`, `RemovedorDeEmojis`, `InverterLista`, `OrdenarListaAlfabeticamente`, `GeradorDeTextoInvertido`, `GeradorDeTextoOldEnglish`, `GeradorDeTextoCursivo`, `VerificadorDePalindromo`.
  - `src/styles/global.css` — bloco `/* Ferramentas de texto */` (`.txt-toolbar`, `.txt-options`, `.txt-fields`, `.txt-result`, `.txt-big-output`, `.txt-stats`, `.txt-progress`, estados ok/warn/err), reutilizando `.ssl-details`/`.ssl-detail` no verificador de palíndromo.
  - `src/content.config.ts` (enum `componente` com `FerramentaTexto`), `src/components/CardFerramenta.astro` (ícone do tipo), `src/content/ferramentas/*.md` (19 MDs com frontmatter completo, 5 FAQs e conteúdo próprio).
  - `src/data/ferramentas-legado.json` — as 19 entradas de `grupo: "texto"` passaram de `planejada` para `publicada`.
  - `vercel.json` (via `npm run sync:redirects` → 66 redirects, 18 rewrites).
- **Decisões de implementação:**
  - **Separador de texto:** separadores predefinidos (vírgula, ponto e vírgula, espaço, quebra de linha, tabulação) ou personalizado na entrada e na saída; opções de corte de espaços e descarte de itens vazios.
  - **Extrator de e-mails / URLs:** regex no navegador com validações locais; e-mails aceitam domínio com acentos e exigem TLD ≥ 2 caracteres sem hífen nas pontas; URLs aceitam `http(s)://` e `www.` (opcional), removem pontuação final e parênteses/colchetes/chaves desemparelhados.
  - **Calculadora de tamanho de texto / Contador de caracteres:** contagem por grafemas, palavras, linhas, parágrafos, frases, bytes UTF-8 e estimativas de leitura (200 ppm) e fala (130 ppm); o contador acrescenta limite opcional (280 X, 160 SMS/meta, 150 bio Instagram, 100 título YouTube, 60 título SEO) com barra de progresso (neutra até 80%, atenção até 100%, erro acima).
  - **Texto para voz:** Web Speech API com vozes ordenadas (pt-BR primeiro), velocidade 0,5–2,0×, tom 0–2, texto dividido em trechos de ~220 caracteres, limite de 5.000 caracteres, pausa/retomada/parada/limpeza e tratamento de `voiceschanged` e dos erros `not-allowed`, `canceled` e `interrupted`.
  - **Conversor IDN / Punycode:** codificação pelo hostname da API `URL`; decodificação com implementação local do Punycode (RFC 3492) por rótulo; a detecção de `xn--` é feita no host **como digitado** (o navegador normaliza hosts Unicode para Punycode em `URL.hostname`, o que antes fazia o modo automático decodificar em vez de codificar quando a entrada era `café.com.br`); rótulos `xn--` só com ASCII ou malformados são recusados; aceita URL completa preservando esquema, usuário, porta, caminho, consulta e âncora; recusa IPs, espaços, protocolos não http(s) e domínios sem ponto.
  - **Conversor de maiúsculas e minúsculas:** nove formatos em pt-BR; alternado começa por minúscula e alterna apenas letras; formatos de código (`camel`, `pascal`, `snake`, `kebab`) removem acentos e pontuação; trocar o select reconverte o resultado atual.
  - **Sorteador de lista:** um item ou embaralhamento Fisher-Yates com `crypto.getRandomValues`; resultado em destaque com posição na lista.
  - **Inversões:** palavras (por linha ou texto todo, normalizando espaços; linhas em branco preservadas no modo por linha), letras (por linha ou texto todo, por grafemas) e lista (linhas, com opções de ignorar vazias e numerar).
  - **Removedor de emojis:** remove bandeiras, teclas, `Emoji_Presentation`, pictográficos com seletor de variação (`U+FE0F`), tons de pele e sequências ZWJ, além de resíduos de seletor/ZWJ; símbolos de aparência textual (`©`, `®`, `™`, setas) sem seletor de variação são preservados (`©️`, `™️`, `❤️` são removidos); opções de substituir por espaço e colapsar espaços.
  - **Ordenar lista:** `Intl.Collator('pt-BR')` com `sensitivity: 'base' | 'variant'` e `numeric`; remoção de duplicadas normalizando acentos e caixa quando a opção está ativa; ordem crescente/decrescente estável.
  - **Geradores estilizados:** texto invertido (mapa Unicode com versões maiúsculas/minúsculas, números e sinais, invertendo grafemas por linha); Old English Fraktur clássico (bloco `1D504–1D51C`, exceções `C=212D, H=210C, I=2111, R=211C, Z=2128`; minúsculas `1D51E–1D537`) e Fraktur Bold (`1D56C–1D585` / `1D586–1D59F`); cursivo Script clássico (exceções `B=212C, E=2130, F=2131, H=210B, I=2110, L=2112, M=2133, R=211B`, minúsculas `e=212F, g=210A, o=2134`) e Bold Script (`1D4D0–1D4E9` / `1D4EA–1D503`); letras sem equivalente (acentos, números, símbolos) permanecem.
  - **Verificador de palíndromo:** normalização opcional de caixa, acentos (NFD sem diacríticos) e pontuação/símbolos (mantém letras e números), comparação por grafemas, veredito em destaque e exibição do texto normalizado e invertido.
- **Aceite (verificado em Edge headless via CDP no `astro dev --port 4325`):**
  - `npm run sync:redirects` → 66 redirects (28 + 38) e 18 rewrites; `npm run validate` ok (53 arquivos); `npm run build` ok (**72 páginas**, 65 indexadas no Pagefind); todas as 19 páginas em `dist/ferramentas/<slug>/index.html` e no sitemap; 38 redirects `/en/tools/<slugAntigo>` e `/en/tools/<slugAntigo>/` → 301 `/ferramentas/<slugNovo>/` presentes no `vercel.json`.
  - Script de teste `test-texto.mjs` (CDP): **183 asserções aprovadas, 0 falhas**, sem erros JS de console em nenhuma das 19 páginas. Cobertura: caso principal, troca de opções, entradas vazias/inválidas, limpar, copiar (feedback de sucesso), Enter/submit e contagens.
  - Destaques testados: `café.com.br` ↔ `xn--caf-dma.com.br` (com caminho/query/âncora), `bücher.de`, `例子.中国` e `用户名.中国` (decode/encode) e recusa de `8.8.8.8`, `localhost` e `xn--invalido-.com`; emojis com família ZWJ, bandeira, tecla e `❤️`/`©️`; mapas Old English e cursivo conferidos contra pontos de código esperados; palíndromo com acentos/pontuação (`Socorram-me, subi no ônibus em Marrocos`), números e opções desmarcadas; TTS com limites de 5.000 caracteres, rótulos de velocidade/tom e estado sem vozes no headless.
  - Correções feitas durante os testes: detecção de `xn--` no host digitado (IDN), rejeição de rótulo `xn--` só com ASCII, regex de emojis baseada em `Emoji_Presentation`/`FE0F` (preserva `©`, `®`, `™` textuais) e revisão de exemplos nos MDs (`lisarB`, alternado, texto invertido, exemplo de emojis e ordenação com acentos).

### Etapa 7 — Grupo Conversores (14) — CANCELADA (escopo somente-blog)
- Base64 (4), URL (2), cores, bases numéricas (5), Morse, número por extenso.
- **Aceite:** 14 ferramentas ativas + 14 redirects antigos.

### Etapa 8 — Grupo Geradores e hashes (24) — CANCELADA (escopo somente-blog)
- Links (PayPal, mailto, YouTube com tempo), assinatura, slug, lorem ipsum, número aleatório, UUID v4, bcrypt e hashes (MD2/MD4/MD5/Whirlpool/SHA-1/224/256/384/512/512-224/512-256/SHA3-224/256/384/512) com aviso para algoritmos legados.
- **Aceite:** 24 ferramentas ativas + 24 redirects antigos.

### Etapa 9 — Grupo Imagens (29) — CANCELADA (escopo somente-blog)
- Componente único `ConversorImagem` parametrizado (PNG/JPG/WebP/BMP/ICO/GIF) + 29 MDs com conteúdo próprio.
- **Aceite:** 29 ferramentas ativas + 29 redirects antigos.

### Etapa 10 — Grupo Desenvolvimento (10) — CANCELADA (escopo somente-blog)
- Minificadores HTML/CSS/JS, formatador SQL, entidades HTML, BBCode→HTML, Markdown→HTML, remover tags HTML, parser de User-Agent, parser de URL.
- **Aceite:** 10 ferramentas ativas + 10 redirects antigos.

### Etapa 11 — Data/hora (2), Outros (5) e verificadores client-side (3) — CANCELADA (escopo somente-blog)
- Timestamp ↔ data (2), thumbnail YouTube, leitor QR, leitor de código de barras, leitor EXIF, seletor de cores (5), verificador de força de senha, verificador de MIME, verificador de Gravatar (3).
- **Aceite:** 10 ferramentas ativas + 10 redirects antigos.

### Etapa 12 — Verificadores de rede (10, server-side) — CANCELADA (escopo somente-blog)
- `ping`, `cabecalhos-http`, `verificador-http2`, `verificador-brotli`, `verificador-de-url-segura`, `verificador-de-redirecionamento`, `verificador-de-meta-tags`, `verificador-de-hospedagem`, `consulta-ip-reverso`, `cache-do-google` (adaptar/decidir).
- Endpoints com validação, bloqueio de IP privado, timeout, limite de resposta e rate limit.
- **Aceite:** 10 ferramentas ativas + 10 redirects antigos; testes com URL interna (`127.0.0.1`, `169.254.169.254`) bloqueados.

### Etapa 13 — Ferramentas da plataforma antiga (novas, fora do catálogo de 126) — CANCELADA (escopo somente-blog)
- Gerador de vCard, gerador de página de bio exportável, splash page/pixel (avaliar), e o encurtador da Etapa 5.
- **Aceite:** páginas novas ativas, sem URL antiga correspondente (não entram no mapa de legado).

### Etapa 14 — SEO do catálogo — CANCELADA (escopo somente-blog)
- `FAQPage` + `ItemList` no JSON-LD, titles/descriptions revisados, links internos, sitemap com todas as ativas, validação ampliada de Ferramentas, checagem de links internos.
- **Aceite:** build com 130+ páginas e sitemap completo; `npm run validate` sem erros.

### Etapa 15 — Config central, SEO técnico e AdSense (Fases 2–4 do PLANO-ESTRUTURAL) — SUBSTITUÍDA (replanejar para blog-only)
- `site.json` sem placeholders visíveis, `.env.example`, `SEO.astro` reforçado, OG/logo/icons, `ads.txt`, `AdSlot`, Consent Mode v2, robots com `Mediapartners-Google`, headers/cache.
- **Aceite:** build ok; `/ads.txt` gerado; meta `google-adsense-account` presente quando configurado.

### Etapa 16 — Verificação final do legado e publicação — SUBSTITUÍDA (replanejar para blog-only)

### Etapa 17 — Limpeza para foco exclusivo no blog — CONCLUÍDA
- **Escopo:** remover central de ferramentas, soluções, novidades, empresas parceiras, anuncie/banners, APIs serverless e conteúdo de exemplo fora do blog; simplificar código, dados, legado, CSS, templates e documentação para operação somente-blog (detalhes em `docs/PLANO-LIMPEZA-BLOG.md`).
- **Removidos:** `src/pages/{ferramentas,solucoes,novidades,empresas-parceiras}/`, `src/pages/anuncie.astro`; `src/components/{tools/,CardFerramenta.astro,Banner.astro,CtaSolucao.astro}`; `src/content/{ferramentas,solucoes,novidades,parceiros,campanhas}/`; rascunho `src/content/blog/guia-exemplo-seo-tecnico.md` + capa; `src/data/{categorias-ferramentas,ferramentas-legado}.json`; `src/scripts/`; `api/{meu-ip,ssl-check,whois-lookup}.js`; `public/img/{campanhas,novidades,parceiros,hero-portal.webp}`; `_templates/{campanha,ferramenta,novidade,parceiro,solucao}.md`; dependência `qrcode`.
- **Mantidos:** os **6 artigos publicados de exemplo** e suas capas (conteúdo inicial até a produção editorial), com frontmatter limpo de `ferramentaRelacionada`/`solucaoRelacionada`; campos `patrocinado`/`patrocinador` e selo `.badge-sponsored` (transparência editorial); `CookieBanner` (LGPD); `api/gone.js` e `devLegadoPlugin`.
- **Enxugados:** `src/content.config.ts` (só `blog`, `autores`, `paginas`); `src/lib/conteudo.ts`, `src/lib/seo.ts`, `astro.config.mjs`, `scripts/lib/legado.mjs`, `scripts/validate-content.mjs` (inclui validação de que todo destino de redirect é rota conhecida — nunca 301 para 404), `src/data/{redirects,removidos,navegacao,site}.json`, `Header`/`Footer`, home, páginas do blog, `Artigo.astro`, `busca`, `404`, `rss.xml.ts`, textos institucionais, `global.css` (1873 → 1013 linhas), README, `DESIGN.md` e docs.
- **Legado após a limpeza:** 6 redirects 301 (`/en`, `/en/blog`, `/en/blog/feed`, com e sem barra) e 21 rewrites 410 (incluindo `/en/tools`, `/en/tools/`, `/en/tools/:path*`); rotas do site novo nunca publicadas (`/ferramentas/*`, `/solucoes/*`, `/novidades/*`, `/empresas-parceiras/*`, `/anuncie/` e APIs removidas) → 404 natural.
- **Aceite (verificado):** `npm run validate` ok (13 arquivos); `npm run sync:redirects`/`check:redirects` → 6 redirects, 21 rewrites; `npm run build` ok (**24 páginas**, 22 indexadas no Pagefind, sitemap com 22 URLs, RSS com 6 itens); teste no `astro dev --port 4325` com **80 asserções aprovadas e 0 falhas** (301/410/404/200 e checagens de HTML). Nenhuma referência órfã a ferramentas/soluções/novidades/parceiros/anúncios no código.
- Testes `curl -I` dos 301/410 no domínio real; Search Console + sitemap; GitHub + Vercel + domínio `treezy.com.br`/`www` com HTTPS (skill `vercel-github-dominio`).
- **Aceite:** URLs antigas prioritárias retornando 301/410 corretos no domínio; site 200 em HTTPS; `www` 308 → raiz.

### Etapa 18 — Camada de serviços (Sites, CRM e automação com IA) — CONCLUÍDA
- **Escopo:** reintroduzir a oferta comercial sem descaracterizar o blog: hub `/servicos/`, páginas de Criação de sites, CRM e sistemas e Automação com IA, seção compacta na home (depois de “Últimos artigos”), menu/rodapé, schema `Service`/`hasOfferCatalog`, cards contextuais em 4 artigos e CTA por WhatsApp. Detalhes em `docs/PLANO-SERVICOS.md`.
- **Aceite (verificado):** `npm run validate` ok (16 arquivos); `npm run build` ok (**28 páginas**, 26 indexadas no Pagefind, sitemap com 26 URLs, RSS com 6 itens); 0 flags na auditoria de HTML/JSON-LD/links; probe de serviços no `astro dev` com 42 asserções aprovadas e probe geral com 80/80; 301/410 preservados.

## Pendências atuais (pós-limpeza e pós-serviços)

As decisões antigas das Etapas 5, 8, 12 e 13 continuam encerradas. A camada de serviços foi adicionada na Etapa 18.

As decisões antigas das Etapas 5, 8, 12 e 13 (encurtador, hashes legados, `google-cache-checker` e recursos da plataforma antiga) ficam **encerradas/canceladas** com o foco exclusivo no blog.

1. **Produção editorial:** substituir os 6 artigos de exemplo por artigos reais revisados (pautas sugeridas a partir dos slugs legados: DNS, SSL, senhas, QR Code, UTM, WebP, JSON etc.).
2. **Dados reais:** e-mails editorial e de privacidade (`src/data/site.json` e textos legais), razão social, CNPJ, DPO e endereço; `PUBLIC_GA_ID` e `PUBLIC_ADSENSE_CLIENT` (e `ads.txt` quando houver AdSense).
3. **SEO técnico e publicação:** revisão final de metadados/OG, GitHub + Vercel + domínio `treezy.com.br`/`www` com HTTPS (skill `vercel-github-dominio`), testes `curl -I` dos 301/410 no domínio real e envio do sitemap ao Search Console.
