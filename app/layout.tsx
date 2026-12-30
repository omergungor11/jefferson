import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono, League_Gothic, Tektur } from 'next/font/google';
import './globals.css';
import { SiteShell } from './site-shell';
import SiteTransition from './site-transition';

const body = Geist({ subsets: ['latin'], variable: '--font-geist' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const display = League_Gothic({ subsets: ['latin'], axes: ['wdth'], variable: '--font-league-gothic' });
const numono = Tektur({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-tektur' });

export const metadata: Metadata = {
  title: { default: 'Marcus Vale', template: '%s · Marcus Vale' },
  description: 'A fictional concept study: explore the world of Marcus Vale, on and off the field.',
  icons: { icon: '/home/logo.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${display.variable} ${numono.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
        <SiteTransition />
      </body>
    </html>
  );
}
