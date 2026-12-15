import { getCollection, type CollectionEntry } from 'astro:content';
import categoriasBlog from '../data/categorias-blog.json';
import categoriasFerramentas from '../data/categorias-ferramentas.json';

const isProd = import.meta.env.PROD;

export function isPublished(entry: { data: { rascunho?: boolean; dataPublicacao?: Date } }): boolean {
  if (isProd && entry.data.rascunho) {
    return false;
  }
  if (isProd && entry.data.dataPublicacao) {
    const now = new Date();
    if (entry.data.dataPublicacao.getTime() > now.getTime()) {
      return false;
    }
  }
  return true;
}

export async function getPublishedBlog(): Promise<CollectionEntry<'blog'>[]> {
  const entries = await getCollection('blog');
  return entries
    .filter((entry) => isPublished(entry))
    .sort((a, b) => b.data.dataPublicacao.getTime() - a.data.dataPublicacao.getTime());
}

export async function getPublishedNovidades(): Promise<CollectionEntry<'novidades'>[]> {
  const entries = await getCollection('novidades');
  return entries
    .filter((entry) => isPublished(entry))
    .sort((a, b) => b.data.dataPublicacao.getTime() - a.data.dataPublicacao.getTime());
}

export async function getActiveTools(): Promise<CollectionEntry<'ferramentas'>[]> {
  const entries = await getCollection('ferramentas');
  return entries
    .filter((entry) => {
      if (entry.data.status !== 'ativa') return false;
      if (isProd && entry.data.rascunho) return false;
      return true;
    })
    .sort((a, b) => a.data.prioridade - b.data.prioridade);
}

export async function getPublishedSolucoes(): Promise<CollectionEntry<'solucoes'>[]> {
  const entries = await getCollection('solucoes');
  return entries
    .filter((entry) => !(isProd && entry.data.rascunho))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export async function getPublishedParceiros(): Promise<CollectionEntry<'parceiros'>[]> {
  const entries = await getCollection('parceiros');
  return entries
    .filter((entry) => {
      if (!entry.data.autorizado) return false;
      if (isProd && entry.data.rascunho) return false;
      return true;
    })
    .sort((a, b) => b.data.dataAtualizacao.getTime() - a.data.dataAtualizacao.getTime());
}

export async function getActiveCampanhas(
  formato?: CollectionEntry<'campanhas'>['data']['formato'],
  categoriaAlvo?: string
): Promise<CollectionEntry<'campanhas'>[]> {
  const entries = await getCollection('campanhas');
  const now = Date.now();
  return entries.filter((entry) => {
    if (!entry.data.ativa) return false;
    if (isProd && entry.data.rascunho) return false;
    if (isProd) {
      if (entry.data.dataInicio.getTime() > now) return false;
      if (entry.data.dataFim.getTime() < now) return false;
    }
    if (formato && entry.data.formato !== formato) return false;
    if (categoriaAlvo && entry.data.categoriaAlvo && entry.data.categoriaAlvo !== categoriaAlvo) {
      return false;
    }
    return true;
  });
}

export async function getPublishedAutores(): Promise<CollectionEntry<'autores'>[]> {
  const entries = await getCollection('autores');
  return entries.filter((entry) => !(isProd && entry.data.rascunho));
}

export async function getSectionCounts() {
  const [blog, novidades, parceiros, ferramentas, solucoes] = await Promise.all([
    getPublishedBlog(),
    getPublishedNovidades(),
    getPublishedParceiros(),
    getActiveTools(),
    getPublishedSolucoes(),
  ]);

  return {
    blog: blog.length,
    novidades: novidades.length,
    parceiros: parceiros.length,
    ferramentas: ferramentas.length,
    solucoes: solucoes.length,
  };
}

export function getBlogCategoryBySlug(slug: string) {
  return categoriasBlog.find((c) => c.slug === slug);
}

export function getToolGroupBySlug(slug: string) {
  return categoriasFerramentas.find((g) => g.slug === slug);
}
