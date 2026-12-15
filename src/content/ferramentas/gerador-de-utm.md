---
titulo: "Gerador de UTM"
resumo: "Monte URLs de campanha rastreáveis com parâmetros utm_source, utm_medium e utm_campaign."
grupo: "geradores"
componente: "GeradorUtm"
status: "ativa"
prioridade: 5
processamento: "navegador"
limites: "Exige URL válida (http:// ou https://) e os três parâmetros principais de campanha."
privacidade: "A URL final é montada localmente no navegador sem envio ou registro."
relacionadas:
  - "gerador-de-qr-code"
  - "gerador-de-link-whatsapp"
faq:
  - pergunta: "Para que servem os parâmetros UTM?"
    resposta: "Eles identificam origem, mídia e nome da campanha nas ferramentas de análise de tráfego."
  - pergunta: "Devo usar espaços nos parâmetros?"
    resposta: "Prefira letras minúsculas e hífen ou sublinhado para manter relatórios consistentes."
rascunho: false
---

## Como funciona

Informe a URL de destino e os campos da campanha. A ferramenta valida o endereço e preserva parâmetros de consulta já existentes na URL original.
