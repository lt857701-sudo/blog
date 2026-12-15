import site from '../data/site.json';

export function buildCanonicalUrl(pathname: string, siteUrl = site.url): string {
  const base = siteUrl.replace(/\/+$/, '');
  if (!pathname || pathname === '/') {
    return `${base}/`;
  }
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${clean.endsWith('/') ? clean : `${clean}/`}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.nome,
    url: buildCanonicalUrl('/'),
    logo: `${site.url.replace(/\/+$/, '')}${site.ogImagemPadrao}`,
    description: site.descricao,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.nome,
    url: buildCanonicalUrl('/'),
    inLanguage: site.idioma,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url.replace(/\/+$/, '')}/busca/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: buildCanonicalUrl(item.href) } : {}),
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
  authorName: string;
  authorUrl?: string;
  type?: 'Article' | 'BlogPosting' | 'NewsArticle';
}) {
  const absImg = params.image.startsWith('http')
    ? params.image
    : `${site.url.replace(/\/+$/, '')}${params.image}`;

  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'BlogPosting',
    headline: params.title,
    description: params.description,
    image: absImg,
    mainEntityOfPage: buildCanonicalUrl(params.url),
    datePublished: params.datePublished.toISOString(),
    dateModified: (params.dateModified ?? params.datePublished).toISOString(),
    inLanguage: site.idioma,
    author: {
      '@type': 'Person',
      name: params.authorName,
      ...(params.authorUrl ? { url: buildCanonicalUrl(params.authorUrl) } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: site.nome,
      logo: {
        '@type': 'ImageObject',
        url: `${site.url.replace(/\/+$/, '')}${site.ogImagemPadrao}`,
      },
    },
  };
}

export function buildToolJsonLd(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    inLanguage: site.idioma,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    provider: {
      '@type': 'Organization',
      name: site.nome,
      url: buildCanonicalUrl('/'),
    },
  };
}
