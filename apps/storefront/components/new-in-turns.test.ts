import { describe, expect, it } from 'vitest';
import { nextTurn } from './new-in-turns';

const cards = [
  { slug: 'a', angles: 3 },
  { slug: 'b', angles: 2 },
  { slug: 'c', angles: 3 },
];
const atStart = () => 0;

describe('new in automatic turning', () => {
  it('turns one card at a time, in grid order', () => {
    expect([0, 1, 2, 3].map((step) => nextTurn(cards, null, step, atStart)?.slug)).toEqual([
      'a',
      'b',
      'c',
      'a',
    ]);
  });

  it('walks each card round its angles and back to the first', () => {
    expect(nextTurn(cards, null, 0, () => 1)).toEqual({ slug: 'a', index: 2 });
    expect(nextTurn(cards, null, 0, () => 2)).toEqual({ slug: 'a', index: 0 });
    expect(nextTurn(cards, null, 1, () => 1)).toEqual({ slug: 'b', index: 0 });
  });

  it('leaves alone the card a person is holding', () => {
    expect([0, 1, 2].map((step) => nextTurn(cards, 'b', step, atStart)?.slug)).toEqual([
      'a',
      'c',
      'a',
    ]);
  });

  it('skips cards with a single photo and does nothing when none can turn', () => {
    expect(nextTurn([{ slug: 'x', angles: 1 }], null, 0, atStart)).toBeNull();
    expect(nextTurn([{ slug: 'a', angles: 3 }], 'a', 0, atStart)).toBeNull();
  });
});
