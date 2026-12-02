'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { BARBERS } from '@/lib/data';

const FEATURES = [
  'Fades & präzise Konturen',
  'Persönliche Beratung',
  'Premium-Grooming-Produkte',
];

export default function Barbers() {
  const barber = BARBERS[0];
  if (!barber) return null;

  return (
    <section id="barbers" className="section-padding bg-brand-bg px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16 lg:justify-center">
        {/* Photo */}
        <div className="reveal relative isolate mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[360px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-brand-border">
            <img
              src="/images/anas-barber.jpeg"
              alt={`${barber.name} – ${barber.title} bei VIP FADES in Koblenz`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[55%_20%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-5 left-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-cream sm:bottom-7 sm:left-8">
              VIP FADES · Koblenz
            </p>
          </div>
          <div aria-hidden className="absolute -inset-3 -z-10 rounded-[34px] border border-brand-cream/15" />
        </div>

        {/* Text */}
        <div className="reveal reveal-delay-1 text-center lg:text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-cream">
            Der Barber hinter jedem Cut
          </p>

          <h2 className="mt-4 font-serif text-6xl font-light tracking-tight text-brand-textPrimary sm:text-7xl lg:text-8xl">
            {barber.name}
          </h2>

          <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-textPrimary/70">
            {barber.title}
          </p>

          <div aria-hidden className="mx-auto mt-6 h-px w-12 bg-brand-cream lg:mx-0" />

          <p className="mx-auto mt-6 max-w-lg text-base font-light leading-relaxed text-brand-textPrimary/85 sm:text-lg lg:mx-0">
            Ein Barber. Ein Standard. Bei VIP FADES schneidet Anas jeden Cut persönlich.
            Seine Spezialität: {barber.specialty}.
          </p>

          <ul className="mx-auto mt-7 inline-flex flex-col gap-3 text-left lg:mx-0">
            {FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-sm font-light text-brand-textPrimary/85 sm:text-base"
              >
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-brand-cream/25 bg-brand-cream/5">
                  <Check className="h-4 w-4 text-brand-cream" />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Link
              href={`/booking?barber=${encodeURIComponent(barber.name.toLowerCase())}`}
              className="inline-flex items-center gap-2 rounded-full border border-brand-cream bg-brand-cream px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-bg transition-colors duration-300 hover:border-brand-textPrimary hover:bg-brand-textPrimary sm:text-sm"
            >
              Termin bei {barber.name} buchen
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
