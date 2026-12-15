# Plano e Execução — Serviços Treezy (camada comercial)

Status: **concluído e verificado em 2026-12-15**
Complementa `docs/SEO-GEO-COPY.md`, `docs/MAPA-DE-PAGINAS.md` e `docs/PLANO-LIMPEZA-BLOG.md`.

## 1. Contexto e objetivo

Depois da limpeza para foco no blog, a operação decidiu voltar a vender serviços na homepage — sem transformar o site em landing page nem tirar destaque do conteúdo editorial. A regra adotada:

- **Blog** atrai e prova autoridade (intenção informacional).
- **Serviços** convertem (intenção comercial).
- **Home** é o hub de marca: editorial primeiro, serviços em uma faixa compacta e equilibrada.

## 2. Decisões confirmadas com o responsável

| Decisão | Escolha |
| :--- | :--- |
| Serviços | 3 frentes: **Criação de sites**, **CRM e sistemas**, **Automação com IA** (a antiga “Automação” + “Inteligência Artificial” da referência foram unidas) |
| URLs | `/servicos/` + `/servicos/criacao-de-sites/`, `/servicos/crm-e-sistemas/`, `/servicos/automacao-com-ia/` |
| Posição na home | 3ª seção: depois de “Em destaque” e “Últimos artigos + sidebar”, antes de “Categorias do blog” |
| CTA / contato | **Somente WhatsApp** comercial: **(21) 99775-1173** (`5521997751173`), com link `wa.me` e mensagem pré-preenchida; botão secundário para `/contato/` |
| Anúncios | Sem `AdSlot` no hub e nas páginas de serviço (mantém a conversão limpa e evita conflito com o CTA) |

As 24 páginas anteriores e suas URLs foram preservadas; o total passou a 28 páginas (24 + hub + 3 serviços) e o sitemap a 26 URLs.

## 3. Evidência de busca (autocomplete Google, pt-BR/Brasil, 15/12/2026)

Coletado via `suggestqueries.google.com` (`hl=pt-BR`, `gl=br`). Volumes mensais continuam `n/d` (sem ferramenta paga na sessão).

| Serviço | Consultas observadas no autocomplete |
| :--- | :--- |
| Criação de sites | `criação de sites`, `criação de sites profissionais`, `criação de sites para empresas`, `criação de sites e landing pages`, `criação de sites com ia`, `desenvolvimento de sites profissionais`, `empresa de criação de sites profissionais`, `serviço de criação de sites`, `site institucional o que é`, `site institucional preço`, `landing page de alta conversão` |
| CRM e sistemas | `sistema crm`, `sistema crm como funciona`, `crm para pequenas empresas`, `sistema crm para pequenas empresas`, `crm sob medida`, `sistema web sob medida`, `sistema de gestão para pequenas empresas`, `implanta crm` |
| Automação com IA | `automação com ia`, `automação com ia para empresas`, `automação com ia para whatsapp`, `automação de processos com ia`, `automação para empresas`, `automação para pequenas empresas`, `agente de ia para whatsapp`, `n8n o que é`, `integrar sistemas` |

## 4. SEO das páginas de serviço

| Página | Title (aba/busca) | H1 | Palavra-chave principal | Schema |
| :--- | :--- | :--- | :--- | :--- |
| `/servicos/` | Serviços Treezy — Sites, CRM e Automação com IA | Serviços Treezy: sites, CRM e automação com IA | serviços digitais para empresas | `BreadcrumbList`, `CollectionPage` + `ItemList` |
| `/servicos/criacao-de-sites/` | Criação de Sites para Empresas e Negócios — Treezy | Criação de sites | criação de sites | `BreadcrumbList`, `Service` |
| `/servicos/crm-e-sistemas/` | CRM e Sistemas Sob Medida para sua Empresa — Treezy | CRM e sistemas | CRM e sistemas sob medida / CRM para pequenas empresas | `BreadcrumbList`, `Service` |
| `/servicos/automacao-com-ia/` | Automação com IA para Empresas: Processos e Atendimento — Treezy | Automação com IA | automação com IA para empresas | `BreadcrumbList`, `Service` |

- **Organization (home)** ganhou `hasOfferCatalog` com as 3 frentes (sem preço).
- **Estrutura de cada serviço**: hero com H1 e CTA → introdução answer-first + seções em pergunta (corpo Markdown) + sidebar “Para quem é / Prazo e condições / Problema que resolve” → “O que está incluído” (escopo) → “Como funciona” (4 etapas) → “Perguntas frequentes” em `<details>` (conteúdo para GEO, sem `FAQPage`) → “Leia antes de contratar” (cards de artigos do blog) → bloco `#contato` com WhatsApp.
- **Internal linking**: hub e serviços linkam para guias do blog; 4 artigos exibem card contextual “Serviço relacionado” via campo `servicoRelacionado` no frontmatter (checklist SEO e WebP → Criação de sites; Automação com IA → Automação com IA; Métricas → CRM e sistemas). Menu principal ganhou “Serviços”; rodapé (Explorar) ganhou “Serviços”.
- **Sem canibalização**: o H1 e o conteúdo principal da home continuam editoriais; os termos comerciais são donos das páginas de serviço (o título da home apenas inclui “Serviços” e a descrição cita as três frentes).

## 5. Home — seção equilibrada

- Inserida entre “Últimos artigos do blog” e “Categorias do blog”, em faixa `s--alt` (a seção de categorias passou a `s` para manter a alternância visual).
- Rótulo “Serviços Treezy”, H2 “Sites, CRM e automação para o seu negócio”, link “Ver serviços e escopo →” e grid de 3 cards iguais (`CardServico`): índice, nome, resumo de uma frase e “Ver escopo →”. Sem banner, sem preço, sem selo e sem CTA colorido extra.
- A hero foi restaurada no formato showcase da referência (foto `hero-portal.webp`, scrim e dock com 2 destaques), com os botões “Ler o blog” e “Ver serviços” (Sobre continua no menu).

## 6. Arquivos criados/alterados

- **Novos**: `src/content/servicos/{criacao-de-sites,crm-e-sistemas,automacao-com-ia}.md`, `src/pages/servicos/index.astro`, `src/pages/servicos/[slug].astro`, `src/components/CardServico.astro`, `src/components/ContatoServicos.astro`, `_templates/servico.md`, `docs/PLANO-SERVICOS.md`.
- **Alterados**: `src/content.config.ts` (collection `servicos` + `servicoRelacionado` no blog), `src/lib/conteudo.ts` (`getPublishedServicos`), `src/lib/seo.ts` (`buildServiceJsonLd`, `hasOfferCatalog`), `src/pages/index.astro`, `src/data/navegacao.json`, `src/data/site.json` (WhatsApp), `src/pages/contato.astro`, `src/content/paginas/{contato,sobre}.md`, `src/layouts/Artigo.astro`, 4 artigos do blog, `src/components/CardServico.astro`/`ContatoServicos.astro`, `src/styles/global.css` (`.faq-list`/`.faq-item`), `src/pages/rss.xml.ts`, `scripts/validate-content.mjs`, `README.md`, `DESIGN.md`, `docs/{MAPA-DE-PAGINAS,SEO-GEO-COPY,GUIA-DE-CONTEUDO,GUIA-DE-DEPLOY,PLANO-IMPLEMENTACAO,PLANO-LIMPEZA-BLOG}.md`.

## 7. Validação e testes

- `npm run validate`: **16 arquivos** verificados (6 artigos, 1 autor, 6 páginas, 3 serviços), sem erros nem avisos.
- `npm run build`: **28 páginas** HTML, **26 indexadas no Pagefind**, sitemap com **26 URLs** (inclui `/servicos/` e os 3 serviços), RSS com 6 artigos (serviços não entram no feed).
- Auditoria de HTML: 28 páginas com um único H1, canonical, JSON-LD válido, titles ≤ 65, descriptions ≤ 160, nenhuma description duplicada e nenhum link interno quebrado.
- Páginas de serviço: `Service`/`CollectionPage` no JSON-LD, FAQ visível, link `wa.me/5521997751173`, sem `AdSlot`.
- `astro dev`: **42 asserções aprovadas** no probe de serviços (rotas 200, H1, titles, schema, WhatsApp, cards relacionados, menu/hero da home, hasOfferCatalog, 410/301 preservados) e **80/80** no probe geral de rotas/copy.
- Capturas de tela (Edge headless, 1280 px) da home, do hub e de `/servicos/criacao-de-sites/` conferidas: seção de serviços compacta e alinhada ao restante da home.

## 8. Próximos passos (opcionais)

1. Cases, portfólio e depoimentos reais somente quando existirem (sem números ou clientes fictícios).
2. Preços ou faixas de investimento apenas se a operação decidir publicar.
3. Ajustar textos de escopo/prazo conforme a proposta comercial real evoluir (editar `src/content/servicos/*.md`).
