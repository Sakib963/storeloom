'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useState } from 'react';
import { findProduct, newIn, newInTypes, type ProductTypeSlug } from '../demo/products';
import { sections } from '../routes';
import { anglesPerCard, NewInCard, type Turn } from './new-in-card';
import { useSectionLanding } from './nav-link';
import { nextTurn } from './new-in-turns';
import { PauseButton, useMayTurn } from './turning';

const cards = newIn.flatMap((slug) => findProduct(slug) ?? []);
const types = newInTypes();

/** Time between one card turning and the next, so each card rests for a whole round. */
const turnEvery = 1600;

/**
 * New in: four across, two on phones, ported from the mockup's shop section. The server HTML
 * already holds every card, so the filter only hides cards and never fetches. While the section
 * is on screen, one card at a time turns to its next photo; the button pauses them (WCAG 2.2.2).
 */
export function NewIn() {
  const t = useTranslations('home');
  const [shown, setShown] = useState<ProductTypeSlug | null>(null);
  useSectionLanding(sections.newIn);
  const [turns, setTurns] = useState<Record<string, Turn>>({});
  const [playing, setPlaying] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);
  const held = useRef<string | null>(null);
  const next = useRef(0);
  const mayTurn = useMayTurn(gridRef);

  const turnable = useMemo(
    () =>
      cards
        .filter((product) => shown === null || product.type === shown)
        .map((product) => ({
          slug: product.slug,
          angles: Math.min(product.photos.length, anglesPerCard),
        })),
    [shown],
  );

  useEffect(() => {
    if (!playing || !mayTurn) return;
    const timer = window.setInterval(() => {
      const step = next.current;
      next.current += 1;
      setTurns((all) => {
        const turn = nextTurn(turnable, held.current, step, (slug) => all[slug]?.index ?? 0);
        return turn ? { ...all, [turn.slug]: { index: turn.index, auto: true } } : all;
      });
    }, turnEvery);
    return () => window.clearInterval(timer);
  }, [playing, mayTurn, turnable]);

  return (
    <section id={sections.newIn} className="new-in">
      <div className="new-in__head">
        <h2>{t('newInTitle')}</h2>
        <div className="new-in__controls">
          <div className="new-in__filter" role="group" aria-label={t('newInFilter')}>
            <button type="button" aria-pressed={shown === null} onClick={() => setShown(null)}>
              {t('newInAll')}
            </button>
            {types.map((type) => (
              <button
                key={type.slug}
                type="button"
                aria-pressed={shown === type.slug}
                onClick={() => setShown(type.slug)}
              >
                {type.name}
              </button>
            ))}
          </div>
          <PauseButton playing={playing} onToggle={() => setPlaying((value) => !value)} />
        </div>
      </div>
      <div className="new-in__grid" ref={gridRef}>
        {cards.map((product) => (
          <NewInCard
            key={product.slug}
            product={product}
            hidden={shown !== null && product.type !== shown}
            turn={turns[product.slug] ?? { index: 0, auto: false }}
            onTurn={(index) =>
              setTurns((all) => ({ ...all, [product.slug]: { index, auto: false } }))
            }
            onHold={(hold) => {
              if (hold) held.current = product.slug;
              else if (held.current === product.slug) held.current = null;
            }}
          />
        ))}
      </div>
    </section>
  );
}
