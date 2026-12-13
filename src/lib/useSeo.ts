import { useEffect } from 'react';

export interface SeoOptions {
  title: string;
  description: string;
  /** Canonical path, e.g. "/stay". */
  path: string;
  image?: string;
  /** Adds robots noindex when true. */
  noindex?: boolean;
}

const SITE = 'Disneyland Hotel — Independent Guest Guide';
const ORIGIN = 'https://disneyland-hotel.kerifem.dev';

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Client-side document head management.
 *
 * The static index.html carries a complete, crawlable default head. This hook
 * refines it per route for users and for crawlers that execute JavaScript.
 * It never removes the baseline tags, so a non-JS crawler still sees a full set.
 */
export function useSeo({ title, description, path, image, noindex }: SeoOptions) {
  useEffect(() => {
    const fullTitle = path === '/' ? title : `${title} · ${SITE}`;
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', `${ORIGIN}${path}`);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    if (image) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
      upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    }
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    );
    upsertLink('canonical', `${ORIGIN}${path}`);
  }, [title, description, path, image, noindex]);
}
