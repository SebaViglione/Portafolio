import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const base = 'https://sebaviglione.com';

// lastModified por ruta: actualizar la fecha de una ruta cuando cambia su contenido.
const routes: { path: string; priority: number; lastModified: string }[] = [
  { path: '', priority: 1, lastModified: '2026-12-02' },
  { path: '/en', priority: 0.9, lastModified: '2026-12-02' },
  { path: '/cotizador', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/en/cotizador', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/cotizador/diagrama', priority: 0.6, lastModified: '2026-10-13' },
  { path: '/en/cotizador/diagrama', priority: 0.6, lastModified: '2026-12-01' },
  { path: '/stock', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/en/stock', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/stock/diagrama', priority: 0.6, lastModified: '2026-09-17' },
  { path: '/en/stock/diagrama', priority: 0.6, lastModified: '2026-09-17' },
  { path: '/produccion', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/en/produccion', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/luxis', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/en/luxis', priority: 0.8, lastModified: '2026-12-02' },
  { path: '/arce', priority: 0.8, lastModified: '2026-10-14' },
  { path: '/en/arce', priority: 0.8, lastModified: '2026-10-14' },
  { path: '/arce/diagrama', priority: 0.6, lastModified: '2026-10-14' },
  { path: '/en/arce/diagrama', priority: 0.6, lastModified: '2026-10-14' },
  // Página comercial: la versión corta de la portada, para mandar por enlace.
  { path: '/servicios', priority: 0.7, lastModified: '2026-12-02' },
  { path: '/en/servicios', priority: 0.7, lastModified: '2026-12-02' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, lastModified }) => ({
    url: `${base}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency: 'monthly',
    priority,
  }));
}
