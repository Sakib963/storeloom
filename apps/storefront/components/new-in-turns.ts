/** What the automatic turning needs to know about one card. */
export interface TurnableCard {
  slug: string;
  angles: number;
}

/**
 * Picks the card for the next automatic turn and its new angle: cards take turns in grid
 * order, one at a time, skipping the card a person is holding, and each walks its angles round.
 */
export function nextTurn(
  cards: readonly TurnableCard[],
  held: string | null,
  step: number,
  current: (slug: string) => number,
): { slug: string; index: number } | null {
  const ready = cards.filter((card) => card.slug !== held && card.angles > 1);
  if (!ready.length) return null;
  const card = ready[step % ready.length]!;
  return { slug: card.slug, index: (current(card.slug) + 1) % card.angles };
}
