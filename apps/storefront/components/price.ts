import { shop } from '@storeloom/config';
import type { Money } from '../demo/products';

const priceFormat = new Intl.NumberFormat(shop.locale, {
  style: 'currency',
  currency: shop.currency,
});

/** Prices are whole cents (D-013); the shop's locale decides how they read. */
export function formatPrice(price: Money): string {
  return priceFormat.format(price.amount / 100);
}
