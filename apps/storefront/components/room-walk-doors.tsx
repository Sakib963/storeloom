import { shop } from '@storeloom/config';
import { useTranslations } from 'next-intl';
import type { CSSProperties, RefObject } from 'react';
import { products, rooms } from '../demo/products';

const productsBySlug = new Map(products.map((product) => [product.slug, product]));

export function RoomWalkDoors({
  activeRoom,
  doorsRef,
  goToRoom,
}: {
  activeRoom: number;
  doorsRef: RefObject<HTMLElement | null>;
  goToRoom: (index: number) => void;
}) {
  const t = useTranslations('home');

  return (
    <nav className="room-walk__doors" ref={doorsRef} aria-label={t('roomNavigation')}>
      {rooms.map((room, index) => {
        const product = productsBySlug.get(room.product);
        if (!product) return null;

        return (
          <button
            key={room.product}
            type="button"
            className="room-walk__door"
            aria-label={product.name}
            aria-current={activeRoom === index ? 'true' : undefined}
            style={
              {
                '--room-color': shop.roomColors[index]?.color ?? product.wall.color,
              } as CSSProperties
            }
            onClick={() => goToRoom(index)}
          />
        );
      })}
    </nav>
  );
}
