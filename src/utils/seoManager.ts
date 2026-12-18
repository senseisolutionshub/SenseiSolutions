import { CATALOG_SERVICES } from '../data/catalogData';
import { CATEGORY_SEO, SITE_SEO } from '../data/seoData';
import { FAQS, LOAN_SCHEMES_DATA, SERVICES_DATA } from '../data/servicesData';

export interface ActiveSeoPayload {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined' || !href) return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function resolveSeoImageUrl(pathOrAsset: string): string {
  if (!pathOrAsset) return SITE_SEO.ogImage;
  if (pathOrAsset.startsWith('http://') || pathOrAsset.startsWith('https://')) {
    return pathOrAsset;
  }
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : SITE_SEO.canonicalBase;
  const cleanPath = pathOrAsset.startsWith('/') ? pathOrAsset : `/${pathOrAsset}`;
  return `${origin}${cleanPath}`;
}

export function getCanonicalOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    // Keep production custom domain canonical when running on custom domain, otherwise current origin
    if (window.location.hostname.includes('senseisolutions.in')) {
      return SITE_SEO.canonicalBase;
    }
    return window.location.origin;
  }
  return SITE_SEO.canonicalBase;
}

export function applySeoMetadata(payload: ActiveSeoPayload = {}): void {
  if (typeof document === 'undefined') return;

  const title = payload.title || SITE_SEO.defaultTitle;
  const description = payload.description || SITE_SEO.defaultDescription;
  const keywords = (payload.keywords && payload.keywords.length > 0
    ? payload.keywords
    : SITE_SEO.keywords
  ).join(', ');
  const canonicalUrl = payload.canonicalUrl || `${getCanonicalOrigin()}/`;
  const ogImage = payload.ogImage ? resolveSeoImageUrl(payload.ogImage) : SITE_SEO.ogImage;
  const ogImageAlt = payload.ogImageAlt || SITE_SEO.ogImageAlt;
  const ogType = payload.ogType || 'website';

  document.title = title;
  upsertCanonicalLink(canonicalUrl);

  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keywords);

  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:site_name', SITE_SEO.siteName);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', ogImage);
  upsertMetaTag('property', 'og:image:alt', ogImageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', ogImage);
  upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);
}

export function applyCategorySeo(categoryId: keyof typeof CATEGORY_SEO | string): void {
  const cat = CATEGORY_SEO[categoryId] || CATEGORY_SEO.all;
  const origin = getCanonicalOrigin();
  const canonicalUrl =
    cat.id === 'all'
      ? `${origin}/`
      : `${origin}/?category=${encodeURIComponent(cat.id)}${cat.canonicalHash || ''}`;

  applySeoMetadata({
    title: cat.metaTitle,
    description: cat.metaDescription,
    keywords: cat.keywords,
    canonicalUrl,
  });
}

export function injectStructuredData(): void {
  if (typeof document === 'undefined') return;

  const baseUrl = SITE_SEO.canonicalBase;
  const serviceOffers = SERVICES_DATA.map((service) => {
    const matchedCatalog = service.catalogIds?.length
      ? CATALOG_SERVICES.filter((c) => service.catalogIds!.includes(c.id))
      : [];
    const minPrice = matchedCatalog.length
      ? Math.min(...matchedCatalog.map((m) => m.price))
      : undefined;
    const catMeta = CATEGORY_SEO[service.category] || CATEGORY_SEO.all;

    return {
      '@type': 'Offer',
      url: `${baseUrl}/?service=${encodeURIComponent(service.id)}`,
      ...(minPrice !== undefined
        ? {
            priceCurrency: 'INR',
            price: String(minPrice),
          }
        : {}),
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        serviceType: catMeta.label,
        description: service.metaDescription,
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
    };
  });

  const loanOffers = LOAN_SCHEMES_DATA.map((scheme) => ({
    '@type': 'Offer',
    url: `${baseUrl}/?scheme=${encodeURIComponent(scheme.id)}#loan-schemes`,
    itemOffered: {
      '@type': 'FinancialProduct',
      name: `${scheme.acronym} — ${scheme.fullName}`,
      description: scheme.metaDescription,
      provider: {
        '@id': `${baseUrl}/#organization`,
      },
      areaServed: scheme.level === 'tamilnadu' ? 'Tamil Nadu, India' : 'India',
    },
  }));

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'LocalBusiness'],
        '@id': `${baseUrl}/#organization`,
        name: SITE_SEO.siteName,
        alternateName: `${SITE_SEO.siteName} — ${SITE_SEO.tagline}`,
        description: SITE_SEO.defaultDescription,
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/icon-512x512.png`,
          width: 512,
          height: 512,
        },
        image: SITE_SEO.ogImage,
        telephone: SITE_SEO.phone,
        email: SITE_SEO.email,
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          ...SITE_SEO.address,
        },
        areaServed: [
          { '@type': 'State', name: 'Tamil Nadu' },
          { '@type': 'Country', name: 'India' },
        ],
        sameAs: SITE_SEO.socialProfiles,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Sensei Solutions Business Compliance, Digital & Loan Services',
          itemListElement: [...serviceOffers, ...loanOffers],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE_SEO.siteName,
        description: SITE_SEO.defaultDescription,
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('sensei-structured-data') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'sensei-structured-data';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(graph);
}
