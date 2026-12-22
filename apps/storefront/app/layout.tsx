import { shop } from '@storeloom/config';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { SiteFooter } from '../components/site-footer';
import { Opening } from '../components/opening';
import { openingScript } from '../components/opening-script';
import { SiteHeader } from '../components/site-header';
import { fontVariables } from './fonts';
import './globals.css';

export const metadata: Metadata = { title: shop.name };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();

  return (
    // The head script may add the opening's class before React hydrates.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <Opening />
          <SiteHeader />
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
