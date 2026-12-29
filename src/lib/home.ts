import type { CollectionEntry } from 'astro:content';

export const HOME_FEATURED_COUNT = 5;
export const HOME_OLDER_COUNT = 6;

/**
 * Fila da home:
 * - "Artigos em destaque" recebe os 5 guias mais recentes (a editoria Atualizações tem card próprio).
 * - "Todos artigos" recebe os 6 próximos guias mais recentes, sem repetir o destaque.
 *
 * A entrada é sempre `getPublishedBlog()`, ordenada por `dataPublicacao` (mais recente primeiro).
 * Quando um guia novo é publicado, ele entra no topo do destaque; o guia que estava em 5º lugar
 * desce para o topo de "Todos artigos" e o último dos 6 cards dessa seção sai da home (continua no /blog/).
 *
 * `excludeFromOlder` serve para o último artigo da editoria Atualizações, que já aparece
 * como card com foto no bloco de destaque e não deve se repetir em "Todos artigos".
 */
export function selectHomeArticles(articles: CollectionEntry<'blog'>[], excludeFromOlder: string[] = []) {
  const featuredPool = articles.filter((a) => a.data.editoria !== 'atualizacoes');
  const featured = (featuredPool.length > 0 ? featuredPool : articles).slice(0, HOME_FEATURED_COUNT);
  const featuredIds = new Set(featured.map((a) => a.id));
  const excluded = new Set([...featuredIds, ...excludeFromOlder]);
  const older = articles.filter((a) => !excluded.has(a.id)).slice(0, HOME_OLDER_COUNT);
  return { featured, older };
}
