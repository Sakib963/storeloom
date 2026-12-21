import type { ProductTypeSlug } from './demo/products';

/**
 * Every storefront path in one place (D-005, D-054). Links point at a page's final path before
 * the page exists, so nothing needs rewiring when it ships.
 */
export const routes = {
  home: '/',
  shop: '/shop',
  collection: (type: ProductTypeSlug) => `/collections/${type}`,
  product: (slug: string) => `/products/${slug}`,
  search: '/search',
  cart: '/cart',
  signIn: '/account/login',
  trackOrder: '/track-order',
  contact: '/contact',
  delivery: '/help/delivery',
  returns: '/help/returns',
  sizeGuide: '/help/size-guide',
  privacy: '/privacy',
  terms: '/terms',
  accessibility: '/accessibility',
} as const;

/** Ids of page sections that links jump to; the section that owns one sets it as its id. */
export const sections = {
  newIn: 'new-in',
  help: 'help',
  rooms: 'rooms',
} as const;
