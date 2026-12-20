import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { SiteShell } from './site-shell';
import SiteTransition from './site-transition';

export const metadata: Metadata = {
  title: { default: 'Marcus Vale', template: '%s · Marcus Vale' },
  description: 'A fictional concept study: explore the world of Marcus Vale, on and off the field.',
  icons: { icon: '/home/logo.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
        <SiteTransition />
      </body>
    </html>
  );
}
