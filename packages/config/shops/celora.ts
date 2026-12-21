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
  // The six rooms of docs/design.md, dark and light in turn so a row of them stays balanced.
  roomColors: [
    { color: '#174a78', tone: 'dark' },
    { color: '#dcae12', tone: 'light' },
    { color: '#d9737b', tone: 'light' },
    { color: '#4d2f93', tone: 'dark' },
    { color: '#86431f', tone: 'dark' },
    { color: '#eeb3d6', tone: 'light' },
  ],
};
