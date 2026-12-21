import { describe, expect, it } from 'vitest';
import { stockedProductTypes } from './demo/products';
import { routes } from './routes';

describe('routes', () => {
  it('keeps the paths fixed by D-005 and D-054', () => {
    expect(routes).toMatchObject({
      home: '/',
      shop: '/shop',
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
    });
  });

  it('gives every stocked type its own collection path', () => {
    const paths = stockedProductTypes().map((type) => routes.collection(type.slug));
    expect(paths).toContain('/collections/coats');
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('puts products under /products', () => {
    expect(routes.product('pink-trench-coat')).toBe('/products/pink-trench-coat');
  });
});
