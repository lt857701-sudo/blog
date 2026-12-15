import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import site from '../data/site.json';
import { getPublishedBlog } from '../lib/conteudo';

export async function GET(context: APIContext) {
  const articles = await getPublishedBlog();

  const items = articles
    .map((post) => ({
      title: post.data.titulo,
      description: post.data.resumo,
      pubDate: post.data.dataPublicacao,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    }))
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.nome} — Feed do blog`,
    description: 'Artigos e guias práticos de SEO, marketing digital, inteligência artificial e negócios digitais.',
    site: context.site ?? site.url,
    items,
    customData: `<language>${site.idioma}</language>`,
  });
}
