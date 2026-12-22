// Static homepage catalog from the approved mockup. Phase 3 replaces it with the API, and the
// contract is written from what these screens turn out to need, so the shapes here are a draft.
// Names are catalog data, which the API will own, so they live here and not in the messages.
import type { shop } from '@storeloom/config';

export interface Money {
  /** Whole cents, so sums never pick up floating point errors. */
  amount: number;
  /** Every price carries its currency (D-013). */
  currency: typeof shop.currency;
}

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ProductTypeSlug = 'coats' | 'blazers' | 'dresses' | 'tops' | 'knits';

/** The wall behind the photo; text on it is white on dark walls and navy on light ones. */
export interface Wall {
  color: `#${string}`;
  ink: 'light' | 'dark';
}

export interface ProductPhoto {
  /** A key of `photos` in ./photos. */
  photo: string;
  /** Free text the shop writes in the admin (D-053), shown on the photo buttons and in the alt text. */
  label: string;
}

export interface DemoProduct {
  slug: string;
  name: string;
  price: Money;
  type: ProductTypeSlug;
  sizes: readonly Size[];
  wall: Wall;
  /** In the order the product card shows them. */
  photos: readonly ProductPhoto[];
}

export interface RoomView {
  photo: string;
  /** Where the garment sits in the photo, 0 to 1 from the left and from the top, for cropping. */
  focus: { x: number; y: number };
}

export interface Room {
  product: string;
  /** A darker shade of the wall, for the overlay the headline sits on. */
  shade: `#${string}`;
  views: readonly RoomView[];
}

export interface ProductType {
  slug: ProductTypeSlug;
  name: string;
  photo: string;
  wall: Wall;
}

const usd = (dollars: number): Money => ({ amount: dollars * 100, currency: 'USD' });

const xsToXl = ['XS', 'S', 'M', 'L', 'XL'] as const;
const sToXxl = ['S', 'M', 'L', 'XL', 'XXL'] as const;

export const products: readonly DemoProduct[] = [
  {
    slug: 'pink-trench-coat',
    name: 'Pink trench coat',
    price: usd(198),
    type: 'coats',
    sizes: xsToXl,
    wall: { color: '#174a78', ink: 'light' },
    photos: [
      { photo: '8004313', label: 'Front' },
      { photo: '8004318', label: 'Belt' },
      { photo: '8004317', label: 'Collar' },
      { photo: '8004315', label: 'Hands on hips' },
    ],
  },
  {
    slug: 'red-zip-dress',
    name: 'Red zip dress',
    price: usd(148),
    type: 'dresses',
    sizes: xsToXl,
    wall: { color: '#dcae12', ink: 'dark' },
    photos: [
      { photo: '7515730', label: 'Front' },
      { photo: '7515720', label: 'Collar' },
      { photo: '7515726', label: 'Seated' },
    ],
  },
  {
    slug: 'white-suit-jacket',
    name: 'White suit jacket',
    price: usd(179),
    type: 'blazers',
    sizes: sToXxl,
    wall: { color: '#86431f', ink: 'light' },
    photos: [
      { photo: '26524781', label: 'Side' },
      { photo: '26524779', label: 'Front' },
      { photo: '26524782', label: 'Seated' },
      { photo: '26524783', label: 'Lapel' },
    ],
  },
  {
    slug: 'fuchsia-blazer',
    name: 'Fuchsia blazer',
    price: usd(168),
    type: 'blazers',
    sizes: xsToXl,
    wall: { color: '#eeb3d6', ink: 'dark' },
    photos: [
      { photo: '5775941', label: 'Front' },
      { photo: '5775938', label: 'Side' },
      { photo: '5776005', label: 'Seated' },
    ],
  },
  {
    slug: 'cobalt-tiered-dress',
    name: 'Cobalt tiered dress',
    price: usd(142),
    type: 'dresses',
    sizes: xsToXl,
    wall: { color: '#15538a', ink: 'light' },
    photos: [
      { photo: '8004302', label: 'Side' },
      { photo: '8004306', label: 'Front' },
      { photo: '8004295', label: 'Back' },
    ],
  },
  {
    slug: 'pink-hoodie',
    name: 'Pink hoodie',
    price: usd(72),
    type: 'tops',
    sizes: sToXxl,
    wall: { color: '#d9737b', ink: 'dark' },
    photos: [
      { photo: '8422783', label: 'Hood up' },
      { photo: '8422778', label: 'Front' },
      { photo: '8422784', label: 'Side' },
    ],
  },
  {
    slug: 'lime-blazer',
    name: 'Lime blazer',
    price: usd(164),
    type: 'blazers',
    sizes: xsToXl,
    wall: { color: '#4d2f93', ink: 'light' },
    photos: [
      { photo: '11059419', label: 'Front' },
      { photo: '11034406', label: 'Full length' },
      { photo: '11059420', label: 'Arms full' },
    ],
  },
  {
    slug: 'blue-blazer',
    name: 'Blue blazer',
    price: usd(172),
    type: 'blazers',
    sizes: ['XS', 'S', 'M', 'L'],
    wall: { color: '#dcae12', ink: 'dark' },
    photos: [
      { photo: '7515718', label: 'Front' },
      { photo: '7515716', label: 'Seated' },
      { photo: '7515728', label: 'Collar' },
    ],
  },
];

/** The five rooms of the homepage walk, in walking order. */
export const rooms: readonly Room[] = [
  {
    product: 'pink-trench-coat',
    shade: '#0a2440',
    views: [
      { photo: '8004315', focus: { x: 0.57, y: 0.08 } },
      { photo: '8004313', focus: { x: 0.5, y: 0.2 } },
      { photo: '8004318', focus: { x: 0.5, y: 0.3 } },
    ],
  },
  {
    product: 'red-zip-dress',
    shade: '#5c4300',
    views: [
      { photo: '7515730', focus: { x: 0.55, y: 0.62 } },
      { photo: '7515720', focus: { x: 0.6, y: 0.3 } },
      { photo: '7515726', focus: { x: 0.5, y: 0.4 } },
    ],
  },
  {
    product: 'pink-hoodie',
    shade: '#5f1a28',
    views: [
      { photo: '8422778', focus: { x: 0.62, y: 0.3 } },
      { photo: '8422783', focus: { x: 0.48, y: 0.6 } },
      { photo: '8422784', focus: { x: 0.6, y: 0.3 } },
    ],
  },
  {
    product: 'lime-blazer',
    shade: '#1d0f45',
    views: [
      { photo: '11059419', focus: { x: 0.68, y: 0.75 } },
      { photo: '11034406', focus: { x: 0.5, y: 0.3 } },
      { photo: '11059420', focus: { x: 0.6, y: 0.6 } },
    ],
  },
  {
    product: 'white-suit-jacket',
    shade: '#341505',
    views: [
      { photo: '26524779', focus: { x: 0.5, y: 0.1 } },
      { photo: '26524781', focus: { x: 0.55, y: 0.1 } },
      { photo: '26524783', focus: { x: 0.5, y: 0.1 } },
    ],
  },
];

/** New in, in the order the homepage shows them. */
export const newIn: readonly string[] = products.map((product) => product.slug);

export const productTypes: readonly ProductType[] = [
  { slug: 'coats', name: 'Coats', photo: '8004313', wall: { color: '#123a60', ink: 'light' } },
  { slug: 'blazers', name: 'Blazers', photo: '26524781', wall: { color: '#743a1b', ink: 'light' } },
  { slug: 'dresses', name: 'Dresses', photo: '7515720', wall: { color: '#dcae12', ink: 'dark' } },
  { slug: 'tops', name: 'Tops', photo: '8422783', wall: { color: '#d9737b', ink: 'dark' } },
  { slug: 'knits', name: 'Knits', photo: '11059415', wall: { color: '#4d2f93', ink: 'light' } },
];

export function findProduct(slug: string): DemoProduct | undefined {
  return products.find((product) => product.slug === slug);
}

/** Counted from the products, so the homepage never shows a number the shop cannot back up. */
export function countByType(type: ProductTypeSlug): number {
  return products.filter((product) => product.type === type).length;
}

/** New in's filter offers only types that have a product in New in, in the types' order. */
export function newInTypes(): readonly ProductType[] {
  const used = new Set(newIn.map((slug) => findProduct(slug)?.type));
  return productTypes.filter((type) => used.has(type.slug));
}

/** Shop by type lists only types with products, so no one lands on an empty page (D-052). */
export function stockedProductTypes(): readonly ProductType[] {
  return productTypes.filter((type) => countByType(type.slug) > 0);
}
