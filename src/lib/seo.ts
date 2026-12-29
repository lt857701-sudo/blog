import site from '../data/site.json';

const logoPath = '/logo-treezy.png';
const siteOrigin = site.url.replace(/\/+$/, '');
const organizationId = `${siteOrigin}/#organization`;
const websiteId = `${siteOrigin}/#website`;
const blogId = `${siteOrigin}/blog/#blog`;
const organizationTopics = [
  'SEO',
  'Marketing digital',
  'Google Ads',
  'Meta Ads',
  'Inteligência artificial',
  'Automação com IA',
  'CRM',
  'Criação de sites',
  'LGPD',
];

export function buildCanonicalUrl(pathname: string, siteUrl = site.url): string {
  const base = siteUrl.replace(/\/+$/, '');
  if (!pathname || pathname === '/') {
    return `${base}/`;
  }
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${clean.endsWith('/') ? clean : `${clean}/`}`;
}

function absUrl(pathname: string): string {
  if (pathname.startsWith('http')) return pathname;
  return `${site.url.replace(/\/+$/, '')}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function buildOrganizationJsonLd(params?: { services?: Array<{ name: string; url: string }> }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: site.nome,
    url: buildCanonicalUrl('/'),
    logo: {
      '@type': 'ImageObject',
      url: absUrl(logoPath),
      width: 512,
      height: 512,
    },
    description: site.descricao,
    publishingPrinciples: buildCanonicalUrl('/politica-editorial/'),
    sameAs: [site.redesSociais.instagram, site.redesSociais.facebook],
    knowsAbout: organizationTopics,
    ...(params?.services && params.services.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Serviços ${site.nome}`,
            itemListElement: params.services.map((service) => ({
              '@type': 'Service',
              name: service.name,
              url: buildCanonicalUrl(service.url),
            })),
          },
        }
      : {}),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType ?? params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    provider: {
      '@type': 'Organization',
      '@id': organizationId,
      name: site.nome,
      url: buildCanonicalUrl('/'),
      logo: {
        '@type': 'ImageObject',
        url: absUrl(logoPath),
        width: 512,
        height: 512,
      },
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: site.nome,
    url: buildCanonicalUrl('/'),
    inLanguage: site.idioma,
    description: site.descricao,
    publisher: { '@id': organizationId },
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
  authorType?: 'Person' | 'Organization';
  type?: 'Article' | 'BlogPosting' | 'NewsArticle';
  section?: string;
  tags?: string[];
  wordCount?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'BlogPosting',
    headline: params.title,
    description: params.description,
    image: absUrl(params.image),
    mainEntityOfPage: buildCanonicalUrl(params.url),
    datePublished: params.datePublished.toISOString(),
    dateModified: (params.dateModified ?? params.datePublished).toISOString(),
    inLanguage: site.idioma,
    isAccessibleForFree: true,
    ...(params.section ? { articleSection: params.section } : {}),
    ...(params.tags && params.tags.length > 0 ? { keywords: params.tags.join(', ') } : {}),
    ...(params.wordCount ? { wordCount: params.wordCount } : {}),
    author: {
      '@type': params.authorType ?? 'Person',
      name: params.authorName,
      ...(params.authorUrl ? { url: buildCanonicalUrl(params.authorUrl) } : {}),
    },
    publisher: {
      '@type': 'Organization',
      '@id': organizationId,
      name: site.nome,
      url: buildCanonicalUrl('/'),
      logo: {
        '@type': 'ImageObject',
        url: absUrl(logoPath),
        width: 512,
        height: 512,
      },
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': blogId,
      name: `Blog ${site.nome}`,
      url: buildCanonicalUrl('/blog/'),
      publisher: { '@id': organizationId },
    },
  };
}

export function buildCollectionPageJsonLd(params: {
  name: string;
  description: string;
  url: string;
  items?: Array<{ name: string; url: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${buildCanonicalUrl(params.url)}#webpage`,
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    inLanguage: site.idioma,
    isPartOf: { '@type': 'WebSite', '@id': websiteId, name: site.nome, url: buildCanonicalUrl('/') },
    ...(params.items && params.items.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: params.items.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: buildCanonicalUrl(item.url),
              name: item.name,
            })),
          },
        }
      : {}),
  };
}

export function buildProfilePageJsonLd(params: {
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  image?: string;
  entityType?: 'Person' | 'Organization';
}) {
  const type = params.entityType ?? 'Person';
  const mainEntity: Record<string, unknown> = {
    '@type': type,
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    ...(params.image ? { image: absUrl(params.image) } : {}),
    worksFor: { '@type': 'Organization', name: site.nome, url: buildCanonicalUrl('/') },
  };

  if (type === 'Person') {
    mainEntity.jobTitle = params.jobTitle;
  }

  if (type === 'Organization') {
    mainEntity.knowsAbout = organizationTopics;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: buildCanonicalUrl(params.url),
    inLanguage: site.idioma,
    mainEntity,
  };
}

export function buildWebPageJsonLd(params: {
  type?: 'WebPage' | 'AboutPage' | 'ContactPage';
  name: string;
  description: string;
  url: string;
  dateModified?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'WebPage',
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    inLanguage: site.idioma,
    isPartOf: { '@type': 'WebSite', name: site.nome, url: buildCanonicalUrl('/') },
    ...(params.dateModified ? { dateModified: params.dateModified.toISOString() } : {}),
  };
}

export function buildProductJsonLd(params: {
  name: string;
  description: string;
  category?: string;
  url: string;
  image?: string;
  review?: {
    name: string;
    authorName: string;
    authorUrl?: string;
    datePublished?: string;
    positiveNotes?: string[];
    negativeNotes?: string[];
  };
}) {
  const toItemList = (notes?: string[]) => {
    const valid = (notes ?? []).map((note) => note.trim()).filter(Boolean);
    if (valid.length === 0) return undefined;
    return {
      '@type': 'ItemList',
      itemListElement: valid.map((name, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
      })),
    };
  };

  const product: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    ...(params.category ? { category: params.category } : {}),
    ...(params.image ? { image: absUrl(params.image) } : {}),
  };

  if (params.review) {
    const positiveNotes = toItemList(params.review.positiveNotes);
    const negativeNotes = toItemList(params.review.negativeNotes);
    product.review = {
      '@type': 'Review',
      name: params.review.name,
      author: {
        '@type': 'Organization',
        name: params.review.authorName,
        ...(params.review.authorUrl ? { url: buildCanonicalUrl(params.review.authorUrl) } : {}),
      },
      ...(params.review.datePublished ? { datePublished: params.review.datePublished } : {}),
      ...(positiveNotes ? { positiveNotes } : {}),
      ...(negativeNotes ? { negativeNotes } : {}),
    };
  }

  return product;
}
