import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '../legal/legal-page';

export const metadata: Metadata = { title: 'Terms of Use' };

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="By accessing this website you agree to these Terms of Use."
      sections={[
        ['About this site', 'This website is a fictional concept study of an athlete’s personal site. Marcus Vale, the Harbor City Tidewolves, the Summit Football Circuit and every brand shown are invented. Any resemblance to real people or companies is coincidental.'],
        ['Intellectual property', 'Logos and audio were made for this concept. Photos and video are licensed stock from Pexels and Mixkit; the people shown are not Marcus Vale and do not endorse this study.'],
        ['Use of the site', 'Use the site lawfully and respect its operation, security, and availability.'],
        ['Inquiries', <>The <Link prefetch={false} href="/inquiries">Inquiries</Link> page uses a placeholder address on a reserved example domain. No messages are received.</>],
        ['Disclaimers', 'Statistics, dates, and event details are fictional and carry no factual meaning.'],
        ['Limitation of liability', 'This is a non-commercial concept study provided as is. There are no third-party links or embeds.'],
        ['Changes', 'This page may change as the concept evolves.'],
      ]}
    />
  );
}
