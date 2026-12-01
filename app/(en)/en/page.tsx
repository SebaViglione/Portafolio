import type { Metadata } from 'next';
import { LandingPage } from '@/components/LandingPage';

export const metadata: Metadata = {
  title: 'Sebastián Viglione — Custom software for companies | Montevideo',
  description:
    'Quoting, stock and production systems, automation and websites for companies that want to put their operation in order. Two systems in production at a construction and window fabrication company.',
  alternates: {
    canonical: '/en',
    languages: { es: '/', en: '/en' },
  },
  openGraph: {
    title: 'Sebastián Viglione — Custom software for companies | Montevideo',
    description:
      'Software that puts your operation in order: quoting, stock and production. Two systems in production, built end to end.',
    url: 'https://sebaviglione.com/en',
    siteName: 'sebaviglione.com',
    locale: 'en_US',
    type: 'profile',
    images: [
      {
        url: '/assets/og/home-en.png',
        width: 1200,
        height: 630,
        alt: 'Sebastián Viglione, custom software for companies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sebastián Viglione — Custom software for companies | Montevideo',
    description: 'Quoting, stock and production systems for companies.',
    images: ['/assets/og/home-en.png'],
  },
};

export default function HomeEn() {
  return <LandingPage locale="en" />;
}
