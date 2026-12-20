import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '../legal/legal-page';

export const metadata: Metadata = { title: 'Privacy Policy' };

const inquiries = <Link prefetch={false} href="/inquiries">Inquiries</Link>;

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This is a concept study. No personal data is collected, stored, or shared."
      sections={[
        ['Information we collect', <>Nothing is collected. The {inquiries} page only offers placeholder mailto links on a reserved example domain, and no messages are received.</>],
        ['How we use it', 'There is no data to use. No accounts, forms, or databases exist on this site.'],
        ['Third-party services', 'All images, video, and audio are served from this site. The site makes no requests to third-party services.'],
        ['Cookies & analytics', 'This site does not include advertising cookies or analytics.'],
        ['Children', 'The site does not ask visitors to submit personal information.'],
        ['Your choices', <>There is nothing to opt out of, because nothing is collected.</>],
        ['Changes', 'This page may change as the concept evolves.'],
      ]}
    />
  );
}
