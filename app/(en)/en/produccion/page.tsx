import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Workshop Production: from a won order to a finished window | Sebastián Viglione',
  description:
    'Case study of the Grupo CPS production system: production orders, batches with a cutting plan, tablets at the workshop stations and warehouse, measured against the factory software.',
  alternates: {
    canonical: '/en/produccion',
    languages: { es: '/produccion', en: '/en/produccion' },
  },
  openGraph: {
    title: 'Workshop Production: from a won order to a finished window',
    description:
      'What gets cut, in what order and who has it: orders, batches, cutting plan and tablets at the stations, on the same database as the quoting platform. Technical case study.',
    url: 'https://sebaviglione.com/en/produccion',
    siteName: 'sebaviglione.com',
    locale: 'en_US',
    type: 'article',
    images: [{ url: '/assets/og/produccion-en.png', width: 1200, height: 630, alt: 'Workshop Production · case study' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workshop Production: from a won order to a finished window',
    description: 'Technical case study: Next.js, PostgreSQL, cutting plan and tablets on the shop floor.',
    images: ['/assets/og/produccion-en.png'],
  },
};

export default function ProduccionEn() {
  return <CaseStudyPage locale="en" slug="produccion" />;
}
