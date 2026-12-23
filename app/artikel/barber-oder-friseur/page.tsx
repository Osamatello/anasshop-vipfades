import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';
import { servicePrice } from '@/lib/data';

const content: ArticleContent = {
  slug: 'barber-oder-friseur',
  seoTitle: 'Barber, Barbier oder Friseur: Was ist der Unterschied?',
  seoDescription:
    'Barber, Barbier, Friseur: Wo liegt der Unterschied, wer schneidet was und können auch Frauen zum Barber? Klare Antworten mit Vergleichstabelle vom Barbershop in Koblenz.',
  titleLine1: 'Barber, Barbier oder Friseur:',
  titleLine2: 'Wo liegt der Unterschied?',
  intro:
    'Die Begriffe werden oft durcheinandergeworfen. Für deinen nächsten Haarschnitt macht es aber einen Unterschied, wohin du gehst.',
  breadcrumbName: 'Barber oder Friseur',
  sections: [
    {
      kind: 'text',
      id: 'unterschied',
      heading: 'Was ist der Unterschied zwischen Barber und Friseur?',
      lead: 'Ein Barber ist auf kurze Herrenhaarschnitte, Fades und Bärte spezialisiert. Ein Friseursalon deckt alle Haarlängen ab und bietet zusätzlich Farbe, Strähnen und Hochstecken an.',
      paragraphs: [
        'Die Werkzeuge überschneiden sich, die Schwerpunkte nicht. Beim Barber wird viel mit Maschine, Trimmer und Messer gearbeitet, im Salon mehr mit Schere, Farbe und Föhn.',
      ],
    },
    {
      kind: 'table',
      id: 'vergleich',
      heading: 'Barber und Friseur im Vergleich',
      columns: ['Wunsch', 'Barber', 'Friseursalon'],
      rows: [
        ['Skin Fade, Taper Fade', 'Schwerpunkt', 'Je nach Salon'],
        ['Bart formen und trimmen', 'Schwerpunkt', 'Teilweise'],
        ['Konturen mit dem Messer', 'Üblich', 'Selten'],
        ['Lange Haare stufen', 'Je nach Barber', 'Schwerpunkt'],
        ['Farbe, Strähnen, Dauerwelle', 'Meist nicht', 'Schwerpunkt'],
      ],
    },
    {
      kind: 'text',
      id: 'barber-barbier',
      heading: 'Barber und Barbier: Ist das dasselbe?',
      lead: 'Im Kern ja. „Barbier“ ist das ältere deutsche Wort, „Barber“ das englische. Beide gehen auf das lateinische „barba“ für Bart zurück.',
      paragraphs: [
        'Historisch rasierten Barbiere nicht nur, sie zogen auch Zähne und versorgten Wunden. Das rot-weiße Barber-Zeichen erinnert der gängigen Erklärung nach an diese Zeit: Rot steht für Blut, Weiß für Verbände.',
        'Heute meint „Barbier“ meist die klassische Rasur, „Barber“ eher den modernen Shop mit Fades, Konturen und Bartpflege.',
      ],
    },
    {
      kind: 'text',
      id: 'frauen',
      heading: 'Können Frauen zum Barber gehen?',
      lead: 'Grundsätzlich ja, vor allem für kurze Schnitte, Undercuts und ausrasierte Nacken.',
      paragraphs: [
        'Ob ein Barbershop deinen Schnitt anbietet, hängt vom Shop ab. Frag am besten vorher kurz per Telefon oder WhatsApp und schick ein Foto mit.',
      ],
    },
    {
      kind: 'summary',
      id: 'entscheidung',
      heading: 'Wohin solltest du gehen?',
      points: [
        'Kurze Seiten, Fade oder Bart: zum Barber.',
        'Farbe, Strähnen oder lange Haare mit Stufen: zum Friseursalon.',
        'Klassischer Herrenhaarschnitt: beides möglich. Schau dir Fotos echter Arbeiten an.',
        'Unsicher: vorher ein Foto schicken und fragen.',
      ],
    },
    {
      kind: 'text',
      id: 'koblenz',
      heading: 'Barber und Herrenfriseur in Koblenz',
      paragraphs: [
        <>VIP FADES BY ANAS ist ein Barbershop in der Koblenzer Altstadt, An der Moselbrücke 9. Ein Herrenhaarschnitt kostet {servicePrice('haircut')}, mit Bart {servicePrice('haircut-beard')}. Woran du einen guten Shop erkennst, steht im Ratgeber <InlineLink href="/artikel/barber-koblenz">Barber in Koblenz</InlineLink>.</>,
      ],
    },
  ],
  faqHeading: 'Häufige Fragen',
  faq: [
    { question: 'Was macht ein Barber genau?', answer: 'Er schneidet Herrenhaare, meist mit Fade, zieht Konturen und formt Bärte. Viele Barbershops bieten zusätzlich Gesichtspflege, Augenbrauen und Heißwachs an.' },
    { question: 'Ist ein Barber teurer als ein Friseur?', answer: `Das hängt vom Shop ab. Bei VIP FADES in Koblenz kostet ein Herrenhaarschnitt ${servicePrice('haircut')}.` },
    { question: 'Was bedeutet das Wort Barber?', answer: 'Barber ist das englische Wort für Barbier und stammt vom lateinischen „barba“, dem Bart.' },
    { question: 'Kann ein Barber auch lange Haare schneiden?', answer: 'Viele können es, der Schwerpunkt liegt aber auf kurzen und mittleren Längen. Frag bei langen Haaren vorher nach.' },
  ],
  ctaHeading: 'Dein Barber in Koblenz',
  ctaText: 'Fade, Haarschnitt oder Bart: Wähle deine Leistung und buche deinen Termin online.',
};

export const metadata = buildArticleMetadata(content);

export default function BarberOderFriseurArticlePage() {
  return <ArticleTemplate content={content} />;
}
