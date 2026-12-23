import Link from 'next/link';

import { BARBERS, BUSINESS, SERVICES } from '@/lib/data';
import { serviceHref } from '@/lib/seo/serviceLinks';

const PRICE_IDS = ['haircut', 'haircut-beard', 'premium-haircut-styling', 'beard'];

const linkClass = 'text-brand-cream underline-offset-4 transition-colors hover:text-brand-textPrimary hover:underline';

/** The key facts as plain text: what people (and answer engines) ask about a barber. */
export default function BarberFacts() {
  const prices = PRICE_IDS.flatMap((id) => SERVICES.filter((service) => service.id === id));
  const haircut = SERVICES.find((service) => service.id === 'haircut');

  const facts = [
    { term: 'Adresse', detail: <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>{BUSINESS.address}</a> },
    { term: 'Öffnungszeiten', detail: BUSINESS.hours.open },
    { term: 'Online-Termine', detail: <Link href="/booking" className={linkClass}>{BUSINESS.hours.onlineDays}, {BUSINESS.hours.onlineTime}</Link> },
    { term: 'Telefon', detail: <a href={`tel:${BUSINESS.phone}`} className={linkClass}>{BUSINESS.phoneFormatted}</a> },
    { term: 'Zahlung', detail: 'Nur Barzahlung' },
    { term: 'Parken', detail: 'Peter-Altmeier-Ufer, Parkhaus Görresplatz (3 Gehminuten)' },
  ];

  return (
    <section aria-labelledby="barber-koblenz" className="bg-brand-bg px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <h2
            id="barber-koblenz"
            className="max-w-xl font-serif text-4xl font-light leading-tight tracking-tight text-brand-textPrimary sm:text-5xl"
          >
            Dein Barber in Koblenz
          </h2>
          <div className="mt-5 h-px w-12 bg-brand-cream" />
          <p className="mt-6 max-w-lg text-base font-light leading-8 text-brand-textPrimary/75 sm:text-lg">
            {BUSINESS.name} ist ein Barbershop und Herrenfriseur in der Koblenzer Altstadt.{' '}
            {BARBERS[0].name} schneidet jeden Kunden persönlich, mit Fokus auf Fades, Konturen und Bart.
            Ein Herrenhaarschnitt kostet {haircut?.price} € und dauert rund {haircut?.duration} Minuten.
          </p>
          <p className="mt-5 max-w-lg text-[15px] font-light leading-8 text-brand-textPrimary/75">
            Mehr dazu:{' '}
            <Link href="/artikel/skin-fade-koblenz" className={linkClass}>Skin Fade in Koblenz</Link>,{' '}
            <Link href="/artikel/bart-trimmen-koblenz" className={linkClass}>Bart trimmen in Koblenz</Link>,{' '}
            <Link href="/artikel/herrenhaarschnitt-preis-koblenz" className={linkClass}>Preise für Herrenhaarschnitte</Link>{' '}
            und{' '}
            <Link href="/artikel/barbershop-koblenz-altstadt-anfahrt" className={linkClass}>Anfahrt in die Altstadt</Link>.{' '}
            <Link href="/artikel/english-speaking-barber-koblenz" lang="en" className={linkClass}>We speak English</Link>.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          <dl className="space-y-5">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-xs font-medium text-brand-textPrimary/60">{fact.term}</dt>
                <dd className="mt-1 text-[15px] leading-6 text-brand-textPrimary">{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <table className="h-fit w-full text-left text-[15px] text-brand-textPrimary">
            <caption className="mb-2 text-left text-xs font-medium text-brand-textPrimary/60">Preise beim Barber</caption>
            <tbody>
              {prices.map((service) => (
                <tr key={service.id} className="border-b border-brand-border/70">
                  <th scope="row" className="py-3 pr-4 font-normal">
                    <Link href={serviceHref(service)} className="transition-colors hover:text-brand-cream">{service.name}</Link>
                  </th>
                  <td className="whitespace-nowrap py-3 text-right font-medium tabular-nums text-brand-cream">{service.price} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
