import { Hanken_Grotesk } from 'next/font/google';

// Next.js downloads the file at build time and serves it itself, so the CSP can stay at
// font-src 'self'.
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });

export const fontVariables = hanken.variable;
