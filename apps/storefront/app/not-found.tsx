import { shop } from '@storeloom/config';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { routes, sections } from '../routes';

/*
 * The doors are painted from the shop config, never from product data: anyone can type a wrong
 * URL as often as they like, and a miss must not cost a product fetch (D-055).
 */
export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <main className="lost relative isolate overflow-hidden bg-ink">
      {/*
       * The text comes first so screen readers and keyboard users meet the headline and the
       * homepage link before the doors. z-10 keeps it above the full-bleed door link. The block
       * ignores the pointer so a click anywhere on the wall still lands on a door; only the
       * button takes the pointer back.
       */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-4 pb-8 text-page lg:px-7 lg:pb-12">
        <h1 className="text-6xl leading-none text-balance sm:text-8xl lg:text-9xl">{t('title')}</h1>
        <p className="mt-5 max-w-xl text-lg lg:mt-6 lg:text-2xl">{t('body')}</p>
        <p className="mt-1 max-w-xl text-lg lg:text-2xl">{t('rooms')}</p>
        <Link
          href={routes.home}
          className="link-slide pointer-events-auto mt-8 inline-flex min-h-12 items-center self-start bg-page px-6 font-semibold text-ink focus-visible:outline-page lg:mt-10"
        >
          <span>{t('home')}</span>
        </Link>
      </div>
      <Link
        href={`${routes.home}#${sections.rooms}`}
        aria-label={t('doors')}
        className="door-row absolute inset-0 grid grid-cols-6 focus-visible:outline-page focus-visible:-outline-offset-8"
      >
        {shop.roomColors.map(({ color }, index) => (
          <span
            key={color}
            aria-hidden="true"
            className="relative block overflow-hidden bg-ink"
            style={{ '--i': index } as CSSProperties}
          >
            <span className="leaf absolute inset-0 origin-left" style={{ backgroundColor: color }}>
              <span className="absolute inset-0 bg-ink/50" />
              <span className="absolute top-1/2 right-2 h-10 w-1 bg-page/60 lg:right-4 lg:h-16 lg:w-1.5" />
            </span>
          </span>
        ))}
      </Link>
    </main>
  );
}
