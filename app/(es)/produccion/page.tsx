import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Producción en taller: del pedido ganado a la abertura terminada | Sebastián Viglione',
  description:
    'Case study del sistema de producción de Grupo CPS: órdenes de producción, tandas con plan de corte, tablets en las mesas del taller y depósito, medido contra el software de fábrica.',
  alternates: {
    canonical: '/produccion',
    languages: { es: '/produccion', en: '/en/produccion' },
  },
  openGraph: {
    title: 'Producción en taller: del pedido ganado a la abertura terminada',
    description:
      'Qué se corta, en qué orden y quién lo tiene: órdenes, tandas, plan de corte y tablets en las mesas, sobre la misma base que el cotizador. Case study técnico.',
    url: 'https://sebaviglione.com/produccion',
    siteName: 'sebaviglione.com',
    locale: 'es_UY',
    type: 'article',
    images: [{ url: '/assets/og/produccion-es.png', width: 1200, height: 630, alt: 'Producción en taller · case study' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Producción en taller: del pedido ganado a la abertura terminada',
    description: 'Case study técnico: Next.js, PostgreSQL, plan de corte y tablets en el taller.',
    images: ['/assets/og/produccion-es.png'],
  },
};

export default function Produccion() {
  return <CaseStudyPage locale="es" slug="produccion" />;
}
