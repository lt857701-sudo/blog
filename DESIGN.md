# Design System: Treezy

**Direção (unslop):** editorial, quente, preciso. O Treezy é um blog independente brasileiro sobre SEO, marketing, IA e negócios digitais que também vende sites, CRM e automação. O mundo visual vem da mesa de leitura em luz natural: papel, pedra travertino, linho, tinta e folhagem — os mesmos materiais da foto da hero. Créditos da metodologia: unslop, de Damir Sokolovsky (@heydamir), CC BY 4.0.

- **Produto:** conteúdo prático e serviços digitais para negócios, em português.
- **Caráter:** editorial, quente, preciso.
- **Mundo:** mesa de leitura — papel, travertino, tinta e verde de folhagem.
- **Momentos:** a foto nítida da hero com os cards de vidro; as capas dos artigos; a tipografia serifada nos títulos.
- **Assinatura:** quadrado de 6px antes dos rótulos de seção/eyebrow e a régua fina abaixo dos cabeçalhos de seção (`.section-head--rule`).

## 1. Cores (rampa quente)

| Papel | Token | Valor |
| :--- | :--- | :--- |
| Fundo alternado | `--bg` | `#f6f2ea` |
| Superfície / cartão | `--surface` | `#fdfbf7` |
| Superfície elevada / suave | `--surface-soft` | `#f1ece2` |
| Superfície de destaque | `--surface-tint` | `#e9e2d4` |
| Tinta primária | `--ink` | `#1f1b16` |
| Texto secundário | `--ink-body` | `#4f473c` |
| Texto discreto / meta | `--ink-muted` | `#776d5f` |
| **Acento único** (verde pinheiro) | `--brand` | `#35543f` (hover `#2b4534`) |
| Hairline | `--border` | `rgba(31, 27, 22, 0.10)` |
| Hairline forte | `--border-strong` | `rgba(31, 27, 22, 0.22)` |
| Patrocinado | `--sponsored-*` | `#fbf4e4` / `#dfc08a` / `#7a5316` |

- Sem gradientes de matiz, sem texto em gradiente, sem glows coloridos, sem lavanda/índigo.
- O acento aparece em poucos lugares: botão primário, links, rubrica de categoria/seção, foco e seleção. O resto é tinta sobre papel.
- O rodapé usa `#f0ebe0` com tinta; não há áreas escuras no chrome.
- Exceção deliberada: a foto da hero e os dois cards de vidro (pedido explícito do responsável), com tinta escura translúcida e texto branco.

## 2. Tipografia

- **Títulos (h1, h2, h3, wordmark do rodapé):** `Newsreader` (serifada editorial), peso 500, line-height 1.08–1.3. Hierarquia por tamanho e cor, não por peso.
- **Interface e corpo:** `Instrument Sans` 400/500/600.
- **Meta, índices e números:** `JetBrains Mono` 400 (tabular-nums).
- **Rótulos:** caixa de frase, sem `text-transform: uppercase`, sem tracking largo; 12px, peso 600, cor de acento.
- Sem pesos 700–900, sem itálico de ênfase, sem tracking negativo em texto pequeno (só em títulos grandes: h1 `-0.015em`, h2 `-0.01em`).

## 3. Espaçamento, raios e profundidade

- Grid de 4px em paddings, gaps e margens (seções 56px, hero 28–48px, cards 20px, controles 8–12px).
- Raios: tags/chips 6–8px, botões e inputs 8px, cards 14px, painéis 20px. Nada de pílulas em botões, chips ou busca.
- Profundidade: hairline de 1px e degraus de superfície; sem sombras coloridas. Sombra neutra suave só em elementos flutuantes (hero, banner de cookies).

## 4. Componentes

- **Botões:** primário em verde `--brand` (texto branco), secundário/outline transparente com hairline e tinta; `:active` com escala 0.98. Na hero, CTA secundário em vidro (`.btn--glass`).
- **Cards editoriais:** fundo `--surface`, borda hairline, raio 14px, padding 20px, sem sombra. Hover só muda borda e fundo levemente (`#fbf8f2`), sem `translateY` e sem zoom na imagem.
- **Rubrica de categoria (`.cat-tag`):** texto verde 12px/600, sem fundo de pílula.
- **Filtros (`.filter-chip`):** raio 8px, borda hairline; ativo = tinta sólida com texto claro.
- **Cabeçalho:** fundo `rgba(253,251,247,0.94)` com blur, hairline inferior; marca com tile verde 28px (raio 6px) + wordmark em Instrument Sans 600; nav em 500 com sublinhado verde no item ativo; busca em campo suave com raio 8px.
- **Hero (home):** painel fotográfico `hero-portal.webp` sem overlay; dois cards de vidro (blur 24px + saturate 180%, tinta `rgba(28,24,18,0.4)`, brilho especular e realces internos, raio 28px): card de texto com H1 em Newsreader branco, texto de apoio, CTA “Ler o blog” (verde) e “Ver serviços” (vidro); dock com 2 artigos em pílulas de vidro internas. No mobile, os cards ficam empilhados sobre a foto.
- **Sidebar:** card “Redação Treezy” centralizado com avatar em tile suave; listas de categorias em linhas quietas (hover `--surface-soft`).
- **Artigo:** coluna de 72ch, H1/H2 em Newsreader, H3 em Newsreader 1.3rem, links verdes sublinhados, tabelas com cabeçalho `--surface-soft`, código em `#211c16` com texto `#f3eee3` e blockquote com filete verde à esquerda.
- **FAQ de serviços:** `<details>` com borda hairline e raio 8px; sem pílulas.
- **Rodapé:** fundo `#f0ebe0`, wordmark “Treezy” em Newsreader 500, títulos de coluna em 12px/600 sem caixa alta, links 14px com hover em tinta.
- **Banner de cookies:** superfície `--surface`, hairline, raio 14px, sombra neutra; sem faixa colorida no topo.
- **Anúncios (AdSense):** `.ad-slot` em `--surface-soft`, rótulo “Publicidade” discreto, oculto até consentimento.

## 5. Movimento

- Uma curva (`cubic-bezier(0.22, 1, 0.36, 1)`) e durações de 140–160ms em hover/foco; `:active` com escala 0.98.
- Sem animações em loop, sem parallax, sem hover com salto ou zoom; transições restritas a cor, fundo, borda, opacidade e transform.
- `prefers-reduced-motion: reduce` desliga transições.

## 6. Proibições

- Sem emojis na interface.
- Sem índigo/roxo, lavanda, gradientes de matiz, glow colorido, texto em gradiente ou blobs.
- Sem `text-transform: uppercase` com tracking em rótulos.
- Sem pesos 700–900 em títulos, sem fonte Inter.
- Sem números, clientes, cases ou depoimentos inventados.
- Sem pílulas em botões/chips/busca; sem hover que move cards ou dá zoom em imagens.
- Sem quebra horizontal de 375px a 1440px.
