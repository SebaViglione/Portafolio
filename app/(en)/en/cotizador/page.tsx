import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Window & Door Quoting Platform: full-stack pricing engine | Sebastián Viglione',
  description:
    'Case study: a B2B web app to quote aluminum windows and doors. Pricing engine calibrated by reverse engineering 2,641 real factory recipes. Next.js, TypeScript, Supabase.',
  alternates: {
    canonical: '/en/cotizador',
    languages: { es: '/cotizador', en: '/en/cotizador' },
  },
  openGraph: {
    title: 'Window & Door Quoting Platform: full-stack pricing engine',
    description:
      'A B2B web app to quote windows and doors with a pricing engine calibrated by reverse engineering. Error reduction 2.44× → ~1%.',
    url: 'https://sebaviglione.com/en/cotizador',
    siteName: 'sebaviglione.com',
    locale: 'en_US',
    type: 'article',
    images: [{ url: '/assets/og/cotizador-en.png', width: 1200, height: 630, alt: 'Window & Door Quoting Platform · case study' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Window & Door Quoting Platform: full-stack pricing engine',
    description: 'Technical case study: Next.js, TypeScript, Supabase and a pricing engine validated against the factory system.',
    images: ['/assets/og/cotizador-en.png'],
  },
};

export default function CotizadorEn() {
  return <CaseStudyPage locale="en" slug="cotizador" />;
}
