'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { photos, photoSrc } from '../demo/photos';
import { countByType, stockedProductTypes, type Wall } from '../demo/products';
import { routes } from '../routes';
import { PauseButton, useMayTurn } from './turning';

const types = stockedProductTypes();
const inks: Record<Wall['ink'], string> = {
  light: 'var(--color-page)',
  dark: 'var(--color-ink)',
};

/** Time each type stays before the next one turns in: long enough to read the name and photo. */
const turnEvery = 4200;

/**
 * A photo laid over the one before. The id grows with every change, so returning to an earlier
 * type mounts a fresh image and the slide plays again, as the mockup does by adding a new image.
 * `auto` marks a change the loop made, which moves slower and softer than one the visitor asked for.
 */
interface Layer {
  type: number;
  id: number;
  auto: boolean;
}

/** Two layers are enough: the new photo slides over the last one, and older ones are covered. */
function addLayer(current: Layer[], type: number, auto: boolean): Layer[] {
  const last = current.at(-1);
  if (last?.type === type) return current;
  return [...current, { type, id: (last?.id ?? 0) + 1, auto }].slice(-2);
}

/**
 * Shop by type, ported from the mockup's types section: the large names on one side, the type's
 * photo on the other. Pointing at or focusing a name slides its photo over the last one and turns
 * the section to that type's wall. While on screen the types turn on their own in a loop, with a
 * line under the name counting down to the next; pointing at or focusing the list holds it, and
 * the button pauses it (WCAG 2.2.2). Only types with products are listed (D-052).
 */
export function ShopByType() {
  const t = useTranslations('home');
  const sectionRef = useRef<HTMLElement>(null);
  const [layers, setLayers] = useState<Layer[]>([{ type: 0, id: 0, auto: false }]);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const mayTurn = useMayTurn(sectionRef);
  const latest = layers.at(-1);
  const shown = latest?.type ?? 0;
  const wall = types[shown]?.wall;
  const turning = playing && mayTurn && !held && types.length > 1;

  const show = (type: number, auto = false) =>
    setLayers((current) => addLayer(current, type, auto));

  // A timeout per type, not an interval: every change, by hand or by the loop, restarts the
  // count, so a type the visitor just left gets its whole turn on screen.
  useEffect(() => {
    if (!turning) return;
    const next = (shown + 1) % types.length;
    const timer = window.setTimeout(
      () => setLayers((current) => addLayer(current, next, true)),
      turnEvery,
    );
    return () => window.clearTimeout(timer);
  }, [turning, shown]);

  // Only a mouse holds the loop: a tap fires pointerenter with no leave until the next tap.
  const hold = (event: PointerEvent, next: boolean) => {
    if (event.pointerType === 'mouse') setHeld(next);
  };
  const holdEvents = {
    onPointerEnter: (event: PointerEvent) => hold(event, true),
    onPointerLeave: (event: PointerEvent) => hold(event, false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <section
      ref={sectionRef}
      className="shop-by-type"
      aria-label={t('typesSection')}
      data-pace={latest?.auto ? 'auto' : undefined}
      data-turning={turning}
      style={
        {
          '--type-every': `${turnEvery}ms`,
          ...(wall && { '--type-wall': wall.color, '--type-ink': inks[wall.ink] }),
        } as CSSProperties
      }
    >
      <div className="shop-by-type__list">
        <ul {...holdEvents}>
          {types.map((type, index) => {
            const count = countByType(type.slug);
            return (
              <li key={type.slug}>
                <Link
                  href={routes.collection(type.slug)}
                  aria-label={t('typeLink', { type: type.name, count })}
                  data-shown={index === shown}
                  onPointerEnter={() => show(index)}
                  onFocus={() => show(index)}
                >
                  {type.name}
                  <small>{count}</small>
                </Link>
              </li>
            );
          })}
        </ul>
        <PauseButton playing={playing} onToggle={() => setPlaying((value) => !value)} />
      </div>
      <div className="shop-by-type__photo" {...holdEvents}>
        {layers.map((layer) => {
          const type = types[layer.type];
          const photo = type ? photos[type.photo] : undefined;
          if (!type || !photo) return null;
          return (
            <Image
              key={layer.id}
              src={photoSrc(type.photo, 'lg')}
              alt=""
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 820px) 100vw, 47vw"
            />
          );
        })}
      </div>
    </section>
  );
}
