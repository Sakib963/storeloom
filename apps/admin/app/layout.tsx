import { shop } from '@storeloom/config';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import type { ReactNode } from 'react';
import { fontVariables } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: `${shop.name} admin`,
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // A pre-built page has no request, so its scripts would carry no nonce and be blocked.
  await connection();
  return (
    <html lang={shop.locale} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
