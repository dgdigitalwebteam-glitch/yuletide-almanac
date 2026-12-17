import { useEffect } from 'react';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = '/src/assets/images/hero_christmas_hearth_1797524243833.jpg',
  noIndex = false,
  breadcrumbs,
  schemas = [],
}: SeoHeadProps) {
  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yuletidealmanac.com';
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${origin}${normalizedPath === '/' ? '' : normalizedPath}`;
    const absoluteImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;

    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    );

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'The Yuletide Almanac');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteImage);

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    // Clear previous dynamic JSON-LD nodes before inserting fresh page-specific structured data
    document.head
      .querySelectorAll('script[data-yuletide-schema="true"]')
      .forEach((node) => node.parentNode?.removeChild(node));

    const payloadList: Record<string, unknown>[] = [];

    if (breadcrumbs && breadcrumbs.length > 0) {
      payloadList.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path === '/' ? '' : crumb.path}`,
        })),
      });
    }

    schemas.forEach((schema) => {
      payloadList.push({
        '@context': 'https://schema.org',
        ...schema,
      });
    });

    payloadList.forEach((payload) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-yuletide-schema', 'true');
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    });
  }, [title, description, canonicalPath, ogType, ogImage, noIndex, breadcrumbs, schemas]);

  return null;
}
