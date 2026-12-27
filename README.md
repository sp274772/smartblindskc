# SmartBlindsKC website

Marketing site for SmartBlindsKC (https://smartblindskc.com): React + Vite + Tailwind, hosted on Vercel.
Vercel deploys `main` to production automatically and builds a preview for every pull request.

## Develop

```
npm install
npm run dev      # local dev server
npm run lint     # type check
npm run build    # production build into dist/
```

## Where things live

- `src/data/products.ts` – product names, descriptions, specs, photos and fabric catalog PDFs
- `src/data/gallery.ts` – finished-install photos (files in `public/gallery-photos`)
- `src/data/faqs.ts` – FAQ questions and answers
- `src/data/seo.ts` – page titles, descriptions, business details for search engines
- `scripts/prerender.ts` – runs after the build and writes one HTML file per page (with its title,
  description, structured data and readable text), plus `sitemap.xml`, `robots.txt` and `404.html`
- `api/contact.js` – Vercel function that emails contact-form messages

A new product or page shows up in the sitemap automatically once it is in `products.ts` or `ROUTES` in `seo.ts`.
