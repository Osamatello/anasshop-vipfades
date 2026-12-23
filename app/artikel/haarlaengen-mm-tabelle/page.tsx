import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'haarlaengen-mm-tabelle',
  seoTitle: 'Haarlängen in mm: Tabelle für Maschinenschnitt & Aufsätze',
  seoDescription:
    'Wie kurz sind 3, 6, 9 oder 12 mm? Tabelle mit Aufsatz-Nummern, Millimetern und Wirkung, dazu die richtigen Sätze für deinen nächsten Termin beim Barber.',
  titleLine1: 'Haarlängen in Millimetern:',
  titleLine2: 'Die Tabelle für deinen Barber-Termin',
  intro:
    '„An den Seiten kurz“ kann drei oder zwölf Millimeter heißen. Mit einer Zahl bekommst du viel eher den Schnitt, den du im Kopf hast.',
  breadcrumbName: 'Haarlängen in mm',
  sections: [
    {
      kind: 'table',
      id: 'tabelle',
      heading: 'Aufsätze, Millimeter und Wirkung',
      intro: 'Die Nummern stammen aus dem englischen Sprachraum. Je nach Hersteller weichen die Längen leicht ab.',
      columns: ['Aufsatz', 'Länge', 'So sieht es aus'],
      rows: [
        ['Ohne (0)', 'unter 1 mm', 'Fast Haut, nur Schatten'],
        ['0,5', '1,5 mm', 'Kopfhaut klar sichtbar'],
        ['1', '3 mm', 'Sehr kurz, Kopfhaut schimmert durch'],
        ['1,5', '4,5 mm', 'Kurz, etwas weicher'],
        ['2', '6 mm', 'Kurz, Kopfhaut kaum sichtbar'],
        ['3', '10 mm', 'Gepflegt kurz, unauffällig'],
        ['4', '13 mm', 'Mittelkurz, volle Seiten'],
        ['6', '19 mm', 'Deutlich Länge, erste Bewegung'],
        ['8', '25 mm', 'Längster Standardaufsatz'],
      ],
    },
    {
      kind: 'text',
      id: 'seiten',
      heading: 'Wie viel mm an den Seiten?',
      lead: 'Für einen normalen, gepflegten Look sind 6 bis 10 Millimeter an den Seiten ein guter Start. Unter 3 Millimetern wirkt der Schnitt deutlich markanter.',
      paragraphs: [
        'Dunkles, dichtes Haar wirkt bei gleicher Länge kürzer und kräftiger als helles, feines Haar. Deshalb sind Fotos als Ergänzung zur Zahl sinnvoll.',
      ],
    },
    {
      kind: 'text',
      id: 'fade',
      heading: 'Welche Längen stecken in einem Fade?',
      lead: 'Ein Fade besteht aus mehreren Längen, die ineinander übergehen, zum Beispiel von 0 über 1,5 und 3 bis 6 Millimeter.',
      paragraphs: [
        'Beim Fade reicht eine Zahl allein deshalb nicht. Wichtig sind die kürzeste Länge unten, die Höhe des Übergangs und die Länge, in die er oben ausläuft.',
        <>Was die Höhe ausmacht, erklärt der Artikel <InlineLink href="/artikel/low-mid-high-fade">Low, Mid oder High Fade</InlineLink>.</>,
      ],
    },
    {
      kind: 'summary',
      id: 'saetze',
      heading: 'Diese Sätze versteht jeder Barber',
      points: [
        '„Seiten auf 6 Millimeter, oben nur die Spitzen.“',
        '„Mid Fade, unten auf 0, oben etwa vier Zentimeter lassen.“',
        '„Überall 9 Millimeter, Konturen bitte sauber.“',
        '„Lieber erst länger anfangen, ich sage, ob es kürzer soll.“',
      ],
    },
    {
      kind: 'steps',
      id: 'eigene-laenge',
      heading: 'Deine Länge herausfinden',
      steps: [
        { title: 'Fotografieren', text: 'Mach direkt nach einem guten Schnitt Fotos von vorn, von der Seite und von hinten.' },
        { title: 'Nachfragen', text: 'Frag deinen Barber, welche Aufsätze er benutzt hat, und notiere die Zahlen.' },
        { title: 'Anpassen', text: 'Beim nächsten Mal nennst du die Zahl und sagst, ob es etwas kürzer oder länger sein soll.' },
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zu Haarlängen',
  faq: [
    { question: 'Wie viel mm ist Aufsatz 2?', answer: 'Aufsatz 2 entspricht etwa 6 Millimetern.' },
    { question: 'Wie kurz sind 3 mm Haare?', answer: 'Sehr kurz. Die Kopfhaut schimmert bei den meisten Haarfarben durch. 3 Millimeter entsprechen Aufsatz 1.' },
    { question: 'Wie schnell wachsen 3 mm nach?', answer: 'Haar wächst etwa einen Zentimeter im Monat. Drei Millimeter sind also nach rund neun bis zehn Tagen nachgewachsen.' },
    { question: 'Wie viel mm für den Bart?', answer: 'Ein Dreitagebart hat etwa 1 bis 3 Millimeter, ein kurzer Vollbart etwa 5 bis 10 Millimeter.' },
  ],
  ctaHeading: 'Die passende Länge für dich',
  ctaText: 'Du bist dir bei der Länge unsicher? Buche einen Termin in Koblenz und wir tasten uns gemeinsam heran.',
};

export const metadata = buildArticleMetadata(content);

export default function HaarlaengenMmTabelleArticlePage() {
  return <ArticleTemplate content={content} />;
}
