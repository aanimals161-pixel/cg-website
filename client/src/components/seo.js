import { useEffect } from 'react';

const SITE = 'Coconut Grove';
const DEFAULT_DESC = 'Coconut Grove in Pakistan - premium dining, delivery and pickup. Order signature BBQ, mandi, steaks, desserts and more online.';
const DEFAULT_IMG = '/menu-bg.png';

export function useSEO({ title, description = DEFAULT_DESC, image = DEFAULT_IMG, path = '/' } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Premium Dining & Online Ordering`;
    document.title = fullTitle;
    const url = window.location.origin + path;
    const upsertMeta = (name, content, prop = false) => {
      const key = prop ? 'property' : 'name';
      let el = document.head.querySelector(`meta[${key}="${name}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(key, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    const upsertLink = (rel, href) => {
      let el = document.head.querySelector(`link[rel="${rel}"]`);
      if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); document.head.appendChild(el); }
      el.setAttribute('href', href);
    };
    upsertMeta('description', description);
    const robots = path.startsWith('/admin') ? 'noindex,nofollow' : 'index,follow,max-image-preview:large';
    upsertMeta('robots', robots);
    upsertMeta('og:title', fullTitle, true);
    upsertMeta('og:description', description, true);
    upsertMeta('og:type', 'website', true);
    upsertMeta('og:image', image, true);
    upsertMeta('og:url', url, true);
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', fullTitle);
    upsertMeta('twitter:description', description);
    upsertMeta('twitter:image', image);
    upsertLink('canonical', url);
  }, [title, description, image, path]);
}
