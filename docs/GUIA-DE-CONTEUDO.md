# Guia de Conteúdo — Treezy

Este portal não usa banco de dados nem painel administrativo. Todo conteúdo é versionado diretamente neste repositório em arquivos Markdown (`.md`) com cabeçalho YAML (`frontmatter`).

## 1. Como publicar um novo artigo no blog

1. Copie o modelo `_templates/artigo.md` para `src/content/blog/<slug>.md`.
2. Use apenas letras minúsculas, números e hífens no nome do arquivo (exemplo: `como-configurar-utm-corretamente.md`).
3. Salve a imagem de capa em WebP dentro de `public/img/blog/<slug>/capa.webp`.
4. Preencha os campos obrigatórios: `titulo`, `resumo`, `categoria` (uma das 6 listadas em `src/data/categorias-blog.json`), `autor` (slug existente em `src/content/autores/`), `dataPublicacao`, `imagem` e `imagemAlt`.
5. Use apenas tags já cadastradas em `src/data/tags.json`.
6. Para publicar imediatamente, defina `rascunho: false`. Para agendar publicação futura, informe uma `dataPublicacao` futura.
7. Execute `npm run validate` antes de fazer commit.

## 2. Como publicar uma novidade

1. Copie `_templates/novidade.md` para `src/content/novidades/<slug>.md`.
2. Resuma a atualização com texto próprio (nunca copie integralmente matérias de terceiros).
3. Informe obrigatoriamente `fonteNome` e `fonteUrl`.
4. Salve a imagem em `public/img/novidades/<slug>/capa.webp`.

## 3. Como cadastrar uma empresa parceira

1. Copie `_templates/parceiro.md` para `src/content/parceiros/<slug>.md`.
2. Publique **apenas** empresas reais que tenham autorizado formalmente a exibição (`autorizado: true`).
3. Preencha `tipoRelacao` (`parceria`, `patrocinio` ou `anuncio`) e `patrocinado` quando houver contrapartida comercial.

## 4. Como editar ou remover conteúdo

- **Editar**: altere o arquivo `.md` correspondente e atualize `dataAtualizacao` quando houver mudança relevante de informação.
- **Remover ou despublicar**: defina `rascunho: true` (volta a ficar visível apenas em `astro dev`) ou remova o arquivo. Se uma URL antiga publicada precisar ser substituída por outra equivalente, avalie adicionar regra 1:1 em `src/data/redirects.json` e `vercel.json`.
