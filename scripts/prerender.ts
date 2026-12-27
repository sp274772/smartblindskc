// Runs after `vite build`. The site is a single-page React app, so without this
// every URL returns the same empty index.html and search engines and link
// previews see no title, description or text. This writes one HTML file per
// route with its own head tags, structured data and readable page content;
// React replaces that content with the full interactive page when it loads.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { products } from '../src/data/products';
import { faqs } from '../src/data/faqs';
import { galleryPhotos } from '../src/data/gallery';
import { ROUTES, SITE, absoluteUrl, businessSchema, getPageMeta } from '../src/data/seo';

const DIST = 'dist';
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;
const productList = (category: 'blinds' | 'curtains') =>
  '<ul>' +
  products
    .filter((p) => p.category === category)
    .map((p) => `<li>${link(`/product/${p.id}`, p.name)}: ${esc(p.description)}</li>`)
    .join('') +
  '</ul>';

const contactLine = `<p>Call ${link(`tel:${SITE.phone.replace(/-/g, '')}`, SITE.phoneDisplay)} or email ${link(
  `mailto:${SITE.email}`,
  SITE.email,
)} to book a free in-home consultation in the Greater Kansas City area.</p>`;

function body(route: string): string {
  if (route === '/') {
    return `<h1>Transform Your Home with Smart Blinds</h1>
<p>Premium motorized blinds with remote, app, and voice control. Free in-home consultation for all custom orders in the Greater Kansas City Area.</p>
<h2>Blinds &amp; Shades</h2>${productList('blinds')}
<h2>Curtains &amp; Drapes</h2>${productList('curtains')}
<h2>Smart home integration</h2><p>Works with Amazon Alexa, Google Home, Apple HomeKit and the companion app for schedules and scenes.</p>
<h2>Our process</h2><ol><li>Free consultation</li><li>Measurement &amp; design</li><li>Custom manufacturing</li><li>Professional installation</li></ol>
<p>${link('/gallery', 'See finished installs in our gallery')} · ${link('/faq', 'Frequently asked questions')}</p>
${contactLine}`;
  }
  if (route === '/gallery') {
    return `<h1>Gallery</h1><p>Real windows in real homes. Every photo here is a finished SmartBlindsKC installation.</p><ul>${galleryPhotos
      .map((g) => `<li>${esc(g.title)}: ${esc(g.product)}</li>`)
      .join('')}</ul>${contactLine}`;
  }
  if (route === '/faq') {
    return `<h1>Frequently Asked Questions</h1>${faqs
      .map((f) => `<h2>${esc(f.question)}</h2><p>${esc(f.answer)}</p>`)
      .join('')}${contactLine}`;
  }
  const m = route.match(/^\/product\/(.+)$/);
  if (m) {
    const p = products.find((x) => x.id === m[1])!;
    return `<h1>${esc(p.name)}</h1><p>${esc(p.description)}</p><p>${esc(p.longDescription)}</p>
<h2>Key features</h2><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h2>Specifications</h2><ul>${p.specifications.map((s) => `<li>${esc(s.label)}: ${esc(s.value)}</li>`).join('')}</ul>
${contactLine}<p>${link('/', 'All window treatments')}</p>`;
  }
  const meta = getPageMeta(route);
  return `<h1>${esc(meta.title.split(' | ')[0])}</h1><p>${esc(meta.description)}</p>${contactLine}`;
}

function schemas(route: string): unknown[] {
  const out: unknown[] = [businessSchema];
  if (route === '/faq') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  const m = route.match(/^\/product\/(.+)$/);
  if (m) {
    const p = products.find((x) => x.id === m[1])!;
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Custom ${p.name}`,
      serviceType: 'Window treatment sales and installation',
      description: p.longDescription,
      image: p.images.slice(0, 3).map(absoluteUrl),
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: businessSchema.areaServed,
      url: absoluteUrl(route),
    });
  }
  return out;
}

function render(route: string, { noindex = false } = {}): string {
  const meta = noindex
    ? { title: `Page not found | ${SITE.name}`, description: 'This page could not be found.', image: SITE.defaultImage }
    : getPageMeta(route);
  const url = absoluteUrl(route);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(absoluteUrl(meta.image))}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...schemas(route).map(jsonLd),
  ].join('\n    ');

  const content = noindex
    ? `<h1>Page not found</h1><p>The page you were looking for has moved or no longer exists.</p><p>${link('/', 'Go to the home page')}</p>`
    : body(route);

  return template
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace(
      '<div id="root"></div>',
      `<div id="root"><div style="max-width:72rem;margin:0 auto;padding:7rem 1rem 4rem;font-family:system-ui,sans-serif;color:#1c1917;line-height:1.6">${content}</div></div>`,
    );
}

function write(file: string, html: string) {
  const path = join(DIST, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

// With "cleanUrls" in vercel.json, /faq is served from faq.html and so on.
for (const route of ROUTES) {
  write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, render(route));
}
write('404.html', render('/404', { noindex: true }));

const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${esc(absoluteUrl(r))}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Prerendered ${ROUTES.length} pages, 404.html, sitemap.xml and robots.txt`);
