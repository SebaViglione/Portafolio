import type { Metadata } from 'next';
import { RootDocument, baseMetadata } from '@/components/RootDocument';

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Sebastián Viglione — Software a medida para empresas | Montevideo',
  description:
    'Sistemas de presupuestos, stock y producción, automatización y sitios web para empresas que quieren ordenar su operación. Dos sistemas en producción en una empresa de construcción y aberturas.',
  openGraph: {
    title: 'Sebastián Viglione — Software a medida para empresas | Montevideo',
    description:
      'Software que ordena tu operación: presupuestos, stock y producción. Dos sistemas en producción, construidos de punta a punta.',
    url: 'https://sebaviglione.com',
    siteName: 'sebaviglione.com',
    images: [
      {
        url: '/assets/og/home-es.png',
        width: 1200,
        height: 630,
        alt: 'Sebastián Viglione, software a medida para empresas',
      },
    ],
    locale: 'es_UY',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sebastián Viglione — Software a medida para empresas | Montevideo',
    description: 'Sistemas de presupuestos, stock y producción para empresas.',
    images: ['/assets/og/home-es.png'],
  },
};

export default function RootLayoutEs({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
