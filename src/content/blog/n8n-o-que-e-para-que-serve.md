---
titulo: "n8n em 2027: o que é, para que serve, é gratuito? Quanto custa e como começar"
seoTitle: "n8n: o que é, é grátis e quanto custa em 2027 — Treezy"
resumo: "n8n automatiza fluxos entre apps, APIs e IA. Veja o que é, como funciona, se é grátis, preços oficiais do n8n Cloud e quando vale para sua empresa."
categoria: "produtividade-digital"
tags: ["automacao", "inteligencia-artificial", "agentes-de-ia", "produtividade", "pequenas-empresas"]
autor: "redacao-treezy"
dataPublicacao: 2026-12-22
imagem: "/img/blog/n8n-o-que-e-para-que-serve/capa.webp"
imagemAlt: "Profissional de camisa azul-clara em um escritório iluminado apontando para um notebook que exibe um diagrama de automação de fluxos em blocos conectados"
destaque: false
rascunho: false
tipo: "guia"
patrocinado: false
servicoRelacionado: "automacao-com-ia"
fontes:
  - nome: "n8n Docs — documentação oficial e conceitos de workflows"
    url: "https://docs.n8n.io/"
  - nome: "n8n — Planos e preços oficiais (consultado em 22/12/2026)"
    url: "https://n8n.io/pricing/"
  - nome: "n8n Docs — Community license e Sustainable Use License"
    url: "https://docs.n8n.io/n8n-community-license/"
  - nome: "n8n Docs — Hospedagem e instalação auto-hospedada"
    url: "https://docs.n8n.io/deploy/host-n8n/"
  - nome: "n8n — Comparação oficial com Activepieces (nós nativos e licença)"
    url: "https://n8n.io/vs/activepieces"
  - nome: "Brasil — Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)"
    url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
---

**n8n** é uma plataforma de automação de fluxos de trabalho fair-code que conecta aplicativos, APIs, bancos de dados e modelos de inteligência artificial em sequências visuais chamadas workflows. Ela pode rodar no n8n Cloud, com planos pagos, ou em servidor próprio na Community Edition, que é gratuita sob a Sustainable Use License.

Quem chega ao n8n costuma estar tentando resolver um problema concreto: uma tarefa que passa por planilha, formulário, WhatsApp, CRM e e-mail, sempre na mesma ordem, sempre dependendo de alguém copiando informação de uma tela para outra. O n8n entra justamente nesse meio de caminho. Ele não substitui o CRM nem o sistema de atendimento; ele liga os sistemas e executa as regras entre eles.

A escolha entre nuvem e auto-hospedagem muda custo, manutenção e controle de dados. Também muda a resposta para a pergunta “o n8n é gratuito?”. Nas próximas seções você encontra o que a ferramenta faz, como funciona, os preços oficiais consultados em 22 de dezembro de 2026 e os pontos que precisam entrar na conta antes de adotar.

> **Em resumo**
> - O n8n é uma plataforma fair-code de automação de workflows que conecta aplicativos, APIs, bancos de dados e modelos de IA em um editor visual.
> - A Community Edition auto-hospedada é gratuita sob a Sustainable Use License; o n8n Cloud tem teste de 14 dias e planos pagos.
> - Preços oficiais em 22/12/2026 com cobrança anual: Starter €20/mês, Pro €50/mês, Business €667/mês e Enterprise sob consulta.
> - Vale a pena quando o processo passa por várias ferramentas e tem regra clara. O custo total inclui infraestrutura, APIs externas e manutenção.

## O que é n8n e para que serve?

O n8n é uma ferramenta de automação de workflows com licença fair-code que reúne recursos de IA e automação de processos de negócio. Na prática, você monta um fluxo ligando blocos: um evento dispara a automação, os nós seguintes leem dados, tomam decisões, chamam serviços externos e registram o resultado.

A [documentação oficial da n8n](https://docs.n8n.io/) descreve a plataforma como uma ferramenta de automação de fluxos de trabalho fair-code que combina recursos de IA com automação de processos de negócio. Essa definição ajuda a separar o n8n de duas categorias com que ele costuma ser confundido: ferramentas de integração ponto a ponto e plataformas de agentes de IA. O n8n faz as duas coisas no mesmo editor visual, com opção de incluir código quando o fluxo exige.

Os componentes principais são poucos:

| Peça | O que faz | Exemplo prático |
| --- | --- | --- |
| Workflow | Organiza todo o fluxo, do gatilho até a última ação | Lead entra por formulário, é validado, vai para o CRM e gera aviso ao vendedor |
| Gatilho | Define quando o fluxo começa | Novo registro em uma planilha, chamada webhook, horário agendado ou mensagem recebida |
| Nó | Executa uma ação ou integração | Consultar um CEP, enviar e-mail, criar contato no CRM, chamar uma API ou rodar um agente de IA |
| Execução | É uma rodada completa do workflow | Cada vez que o fluxo roda, seja por agendamento ou evento, conta como uma execução |

A página de preços afirma que todos os planos incluem todas as integrações, e a [comparação oficial com o Activepieces](https://n8n.io/vs/activepieces) cita mais de mil nós nativos, além da opção de fazer chamadas HTTP para qualquer API. Os planos atuais também listam nós de IA, agentes, MCP Server Trigger e MCP Client. Para uma empresa que precisa conectar um sistema antigo a uma ferramenta nova, isso costuma pesar mais do que o tamanho do catálogo: a possibilidade de usar um nó nativo quando existe e uma chamada HTTP quando não existe.

## Como o n8n funciona na prática?

O n8n funciona como uma esteira de decisões. O gatilho inicia a execução, cada nó recebe os dados do anterior, transforma ou envia esses dados e passa o resultado adiante. O desenho visual ajuda a enxergar onde o fluxo pode falhar, mas a lógica continua sendo a mesma de um script: entrada, regras, saída e tratamento de erro.

Um exemplo comum em pequenas empresas é o fluxo de captação de leads. O contato preenche um formulário no site. O gatilho recebe os dados. O primeiro nó valida se o telefone tem o formato certo e se o campo de consentimento foi marcado. O segundo consulta se aquele e-mail já existe no CRM. O terceiro cria ou atualiza o contato. O quarto envia uma mensagem inicial pelo WhatsApp, com modelo aprovado quando o canal exige. O quinto registra data, origem e campanha em uma planilha de acompanhamento. Se qualquer etapa falhar, o fluxo pode mandar um alerta para a equipe em vez de perder o lead em silêncio.

Outros usos comuns:

- **Atendimento:** receber mensagens de um formulário ou chatbot, classificar o assunto, abrir ticket e encaminhar para uma pessoa com o histórico da conversa.
- **Marketing:** cruzar leads de anúncios e do site, padronizar UTMs, evitar contatos duplicados e atualizar a etapa do funil.
- **Financeiro:** ler comprovantes ou planilhas, organizar lançamentos e avisar responsáveis quando um pagamento ou nota foge do padrão.
- **SEO e conteúdo:** monitorar páginas, coletar dados de Search Console e de ferramentas de palavra-chave, organizar pautas e gerar relatórios periódicos.
- **Operações:** sincronizar pedidos entre loja, transportadora e sistema de gestão, reduzindo tarefas manuais repetitivas.

O limite está na qualidade do processo. Automatizar uma sequência que ninguém conseguiu explicar só acelera o erro. Antes de montar o workflow, vale desenhar o passo a passo em papel ou em um quadro e marcar quem faz cada etapa hoje, qual sistema é a fonte da verdade em cada dado e o que deve acontecer quando uma chamada externa falhar.

### n8n Cloud ou auto-hospedado: qual escolher?

| Critério | n8n Cloud | Community Edition auto-hospedada |
| --- | --- | --- |
| Onde roda | Nos servidores da n8n, com dados hospedados na União Europeia (Frankfurt, Alemanha) | No servidor escolhido pela sua empresa, em nuvem ou infraestrutura própria |
| Custo de software | Planos mensais por volume de execuções | Gratuita sob a Sustainable Use License |
| Custo indireto | Assinatura, conforme o plano | Servidor, backup, monitoramento, atualizações e mão de obra técnica |
| Manutenção | A n8n cuida da infraestrutura | Sua equipe ou seu fornecedor cuida de instalação, sistema operacional, atualização e segurança |
| Controle e dados | Serviço gerenciado, com dados na região indicada pela n8n | Você define onde os dados ficam e como acessar |
| Colaboração e governança | Recursos variam do Starter ao Enterprise; SSO e LDAP aparecem nos planos superiores | Depende da edição e da configuração da sua instância |

Para uma empresa sem equipe técnica, o n8n Cloud costuma ser o caminho mais direto: alguém cria o fluxo, ativa e acompanha. Para quem já tem servidor, política de dados própria ou precisa manter os fluxos dentro da rede, a edição auto-hospedada dá controle em troca de responsabilidade operacional. Não existe resposta universal; a pergunta é quem vai atualizar a instância daqui a seis meses.

## O n8n é gratuito?

Sim, com condições. A Community Edition, versão auto-hospedada do n8n, é gratuita sob a Sustainable Use License, a licença fair-code da própria empresa. A [documentação de licenças](https://docs.n8n.io/n8n-community-license/) diz que você pode usar a versão comunitária para ajudar a rodar o seu negócio, em projetos pessoais, estudos e pesquisas, e cobrar pelo trabalho de criação, configuração e manutenção de workflows de clientes, desde que esses clientes não tenham acesso ao editor para criar ou alterar os fluxos.

A mesma documentação aponta os limites. Você precisa de licença comercial se pessoas fora da sua organização puderem construir ou configurar workflows, seja no editor da n8n, em uma interface própria, pela API, por MCP ou por um agente de IA agindo por elas. A licença também não permite redistribuir o software de forma comercial. Fair-code significa que o código está disponível e pode ser inspecionado e estendido, mas as regras de uso comercial são definidas, diferentes do que se espera de uma licença open source permissiva.

O n8n Cloud não é gratuito. A página de preços do n8n oferece um teste de 14 dias com recursos do Pro e sem necessidade de cartão de crédito; para o teste do plano Business, a mesma página informa que o cartão é exigido. Depois do teste, os planos pagos são cobrados conforme o número de execuções mensais e o nível de recursos.

## Quanto custa o n8n por mês em 2027?

Os valores abaixo são os preços oficiais do n8n Cloud publicados na [página de preços](https://n8n.io/pricing/) em 22 de dezembro de 2026, em euro, para cobrança anual. A própria página informa a economia de 17% no pagamento anual e exibe a opção mensal; o valor muda conforme o ciclo de cobrança, impostos, câmbio e alterações da tabela, então use esta referência para planejar, não como proposta contratual.

| Plano | Preço mensal com cobrança anual | Execuções mensais | Destaques do plano |
| --- | --- | --- | --- |
| Cloud Starter | €20/mês | 2,5 mil execuções com etapas ilimitadas | 1 projeto compartilhado, 5 execuções simultâneas, agentes, MCP e nós de IA, 1,6 mil créditos do Assistant por mês, modelos de IA sem chave de API, suporte por fórum |
| Cloud Pro | €50/mês | 10 mil execuções com etapas ilimitadas | 3 projetos compartilhados, até 50 execuções simultâneas, 7 dias de insights, até 9,6 mil créditos do Assistant, funções de administrador, avaliações de fluxos e histórico de workflows |
| Business | €667/mês | 40 mil execuções com etapas ilimitadas | Plano self-hosted, 6 projetos compartilhados, SSO e LDAP, 30 dias de insights, múltiplos ambientes, modo fila, versionamento com Git |
| Enterprise | Sob consulta | Personalizado | Recursos de segurança e governança, SSO e SCIM, endpoint de segredos externo, log streaming, retenção estendida e suporte dedicado com SLA |
| Community Edition | Sem cobrança da n8n | Depende da sua infraestrutura | Executa no servidor da sua empresa; você paga hospedagem, manutenção e operação |

A cobrança é por execução do workflow inteiro, não por passo. A página de preços dá um exemplo útil: um fluxo agendado para rodar uma vez por dia gera cerca de 30 ou 31 execuções por mês; um fluxo que roda a cada cinco minutos fica na faixa de 8,6 mil a 8,9 mil execuções mensais. Isso ajuda a comparar o volume com o limite do plano antes de escolher.

No custo total entram itens que não aparecem na assinatura do n8n. Se você usa a Community Edition, a infraestrutura é sua responsabilidade. Se contrata serviços de terceiros, como APIs de WhatsApp Business, modelos de IA fora do crédito incluído, bancos de dados ou ferramentas de observabilidade, cada um cobra separadamente. Para a n8n Cloud, a página de preços diz que os dados dos planos hospedados ficam em servidores em Frankfurt, na Alemanha, e que a edição Community pode rodar onde você decidir.

## n8n é seguro e atende à LGPD?

O n8n oferece recursos importantes para segurança, mas nenhuma ferramenta torna uma empresa conforme sozinha. A tabela de planos de n8n Cloud lista armazenamento criptografado de credenciais em todos os planos, controles de uso de IA, e SSO e LDAP a partir do Business. Para segurança avançada, o Enterprise inclui SCIM, endpoint externo de segredos, log de auditoria e streaming de logs. Na Community Edition, a segurança depende de como o seu servidor e os backups são configurados.

Para a LGPD, o ponto de partida é saber quais dados entram em cada execução. Um workflow que envia nome, telefone e histórico de conversa para três serviços diferentes precisa de base legal para esse tratamento, finalidade definida, acesso restrito e política de retenção. A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) se aplica a esses fluxos, e a contratação de fornecedores deve considerar o papel de cada parte como controladora ou operadora de dados.

Alguns cuidados práticos antes de deixar um workflow em produção:

- Dê ao fluxo apenas as credenciais necessárias, de preferência com usuários próprios de integração.
- Evite trafegar dados sensíveis em mensagens de alerta ou em logs de execução.
- Deixe aprovação humana em ações com impacto financeiro, jurídico ou no relacionamento com o cliente. A página de preços atual do n8n cita aprovação humana para chamadas de ferramentas de agentes entre os recursos.
- Registre quem mudou o fluxo, quando mudou e como testar a alteração.
- Se usar a nuvem, avalie se a região dos dados e o contrato do fornecedor atendem às exigências da sua empresa. Se usar auto-hospedagem, cuide de patches, backup e controle de acesso ao servidor.

## n8n vale a pena para pequenas empresas?

O n8n tende a valer a pena quando existe um processo recorrente que passa por três ou mais ferramentas, já tem uma rotina mínima descrita e gera custo ou risco quando alguém esquece uma etapa. Também faz sentido quando a empresa quer começar com IA de forma controlada, conectando um modelo a um fluxo de trabalho em vez de soltar um agente sobre dados críticos.

Há situações em que ele não é o primeiro passo. Se o problema é só um lembrete simples entre duas ferramentas, uma regra nativa do próprio aplicativo pode resolver. Se ninguém na empresa vai conseguir atualizar um servidor e o processo é crítico, o n8n Cloud ou um parceiro de implantação passa à frente da auto-hospedagem. E se a empresa ainda não tem um CRM ou uma base organizada, o primeiro projeto provavelmente é organizar o processo, não automatizá-lo.

A conta de retorno fica mais clara quando o projeto tem indicador. Meça o tempo gasto antes em uma tarefa repetitiva, o volume de vezes que ela roda por mês, quantos erros manuais acontecem e onde o cliente espera mais. Depois do piloto, compare o mesmo período com os mesmos critérios. Não é a quantidade de fluxos criados que mostra valor; é o tempo liberado, o erro evitado e a resposta mais rápida para quem compra.

No Treezy, o trabalho de automação com IA começa por entender o processo e escolher um primeiro uso que possa ser testado sem parar a operação. O guia de [automação com IA para empresas](/blog/automacao-com-ia-para-empresas/) mostra como priorizar processos, e o serviço de [automação com IA](/servicos/automacao-com-ia/) explica o escopo de uma implantação. Se o processo envolve atendimento no WhatsApp, vale ler também [agente de IA para WhatsApp](/blog/agente-de-ia-no-whatsapp/). E se o problema seguinte for o acompanhamento comercial, o guia de [CRM para pequenas empresas](/blog/crm-para-pequenas-empresas/) ajuda a decidir onde o n8n se conecta ao CRM.

## Como começar com n8n em 5 passos

1. **Escolha um processo e defina o resultado esperado.** Descreva a entrada, a saída e quem acompanha o fluxo. Um projeto com um único objetivo claro costuma ser mais fácil de validar do que um “piloto de automação geral”.
2. **Mapeie os sistemas e as regras.** Anote cada aplicação, a credencial necessária, o campo que identifica o registro e o que você não quer que o fluxo altere. Isso evita surpresas como duplicidade de contatos ou e-mails repetidos.
3. **Decida entre Cloud e auto-hospedagem.** Para começar rápido, o n8n Cloud permite testar fluxos sem instalar nada. Se a empresa precisa manter os dados em infraestrutura própria, instale a Community Edition seguindo a documentação de host, configure backups e atualizações desde o início.
4. **Monte um fluxo pequeno e teste com dados fictícios.** Comece pelo caminho principal e deixe o tratamento de erro para a segunda rodada. Use dados de teste até confirmar que cada nó responde como esperado. A documentação de n8n tem um guia para construir o primeiro workflow e o primeiro agente.
5. **Ative com monitoramento e revise em ciclos.** Acompanhe as execuções nos primeiros dias, configure alertas para falhas e estabeleça uma data para rever o fluxo. Processos mudam; o workflow precisa acompanhar a mudança ou vira uma nova fonte de problema.

## Perguntas frequentes

### O n8n é open source?

O n8n usa uma licença fair-code, a Sustainable Use License, com código disponível e regras próprias para uso comercial. Não é uma licença open source permissiva como MIT. Para uso interno, projetos pessoais e prestação de serviços em torno de fluxos, a Community Edition é gratuita. Para terceiros criando ou editando workflows, a documentação exige licença comercial.

### O que é um node no n8n?

Node, ou nó, é o bloco que executa uma ação dentro do workflow. Ele pode ler dados de um aplicativo, enviar informação, fazer uma chamada HTTP, aplicar uma regra ou conversar com um modelo de IA. O fluxo visual é a ligação desses nós, do gatilho até a última etapa.

### O n8n é gratuito?

A versão auto-hospedada Community Edition é gratuita sob a Sustainable Use License, com os limites de uso comercial descritos acima. O n8n Cloud é pago, com teste de 14 dias sem cartão segundo a n8n. Em ambas as opções, a empresa ainda pode ter custos de servidor, manutenção, APIs externas e modelos de IA.

### Quanto custa o n8n por mês?

Na página de preços consultada em 22 de dezembro de 2026, o Cloud Starter custa €20 por mês na cobrança anual, com 2,5 mil execuções mensais. O Pro custa €50 por mês na cobrança anual, com 10 mil execuções. O Business custa €667 por mês na cobrança anual, com 40 mil execuções. O Enterprise tem preço sob consulta.

### n8n funciona com WhatsApp e CRM?

O n8n conecta serviços por nós nativos e por chamadas HTTP. Se o serviço tiver API, ele pode entrar no fluxo. Isso inclui conversar com um CRM, receber eventos de atendimento e registrar informações. A conexão com o WhatsApp depende do tipo de conta e das regras da plataforma; o guia de agente de IA no WhatsApp explica os caminhos oficiais e os custos.

### n8n serve para agentes de IA?

Sim. Os planos atuais da n8n listam agentes, MCP Server Trigger, MCP Client e nós de IA. A edição auto-hospedada permite configurar a integração com os provedores de modelo que a sua empresa escolher, incluindo o cuidado com chaves, custos de uso e limites. Agentes em produção pedem testes, permissões restritas e revisão das respostas antes de qualquer ação sensível.

### n8n exige programação?

Não para montar um fluxo básico. O editor visual permite conectar gatilhos e nós sem escrever código. Em fluxos avançados, você pode precisar de expressões para transformar dados, chamadas HTTP e passos em JavaScript ou Python; a página de preços inclui passos de código em todos os planos Cloud. Entender APIs e estrutura de dados ajuda bastante na hora de depurar.
