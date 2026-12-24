import { useEffect, useRef } from 'react';
import { SITE_URL, OG_IMAGE, breadcrumbJsonLd } from '../lib/seo';
import { PAGE_UPDATED } from '../lib/pageDates';
import { isProductionHost } from '../lib/env';

interface SEOProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  path?: string;
  keywords?: string;
  breadcrumbLabel?: string;
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
  htmlLang?: string;
  alternateLanguages?: Record<string, string>;
  /**
   * Content-change date (ISO). Static routes fall back to PAGE_UPDATED when
   * omitted; detail pages (guides, services…) pass their own or stamp their
   * primary schema block directly — buildHead never adds a second date.
   */
  updated?: string;
}

export interface PageHead {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonical: string;
  keywords?: string;
  noindex: boolean;
  jsonLd: Record<string, unknown>[];
  htmlLang: string;
  alternateLanguages: Array<{ hreflang: string; href: string }>;
  updated?: string;
}

/** Trim a meta description at a sentence (or word) boundary, ~160 characters. */
function clampDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  // Prefer a complete sentence so a call-to-action is never cut in half.
  const sentence = Math.max(
    cut.lastIndexOf('. '),
    cut.lastIndexOf('? '),
    cut.lastIndexOf('! '),
  );
  if (sentence > max * 0.5) return cut.slice(0, sentence + 1);
  const space = cut.lastIndexOf(' ');
  return `${cut.slice(0, space > max * 0.6 ? space : cut.length - 1).trim()}…`;
}

export function buildHead({
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage = OG_IMAGE,
  path = '/',
  keywords,
  breadcrumbLabel,
  jsonLd = [],
  noindex = false,
  htmlLang = 'en-IN',
  alternateLanguages = {},
  updated,
}: SEOProps): PageHead {
  // Append the brand only when it fits. A 90-character title gets truncated by
  // Google, and the truncated part is always the brand — so on long
  // keyword-first titles we drop the suffix instead.
  const BRAND = 'Jigisha Kiran Shah';
  let fullTitle = title;
  if (!title.includes(BRAND)) {
    const withBrand = `${title} | ${BRAND}`;
    fullTitle = withBrand.length <= 65 ? withBrand : title;
  }
  const blocks: Record<string, unknown>[] = [];
  if (breadcrumbLabel) blocks.push(breadcrumbJsonLd(path, breadcrumbLabel));
  blocks.push(...jsonLd);
  // Freshness stamp: every indexable page declares when its content last
  // changed, from the same lib/pageDates source as sitemap lastmod. Pages
  // whose own schema already carries dateModified (guides, blog, services,
  // areas) are left alone; a page with its own WebPage block gets the date
  // stamped onto a copy of it; every other page gets a WebPage block.
  const canonical = `${SITE_URL}${path}`;
  const ownModified = jsonLd.find((b) => typeof b.dateModified === 'string')?.dateModified as string | undefined;
  const pageUpdated = updated ?? PAGE_UPDATED[path] ?? ownModified;
  if (pageUpdated && !noindex && !jsonLd.some((b) => 'dateModified' in b)) {
    const wi = blocks.findIndex((b) => b['@type'] === 'WebPage');
    if (wi >= 0) {
      blocks[wi] = { ...blocks[wi], dateModified: pageUpdated };
    } else {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: fullTitle,
        inLanguage: htmlLang,
        dateModified: pageUpdated,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
      });
    }
  }
  return {
    title: fullTitle,
    // Google shows roughly 155–160 characters. Trim at a word boundary rather
    // than letting the SERP cut mid-word; og:description stays untouched.
    description: clampDescription(description),
    ogTitle: ogTitle || fullTitle,
    ogDescription: ogDescription || description,
    ogImage,
    canonical,
    updated: pageUpdated,
    keywords,
    noindex,
    jsonLd: blocks,
    htmlLang,
    alternateLanguages: Object.entries(alternateLanguages).map(([hreflang, alternatePath]) => ({
      hreflang,
      href: `${SITE_URL}${alternatePath}`,
    })),
  };
}

// Server render (scripts/prerender.mjs) reads the head of the page it just
// rendered from here, so route meta has one source of truth: the page itself.
export const ssrHead: { current: PageHead | null } = { current: null };

function setMetaAttr(selector: string, create: () => HTMLMetaElement, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setMetaName(name: string, content: string) {
  setMetaAttr(`meta[name="${name}"]`, () => {
    const el = document.createElement('meta');
    el.setAttribute('name', name);
    return el;
  }, content);
}

function setMetaProperty(prop: string, content: string) {
  setMetaAttr(`meta[property="${prop}"]`, () => {
    const el = document.createElement('meta');
    el.setAttribute('property', prop);
    return el;
  }, content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSEO(props: SEOProps) {
  // SSR-only head capture for the prerenderer (effects never run on the
  // server, so this is the one place a ref write during render is correct).
  // eslint-disable-next-line react-hooks/immutability -- SSR head capture, see above
  if (typeof window === 'undefined') ssrHead.current = buildHead(props);

  const { title, description, ogTitle, ogDescription, ogImage, path, keywords, breadcrumbLabel, noindex, updated } = props;

  // `alternateLanguages` is rebuilt from an inline object on every render, so its
  // identity changes constantly. Compare its serialised value instead — otherwise
  // this effect re-runs on every render and drags the visitor back to the top.
  const alternateLanguagesKey = JSON.stringify(props.alternateLanguages ?? {});
  const lastScrolledPath = useRef<string | null>(null);

  useEffect(() => {
    const head = buildHead(props);
    document.title = head.title;

    setMetaName('description', head.description);
    if (head.keywords) setMetaName('keywords', head.keywords);
    // Staging/preview deployments must never be indexed, even if a page
    // forgets noindex — the host check overrides everything.
    const robots = !isProductionHost() || head.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1';
    setMetaName('robots', robots);
    setMetaName('author', 'Jigisha Kiran Shah');

    setMetaProperty('og:type', 'website');
    setMetaProperty('og:site_name', 'Jigisha Kiran Shah - LIC Advisor');
    setMetaProperty('og:title', head.ogTitle);
    setMetaProperty('og:description', head.ogDescription);
    setMetaProperty('og:url', head.canonical);
    setMetaProperty('og:image', head.ogImage);
    setMetaProperty('og:locale', head.htmlLang.replace('-', '_'));
    if (head.updated) {
      setMetaProperty('article:modified_time', head.updated);
      setMetaProperty('og:updated_time', head.updated);
    }
    document.documentElement.lang = head.htmlLang;

    setMetaName('twitter:card', 'summary_large_image');
    setMetaName('twitter:title', head.ogTitle);
    setMetaName('twitter:description', head.ogDescription);
    setMetaName('twitter:image', head.ogImage);

    setLink('canonical', head.canonical);
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
    head.alternateLanguages.forEach(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      document.head.appendChild(link);
    });

    // Per-page JSON-LD. Blocks prerendered into the HTML carry the same
    // data-page-jsonld marker, so they are swapped rather than duplicated.
    document.querySelectorAll('script[data-page-jsonld]').forEach((n) => n.remove());
    head.jsonLd.forEach((block) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-page-jsonld', 'true');
      s.textContent = JSON.stringify(block);
      document.head.appendChild(s);
    });

    // Reset to the top only when the route really changes. This used to run on
    // every render, which snapped the page back to the top mid-scroll.
    if (lastScrolledPath.current !== head.canonical) {
      lastScrolledPath.current = head.canonical;
      window.scrollTo(0, 0);
    }

    return () => {
      document.querySelectorAll('script[data-page-jsonld]').forEach((n) => n.remove());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, ogTitle, ogDescription, ogImage, path, keywords, breadcrumbLabel, noindex, updated, props.htmlLang, alternateLanguagesKey]);
}
