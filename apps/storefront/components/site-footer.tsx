import { shop } from '@storeloom/config';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { stockedProductTypes } from '../demo/products';
import { routes, sections } from '../routes';

const footLink = 'link-slide inline-flex min-h-10 items-center focus-visible:outline-page';

interface FootColumnProps {
  id?: string;
  title: string;
  links: readonly { href: string; label: string }[];
}

function FootColumn({ id, title, links }: FootColumnProps) {
  return (
    <div id={id}>
      <h2 className="mb-1.5 font-sans font-medium tracking-normal text-page/70">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={footLink}>
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The six closing doors that spell the name come with H9; this is the part under them. */
export function SiteFooter() {
  const t = useTranslations('footer');
  const locale = useLocale();
  const { email, address } = shop.contact;
  const country =
    new Intl.DisplayNames([locale], { type: 'region' }).of(address.country) ?? address.country;

  const shopLinks = [
    { href: routes.shop, label: t('shopAll') },
    // Only stocked types, so no footer link lands on an empty page (D-052).
    ...stockedProductTypes().map((type) => ({
      href: routes.collection(type.slug),
      label: type.name,
    })),
  ];
  const helpLinks = [
    { href: routes.trackOrder, label: t('trackOrder') },
    { href: routes.delivery, label: t('delivery') },
    { href: routes.returns, label: t('returns') },
    { href: routes.sizeGuide, label: t('sizeGuide') },
    { href: routes.contact, label: t('contact') },
  ];
  const smallPrint = [
    { href: routes.privacy, label: t('privacy') },
    { href: routes.terms, label: t('terms') },
    { href: routes.accessibility, label: t('accessibility') },
  ];

  return (
    <footer className="bg-ink px-4 pt-10 pb-6 text-page lg:px-7 lg:pt-18">
      <div className="grid grid-cols-2 gap-x-7 gap-y-9 lg:grid-cols-[2.2fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="mb-3.5 max-w-[13ch] font-display text-5xl leading-none font-light text-balance lg:text-6xl">
            {t('ask')}
          </p>
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-11 items-center text-xl font-semibold underline underline-offset-6 focus-visible:outline-page"
          >
            {email}
          </a>
          <address className="mt-1.5 text-page/80 not-italic">
            {shop.name}, {address.street}, {address.city}, {address.region} {address.postalCode}
          </address>
        </div>
        <FootColumn title={t('shop')} links={shopLinks} />
        <FootColumn id={sections.help} title={t('help')} links={helpLinks} />
        <FootColumn title={t('smallPrint')} links={smallPrint} />
      </div>

      <div className="mt-9 flex flex-wrap justify-between gap-x-8 gap-y-1.5 border-t border-page/20 pt-4.5 text-sm text-page/80 lg:mt-15">
        {shop.isDemo && <span>{t('demo', { shop: shop.name })}</span>}
        <span>{t('market', { country, currency: shop.currency })}</span>
        <span>{t('copyright', { shop: shop.name })}</span>
      </div>
    </footer>
  );
}
