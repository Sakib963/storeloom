import { shop } from '@storeloom/config';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from './fonts';
import './globals.css';

export const metadata: Metadata = { title: shop.name };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={shop.locale} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
