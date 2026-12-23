import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';
import { servicePrice } from '@/lib/data';

const content: ArticleContent = {
  slug: 'english-speaking-barber-koblenz',
  lang: 'en',
  seoTitle: 'English-Speaking Barber in Koblenz | VIP FADES',
  seoDescription: `Looking for an English-speaking barber in Koblenz? VIP FADES in the old town offers men's haircuts for ${servicePrice('haircut')}, fades and beard trims. Prices, directions and booking.`,
  titleLine1: 'English-speaking barber',
  titleLine2: 'in Koblenz',
  intro:
    'New in town, visiting, or just tired of explaining a fade with hand gestures? Here is what to expect at VIP FADES, how much it costs and which German words help at any barber.',
  breadcrumbName: 'English-Speaking Barber Koblenz',
  sections: [
    {
      kind: 'text',
      id: 'english',
      heading: 'Is there an English-speaking barber in Koblenz?',
      lead: 'Yes. At VIP FADES BY ANAS, An der Moselbrücke 9 in the old town, you can explain your haircut in English. German and Arabic work too.',
      paragraphs: [
        'Anas cuts every client personally and focuses on fades, sharp lines and beards. A photo of the cut you want is always welcome, whatever language you speak.',
      ],
    },
    {
      kind: 'table',
      id: 'prices',
      heading: 'Prices for haircuts and beard trims',
      columns: ['Service', 'Price', 'Time'],
      rows: [
        ["Men's haircut (Herrenhaarschnitt)", servicePrice('haircut'), '30 min'],
        ['Haircut + beard (Haarschnitt + Bart)', servicePrice('haircut-beard'), '40 min'],
        ['Premium cut with wash and styling', servicePrice('premium-haircut-styling'), '40 min'],
        ['Beard trim (Bart trimmen)', servicePrice('beard'), '20 min'],
      ],
      note: 'Payment is cash only, so stop at an ATM before your visit.',
    },
    {
      kind: 'steps',
      id: 'booking',
      heading: 'How to book',
      intro: 'The booking page is in German, but it only takes four steps.',
      steps: [
        { title: 'Pick a service', text: <>Open the <InlineLink href="/booking">booking page</InlineLink> and choose one of the services above.</> },
        { title: 'Pick a day and time', text: 'Online appointments are available Tuesday to Saturday, 10:00 to 19:00.' },
        { title: 'Enter your details', text: '“Name” is your name and “Telefonnummer” is your phone number.' },
        { title: 'Confirm', text: 'To cancel later, choose “Termin stornieren” on the same page and enter your phone number.' },
      ],
    },
    {
      kind: 'table',
      id: 'german-words',
      heading: 'Useful German words at the barber',
      intro: 'Most fade names are the same in German. These words help with the rest.',
      columns: ['English', 'German'],
      rows: [
        ['Short on the sides', 'An den Seiten kurz'],
        ['Just a trim', 'Nur die Spitzen'],
        ['Leave the length on top', 'Oben lang lassen'],
        ['Clippers / scissors', 'Maschine / Schere'],
        ['3 millimetres', 'Drei Millimeter'],
        ['Line-up, edges', 'Konturen'],
        ['A bit shorter, please', 'Bitte etwas kürzer'],
      ],
      note: 'German barbers talk in millimetres, not guard numbers: a number 1 guard is 3 mm, a number 2 is 6 mm.',
    },
    {
      kind: 'text',
      id: 'directions',
      heading: 'Where to find the shop',
      paragraphs: [
        'VIP FADES is at An der Moselbrücke 9, 56068 Koblenz, in the old town next to the Moselle. The shop is open daily from 10:00 to 19:00.',
        'If you come by car, there is parking on Peter-Altmeier-Ufer along the river and in the Görresplatz car park, a three-minute walk away.',
      ],
    },
  ],
  faqHeading: 'Frequently asked questions',
  faq: [
    { question: 'How much is a men’s haircut in Koblenz?', answer: `At VIP FADES a men’s haircut costs ${servicePrice('haircut')} and a haircut with beard costs ${servicePrice('haircut-beard')}.` },
    { question: 'Can I pay by card?', answer: 'No. VIP FADES accepts cash only.' },
    { question: 'Do I need to tip a barber in Germany?', answer: 'Tipping is optional. Many people round up or add about 5 to 10 percent when they are happy with the cut.' },
    { question: 'Can I book in English?', answer: 'The booking page is in German, but you can also write to VIP FADES on WhatsApp at +49 176 63782674.' },
  ],
  ctaHeading: 'Get your next haircut in Koblenz',
  ctaText: 'Choose a service and a time online. Bring a photo of the cut you like and we will talk it through in English.',
};

export const metadata = buildArticleMetadata(content);

export default function EnglishArticlePage() {
  return <ArticleTemplate content={content} />;
}
