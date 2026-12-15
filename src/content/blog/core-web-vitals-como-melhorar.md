---
titulo: "Core Web Vitals em 2026: como melhorar LCP, INP e CLS"
seoTitle: "Core Web Vitals: como melhorar LCP, INP e CLS — Treezy"
resumo: "O que são Core Web Vitals, as faixas boas de LCP, INP e CLS e um plano prático para melhorar a experiência do site e passar no teste do Google."
categoria: "tecnologia-desenvolvimento"
tags: ["core-web-vitals", "performance", "seo-tecnico", "desenvolvimento-web"]
autor: "redacao-treezy"
dataPublicacao: 2026-12-15
imagem: "/img/blog/core-web-vitals-como-melhorar/capa.webp"
imagemAlt: "Pessoa digitando em notebook com um painel de indicadores aberto na tela, sobre mesa de madeira com xícara e caderno"
destaque: true
ordemDestaque: 3
rascunho: false
tipo: "guia"
patrocinado: false
servicoRelacionado: "criacao-de-sites"
fontes:
  - nome: "web.dev — Largest Contentful Paint (LCP)"
    url: "https://web.dev/articles/lcp"
  - nome: "web.dev — Interaction to Next Paint (INP)"
    url: "https://web.dev/articles/inp"
  - nome: "web.dev — Cumulative Layout Shift (CLS)"
    url: "https://web.dev/articles/cls"
  - nome: "web.dev — Web Vitals"
    url: "https://web.dev/articles/vitals"
  - nome: "HTTP Archive — Web Almanac 2025: Performance"
    url: "https://almanac.httparchive.org/en/2025/performance"
  - nome: "PageSpeed Insights"
    url: "https://pagespeed.web.dev/"
  - nome: "Vídeo — PageSpeed Insights e Core Web Vitals explicados"
    url: "https://www.youtube.com/watch?v=u7v_I56KD48"
  - nome: "Vídeo — Web Vitals: o que é, como medir e otimizar"
    url: "https://www.youtube.com/watch?v=Ko-0j8q7C00"
---

**Core Web Vitals** são as três métricas de experiência que o Google usa para medir carregamento, resposta às interações e estabilidade visual de uma página: LCP, INP e CLS. Para passar no teste, os valores precisam ficar dentro da faixa boa em pelo menos 75% das visitas reais, separadamente no celular e no desktop.

## Em resumo

- As faixas boas são LCP até 2,5 segundos, INP até 200 milissegundos e CLS até 0,1.
- A avaliação usa dados de campo de usuários reais (CrUX), no percentil 75, não a nota isolada do Lighthouse.
- Em 2025, 48% dos sites passavam nas três métricas no celular e 56% no desktop, segundo o Web Almanac 2025 do HTTP Archive.
- O maior gargalo costuma ser o LCP, ligado à imagem principal, ao servidor e a scripts que bloqueiam a renderização.

## O que são Core Web Vitals?

Core Web Vitals é o conjunto principal de métricas de experiência de página do Google. Ele mede o que a pessoa sente ao abrir e usar o site:

- **LCP (Largest Contentful Paint)** mede quando o maior elemento de conteúdo visível aparece na tela — em geral a imagem de destaque, um bloco de texto grande ou um vídeo de capa.
- **INP (Interaction to Next Paint)** mede quanto tempo a página leva para responder visualmente a cliques, toques e teclas. Substituiu o FID em março de 2024 e avalia todas as interações, não só a primeira.
- **CLS (Cumulative Layout Shift)** mede o quanto os elementos da página se deslocam sem aviso durante o carregamento. Um botão que muda de lugar quando a pessoa vai clicar conta como deslocamento.

As métricas existem desde 2020, mas o conjunto e os limites mudaram com o tempo. A regra prática atual está consolidada em três números: 2,5 s, 200 ms e 0,1.

## Quais são as faixas boas de LCP, INP e CLS?

| Métrica | O que mede | Bom | Precisa melhorar | Ruim |
| --- | --- | --- | --- | --- |
| **LCP** | Tempo até o maior elemento visível ser renderizado | ≤ 2,5 s | 2,5 s a 4 s | > 4 s |
| **INP** | Tempo de resposta das interações | ≤ 200 ms | 200 ms a 500 ms | > 500 ms |
| **CLS** | Estabilidade visual da página | ≤ 0,1 | 0,1 a 0,25 | > 0,25 |

O Google considera que a página passa quando o percentil 75 das visitas está na faixa boa das três métricas. Na prática: três em cada quatro acessos precisam ter uma experiência boa. Por isso um único teste bonito no seu computador não garante classificação — os dados que contam vêm de pessoas reais, em dispositivos e redes variadas.

## Como o Google mede os Core Web Vitals?

Existem duas fontes de dados, e elas não são intercambiáveis:

- **Dados de campo:** vêm de usuários reais que usam o Chrome e aceitam enviar métricas ao Chrome User Experience Report (CrUX). Aparecem no relatório de Core Web Vitals do Search Console e na aba de dados de campo do PageSpeed Insights. Refletem pessoas de verdade, com 28 dias de janela móvel.
- **Dados de laboratório:** vêm de ferramentas como o Lighthouse, que simula um carregamento em um computador controlado. São ótimos para depurar problemas, mas não representam todos os visitantes.

O PageSpeed Insights mostra os dois. Se as notas divergirem, priorize os dados de campo para decidir o que é urgente e use o laboratório para investigar a causa.

## Como melhorar o LCP: o maior gargalo

O LCP é onde a maioria dos sites falha. A boa notícia é que os problemas costumam se repetir em três lugares: a imagem principal, o servidor e os arquivos que bloqueiam a renderização.

### 1. Imagem principal

- Identifique qual elemento é o LCP. Pode ser uma foto de capa, não necessariamente o título.
- Sirva em formato moderno, como **WebP** ou AVIF, e redimensione para a largura máxima exibida. Uma foto de 4.000 px em um card de 600 px desperdiça banda.
- Não use `loading="lazy"` na imagem principal. Use `loading="eager"` e, se precisar, `fetchpriority="high"`.
- Defina `width` e `height` no HTML para reservar o espaço antes do carregamento.

### 2. Servidor e cache

- Meça o TTFB (tempo até o primeiro byte). Hospedagem lenta ou distante dos visitantes derruba qualquer otimização.
- Use cache de página e CDN quando o público está espalhado pelo país.
- Sites estáticos, gerados no build e entregues por CDN, tendem a ter TTFB baixo sem esforço adicional.

### 3. Recursos que bloqueiam

- CSS e JavaScript no topo da página atrasam a primeira pintura. Adie o que não é necessário para a primeira dobra.
- Fontes externas pedem `font-display: swap` e `preconnect` para o provedor.
- Cada script de terceiro — chat, pixel, banner — é um candidato a carregar depois do conteúdo.

## Como melhorar o INP

O INP sofre quando a página executa tarefas longas de JavaScript no aparelho do visitante.

- **Divida o trabalho:** quebre tarefas longas em partes menores e ceda o controle ao navegador entre elas.
- **Adie terceiros:** carregue chats, mapas e pixels só depois da primeira interação ou com `defer`.
- **Evite hidratar o que não precisa:** em um blog, o conteúdo principal pode ser HTML puro; interatividade só onde há interação real.
- **Reduza o DOM:** listas e páginas com milhares de nós deixam qualquer clique mais lento.
- **Responda visualmente rápido:** um estado de foco, corte ou mudança de cor em até 200 ms faz a página parecer instantânea mesmo quando o processamento termina depois.

## Como melhorar o CLS

O CLS cai quando o layout reserva espaço para o que ainda vai carregar:

- **Imagens, vídeos e iframes:** sempre com `width`/`height` ou `aspect-ratio`.
- **Anúncios:** reserve um espaço com tamanho definido antes de carregar o bloco.
- **Fontes:** use `font-display: swap` com uma fonte de fallback parecida para reduzir o salto de linha.
- **Conteúdo injetado:** nunca insira banners ou avisos acima de conteúdo já visível. A conversão de um pixel de banner custa mais em experiência do que rende em clique.
- **Animações:** anime `transform` e `opacity`, não `top`, `left`, `width` ou `height`.

## Core Web Vitals afetam o ranking do Google?

O Google usa a experiência na página como um dos sinais de classificação, e as Core Web Vitals são a parte mensurável dessa experiência. Isso não significa que uma página rápida vai para o topo por ser rápida: relevância, conteúdo útil, links e autoridade continuam pesando mais. Ter as métricas na faixa boa também melhora conversão, reduz rejeição e ajuda na indexação de páginas mais leve.

Vale lembrar que os dados de campo exigem volume de tráfego para aparecer no Search Console e no CrUX. Sites novos ou com pouco acesso podem usar o PageSpeed Insights em modo de laboratório e uma ferramenta de monitoramento própria até acumular visitas suficientes.

## Passo a passo para auditar e melhorar o seu site

1. **Meça o estado real.** Abra o relatório de Core Web Vitals no Search Console e o PageSpeed Insights para a home, uma página de serviço e um artigo.
2. **Separe celular e desktop.** O Google avalia os dois; no Brasil, a experiência móvel costuma ser a mais crítica.
3. **Comece pelo LCP.** Resolva imagem principal, TTFB e bloqueios de renderização antes de olhar para detalhes.
4. **Procure tarefas longas** no Lighthouse ou nas ferramentas do Chrome DevTools para atacar o INP.
5. **Reserve espaço para tudo que carrega depois** e elimine injeções acima do conteúdo para zerar o CLS.
6. **Corrija e meça de novo.** Compare os dados de campo ao longo de 28 dias; o laboratório responde na hora, o campo demora mais.
7. **Monitore a cada mês.** Um novo widget, banner ou fonte instalado no site pode derrubar o que já estava bom.

## Erros comuns ao otimizar Core Web Vitals

- **Caçar nota 100 no Lighthouse.** A nota de laboratório é uma pista, não a métrica que o Google usa para classificar.
- **Usar lazy loading na imagem de capa.** O elemento de LCP passa a carregar tarde por sua própria causa.
- **Enviar imagem enorme para card pequeno.** Converter para WebP sem redimensionar resolve só metade do problema.
- **Ignorar scripts de terceiros.** Um chat ou banner instalado em uma linha pode ser o maior responsável pelo INP ruim.
- **Esperar resultado imediato.** Os dados de campo levam dias para refletir uma mudança e são uma média móvel de 28 dias.
- **Otimizar só o desktop.** A maior parte do tráfego de blogs e pequenos negócios vem do celular.

## Perguntas frequentes

### Qual a diferença entre dados de campo e dados de laboratório?

Dados de campo vêm de visitantes reais (CrUX) e mostram o que as pessoas experimentam. Dados de laboratório vêm de um teste controlado, como o Lighthouse, e servem para diagnosticar causas.

### O PageSpeed Insights mostra os Core Web Vitals?

Sim. Ele mostra os dados de campo quando disponíveis e, abaixo, os dados de laboratório com sugestões de otimização. Para acompanhar a evolução do site, combine o PageSpeed com o relatório do Search Console.

### Como descubro qual é o elemento LCP da minha página?

No Lighthouse, o relatório de LCP indica o elemento encontrado. Nas ferramentas do desenvolvedor do Chrome, a aba de desempenho também mostra o candidato. Em geral, é a imagem de capa, um título grande ou um vídeo de fundo.

### Core Web Vitals valem para blog e site institucional?

Valem para qualquer página indexável. Em blogs, os pontos que mais importam são imagem de destaque, fontes, scripts de anúncio e comentários, que costumam ser o que há de mais pesado na página.

### Com que frequência devo revisar?

Uma vez por mês no relatório do Search Console é suficiente para a maioria dos sites. Rode uma nova auditoria de laboratório sempre que instalar um script novo, trocar o tema ou mudar a forma de carregar imagens.

## Conclusão

Core Web Vitals não são uma prova única, e sim uma média de experiência de pessoas reais. LCP, INP e CLS apontam exatamente onde agir: imagem principal, tarefas de JavaScript e espaço reservado no layout. Resolver os três melhora a experiência, o ranqueamento e as chances de o site ser citado em buscas com IA.

Se você não quer enfrentar esse trabalho sozinho, conheça o serviço de [criação de sites](/servicos/criacao-de-sites/), que já entrega a base técnica otimizada. Para entender como a velocidade se conecta à visibilidade em IA, leia o guia de [como aparecer no ChatGPT e no Google AI Overviews](/blog/como-aparecer-no-chatgpt/). Mais conteúdos de [Tecnologia e Desenvolvimento](/blog/tecnologia-desenvolvimento/).
