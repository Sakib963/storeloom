'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { CSSProperties, FocusEvent, PointerEvent } from 'react';
import type { DemoProduct } from '../demo/products';
import { photoSrc, photos } from '../demo/photos';
import { routes } from '../routes';
import { formatPrice } from './price';

/** Photo angles per card; the admin suggests up to five, the card keeps it to three (D-053). */
export const anglesPerCard = 3;

/** Which angle shows, and whether the section turned it on its own (a slower wipe) or a person did. */
export interface Turn {
  index: number;
  auto: boolean;
}

interface NewInCardProps {
  product: DemoProduct;
  hidden: boolean;
  turn: Turn;
  onTurn: (index: number) => void;
  /** A card under the mouse or holding focus is left alone by the automatic turning. */
  onHold: (held: boolean) => void;
}

/**
 * Each angle wipes in over the one before. Sweeping the mouse across the photo walks through
 * the angles; touch and keyboard use the labels underneath, which do the same.
 */
export function NewInCard({ product, hidden, turn, onTurn, onHold }: NewInCardProps) {
  const t = useTranslations('home');
  const angles = product.photos.slice(0, anglesPerCard);
  const price = formatPrice(product.price);
  const href = routes.product(product.slug);
  const angle = Math.min(turn.index, angles.length - 1);

  const follow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(((event.clientX - box.left) / box.width) * angles.length);
    const next = Math.min(angles.length - 1, Math.max(0, index));
    if (next !== angle || turn.auto) onTurn(next);
  };
  const blur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) onHold(false);
  };

  return (
    <article
      className="new-in__card"
      hidden={hidden}
      style={{ '--room-color': product.wall.color } as CSSProperties}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onHold(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onHold(false);
      }}
      onFocus={() => onHold(true)}
      onBlur={blur}
    >
      <Link
        className="new-in__photo"
        href={href}
        aria-label={t('newInLink', { product: product.name, price })}
        data-pace={turn.auto ? 'auto' : undefined}
        onPointerMove={follow}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') onTurn(0);
        }}
      >
        {angles.map((view, index) => {
          const photo = photos[view.photo];
          if (!photo) return null;
          return (
            <picture key={view.photo}>
              <source media="(max-width: 820px)" srcSet={photoSrc(view.photo, 'sm')} />
              <Image
                src={photoSrc(view.photo, 'lg')}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 820px) 50vw, 25vw"
                data-shown={index <= angle}
              />
            </picture>
          );
        })}
      </Link>
      <div className="new-in__info">
        <div
          className="new-in__angles"
          role="group"
          aria-label={t('newInViews', { product: product.name })}
        >
          {angles.map((view, index) => (
            <button
              key={view.photo}
              type="button"
              aria-pressed={index === angle}
              onClick={() => onTurn(index)}
            >
              {view.label}
            </button>
          ))}
        </div>
        <Link className="new-in__name" href={href}>
          <span>{product.name}</span>
          <span>{price}</span>
        </Link>
        <small>
          {t('newInSizes', { from: product.sizes[0] ?? '', to: product.sizes.at(-1) ?? '' })}
        </small>
      </div>
    </article>
  );
}
