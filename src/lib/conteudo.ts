import { getCollection, type CollectionEntry } from 'astro:content';
import categoriasBlog from '../data/categorias-blog.json';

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
    .sort(
      (a, b) =>
        b.data.dataPublicacao.getTime() - a.data.dataPublicacao.getTime() || String(a.id).localeCompare(String(b.id))
    );
}

export async function getPublishedAtualizacoes(): Promise<CollectionEntry<'blog'>[]> {
  const entries = await getPublishedBlog();
  return entries.filter((entry) => entry.data.editoria === 'atualizacoes');
}

export async function getPublishedAutores(): Promise<CollectionEntry<'autores'>[]> {
  const entries = await getCollection('autores');
  return entries.filter((entry) => !(isProd && entry.data.rascunho));
}

export async function getPublishedServicos(): Promise<CollectionEntry<'servicos'>[]> {
  const entries = await getCollection('servicos');
  return entries
    .filter((entry) => !(isProd && entry.data.rascunho))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export async function getPublishedPatrocinadores(): Promise<CollectionEntry<'patrocinadores'>[]> {
  const entries = await getCollection('patrocinadores');
  return entries
    .filter((entry) => !(isProd && entry.data.rascunho))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export async function getPublishedOfertas(): Promise<CollectionEntry<'ofertas'>[]> {
  const entries = await getCollection('ofertas');
  return entries
    .filter((entry) => !(isProd && entry.data.rascunho))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export function getBlogCategoryBySlug(slug: string) {
  return categoriasBlog.find((c) => c.slug === slug);
}
