import { products } from './products';

// One place for the business details search engines and link previews use.
export const SITE = {
  name: 'SmartBlindsKC',
  url: 'https://smartblindskc.com',
  phone: '+1-913-207-8875',
  phoneDisplay: '913-207-8875',
  email: 'contact@smartblindskc.com',
  instagram: 'https://www.instagram.com/smartblindskc/',
  defaultImage: '/gallery-photos/great-room.webp',
};

export interface PageMeta {
  title: string;
  description: string;
  image: string;
}

const HOME: PageMeta = {
  title: 'Motorized & Smart Blinds in Kansas City | SmartBlindsKC',
  description:
    'Custom zebra blinds, shades and curtains with remote, app and voice control. Free in-home consultation and installation across the Greater Kansas City area.',
  image: SITE.defaultImage,
};

const STATIC_PAGES: Record<string, PageMeta> = {
  '/': HOME,
  '/gallery': {
    title: 'Blinds & Shades Installation Gallery | SmartBlindsKC',
    description:
      'Photos of finished SmartBlindsKC installs in Kansas City homes: zebra shades, printed roller shades, sheers and more.',
    image: SITE.defaultImage,
  },
  '/faq': {
    title: 'Window Treatment FAQ | SmartBlindsKC Kansas City',
    description:
      'Service area, timelines, warranty, smart home setup and payment questions about custom blinds and shades from SmartBlindsKC.',
    image: SITE.defaultImage,
  },
  '/privacy': {
    title: 'Privacy Policy | SmartBlindsKC',
    description: 'How SmartBlindsKC collects, uses and protects your information.',
    image: SITE.defaultImage,
  },
  '/terms': {
    title: 'Terms of Service | SmartBlindsKC',
    description: 'Terms of service for SmartBlindsKC custom window treatments.',
    image: SITE.defaultImage,
  },
};

export function productMeta(id: string): PageMeta | undefined {
  const p = products.find((x) => x.id === id);
  if (!p) return undefined;
  return {
    title: `Custom ${p.name} in Kansas City | SmartBlindsKC`,
    description: `${p.description} Made to measure, with motorized options and free in-home consultation in the Greater Kansas City area.`,
    image: p.images[0] ?? SITE.defaultImage,
  };
}

export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';
  const m = path.match(/^\/product\/([^/]+)$/);
  if (m) return productMeta(m[1]) ?? HOME;
  return STATIC_PAGES[path] ?? HOME;
}

export const ROUTES = [
  '/',
  '/gallery',
  '/faq',
  '/privacy',
  '/terms',
  ...products.map((p) => `/product/${p.id}`),
];

export const absoluteUrl = (path: string) =>
  SITE.url + encodeURI(path).replace(/%25/g, '%');

// Local business structured data, shown on every page.
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: absoluteUrl(SITE.defaultImage),
  description: HOME.description,
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Greater Kansas City metropolitan area (Kansas and Missouri)',
  },
  sameAs: [SITE.instagram],
};
