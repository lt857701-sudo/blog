---
titulo: "Meu IP"
resumo: "Consulte rapidamente seu endereço IP público e o protocolo utilizado (IPv4 ou IPv6)."
grupo: "verificadores"
componente: "MeuIp"
status: "ativa"
prioridade: 1
processamento: "servidor"
limites: "Consulta sob demanda do endereço IP visível na requisição HTTP atual."
privacidade: "O servidor lê apenas os cabeçalhos HTTP da requisição para exibir o IP na tela e não grava esse dado em banco ou log."
relacionadas:
  - "gerador-de-qr-code"
  - "gerador-de-utm"
  - "formatador-json"
faq:
  - pergunta: "O Treezy armazena o endereço IP consultado?"
    resposta: "Não. A função apenas retorna o IP recebido nos cabeçalhos da requisição atual com Cache-Control no-store e sem registro em logs."
  - pergunta: "Por que o IP exibido pode mudar?"
    resposta: "Operadoras de internet utilizam endereçamento dinâmico ou redes móveis que alteram o IP público periodicamente."
rascunho: false
---

## Como funciona

Ao abrir a página, seu navegador realiza uma requisição simples para `/api/meu-ip`. O endpoint identifica o endereço IP repassado pela rede nos cabeçalhos padrão (`x-forwarded-for`, `x-real-ip`) e devolve apenas o endereço e o tipo de protocolo detectado.
