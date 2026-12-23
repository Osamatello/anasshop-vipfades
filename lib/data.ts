export const BUSINESS = {
  name: "VIP FADES BY ANAS",
  tagline: "VIP FADES BY ANAS – Barbershop in Koblenz",
  description:
    "Barbershop in Koblenz für präzise Herrenhaarschnitte, Skin Fades, Bartpflege und modernes Styling.",
  address: "An der Moselbrücke 9, 56068 Koblenz",
  phone: "017663782674",
  phoneFormatted: "+49 176 63782674",
  instagram: "@vipfades.kob",
  instagramUrl: "https://www.instagram.com/vipfades.kob/",
  tiktok: "@vipfades.kob",
  tiktokUrl: "https://www.tiktok.com/@vipfades.kob",
  whatsappUrl: "https://wa.me/4917663782674",
  googlePlaceId: "ChIJeT1y02d9vkcRFsgzNiDZ2uI",
  googleMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJeT1y02d9vkcRFsgzNiDZ2uI",
  hours: {
    open: "Täglich geöffnet, 10:00 bis 19:00",
    walkins: "Walk-ins täglich willkommen",
    // Online booking only. The shop itself is open daily.
    onlineDays: "Dienstag bis Samstag",
    onlineTime: "10:00 bis 19:00",
  },
};

export type Service = {
  id: string;
  slug?: string;
  name: string;
  price: number;
  duration?: number;
  description: string;
};

export const PREMIUM_HAIRCUT_SERVICE: Service = {
  id: "premium-haircut-styling",
  slug: "premium-haircut-styling",
  name: "Premium Haarschnitt & Styling",
  price: 28,
  duration: 40,
  description: "Persönliche Beratung, Haarwäsche, präziser Haarschnitt und professionelles Styling für ein komplettes Finish.",
};

export const SERVICES: Service[] = [
  {
    id: "haircut",
    slug: "mens-haircut",
    name: "Herrenhaarschnitt",
    price: 20,
    duration: 30,
    description: "Präziser Haarschnitt, abgestimmt auf deinen Style.",
  },
  {
    id: "beard",
    slug: "beard-trim",
    name: "Bart trimmen",
    price: 15,
    duration: 20,
    description: "Formen, Konturen und ein sauberes Bart-Finish.",
  },
  PREMIUM_HAIRCUT_SERVICE,
  {
    id: "haircut-beard",
    slug: "haircut-beard",
    name: "Haarschnitt + Bart",
    price: 35,
    duration: 40,
    description: "Das komplette Grooming-Erlebnis.",
  },
  {
    id: "eyebrows",
    slug: "eyebrows",
    name: "Augenbrauen",
    price: 7,
    duration: 10,
    description: "Saubere Form und präzise Konturen.",
  },
  {
    id: "facial",
    slug: "facial-cleansing",
    name: "Gesichtsreinigung",
    price: 20,
    description: "Tiefenreinigung für ein frisches Hautgefühl.",
  },
  {
    id: "hotwax",
    slug: "hot-wax",
    name: "Heißwachs",
    price: 10,
    duration: 10,
    description: "Glattes Finish mit warmer Wachsbehandlung.",
  },
  {
    id: "ears-nose",
    slug: "ears-nose",
    name: "Ohren & Nase",
    price: 5,
    description: "Schnelle und saubere Detailpflege.",
  },
];

/** "20 €" for running text, so articles always quote the current price. */
export function servicePrice(id: string): string {
  const service = SERVICES.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service "${id}"`);
  return `${service.price} €`;
}

export type Barber = {
  id: string;
  name: string;
  title: string;
  specialty: string;
};

export const BARBERS: Barber[] = [
  {
    id: "anas",
    name: "Anas",
    title: "Head Barber & Gründer",
    specialty: "Fades, scharfe Konturen & Präzisions-Cuts",
  },
];

export const TIME_SLOTS = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
];
