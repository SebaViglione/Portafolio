'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/lib/content';

/**
 * Grillas de la parte comercial: los servicios y la forma de trabajo con clientes.
 * Las usan la portada y /servicios. Cada página las anima desde su propio useGSAP
 * (`.service-card`, `.service-icon-path`, `.reason-item`, `.count-number`).
 */
export function ServicesGrid({ services }: { services: Dictionary['services'] }) {
  return (
    <div className="mt-14 grid gap-4 md:grid-cols-2">
      {services.items.map((service) => {
        const Icon = service.icon;
        return (
          <motion.article
            className="service-card group relative min-h-[260px] overflow-hidden rounded-md border border-border bg-bg-card p-7 transition-colors duration-300"
            key={service.title}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.22 }}
          >
            <div className="absolute inset-y-0 left-0 w-1 scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
            <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-md border border-border bg-bg-secondary text-accent transition-transform duration-300 group-hover:rotate-[5deg] group-hover:scale-110">
              <Icon size={24} />
              <svg className="absolute h-12 w-12" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <path className="service-icon-path" d="M24 5 L43 24 L24 43 L5 24 Z" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            <h3 className="font-display text-2xl font-semibold text-text-primary">{service.title}</h3>
            <p className="mt-4 max-w-xl text-[17px] leading-[1.7] text-text-secondary">{service.text}</p>
            <Link href="#contacto" className="tap-target mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              {services.more} <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={17} />
            </Link>
          </motion.article>
        );
      })}
    </div>
  );
}

export function ReasonsGrid({ reasons }: { reasons: Dictionary['reasons'] }) {
  return (
    <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {reasons.items.map((reason) => {
        const Icon = reason.icon;
        return (
          <div className="reason-item" key={reason.title}>
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="count-number font-display text-5xl font-semibold text-accent" data-value={reason.number}>
                {String(reason.number).padStart(2, '0')}
              </span>
              <Icon className="text-text-muted" size={25} />
            </div>
            <h3 className="mt-7 font-display text-2xl font-semibold text-text-primary">{reason.title}</h3>
            <p className="mt-4 text-[17px] leading-[1.7] text-text-secondary">{reason.text}</p>
          </div>
        );
      })}
    </div>
  );
}
