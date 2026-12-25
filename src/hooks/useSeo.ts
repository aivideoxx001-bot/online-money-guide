import { useEffect } from 'react';
import { DEFAULT_SITE_URL, SITE_NAME } from '@/src/config/site';

const DEFAULT_OG_IMAGE = '/src/assets/images/hero_digital_workspace_1798234889321.jpg';
const DEFAULT_OG_IMAGE_ALT =
  'Bright minimalist desk with laptop, open notebook, coffee cup, and green plant beside a sunlit window';

interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string): void {
  document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)?.remove();
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeCanonical(): void {
  document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.remove();
}

export function useSeo({
  title,
  description,
  path,
  type = 'website',
  image,
  imageAlt,
  publishedTime,
  modifiedTime,
  articleSection,
  noIndex = false,
  jsonLd,
}: SeoConfig): void {
  useEffect(() => {
    const siteOrigin = DEFAULT_SITE_URL.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${siteOrigin}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');

    if (noIndex) {
      removeCanonical();
    } else {
      upsertCanonical(canonicalUrl);
    }

    const resolvedImage = image || DEFAULT_OG_IMAGE;
    const resolvedImageAlt = imageAlt || (image ? title : DEFAULT_OG_IMAGE_ALT);
    const absoluteImage = resolvedImage.startsWith('http')
      ? resolvedImage
      : `${siteOrigin}${resolvedImage}`;

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', resolvedImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);
    upsertMeta('name', 'twitter:image:alt', resolvedImageAlt);

    // Clear stale article-specific tags when navigating to non-article pages
    if (type === 'article' && publishedTime) {
      upsertMeta('property', 'article:published_time', publishedTime);
    } else {
      removeMeta('property', 'article:published_time');
    }
    if (type === 'article' && modifiedTime) {
      upsertMeta('property', 'article:modified_time', modifiedTime);
    } else {
      removeMeta('property', 'article:modified_time');
    }
    if (type === 'article' && articleSection) {
      upsertMeta('property', 'article:section', articleSection);
    } else {
      removeMeta('property', 'article:section');
    }

    const scriptId = 'omg-structured-data';
    const existing = document.getElementById(scriptId);
    if (existing) {
      existing.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [
    title,
    description,
    path,
    type,
    image,
    imageAlt,
    publishedTime,
    modifiedTime,
    articleSection,
    noIndex,
    jsonLd,
  ]);
}
