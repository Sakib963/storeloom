import { shop } from '@storeloom/config';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { products, rooms } from '../demo/products';
import { isLandscape, photoSrc, photos } from '../demo/photos';
import { routes } from '../routes';

const productsBySlug = new Map(products.map((product) => [product.slug, product]));
const priceFormat = new Intl.NumberFormat(shop.locale, {
  style: 'currency',
  currency: shop.currency,
});

/** How many photo angles each room walks through, on wide screens and on phones. */
const anglesWide = 3;
const anglesSmall = 2;

/**
 * One panel per photo angle. Which angles a phone shows, and which one opens each room, is
 * decided here from the data, so the server HTML already matches the walk before any script.
 */
export function RoomWalkPanels({ onRoomClick }: { onRoomClick: (room: number) => boolean }) {
  const t = useTranslations('home');

  return rooms.map((room, roomIndex) => {
    const product = productsBySlug.get(room.product);
    if (!product) return null;
    const price = priceFormat.format(product.price.amount / 100);
    // Phones skip landscape photos, which would crop to a sliver on a tall screen.
    const smallViews = room.views
      .filter((view) => {
        const photo = photos[view.photo];
        return photo && !isLandscape(photo);
      })
      .slice(0, anglesSmall);

    return room.views.slice(0, anglesWide).map((view, viewIndex) => {
      const photo = photos[view.photo];
      if (!photo) return null;
      const smallIndex = smallViews.indexOf(view);
      const opensWide = viewIndex === 0;
      const opensSmall = smallIndex === 0;
      const angle = product.photos.find((item) => item.photo === view.photo)?.label ?? '';

      return (
        <Link
          key={view.photo}
          className="room-walk__pan"
          href={routes.product(product.slug)}
          aria-label={t('roomLink', { product: product.name })}
          tabIndex={opensWide ? undefined : -1}
          data-room={roomIndex}
          data-opens-wide={opensWide}
          data-opens-small={opensSmall}
          data-small={smallIndex !== -1}
          data-ratio={photo.width / photo.height}
          data-focus-x={view.focus.x}
          data-focus-y={view.focus.y}
          style={
            {
              '--room-index': roomIndex,
              '--room-color': product.wall.color,
              '--room-shade': room.shade,
              '--focus': `${view.focus.x * 100}% ${view.focus.y * 100}%`,
            } as CSSProperties
          }
          onClick={(event) => {
            if (onRoomClick(roomIndex)) event.preventDefault();
          }}
        >
          <picture>
            <source media="(max-width: 820px)" srcSet={photoSrc(view.photo, 'sm')} />
            <Image
              src={photoSrc(view.photo, 'lg')}
              alt=""
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              loading={opensWide || opensSmall ? 'eager' : 'lazy'}
              className="room-walk__image"
            />
          </picture>
          {(opensWide || opensSmall) && (
            <span className="room-walk__tag">
              {product.name}
              <span>{price}</span>
            </span>
          )}
          <span className="room-walk__angle">{angle}</span>
        </Link>
      );
    });
  });
}
