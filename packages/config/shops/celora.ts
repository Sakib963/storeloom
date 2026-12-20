import type { ShopConfig } from '../shop.js';

export const shop: ShopConfig = {
  name: 'Celora',
  isDemo: true,
  locale: 'en-US',
  currency: 'USD',
  contact: {
    // .example addresses can never belong to anyone, so no real person gets a demo shop's mail.
    email: 'hello@celora.example',
    address: {
      street: '100 Sample Street',
      city: 'Austin',
      region: 'TX',
      postalCode: '78701',
      country: 'US',
    },
  },
  policies: { returnDays: 30 },
  features: { cookieStrip: true },
};
