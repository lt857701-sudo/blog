---
titulo: "Link do WhatsApp com mensagem: como criar, testar e medir cliques em 2027"
seoTitle: "Link do WhatsApp com mensagem: criar, testar e medir — Treezy"
resumo: "Aprenda a criar link do WhatsApp com mensagem pronta (wa.me), testar, usar em bio, site e anúncios e medir cliques sem encurtador duvidoso."
categoria: "links-redes-sociais"
tags: ["whatsapp", "whatsapp-business", "link-na-bio", "utm", "qr-code", "analytics"]
autor: "redacao-treezy"
dataPublicacao: 2026-12-17
imagem: "/img/blog/link-whatsapp-com-mensagem/capa.webp"
imagemAlt: "Mãos segurando um smartphone com conversa genérica acima de uma mesa de madeira com notebook, cartão de QR Code e caneca"
destaque: false
rascunho: false
tipo: "tutorial"
patrocinado: false
servicoRelacionado: "criacao-de-sites"
fontes:
  - nome: "WhatsApp Ajuda — Como usar o recurso de conversa em um clique (wa.me)"
    url: "https://faq.whatsapp.com/5913398998672934?lang=pt"
  - nome: "Instagram Ajuda — Adicionar um link ao perfil"
    url: "https://help.instagram.com/362497417173378"
  - nome: "Google Analytics — Criador de URLs para campanhas (UTM)"
    url: "https://support.google.com/analytics/answer/1033867"
  - nome: "Meta for Developers — Preços na Plataforma do WhatsApp Business"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing?locale=pt_BR"
  - nome: "Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)"
    url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
  - nome: "Case de Sucesso — Link do WhatsApp com mensagem pronta: como criar e usar (30/10/2026)"
    url: "https://casedesucesso.com/blog/link-do-whatsapp-com-mensagem-pronta"
  - nome: "Cubo Suite — Como fazer link do WhatsApp com mensagem pronta (15/12/2026)"
    url: "https://www.cubosuite.com.br/blog/link-do-whatsapp"
  - nome: "Vídeo — Como criar link direto para seu WhatsApp (com contagem de cliques) — TutorialTec"
    url: "https://www.youtube.com/watch?v=Za7BQqjnH4c"
  - nome: "Vídeo — Link do WhatsApp com mensagem personalizada — Daiane Aysel"
    url: "https://www.youtube.com/watch?v=2IWaaImu9Ug"
  - nome: "Vídeo — Como criar link de WhatsApp com mensagem personalizada e QR Code — Design de Conversão"
    url: "https://www.youtube.com/watch?v=rvELd-3mvnQ"
---

**Link do WhatsApp com mensagem** é um endereço do tipo `wa.me` que abre uma conversa com o seu número já com um texto no campo de digitação. A pessoa ainda precisa tocar em enviar, e pode editar ou apagar o texto antes. O formato é `https://wa.me/55DDDNUMERO?text=TEXTO%20CODIFICADO`: código do país, DDD e número só com dígitos, seguidos de `?text=` e a mensagem codificada para URL.

O recurso é oficial do WhatsApp, gratuito e funciona no celular, no WhatsApp Web e no WhatsApp Desktop. Isso não significa que ele substitua um sistema de atendimento. O link apenas elimina a etapa de salvar o número na agenda. Para medir cliques, acompanhar conversas e automatizar respostas, é preciso combinar o link com uma página intermediária, marcação de campanha ou uma API oficial.

## Qual é o formato de um link do WhatsApp com mensagem?

A base vem da Central de Ajuda do WhatsApp. O número precisa estar completo, em formato internacional, sem zeros, parênteses, traços, espaços e sem o sinal de mais. No Brasil, isso significa `55` (código do país), mais o DDD com dois dígitos e o número com oito ou nove dígitos. Para o celular fictício `(11) 91234-5678`, a sequência fica `5511912345678`.

A mensagem pronta é opcional. Quando você quer que o cliente encontre um texto escrito, acrescenta `?text=` e o conteúdo codificado. Para o exemplo acima, a mensagem “Olá, quero um orçamento” fica `Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento` depois do `text=`. O link completo fica assim:

`https://wa.me/5511912345678?text=Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento`

Não use esse número para enviar mensagem de teste; ele é só uma ilustração. Troque pelos dígitos do seu próprio número de atendimento.

## Como criar o link do WhatsApp com mensagem passo a passo

1. **Confirme o número de atendimento.** Use a linha que a empresa realmente responde, com horário e responsável definidos. Se o número é de celular, mantenha o nono dígito. Se for fixo com WhatsApp Business, confira o DDD e o número sem o zero inicial.
2. **Limpe o número.** Remova `+`, parênteses, hífen, espaços e o zero antes do DDD. O resultado no Brasil terá 13 dígitos para celular (55 + DDD + 9 dígitos) ou 12 para fixo (55 + DDD + 8 dígitos).
3. **Escreva a mensagem.** Curta e com contexto: “Olá, vim pelo site e quero falar sobre um orçamento” ou “Olá, quero saber se o produto tem em estoque”. Evite escrever dados pessoais ou informações que a pessoa não queira enviar sem pensar.
4. **Codifique o texto.** Espaços viram `%20`, quebras de linha viram `%0A`, vírgulas viram `%2C`, interrogações viram `%3F`, `&` vira `%26` e `#` vira `%23`. Acentos precisam de codificação própria (`á` vira `%C3%A1`, `ç` vira `%C3%A7`). Um codificador de URL gratuito ou a função `encodeURIComponent()` do navegador resolve isso sem erro.
5. **Monte e teste.** Junte `https://wa.me/`, o número e `?text=` com a mensagem codificada. Abra em um celular diferente do número de atendimento e em um computador. A conversa deve abrir com o número certo e o texto completo no campo, sem entrar em conversa já existente ou mostrar número inválido.

Se você não quiser montar o endereço à mão, geradores gratuitos que fazem apenas a junção de número e texto e a codificação resolvem. Eles não são obrigatórios. O que importa é conferir o resultado antes de colar no site, na bio ou em um anúncio.

## Quais erros fazem o link do WhatsApp não funcionar?

| Erro | O que acontece | Como corrigir |
| --- | --- | --- |
| Sinal de mais, parênteses ou traços no número | O link abre erro ou aponta para um contato errado | Deixe somente os dígitos, incluindo DDI e DDD |
| Zero antes do DDD | O número fica com a sequência errada | Use DDD sem o zero inicial; no Brasil, o DDI é 55 |
| Texto sem codificação | Espaços, acentos ou quebras quebram o link ou o texto chega pela metade | Use `%20`, `%0A` e a codificação percentual para acentos |
| Número sem WhatsApp ativo | A conversa não abre | Teste o número em outro celular antes de divulgar |
| Mensagem longa demais | O cliente recebe um texto que parece uma propaganda e apaga | Prefira uma frase curta e deixe a conversa se desenrolar no chat |
| Misturar link de grupo com link de conversa | O destino não é a equipe de atendimento | Convite de grupo usa `chat.whatsapp.com`; atendimento usa `wa.me` |

O teste com outro aparelho evita o erro mais comum: abrir o link no próprio celular da empresa e achar que o resultado está certo só porque a conversa consigo mesma abriu. Peça para uma pessoa da equipe ou para um conhecido abrir o link, enviar a mensagem e confirmar onde ela chegou.

## Onde colocar o link do WhatsApp com mensagem?

Use destinos diferentes para mensagens diferentes. Quando todo mundo clica no mesmo botão com o mesmo texto, você até consegue conversar, mas não descobre se o contato veio do site, da bio, do stories ou de um cartão.

| Onde usar | Mensagem que funciona | Cuidado |
| --- | --- | --- |
| Site, página de serviço ou landing page | “Olá, vim pelo site e quero falar sobre um orçamento” | Não esconda o botão no rodapé; em página de serviço, deixe o contato ao alcance do polegar no celular |
| Bio do Instagram ou de outra rede | “Olá, vim pelo Instagram e quero saber mais” | O Instagram permite adicionar até cinco links no perfil, em Editar perfil, conforme a Central de Ajuda. Escolha um destino principal |
| Story, Reels, anúncio de clique para WhatsApp | “Olá, vim pelo anúncio e quero informações” | Use uma mensagem alinhada ao anúncio; o cliente precisa reconhecer a oferta assim que a conversa abrir |
| E-mail, proposta comercial e assinatura | “Olá, vim pelo e-mail e quero tirar uma dúvida” | Facilite também o contato para quem prefere não gastar dados móveis |
| Cardápio, cartão de visita e vitrine | QR Code gerado a partir do mesmo link | Teste a leitura impressa com o celular de um cliente; luz, tamanho e contraste fazem diferença |

Para a bio, o bom link leva direto ao atendimento? Se o seu negócio vive de conversa e orçamento, sim. Se você precisa explicar a oferta antes do contato, vale usar uma página leve no seu domínio que apresente o serviço e leve ao WhatsApp depois. O Instagram também oferece, em alguns tipos de conta, um botão direto de WhatsApp no perfil; ele complementa o link, mas não o substitui.

## Como medir cliques no link do WhatsApp com UTM?

O `wa.me` leva a pessoa para fora do seu site, então o Google Analytics 4 não registra aquela conversa como uma sessão sua. O clique no link não aparece automaticamente como visita, e parâmetros UTM colados no endereço do WhatsApp não vão surgir no relatório do GA4. É preciso criar um caminho mensurável antes de abrir a conversa.

Existem duas formas práticas. A primeira é uma página intermediária no seu domínio, por exemplo `https://treezy.com.br/servicos/criacao-de-sites/?utm_source=instagram&utm_medium=bio&utm_campaign=servico-sites-2026`. Nela, a pessoa entende o serviço e clica em um botão “Falar no WhatsApp” que aponta para o `wa.me`. O GA4 mede a visita à página e o clique no botão.

A segunda é registrar um evento de clique externo no GA4 para o botão que aponta para `wa.me`. Quando o botão é acionado, o evento guarda a página, o dispositivo e a origem da campanha. As duas abordagens podem ser combinadas. O que não ajuda é colar um UTM no endereço do WhatsApp e esperar que ele apareça no relatório, porque o destino final é o aplicativo do WhatsApp, não uma página do seu domínio.

| Origem | Como marcar | O que você consegue medir |
| --- | --- | --- |
| Bio do Instagram | Link para página do seu site com `utm_source=instagram&utm_medium=bio` ou mensagem pronta específica | Cliques na página, sessões e conversas que citam a origem |
| Anúncio | UTM na URL de destino e mensagem pronta que identifica a campanha | Custo por conversa, origem do contato e resposta do time |
| E-mail ou proposta | Link rastreável ou página intermediária com evento de clique | Interesse de quem já está em contato |
| Impresso ou vitrine | QR Code apontando para a página rastreável | Leitura do QR Code, visitas e conversas iniciadas |

Use `utm_source`, `utm_medium` e `utm_campaign` como mínimos, em minúsculas, sem espaços e com hífen no lugar de palavras compostas. O Google Analytics tem um criador de URLs de campanha que ajuda a montar o endereço. Também defina um padrão para toda a equipe; caso contrário, `instagram`, `Instagram` e `insta` viram três origens diferentes no relatório.

## Link do WhatsApp ou API oficial?

O link `wa.me` é o caminho simples para uma pessoa iniciar a conversa. Ele serve muito bem para site, bio, anúncio e QR Code, e não exige aprovação da Meta nem mensalidade. O limite é que o atendimento continua dependendo de quem estiver com o celular ou com o computador para responder.

Quando o volume cresce, a empresa precisa de várias atendentes no mesmo número, registro automático no CRM, distribuição de leads, templates aprovados e histórico único, o caminho natural é a plataforma oficial do WhatsApp Business (API oficial). Nesse caso, a Meta cobra por mensagem entregue e a operação tem custos próprios. Desde 1º de outubro de 2026, no Brasil, as mensagens de serviço custam R$ 0,035 depois das primeiras 1.000 grátis por mês em cada número, na tabela de outubro de 2026, e as mensagens de marketing custam R$ 0,3217. Mensagens do cliente para a empresa não são cobradas.

É importante não confundir os dois caminhos. Ferramentas que automatizam o WhatsApp comum por QR Code não oficial podem bloquear o número e interromper a operação inteira. Para um começo, o link resolve o primeiro contato. Quando a conversa virar gargalo, vale conhecer o funcionamento e os custos de um [agente de IA para WhatsApp](/blog/agente-de-ia-no-whatsapp/) e o serviço de [automação com IA](/servicos/automacao-com-ia/).

## Checklist antes de divulgar

- [ ] O número está em formato internacional, só com dígitos, com DDI e DDD corretos.
- [ ] A mensagem está curta, codificada e faz sentido fora do contexto do anúncio.
- [ ] O link foi aberto em um celular diferente do número de atendimento e no computador.
- [ ] O destino é a conversa de atendimento, não um grupo ou outro contato.
- [ ] A mensagem identifica a origem (site, bio, anúncio, impresso) sem parecer robótica.
- [ ] A página de destino carrega rápido no celular e tem o botão de WhatsApp visível.
- [ ] Existe um evento ou uma página intermediária para medir cliques no GA4.
- [ ] Se você usa QR Code impresso, ele foi testado em luz boa e a uma distância realista.
- [ ] O texto não pede ao cliente para enviar documentos ou dados sensíveis antes de qualquer conversa.
- [ ] A equipe sabe quem responde e dentro de qual horário.

Para receber esses cliques em uma página leve e preparada para SEO, conheça o serviço de [criação de sites](/servicos/criacao-de-sites/) da Treezy. Se você ainda está decidindo entre montar uma página sozinho ou contratar alguém, veja [criar site com IA](/blog/criar-site-com-ia/) e [quanto custa um site profissional](/blog/quanto-custa-um-site-profissional/). Para automatizar o atendimento depois que as conversas começarem a chegar, o guia de [automação com IA para empresas](/blog/automacao-com-ia-para-empresas/) mostra por onde seguir.

## Perguntas frequentes

### Como criar link do WhatsApp com mensagem pronta?

Monte `https://wa.me/55DDDNUMERO?text=` e adicione a mensagem codificada para URL. Use DDI 55, DDD e número só com dígitos, sem espaços, parênteses ou traços. Teste em outro celular e no computador antes de divulgar.

### O link envia a mensagem sozinho?

Não. A mensagem aparece no campo de digitação da conversa, mas a pessoa precisa tocar no botão de enviar. Ela também pode editar ou apagar o texto. Isso é vantagem para privacidade e para o letramento digital, e deve estar claro em qualquer campanha.

### Posso colocar o link do WhatsApp na bio do Instagram?

Pode. O Instagram permite adicionar até cinco links ao perfil, em Editar perfil, segundo a Central de Ajuda. Alguns tipos de conta também podem exibir um botão direto de WhatsApp. Em ambos os casos, use uma mensagem que identifique que o contato veio do Instagram.

### Como saber quantas pessoas clicaram no link do WhatsApp?

O aplicativo do WhatsApp não entrega um relatório de cliques do `wa.me` para a empresa. Para medir, use uma página intermediária no seu domínio com UTM e o botão de WhatsApp, um evento de clique externo no GA4 ou um redirecionamento com contagem de cliques. Também vale comparar o volume de conversas que chegam com cada mensagem pronta.

### Posso usar o link em anúncios pagos?

Pode. Anúncios que levam ao WhatsApp devem cumprir as políticas da plataforma e da Meta, e a mensagem pronta deve bater com o que o anúncio promete. A Meta tem regras específicas para conversas iniciadas por anúncios de clique para WhatsApp, inclusive uma janela de benefício gratuita em alguns casos; confira a política vigente antes de montar a campanha.
