# sebaviglione.com

Código fuente de mi sitio personal [sebaviglione.com](https://sebaviglione.com): software a medida para empresas, con case studies de los sistemas que construí (Cotizador, Depósitos CPS, Producción en taller, Luxis, Arce). La portada le habla primero a un cliente y después a un reclutador; `/servicios` es su versión corta, para mandar por enlace. Bilingüe ES/EN, export estático desplegado en Netlify.

## Stack

- Next.js (App Router, `output: "export"`) · React 19 · TypeScript
- Tailwind CSS 4
- GSAP + ScrollTrigger · Framer Motion · Lenis
- Netlify (hosting + formulario de contacto)

## Estructura

```bash
.
├── app/                  # Rutas (+ sitemap, robots y global-not-found para el 404)
│   ├── (es)/             # Root layout con <html lang="es">; rutas ES en la raíz de la URL
│   │   ├── cotizador/    # Case study (par ES/EN por slug)
│   │   ├── stock/        # Case study Depósitos CPS
│   │   ├── produccion/   # Case study Producción en taller
│   │   ├── luxis/        # Case study Luxis
│   │   ├── arce/         # Case study Arce Licitaciones
│   │   └── servicios/    # Página comercial (servicios, sitios institucionales)
│   └── (en)/en/          # Root layout con <html lang="en">; mismas rutas bajo /en
├── components/           # RootDocument (fuentes, JSON-LD), LandingPage, CaseStudyPage (template de los case studies)…
├── lib/content.ts        # TODO el copy del sitio: objetos paralelos `es` y `en`
├── lib/site.ts           # Links de contacto y por proyecto (repos)
├── public/assets/        # Imágenes de proyectos, OG images, iconos
└── docs/                 # Fuentes de verdad de los case studies y planes
```

## Cómo editar contenido

- Todo el texto vive en `lib/content.ts`, en dos bloques paralelos `es` y `en`: **cada cambio se hace en los dos**. `const en: typeof es` fuerza paridad de claves, pero las entradas de los arrays no se chequean por tipo: revisar a mano.
- Un case study nuevo suma: sub-objeto en ambos idiomas (shape `CaseStudy`, con los cinco puntos numerados: problema, restricciones, decisiones, descartes, resultado) + slug en `CaseStudySlug` + par de rutas `app/(es)/<slug>/page.tsx` y `app/(en)/en/<slug>/page.tsx` con Metadata/canonical/hreflang + entrada en `app/sitemap.ts` + OG images (`public/assets/og/<slug>-es.png` y `-en.png`, 1200×630).
- La galería de cada case study lleva **hasta 4 fotos**. Si un proyecto lleva más o menos, la razón va en un comentario junto a su `gallery`. Las capturas de pantalla son de 1440×840 a doble densidad, guardadas como webp de 1920×1120 (la proporción del navegador que las enmarca), y se sacan de una instancia local con datos de ejemplo, nunca de producción.
- Los links externos de un proyecto (repo público, video) van en `lib/site.ts`.

## Desarrollo

```bash
npm install
npm run dev     # desarrollo local
npm run build   # export estático a out/ (lo que publica Netlify)
```
