export const RESERVED_BLOG_SLUGS = ['pagina'];

export const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug: string): boolean {
  return KEBAB_CASE_REGEX.test(slug);
}

export function normalizeSlug(id: string): string {
  return id.replace(/\.md$/i, '').replace(/^\//, '').replace(/\/$/, '');
}

export function formatDatePtBr(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
