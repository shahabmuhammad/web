import { Schibsted_Grotesk } from 'next/font/google';

// The one typeface of the site. Next.js downloads it when the site is built and serves it from our own address.
// Its capital I has serifs, so "AI" can't be read as "Al". The sharing picture uses the copy in assets/fonts.
export const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap', fallback: ['Arial', 'sans-serif'] });
