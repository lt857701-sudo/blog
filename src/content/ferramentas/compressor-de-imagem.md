---
titulo: "Compressor de imagem"
resumo: "Reduza o peso de imagens JPEG, PNG ou WebP mantendo dimensões ou redimensionando no navegador."
grupo: "imagens"
componente: "CompressorImagem"
status: "ativa"
prioridade: 7
processamento: "navegador"
limites: "Aceita imagens reais JPEG, PNG ou WebP de até 10 MB. Valida o cabeçalho binário do arquivo."
privacidade: "A imagem não é enviada a nenhum servidor; toda a compressão ocorre localmente via Canvas 2D."
relacionadas:
  - "png-para-webp"
  - "gerador-de-qr-code"
faq:
  - pergunta: "Por que validar o conteúdo real do arquivo?"
    resposta: "Renomear a extensão de um arquivo não altera o formato real; conferimos os bytes iniciais para evitar erros de leitura."
  - pergunta: "Qual formato gera menor tamanho?"
    resposta: "Na maioria das fotos e gráficos para web, WebP entre 75% e 85% oferece menor peso preservando nitidez."
rascunho: false
---

## Como funciona

Ao selecionar sua imagem, o navegador lê os bytes de cabeçalho, decodifica a imagem em um Canvas HTML5 com a largura máxima desejada e exporta o resultado comprimido para download imediato.
