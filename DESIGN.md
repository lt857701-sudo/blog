# Design System: Treezy

**Referências aplicadas:** Layouts editoriais modernos claros (revista digital e jornal modular) e diretrizes `stitch-skills` (`taste-design` + `design-md`).

## 1. Visual Theme & Atmosphere
Portal editorial e central de utilitários digitais com estética de revista contemporânea clara ("Gallery-Airy Editorial Light"): superfícies brancas puras sobre fundo neutro suave, fotografia editorial em destaque, hierarquia tipográfica geométrica de leitura confortável e contraste nítido sem blocos pretos ou gradientes neon.

## 2. Color Palette & Roles
- **Canvas Off-White** (`#F7F8FA`) — Fundo base das faixas alternadas e respiro estrutural.
- **Pure Editorial Surface** (`#FFFFFF`) — Superfície principal dos cartões, cabeçalho e área de leitura.
- **Soft Slate Surface** (`#F1F3F6`) — Fundo discreto de busca, mini-ícones e rodapé claro.
- **Deep Graphite Ink** (`#111827`) — Títulos principais, texto de alta prioridade e marca tipográfica.
- **Editorial Body Slate** (`#4B5563`) — Parágrafos, resumos e corpo dos artigos (`max-width: 70ch`).
- **Muted Zinc Meta** (`#6B7280`) — Datas, tempo de leitura, autores e legendas.
- **Whisper Hairline Border** (`#E5E7EB`) — Bordas sutis de `1px` nos cartões e divisores de seção.
- **Editorial Indigo** (`#4338CA` / hover `#3730A3`, soft tint `#EEF2FF`) — Único destaque de marca para botões principais, tags de categoria, foco e links ativos (saturação calibrada, sem roxo neon ou verde/preto sintético).
- **Sponsored Amber Disclosure** (`#92400E` sobre `#FFFBEB`, borda `#D97706`) — Reservado exclusivamente para identificação transparente de publicidade e conteúdo patrocinado.

## 3. Typography Rules
- **Display & Headings:** `Plus Jakarta Sans` (700/800), `letter-spacing: -0.025em`, `text-wrap: balance`, escala fluida via `clamp()`.
- **Body & UI:** `Plus Jakarta Sans` (400/500/600), entrelinha `1.65`, corpo mínimo `0.95rem–1rem`.
- **Mono & Tabular Data:** `JetBrains Mono` (400/500), `font-variant-numeric: tabular-nums`, usada em índices (`01`–`06`), datas, tempos de leitura e saídas das ferramentas.
- **Proibições:** Sem `Inter`, sem serifa genérica de sistema e sem emojis na interface.

## 4. Component Stylings
- **Botões:** Cantos arredondados (`999px` em CTA de cabeçalho/chips de destaque e `10px` em ações de formulário), preenchimento sólido em Indigo Editorial (`#4338CA`) para ação principal, borda neutra sutil para ação secundária, resposta tátil de `-1px` no clique e zero brilho neon externo.
- **Cartões Editoriais:** Cantos arredondados suaves (`16px` nos destaques e `14px` nos artigos e ferramentas), borda `1px` (`#E5E7EB`), sombra difusa sutil (`0 6px 24px -12px rgba(17, 24, 39, 0.08)`), transição fluida em `transform` e `box-shadow` ao passar o ponteiro.
- **Hero Showcase:** Painel fotográfico arredondado (`20px`) dentro do container principal, com leitura editorial limpa à esquerda sobre véu graduado discreto e dock branco inferior direito exibindo prévias clicáveis das matérias em destaque (inspiração direta de Typiq e Binduz).
- **Tags de Categoria:** Chip compacto de texto nítido (`#EEF2FF` / `#4338CA`, `6px` de raio) acima do título do artigo, sem excesso de ornamentos.
- **Inputs e Formulários:** Rótulo acima do campo, borda `#D1D5DB`, anel de foco Indigo suave e mensagens de validação inline abaixo do botão.

## 5. Layout Principles
- **Contenção Máxima:** Container centrado em `1220px` com `24px` de respiro lateral e colapso total para coluna única abaixo de `768px`.
- **Ritmo Editorial Assimétrico:**
  1. **Hero Showcase** widescreen arredondado com mini-dock de matérias em destaque.
  2. **Em Alta / Destaques (Bento assimétrico):** Card principal em destaque à esquerda + lista compacta de cards horizontais à direita + filtros de categoria no cabeçalho da seção.
  3. **Feed Principal + Barra Lateral Editorial (2 colunas 68/32):** Lista horizontal de artigos recentes à esquerda acompanhada de card institucional da redação, lista visual de categorias e ferramentas populares na barra lateral direita.
  4. **Ferramentas Gratuitas & Soluções Empresariais:** Grade limpa clara com ícones discretos em `#EEF2FF` e numeração tabular.
- **Zero Sobreposição Quebrada e Zero Dados Inventados:** Nenhum contador falso de visualizações, curtidas ou métricas inventadas.

## 6. Motion & Interaction
- Transições suaves apenas com `transform`, `opacity`, `border-color` e `box-shadow` (`180ms–240ms cubic-bezier(0.16, 1, 0.3, 1)`), respeitando integralmente `prefers-reduced-motion: reduce`.

## 7. Anti-Patterns (Banned)
- Sem blocos pretos com verde neon.
- Sem emojis na interface ou nos cards.
- Sem fonte `Inter`.
- Sem números inventados, depoimentos fictícios ou métricas falsas.
- Sem quebra horizontal em dispositivos móveis (`375px` a `1440px`).
