import { readdirSync, readFileSync } from 'node:fs';
import { shop } from '@storeloom/config';
import { describe, expect, it } from 'vitest';
import { photos, photoSrc, photoWidth, type PhotoSize } from './photos';
import {
  countByType,
  findProduct,
  newIn,
  newInTypes,
  products,
  productTypes,
  rooms,
  stockedProductTypes,
} from './products';

const folder = new URL('../public/', import.meta.url);

/** Reads width and height from a WebP header, so the registered sizes cannot drift from the files. */
function webpSize(file: Buffer): { width: number; height: number } {
  const chunk = file.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    return { width: file.readUInt16LE(26) & 0x3fff, height: file.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const bits = file.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    return { width: file.readUIntLE(24, 3) + 1, height: file.readUIntLE(27, 3) + 1 };
  }
  throw new Error(`Not a WebP image (${chunk})`);
}

const usedPhotos = [
  ...products.flatMap((product) => product.photos.map(({ photo }) => photo)),
  ...rooms.flatMap((room) => room.views.map(({ photo }) => photo)),
  ...productTypes.map((type) => type.photo),
];

describe('demo photos', () => {
  it('registers every photo the catalog uses', () => {
    for (const photo of usedPhotos) expect(photos).toHaveProperty(photo);
  });

  it.each(Object.values(photos))(
    'has both files for photo $id, at the registered size',
    (photo) => {
      for (const size of ['sm', 'lg'] as PhotoSize[]) {
        const file = readFileSync(new URL(`.${photoSrc(photo.id, size)}`, folder));
        const actual = webpSize(file);
        expect(actual.width).toBe(photoWidth(photo, size));
        // Resizing rounds the height, so the shape may differ by a pixel.
        expect(actual.height).toBeCloseTo((photo.height * actual.width) / photo.width, -1);
      }
    },
  );

  it('has no file without a recorded source', () => {
    const files = readdirSync(new URL('./demo/photos/', folder));
    for (const file of files) expect(photos).toHaveProperty(file.replace(/-(sm|lg)\.webp$/, ''));
  });
});

describe('demo products', () => {
  it('gives every product a unique slug', () => {
    const slugs = products.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("prices every product in whole cents and the shop's currency", () => {
    for (const { price } of products) {
      expect(Number.isInteger(price.amount)).toBe(true);
      expect(price.amount).toBeGreaterThan(0);
      expect(price.currency).toBe(shop.currency);
    }
  });

  it('shows at least three photos on every new-in card', () => {
    for (const slug of newIn) expect(findProduct(slug)?.photos.length).toBeGreaterThanOrEqual(3);
  });

  it('fills every room with photos of its own product', () => {
    expect(rooms).toHaveLength(5);
    for (const room of rooms) {
      const own = findProduct(room.product)?.photos.map(({ photo }) => photo);
      for (const view of room.views) expect(own).toContain(view.photo);
    }
  });

  it('counts products by type from the catalog itself', () => {
    expect(countByType('blazers')).toBe(4);
    const total = productTypes.reduce((sum, type) => sum + countByType(type.slug), 0);
    expect(total).toBe(products.length);
  });

  it("offers New in's filter only for types that have a new product, in the types' order", () => {
    const offered = newInTypes().map((type) => type.slug);
    const used = new Set(newIn.map((slug) => findProduct(slug)?.type));
    expect(offered).toEqual(productTypes.map((type) => type.slug).filter((slug) => used.has(slug)));
    expect(offered).toEqual(['coats', 'blazers', 'dresses', 'tops']);
  });

  it('gives every photo on a new-in card its own label', () => {
    for (const slug of newIn) {
      const labels =
        findProduct(slug)
          ?.photos.slice(0, 3)
          .map(({ label }) => label.trim()) ?? [];
      expect(labels.every(Boolean)).toBe(true);
      expect(new Set(labels).size).toBe(labels.length);
    }
  });

  it('leaves types with no products out of shop by type', () => {
    const shown = stockedProductTypes().map((type) => type.slug);
    expect(shown).not.toContain('knits');
    expect(shown).toEqual(['coats', 'blazers', 'dresses', 'tops']);
  });
});
