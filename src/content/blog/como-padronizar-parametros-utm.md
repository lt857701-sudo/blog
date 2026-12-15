---
titulo: "Como padronizar parâmetros UTM sem bagunçar seus relatórios"
resumo: "Aprenda a nomear utm_source, utm_medium e utm_campaign com consistência para evitar dados fragmentados em campanhas digitais."
categoria: "links-redes-sociais"
tags:
  - "utm"
  - "analytics"
  - "marketing-digital"
autor: "redacao-treezy"
dataPublicacao: 2026-12-13
imagem: "/img/blog/como-padronizar-parametros-utm/capa.webp"
imagemAlt: "Módulo metálico conectado por cabo trançado ao lado de caderno quadriculado e caneta sobre ardósia natural"
destaque: true
ordemDestaque: 2
rascunho: false
tipo: "tutorial"
patrocinado: false
ferramentaRelacionada: "gerador-de-utm"
fontes:
  - nome: "Google Analytics — Coletores de campanha"
    url: "https://support.google.com/analytics/answer/10917952"
---

Quando cada pessoa da equipe cria links de campanha de um jeito diferente — alternando maiúsculas, espaços e abreviações — o relatório de origem de tráfego se divide em dezenas de linhas separadas para o mesmo canal.

## Os três parâmetros obrigatórios

1. **`utm_source`**: identifica a plataforma ou origem exata (`google`, `instagram`, `newsletter`, `linkedin`).
2. **`utm_medium`**: define o meio ou tipo de canal (`cpc`, `email`, `social`, `referral`).
3. **`utm_campaign`**: nomeia a iniciativa ou oferta específica (`lancamento-portal`, `guia-seo-2026`).

### Parâmetros opcionais úteis

Use `utm_content` para diferenciar criativos ou posições dentro da mesma peça (como `banner-topo` vs `link-rodape`) e `utm_term` para termos pagos ou segmentações específicas.

## Regras simples de padronização

- **Tudo em minúsculas**: ferramentas de análise tratam `Instagram` e `instagram` como fontes distintas.
- **Hífen no lugar de espaços**: evite `%20` nas URLs usando `campanha-dezembro` em vez de `campanha dezembro`.
- **Sem acentos**: substitua caracteres acentuados para reduzir falhas em planilhas e redirecionamentos.
- **Nunca use UTM em links internos**: aplicar parâmetros UTM entre páginas do próprio site sobrescreve a origem real da sessão do visitante.
