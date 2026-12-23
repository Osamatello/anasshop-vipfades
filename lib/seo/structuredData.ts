import { VIP_PACKAGE_DEFINITIONS, VIP_PACKAGE_SLUGS } from '@/lib/booking/vipPackages';
import { BARBERS, BUSINESS, SERVICES } from '@/lib/data';
import { TEMPORARY_GOOGLE_RATING } from '@/lib/reviews/manual-rating';

export const SITE_URL = 'https://vip-fades.com';

export const BUSINESS_ID = `${SITE_URL}/#business`;

export const businessStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BUSINESS.name,
      description: BUSINESS.description,
      inLanguage: 'de-DE',
      publisher: {
        '@id': BUSINESS_ID,
      },
    },
    {
      '@type': 'HairSalon',
      '@id': BUSINESS_ID,
      name: BUSINESS.name,
      // The names used on Google and Instagram, so they resolve to one business.
      alternateName: ['VIP Fades Barbershop', 'VIP FADES', 'VIP Fades Koblenz'],
      description: BUSINESS.description,
      url: SITE_URL,
      image: `${SITE_URL}/images/og-image.jpg`,
      logo: `${SITE_URL}/images/vip-favicon.png`,
      telephone: BUSINESS.phoneFormatted,
      email: 'vipfadeskoplenz@gmail.com',
      priceRange: '€5–€65',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Cash',
      knowsLanguage: ['de', 'en', 'ar'],
      founder: {
        '@type': 'Person',
        '@id': `${SITE_URL}/ueber-uns#anas`,
        name: BARBERS[0].name,
        jobTitle: BARBERS[0].title,
        image: `${SITE_URL}/images/anas-barber.jpeg`,
        worksFor: { '@id': BUSINESS_ID },
      },
      hasOfferCatalog: { '@id': `${SITE_URL}/leistungen#offer-catalog` },
      potentialAction: {
        '@type': 'ReserveAction',
        target: `${SITE_URL}/booking`,
        name: 'Termin online buchen',
      },
      areaServed: {
        '@type': 'City',
        name: 'Koblenz',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 50.3614065,
        longitude: 7.5932881,
      },
      hasMap: BUSINESS.googleMapsUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'An der Moselbrücke 9',
        postalCode: '56068',
        addressLocality: 'Koblenz',
        addressRegion: 'Rheinland-Pfalz',
        addressCountry: 'DE',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'https://schema.org/Monday',
            'https://schema.org/Tuesday',
            'https://schema.org/Wednesday',
            'https://schema.org/Thursday',
            'https://schema.org/Friday',
            'https://schema.org/Saturday',
            'https://schema.org/Sunday',
          ],
          opens: '10:00',
          closes: '19:00',
        },
      ],
      // The rating shown on the site (GoogleRating); keep both in step.
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: TEMPORARY_GOOGLE_RATING.rating.toFixed(1),
        reviewCount: TEMPORARY_GOOGLE_RATING.totalReviewCount,
        bestRating: '5',
        worstRating: '1',
      },
      sameAs: [BUSINESS.instagramUrl, BUSINESS.tiktokUrl, BUSINESS.googleMapsUrl],
    },
  ],
};

const serviceOffers = SERVICES.map((service) => ({
  '@type': 'Offer',
  url: `${SITE_URL}/booking?service=${encodeURIComponent(service.slug ?? service.id)}`,
  price: service.price,
  priceCurrency: 'EUR',
  itemOffered: {
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@id': BUSINESS_ID,
    },
  },
}));

const vipPackageOffers = VIP_PACKAGE_SLUGS.map((slug) => {
  const vipPackage = VIP_PACKAGE_DEFINITIONS[slug];

  return {
    '@type': 'Offer',
    url: `${SITE_URL}/booking?service=${encodeURIComponent(vipPackage.slug)}`,
    price: vipPackage.price,
    priceCurrency: 'EUR',
    itemOffered: {
      '@type': 'Service',
      name: vipPackage.name,
      provider: {
        '@id': BUSINESS_ID,
      },
    },
  };
});

export const serviceCatalogStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  '@id': `${SITE_URL}/leistungen#offer-catalog`,
  name: 'Leistungen & Preise von VIP FADES BY ANAS',
  url: `${SITE_URL}/leistungen`,
  itemListElement: [...vipPackageOffers, ...serviceOffers],
};

export function buildFaqPageStructuredData(
  items: Array<{ question: string; answer: string }>,
  pageUrl = SITE_URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: `${pageUrl}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}


export function buildArticleStructuredData({
  title,
  description,
  url,
  datePublished,
  dateModified,
  inLanguage = 'de-DE',
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  inLanguage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage,
    datePublished,
    dateModified,
    author: {
      '@id': BUSINESS_ID,
    },
    publisher: {
      '@id': BUSINESS_ID,
    },
    image: `${SITE_URL}/images/og-image.jpg`,
  };
}

export function buildBreadcrumbStructuredData(
  items: Array<{ name: string; url: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
