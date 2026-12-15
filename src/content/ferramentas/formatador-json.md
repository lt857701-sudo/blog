---
titulo: "Formatador e validador JSON"
resumo: "Valide a sintaxe, indente ou minifique objetos e listas JSON diretamente no navegador."
grupo: "desenvolvimento"
componente: "FormatadorJson"
status: "ativa"
prioridade: 6
processamento: "navegador"
limites: "Processamento limitado apenas à memória disponível na aba do navegador."
privacidade: "O conteúdo JSON permanece integralmente no navegador do usuário e não é enviado para servidores."
relacionadas:
  - "gerador-de-senhas"
  - "meu-ip"
faq:
  - pergunta: "A ferramenta aceita comentários dentro do JSON?"
    resposta: "Não. O padrão JSON oficial não permite comentários nem vírgula sobrando após o último item."
rascunho: false
---

## Como funciona

O texto inserido é validado com `JSON.parse()` nativo do navegador. Em caso de erro, a mensagem aponta a falha de sintaxe; quando válido, é possível formatar com 2 ou 4 espaços, minificar ou baixar o `.json`.
