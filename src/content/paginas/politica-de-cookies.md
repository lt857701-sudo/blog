---
titulo: "Política de cookies"
seoTitle: "Política de cookies — Treezy"
resumo: "Entenda quais cookies e armazenamento local o Treezy usa, para que servem (consentimento, análise e publicidade) e como gerenciar suas preferências."
dataAtualizacao: 2026-12-15
noindex: false
---

## O que são cookies e armazenamento local?

Cookies são pequenos arquivos gravados pelo navegador quando você visita um site. O armazenamento local (`localStorage`) funciona de forma parecida, mas fica guardado apenas no seu navegador. No Treezy, esses recursos servem para lembrar a sua escolha de consentimento e, somente se você autorizar, apoiar medição de audiência e publicidade.

## Quais categorias o Treezy usa?

| Categoria | Para que serve | Status no Treezy |
| --- | --- | --- |
| **Estritamente necessários** | Registrar a sua escolha de consentimento e manter a barra de cookies funcionando. Não rastreiam sua navegação em outros sites. | Sempre ativos |
| **Análise e desempenho** | Medir páginas mais lidas, origem de acesso e tempo de leitura de forma agregada (Google Analytics 4). | Opcionais — dependem da sua autorização |
| **Publicidade** | Exibir anúncios e limitar repetições (Google AdSense), inclusive anúncios personalizados quando autorizado. | Opcionais — dependem da sua autorização |

## Como funciona o consentimento

- O site usa o **Google Consent Mode v2**: por padrão, armazenamento para análise e publicidade fica **negado**.
- O **Google Analytics 4** só é carregado quando você autoriza a categoria "Análise e desempenho".
- O **Google AdSense**, quando configurado, carrega o script de forma controlada, mas os espaços publicitários só são solicitados depois que você autoriza a categoria "Publicidade".
- Sua escolha fica salva apenas neste navegador, na chave `treezy_privacy_consent_v3`, e pode ser alterada a qualquer momento na central abaixo.

## Chaves e cookies de terceiros

| Nome | Categoria | Finalidade | Duração |
| --- | --- | --- | --- |
| `treezy_privacy_consent_v3` | Necessário | Armazena no navegador a escolha de consentimento (`analytics` e `ads`). | Persistente até você limpar o navegador |
| `_ga` / `_ga_*` *(se ativo e autorizado)* | Análise | Distingue acessos agregados no Google Analytics 4. | Até 2 anos (Google) |
| `_gcl_au`, `__gads`, `__gpi` *(se ativo e autorizado)* | Publicidade | Medição e entrega de anúncios pelo Google AdSense. | Conforme a política do Google |

## Como bloquear cookies pelo próprio navegador

Além do painel interativo abaixo, você pode bloquear ou apagar cookies diretamente nas configurações de privacidade do **Google Chrome**, **Mozilla Firefox**, **Apple Safari** ou **Microsoft Edge**.

## Alterações nesta política

Esta política pode ser atualizada para refletir mudanças nos serviços utilizados. A data da última atualização é exibida no site.
