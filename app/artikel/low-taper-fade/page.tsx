import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';
import { servicePrice } from '@/lib/data';

const content: ArticleContent = {
  slug: 'low-taper-fade',
  seoTitle: 'Low Taper Fade: Was ist das & wem steht er? | VIP FADES Koblenz',
  seoDescription:
    'Low Taper Fade einfach erklärt: Wo der Übergang sitzt, Unterschied zum Low Fade, passende Frisuren und wie du ihn beim Barber richtig beschreibst.',
  titleLine1: 'Low Taper Fade:',
  titleLine2: 'Der dezenteste aller Fades',
  intro:
    'Wenig Haut, viel Wirkung: Der Low Taper Fade säubert nur Schläfen und Nacken und lässt den Rest der Seiten stehen. Deshalb passt er zu fast jeder Frisur.',
  breadcrumbName: 'Low Taper Fade',
  sections: [
    {
      kind: 'text',
      id: 'was-ist-ein-low-taper-fade',
      heading: 'Was ist ein Low Taper Fade?',
      lead: 'Beim Low Taper Fade läuft das Haar nur an zwei Stellen kurz aus: an den Koteletten und im Nacken. Die Seiten dazwischen behalten ihre Länge.',
      paragraphs: [
        'Der Übergang ist meist nur zwei bis drei Zentimeter hoch. Er kann bis auf die Haut gehen oder bei ein bis zwei Millimetern enden.',
      ],
    },
    {
      kind: 'table',
      id: 'unterschied',
      heading: 'Low Taper Fade oder Low Fade?',
      columns: ['', 'Low Taper Fade', 'Low Fade'],
      rows: [
        ['Wo?', 'Nur Schläfe und Nacken', 'Rundum, auch über dem Ohr'],
        ['Seiten', 'Bleiben voll', 'Werden unten kurz'],
        ['Kontrast', 'Gering', 'Mittel'],
        ['Herauswachsen', 'Kaum sichtbar', 'Nach etwa zwei Wochen sichtbar'],
        ['Passt zu', 'Längerem Haar, Locken, Business', 'Kurzem bis mittlerem Haar'],
      ],
    },
    {
      kind: 'cards',
      id: 'frisuren',
      heading: 'Frisuren, die gut dazu passen',
      cards: [
        { title: 'Locken und Wellen', text: 'Das Volumen bleibt an den Seiten, nur die Ränder werden sauber.' },
        { title: 'Middle Part', text: 'Der Mittelscheitel braucht Seitenlänge. Ein Taper nimmt sie nicht weg.' },
        { title: 'Side Part und Slick Back', text: 'Klassisch und gepflegt, auch für Büro und Anlässe.' },
      ],
    },
    {
      kind: 'text',
      id: 'wem-steht-er',
      heading: 'Wem steht ein Low Taper Fade?',
      lead: 'Fast jedem. Besonders sinnvoll ist er bei schmalen oder länglichen Gesichtern, weil die Seiten voll bleiben.',
      paragraphs: [
        'Bei sehr runden Gesichtern kann ein Mid Fade besser strecken. Wer starken Kontrast sucht, wird mit einem Taper ebenfalls nicht glücklich: Er soll sauber aussehen, nicht auffallen.',
        <>Welche Höhe zu dir passt, vergleicht der Artikel <InlineLink href="/artikel/low-mid-high-fade">Low, Mid oder High Fade</InlineLink>. Den Vergleich mit dem Skin Fade findest du unter <InlineLink href="/artikel/skin-fade-vs-taper-fade">Skin Fade vs. Taper Fade</InlineLink>.</>,
      ],
    },
    {
      kind: 'summary',
      id: 'beim-barber',
      heading: 'So sagst du es dem Barber',
      points: [
        '„Low Taper, nur Schläfe und Nacken, die Seiten bitte lang lassen.“',
        'Dazu sagen, ob der Taper bis auf die Haut gehen soll oder nicht.',
        'Festlegen, ob der Nacken natürlich auslaufen oder eine Kante bekommen soll.',
        'Ein Foto von der Seite hilft mehr als eins von vorn.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Low Taper Fade',
  faq: [
    { question: 'Ist ein Low Taper Fade dasselbe wie ein Low Fade?', answer: 'Nein. Der Low Taper Fade betrifft nur Schläfen und Nacken. Der Low Fade läuft rund um den Kopf, auch über den Ohren.' },
    { question: 'Wie lange hält ein Low Taper Fade?', answer: 'Er wächst sehr unauffällig heraus. Drei bis vier Wochen bis zum Nachschnitt sind für die meisten genug.' },
    { question: 'Geht ein Low Taper Fade mit langen Haaren?', answer: 'Ja, das ist sogar seine Stärke. Er macht die Ränder sauber, ohne die Länge an den Seiten zu nehmen.' },
    { question: 'Was kostet ein Low Taper Fade in Koblenz?', answer: `Bei VIP FADES kostet ein Herrenhaarschnitt ${servicePrice('haircut')}, mit Bart ${servicePrice('haircut-beard')}.` },
  ],
  ctaHeading: 'Low Taper Fade in Koblenz',
  ctaText: 'Buche deinen Termin online und besprich mit Anas, wie hoch dein Taper sitzen soll.',
};

export const metadata = buildArticleMetadata(content);

export default function LowTaperFadeArticlePage() {
  return <ArticleTemplate content={content} />;
}
