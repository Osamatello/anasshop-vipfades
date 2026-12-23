import ArticleTemplate, {
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'mullet-herren',
  seoTitle: 'Moderner Mullet für Herren: Varianten, Styling & Übergangszeit',
  seoDescription:
    'Moderner Mullet erklärt: Burst Fade, Taper oder Mod Cut, welche Haarlänge du brauchst, wie du ihn stylst und wie du ihn richtig wachsen lässt. Vom Barber aus Koblenz.',
  titleLine1: 'Moderner Mullet:',
  titleLine2: 'Vorn kurz, hinten lang, aber richtig',
  intro:
    'Der Vokuhila ist zurück, nur weicher und mit sauberem Fade. Damit er nach Absicht aussieht und nicht nach verpasstem Termin, kommt es auf den Übergang an.',
  breadcrumbName: 'Moderner Mullet',
  sections: [
    {
      kind: 'text',
      id: 'was-ist-ein-mullet',
      heading: 'Was ist ein moderner Mullet?',
      lead: 'Ein Mullet ist ein Haarschnitt mit kurzer Front, kurzen Seiten und längerem Nackenhaar. Im Deutschen heißt er auch Vokuhila: vorne kurz, hinten lang.',
      paragraphs: [
        'Bei der modernen Version ist der Unterschied zwischen vorn und hinten kleiner als in den 80ern. Stufen verbinden die Längen, und um die Ohren sitzt meist ein Fade.',
      ],
    },
    {
      kind: 'table',
      id: 'varianten',
      heading: 'Mullet-Varianten im Überblick',
      columns: ['Variante', 'Seiten', 'Wirkung'],
      rows: [
        ['Burst Fade Mullet', 'Fade im Halbkreis ums Ohr', 'Sportlich, sehr klar'],
        ['Taper Mullet', 'Nur Schläfen auslaufend', 'Dezent, guter Einstieg'],
        ['Mod Cut', 'Kurz, Nacken mittellang', 'Alltagstauglich, wenig Kontrast'],
        ['Curly Mullet', 'Fade oder kurz, oben Locken', 'Viel Volumen, wenig Styling'],
      ],
    },
    {
      kind: 'text',
      id: 'burst-fade',
      heading: 'Warum passt der Burst Fade so gut?',
      lead: 'Ein Burst Fade verläuft kreisförmig um das Ohr und lässt das Nackenhaar stehen. Ein normaler Fade würde genau die Länge wegnehmen, die der Mullet braucht.',
      paragraphs: [
        'Je höher der Bogen, desto auffälliger der Look. Für den ersten Mullet ist ein niedriger Burst Fade oder ein Taper sinnvoll, weil sich beides leicht wieder in einen klassischen Schnitt zurückführen lässt.',
      ],
    },
    {
      kind: 'steps',
      id: 'wachsen-lassen',
      heading: 'So lässt du einen Mullet wachsen',
      steps: [
        { title: 'Startlänge', text: 'Im Nacken sollten es mindestens fünf bis sieben Zentimeter sein. Von einem kurzen Schnitt aus dauert das etwa ein halbes Jahr.' },
        { title: 'Seiten pflegen', text: 'Lass Seiten und Front regelmäßig schneiden, während der Nacken weiterwächst. So sieht die Übergangszeit gepflegt aus.' },
        { title: 'Nacken in Form halten', text: 'Auch das lange Haar braucht ab und zu Stufen und saubere Spitzen, sonst hängt es platt herunter.' },
      ],
    },
    {
      kind: 'summary',
      id: 'styling',
      heading: 'Styling und Haartyp',
      points: [
        'Wellen und Locken bringen das Volumen von selbst mit und sind ideal.',
        'Glattes Haar braucht Stufen und etwas Meersalzspray für Griffigkeit.',
        'Sehr feines Haar im Nacken nicht zu lang tragen, sonst wirkt es dünn.',
        'Matte Produkte passen besser als Gel.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Mullet',
  faq: [
    { question: 'Was ist der Unterschied zwischen Mullet und Vokuhila?', answer: 'Es ist derselbe Schnitt. Mit „Mullet“ ist heute meist die moderne, weicher gestufte Version mit Fade gemeint.' },
    { question: 'Wie lang muss das Haar für einen Mullet sein?', answer: 'Im Nacken mindestens fünf bis sieben Zentimeter, oben reichen drei bis fünf Zentimeter.' },
    { question: 'Ist ein Mullet bürotauglich?', answer: 'Ein Mod Cut oder Taper Mullet mit kürzerem Nacken fällt im Alltag kaum auf. Ein hoher Burst Fade ist deutlich auffälliger.' },
    { question: 'Wie oft muss ein Mullet geschnitten werden?', answer: 'Die Seiten etwa alle drei bis vier Wochen, das Nackenhaar etwa alle acht Wochen.' },
  ],
  ctaHeading: 'Mullet in Koblenz schneiden lassen',
  ctaText: 'Zeig uns dein Wunschbild. Wir sagen dir, ob die Länge schon reicht oder wie du sie am besten wachsen lässt.',
};

export const metadata = buildArticleMetadata(content);

export default function MulletHerrenArticlePage() {
  return <ArticleTemplate content={content} />;
}
