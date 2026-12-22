import { shop } from '@storeloom/config';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { routes, sections } from '../routes';
import { DoorLogo } from './door-logo';
import { HomeLink, NavLink } from './nav-link';
import { PhoneMenu } from './phone-menu';

const barLink = 'link-slide flex min-h-11 items-center font-semibold';

export function SiteHeader() {
  const t = useTranslations('header');

  const mainLinks = [
    { href: `${routes.home}#${sections.newIn}`, label: t('newIn') },
    { href: routes.shop, label: t('shop') },
    { href: `#${sections.help}`, label: t('help') },
  ];
  const accountLinks = [
    { href: routes.search, label: t('search') },
    { href: routes.signIn, label: t('signIn') },
  ];

  return (
    <header className="sticky top-0 z-20 grid h-16 grid-cols-[1fr_auto_1fr] items-center bg-page px-4 lg:px-7">
      <div className="opening-fade flex items-center">
        <PhoneMenu label={t('menu')} closeLabel={t('closeMenu')}>
          <nav aria-label={t('main')}>
            <ul className="mt-2 grid text-2xl">
              {[...mainLinks, ...accountLinks].map((link, index) => (
                // The index staggers the links as the menu slides open (globals.css).
                <li key={link.href} style={{ '--i': index } as CSSProperties}>
                  <NavLink href={link.href} className={barLink}>
                    <span>{link.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </PhoneMenu>
        <nav aria-label={t('main')} className="hidden md:block">
          <ul className="flex gap-6">
            {mainLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className={barLink}>
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <HomeLink
        href={routes.home}
        aria-label={t('home', { shop: shop.name })}
        className="site-logo relative z-2 block"
      >
        <DoorLogo />
      </HomeLink>

      <ul className="opening-fade flex justify-end gap-6">
        {accountLinks.map((link) => (
          <li key={link.href} className="hidden md:block">
            <Link href={link.href} className={barLink}>
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link href={routes.cart} className={barLink}>
            <span>{t('bag')}</span>
          </Link>
        </li>
      </ul>
    </header>
  );
}
