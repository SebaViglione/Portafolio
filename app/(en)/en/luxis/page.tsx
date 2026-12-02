import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Luxis: government tenders for building-supply stores, with AI | Sebastián Viglione',
  description:
    'Luxis case study: an analyzer of Uruguay’s public tenders for building-supply stores, built in one day at the build 101 hackathon, where it finished in the top 10 out of more than 100 teams. AI matching, historical winning price in PostgreSQL, tender document reading and an MCP server.',
  alternates: {
    canonical: '/en/luxis',
    languages: { es: '/luxis', en: '/en/luxis' },
  },
  openGraph: {
    title: 'Luxis: government tenders for building-supply stores, with AI',
    description:
      'Which tenders fit, at what price they are won and what paperwork is missing. Top 10 out of more than 100 teams at the build 101 hackathon, built in one day with real data from the public procurement portal. Technical case study.',
    url: 'https://sebaviglione.com/en/luxis',
    siteName: 'sebaviglione.com',
    locale: 'en_US',
    type: 'article',
    images: [{ url: '/assets/og/luxis-en.png', width: 1200, height: 630, alt: 'Luxis · case study' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxis: government tenders for building-supply stores, with AI',
    description: 'Technical case study: Next.js, PostgreSQL with pgvector, Vercel AI SDK and an MCP server.',
    images: ['/assets/og/luxis-en.png'],
  },
};

export default function LuxisEn() {
  return <CaseStudyPage locale="en" slug="luxis" />;
}
