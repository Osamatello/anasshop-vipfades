import type { Metadata } from 'next';
import Header from '@/components/Header';
import PageAtmosphere from '@/components/PageAtmosphere';
import Footer from '@/components/Footer';
import LeistungenContent from '@/components/LeistungenContent';
import FloatingChat from '@/components/FloatingChat';
import { SITE_URL, buildBreadcrumbStructuredData, serializeJsonLd, serviceCatalogStructuredData } from '@/lib/seo/structuredData';

export const metadata: Metadata = {
  title: 'Preise: Herrenhaarschnitt & Bart | Barber Koblenz – VIP FADES',
  description:
    'Preise beim Barber in Koblenz: Herrenhaarschnitt 20 €, Bart trimmen 15 €, Haarschnitt + Bart 35 €, VIP-Pakete ab 45 €. Alle Leistungen von VIP FADES mit Dauer.',
  alternates: { canonical: '/leistungen' },
  openGraph: {
    title: 'Leistungen & Preise | Barbershop Koblenz – VIP FADES BY ANAS',
    description:
      'Entdecke alle Leistungen und Preise von VIP FADES BY ANAS in Koblenz – von Haarschnitt und Skin Fade bis Bartpflege, Gesichtsreinigung und VIP-Paketen.',
    url: '/leistungen',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leistungen & Preise | VIP FADES BY ANAS',
    description:
      'Alle Leistungen und Preise von VIP FADES BY ANAS in Koblenz – Haarschnitt, Fade, Bartpflege und VIP-Pakete.',
    images: ['/images/og-image.jpg'],
  },
};

export default function LeistungenPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-brand-bg pt-12">
      <PageAtmosphere showRings />
      <div className="relative z-10">
        <Header />
        <LeistungenContent />
        <Footer />
        <FloatingChat />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceCatalogStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbStructuredData([
              { name: 'Startseite', url: SITE_URL },
              { name: 'Leistungen & Preise', url: `${SITE_URL}/leistungen` },
            ]),
          ),
        }}
      />
    </main>
  );
}
