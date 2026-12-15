import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import site from '../data/site.json';
import { getPublishedBlog, getPublishedNovidades } from '../lib/conteudo';

export async function GET(context: APIContext) {
  const [articles, novidades] = await Promise.all([
    getPublishedBlog(),
    getPublishedNovidades(),
  ]);

  const items = [
    ...articles.map((post) => ({
      title: post.data.titulo,
      description: post.data.resumo,
      pubDate: post.data.dataPublicacao,
      link: `/blog/${post.id}/`,
    })),
    ...novidades.map((news) => ({
      title: news.data.titulo,
      description: news.data.resumo,
      pubDate: news.data.dataPublicacao,
      link: `/novidades/${news.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.nome} — Feed Editorial`,
    description: site.descricao,
    site: context.site ?? site.url,
    items,
    customData: `<language>${site.idioma}</language>`,
  });
}
