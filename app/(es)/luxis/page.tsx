import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Luxis: licitaciones del Estado para barracas, con IA | Sebastián Viglione',
  description:
    'Case study de Luxis: un analizador de licitaciones públicas de Uruguay para barracas, hecho en un día en el hackathon build 101, donde quedó entre los diez mejores de más de 100 equipos. Matching con IA, precio ganador histórico en PostgreSQL, lectura de pliegos y un servidor MCP.',
  alternates: {
    canonical: '/luxis',
    languages: { es: '/luxis', en: '/en/luxis' },
  },
  openGraph: {
    title: 'Luxis: licitaciones del Estado para barracas, con IA',
    description:
      'Qué licitaciones te sirven, a qué precio se ganan y qué papeles te faltan. Top 10 entre más de 100 equipos en el hackathon build 101, construido en un día con datos reales del portal de compras estatales. Case study técnico.',
    url: 'https://sebaviglione.com/luxis',
    siteName: 'sebaviglione.com',
    locale: 'es_UY',
    type: 'article',
    images: [{ url: '/assets/og/luxis-es.png', width: 1200, height: 630, alt: 'Luxis · case study' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxis: licitaciones del Estado para barracas, con IA',
    description: 'Case study técnico: Next.js, PostgreSQL con pgvector, Vercel AI SDK y un servidor MCP.',
    images: ['/assets/og/luxis-es.png'],
  },
};

export default function Luxis() {
  return <CaseStudyPage locale="es" slug="luxis" />;
}
