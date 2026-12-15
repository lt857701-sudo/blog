---
titulo: "Gerador de senhas"
resumo: "Crie senhas fortes e aleatórias usando fonte criptograficamente segura do navegador."
grupo: "geradores"
componente: "GeradorSenha"
status: "ativa"
prioridade: 3
processamento: "navegador"
limites: "Gera senhas entre 8 e 64 caracteres com seleção de maiúsculas, minúsculas, números e símbolos."
privacidade: "A senha é gerada exclusivamente na memória do navegador via crypto.getRandomValues e nunca é enviada pela rede."
relacionadas:
  - "formatador-json"
  - "meu-ip"
  - "gerador-de-qr-code"
faq:
  - pergunta: "O gerador usa Math.random?"
    resposta: "Não. Utilizamos a Web Crypto API (crypto.getRandomValues) com amostragem sem viés de módulo."
  - pergunta: "Qual tamanho mínimo recomendado?"
    resposta: "Para contas importantes, recomenda-se ao menos 12 a 16 caracteres misturando tipos diferentes."
rascunho: false
---

## Como funciona

A ferramenta sorteia caracteres diretamente no seu dispositivo usando a API criptográfica nativa do navegador e permite remover caracteres visualmente parecidos (`O`, `0`, `l`, `I`, `1`) quando necessário.
