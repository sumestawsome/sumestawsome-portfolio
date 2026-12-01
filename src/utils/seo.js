const DEFAULT_OG_IMAGE =
  'https://firebasestorage.googleapis.com/v0/b/sumestawsome-blog.appspot.com/o/covers%2Fdeploy-vercel-guide.webp?alt=media';

export const SOCIAL_SAME_AS = [
  'https://github.com/sumestawsome',
  'https://www.linkedin.com/in/putu-agus-sumerta-yasa',
  'https://www.instagram.com/agus_sumesta/',
];

export const HOME_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Agus Sumerta',
      alternateName: 'Sumestawsome',
      url: 'https://sumestawsome.xyz',
      jobTitle: 'Web Developer & Creative Designer',
      sameAs: SOCIAL_SAME_AS,
    },
    {
      '@type': 'ProfessionalService',
      name: 'Sumestawsome',
      alternateName: 'Agus Sumerta',
      url: 'https://sumestawsome.xyz',
      founder: {
        '@type': 'Person',
        name: 'Agus Sumerta',
      },
      areaServed: 'Indonesia',
      serviceType: [
        'Web Development',
        'Graphic Design',
        'Motion Graphics',
        'UI/UX Design',
      ],
    },
  ],
};

/**
 * Menyuntikkan atau memperbarui skrip JSON-LD di <head> secara idempoten.
 */
export function setJsonLdSchema(id, schemaObject) {
  if (typeof document === 'undefined' || !id || !schemaObject) return () => {};

  let scriptEl = document.getElementById(id);
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = id;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaObject);

  return () => removeJsonLdSchema(id);
}

/**
 * Menghapus skrip JSON-LD berdasarkan id dari <head>.
 */
export function removeJsonLdSchema(id) {
  if (typeof document === 'undefined' || !id) return;
  const el = document.getElementById(id);
  if (el) el.remove();
}

/**
 * Utility untuk mengelola metadata head secara dinamis (SEO & OpenGraph).
 */
export function updateMetaTags({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'article',
  keywords = null,
  robots = 'index, follow',
  jsonLd = null,
}) {
  if (typeof document === 'undefined') return () => {};

  const prevTitle = document.title;

  if (title) {
    document.title = title;
  }

  // Helper untuk set/create tag meta
  const setMeta = (name, content, isProperty = false) => {
    if (!content) return;
    const attr = isProperty ? 'property' : 'name';
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // Helper untuk canonical link
  const setCanonical = (href) => {
    if (!href) return;
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  };

  // Selalu pasang identitas situs, robots, & Twitter Card summary_large_image
  setMeta('og:site_name', 'Sumestawsome', true);
  setMeta('twitter:card', 'summary_large_image');
  if (robots) {
    setMeta('robots', robots);
  }

  if (description) {
    setMeta('description', description);
    setMeta('og:description', description, true);
    setMeta('twitter:description', description);
  }

  if (title) {
    setMeta('og:title', title, true);
    setMeta('twitter:title', title);
  }

  if (canonical) {
    setCanonical(canonical);
    setMeta('og:url', canonical, true);
  }

  if (ogType) {
    setMeta('og:type', ogType, true);
  }

  const finalOgImage = ogImage || DEFAULT_OG_IMAGE;
  if (finalOgImage) {
    setMeta('og:image', finalOgImage, true);
    setMeta('twitter:image', finalOgImage);
  }

  if (keywords) {
    const keywordsStr = Array.isArray(keywords) ? keywords.join(', ') : String(keywords);
    if (keywordsStr.trim()) {
      setMeta('keywords', keywordsStr.trim());
    }
  }

  // Schema JSON-LD
  if (jsonLd) {
    setJsonLdSchema('dynamic-seo-schema', jsonLd);
  } else {
    removeJsonLdSchema('dynamic-seo-schema');
  }

  // Cleanup handler
  return () => {
    document.title = prevTitle;
    removeJsonLdSchema('dynamic-seo-schema');
  };
}
