/** What every shop must fill in. A missing or misspelled value fails the type check (D-012). */
export interface ShopConfig {
  name: string;
  /** A demo shop says on every page that nothing is for sale. */
  isDemo: boolean;
  locale: 'en-US';
  /** Only the starting value: the API's store settings own the currency afterwards (D-013). */
  currency: 'USD';
  contact: {
    email: `${string}@${string}.${string}`;
    address: {
      street: string;
      city: string;
      region: string;
      postalCode: string;
      country: 'US';
    };
  };
  /** Facts the pages tell the customer. The API enforces its own rules and never reads these. */
  policies: {
    returnDays: number;
  };
  features: {
    cookieStrip: boolean;
  };
  /**
   * The shop's signature room colors, for fixed doors that must never fetch data, such as the
   * 404 page (D-055). Product walls stay product data.
   */
  roomColors: readonly RoomColor[];
}

export interface RoomColor {
  color: `#${string}`;
  /** Text and details on the color: navy on light walls, white on dark ones. */
  tone: 'light' | 'dark';
}
