---
titulo: "Checklist técnico de SEO antes de publicar um site novo"
resumo: "Guia prático com os pontos essenciais de indexação, URLs canônicas, sitemap XML, dados estruturados e desempenho antes de colocar um projeto no ar."
categoria: "seo-marketing-digital"
tags:
  - "seo-tecnico"
  - "performance"
autor: "redacao-treezy"
dataPublicacao: 2026-12-14
imagem: "/img/blog/checklist-seo-tecnico-publicacao/capa.webp"
imagemAlt: "Caderno quadriculado aberto com régua de latão, caneta técnica e cubo de vidro fosco sobre mesa de travertino"
destaque: true
ordemDestaque: 1
rascunho: false
tipo: "guia"
patrocinado: false
ferramentaRelacionada: "png-para-webp"
solucaoRelacionada: "criacao-de-sites"
fontes:
  - nome: "Google Search Central — Fundamentos de SEO"
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
---

Publicar um site sem revisar a base técnica costuma gerar páginas duplicadas, URLs fora do índice ou lentidão evitável logo nas primeiras semanas de rastreamento.

## 1. Domínio preferencial e tag canonical

Defina um único endereço principal para o projeto (por exemplo, sempre `https://` e sem alternar entre versões com e sem `www`). Todas as páginas indexáveis devem apontar `<link rel="canonical">` para sua URL exata.

### Evite duplicidade por barra final

Escolha um padrão único — com ou sem barra ao final da URL — e configure redirecionamento permanente `301` para manter consistência entre links internos, sitemap e canonical.

## 2. Sitemap XML e robots.txt coerentes

O arquivo `robots.txt` deve liberar o rastreamento das rotas públicas e bloquear apenas áreas internas sem valor de busca, como páginas de resultado de pesquisa (`/busca/`). Já o `sitemap-index.xml` deve listar exclusivamente URLs que respondem com status `200` e não estejam marcadas com `noindex`.

## 3. Metadados únicos e hierarquia de títulos

- Utilize apenas um `<h1>` principal por página refletindo exatamente o assunto central.
- Estruture seções com `<h2>` e subseções com `<h3>` sem saltar níveis apenas por aparência visual.
- Escreva `<title>` e `<meta name="description">` específicos para cada rota.

## 4. Imagens otimizadas e texto alternativo

Converta imagens pesadas para formatos modernos como WebP antes da publicação e informe atributos `width`, `height` e `alt` descritivo para preservar estabilidade visual e acessibilidade.

## 5. Dados estruturados compatíveis com o conteúdo

Adicione JSON-LD (`Organization`, `WebSite`, `BlogPosting`, `BreadcrumbList`) somente com informações realmente visíveis na página, sem inserir avaliações ou preços fictícios.
