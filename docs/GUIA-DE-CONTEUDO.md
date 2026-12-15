# Guia de Conteúdo - Treezy

Este blog não usa banco de dados nem painel administrativo. Todo conteúdo é versionado diretamente neste repositório em arquivos Markdown (`.md`) com cabeçalho YAML (`frontmatter`).

## 1. Como publicar um novo artigo no blog

1. Copie o modelo `_templates/artigo.md` para `src/content/blog/<slug>.md`.
2. Use apenas letras minúsculas, números e hífens no nome do arquivo (exemplo: `como-configurar-utm-corretamente.md`).
3. Salve a imagem de capa em WebP dentro de `public/img/blog/<slug>/capa.webp`.
4. Preencha os campos obrigatórios: `titulo`, `resumo` (até 160 caracteres), `categoria` (uma das 6 listadas em `src/data/categorias-blog.json`), `autor` (slug existente em `src/content/autores/`), `dataPublicacao`, `imagem` e `imagemAlt`.
5. Opcionalmente preencha `seoTitle` (até 65 caracteres) quando quiser um título diferente do H1 para a aba e a busca.
6. Use apenas tags já cadastradas em `src/data/tags.json`.
7. Para publicar imediatamente, defina `rascunho: false`. Para agendar publicação futura, informe uma `dataPublicacao` futura.
8. Conteúdo patrocinado tem duas frentes: (a) **páginas de patrocinadores** em `src/content/patrocinadores/<slug>.md` (modelo em `_templates/patrocinador.md`), com `nome`, `titulo`, `resumo`, `segmento`, `imagem`, `imagemAlt`, `links` (`label`, `url` e `tipo`: `whatsapp`, `instagram`, `facebook`, `linkedin`, `youtube`, `tiktok`, `site`, `email` ou `outro`), `ordem` e `rascunho`. Elas aparecem em `/patrocinados/`, ganham página própria em `/patrocinados/<slug>/` e ocupam automaticamente até 2 cards do dock da hero (ordenados por `ordem`); a página `/patrocinados/` explica como funciona e lista os patrocinadores ativos. Enquanto não houver patrocinador publicado, o dock exibe os cards de espaço patrocinado; e (b) artigos editoriais patrocinados no blog usam `patrocinado: true`, `patrocinador` e, se quiser botões de contato, `patrocinadorLinks` (mesmo formato de `links`; modelo `_templates/artigo-patrocinado.md`). Se houver um serviço relacionado em artigo do blog, informe `servicoRelacionado: "<slug-do-servico>"` (ex.: `criacao-de-sites`) para exibir o card contextual no fim do artigo.
9. Execute `npm run validate` e `npm run build` antes de fazer commit.

## 2. Boas práticas de copy para SEO e GEO

- **Resposta direta no início**: comece o texto definindo o conceito principal em 40 a 70 palavras ("X é...").
- **Títulos em pergunta**: use H2/H3 com a dúvida real do leitor ("O que é...", "Como...", "Quando usar...").
- **Estrutura escaneável**: parágrafos de 2 a 4 frases, listas, checklists e tabelas comparativas.
- **Dados com fonte**: cite números, limites e regras a partir de documentação oficial e cadastre os links em `fontes`.
- **Links internos**: conecte o artigo a 2 ou 3 páginas existentes (outros artigos, categoria e páginas institucionais) com texto descritivo.
- **Autoria e data**: mantenha `autor` existente e atualize `dataAtualizacao` quando revisar o conteúdo.

## 3. Como cadastrar um autor

1. Copie `_templates/autor.md` para `src/content/autores/<slug>.md`.
2. Preencha `nome`, `cargo`, `bio` (até 160 caracteres) e, se houver avatar, salve a imagem em `public/img/autores/<slug>/avatar.webp` com `avatarAlt`.
3. Use `responsavelEditorial: true` apenas para quem responde pela linha editorial.

## 4. Como editar páginas institucionais

- Os textos de Sobre, Contato, Política editorial, Privacidade, Termos de uso e Política de cookies ficam em `src/content/paginas/*.md`.
- O `resumo` funciona como meta description (até 160 caracteres) e `seoTitle` como título da aba (até 65 caracteres).
- Ao alterar um texto relevante, atualize `dataAtualizacao`.

## 5. Como editar ou remover conteúdo

- **Editar**: altere o arquivo `.md` correspondente e atualize `dataAtualizacao` quando houver mudança relevante de informação.
- **Remover ou despublicar**: defina `rascunho: true` (volta a ficar visível apenas em `astro dev`) ou remova o arquivo.
- **Redirect**: se uma URL antiga do domínio precisar apontar para uma página equivalente, adicione uma regra 1:1 em `src/data/redirects.json` (nunca 301 para 404) e rode `npm run sync:redirects`.
- **410**: rotas antigas que não voltam ficam em `src/data/removidos.json` e são servidas por `api/gone.js`.

## 6. Como editar ou cadastrar serviços

- Os serviços ficam em `src/content/servicos/<slug>.md` (modelo em `_templates/servico.md`) e aparecem no hub `/servicos/`, na seção “Serviços Treezy” da home e no menu, ordenados pelo campo `ordem`.
- Campos: `titulo`, `seoTitle`, `resumo` (até 160 caracteres), `ordem`, `problema`, `publico`, `escopo`, `etapas`, `faq`, `prazoCondicoes`, `artigosRelacionados` (slugs de artigos do blog) e `rascunho`.
- No corpo Markdown, comece com a definição direta (“X é...”) e use H2 em pergunta; não invente preços, prazos, cases ou promessas de resultado.
- O CTA de WhatsApp lê `contato.whatsappNumero` (somente dígitos, com DDI) e `contato.whatsappExibicao` de `src/data/site.json`.
- Rode `npm run validate` para conferir se os artigos relacionados existem e se os tamanhos de title/description estão dentro do limite.
