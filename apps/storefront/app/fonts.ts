import { Hanken_Grotesk, Imbue } from 'next/font/google';

// Next.js downloads the files at build time and serves them itself, so visitors never contact
// Google and the CSP can stay at font-src 'self'.
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });

// Without the optical size axis, Imbue keeps its sturdy small-text shapes at headline size.
const imbue = Imbue({ subsets: ['latin'], axes: ['opsz'], variable: '--font-imbue' });

export const fontVariables = `${hanken.variable} ${imbue.variable}`;
