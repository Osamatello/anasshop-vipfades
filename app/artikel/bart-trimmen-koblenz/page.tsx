import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';
import { servicePrice } from '@/lib/data';

const content: ArticleContent = {
  slug: 'bart-trimmen-koblenz',
  seoTitle: `Bart trimmen Koblenz: Barber-Bartpflege ab ${servicePrice('beard')} | VIP FADES`,
  seoDescription: `Bart trimmen lassen in Koblenz: ${servicePrice('beard')} beim Barber, mit Haarschnitt ${servicePrice('haircut-beard')}. Ablauf, Dauer, passende Bartform und wie oft ein Trim sinnvoll ist.`,
  titleLine1: 'Bart trimmen in Koblenz:',
  titleLine2: 'Ablauf, Preis und passende Form',
  intro:
    'Den Bart selbst zu kürzen ist einfach. Eine saubere Wangenlinie, zwei gleiche Seiten und ein passender Übergang zum Haar sind es nicht. So läuft ein Barttermin beim Barber ab.',
  breadcrumbName: 'Bart trimmen Koblenz',
  sections: [
    {
      kind: 'text',
      id: 'preis',
      heading: 'Was kostet Bart trimmen in Koblenz?',
      lead: `Bei VIP FADES in der Koblenzer Altstadt kostet Bart trimmen ${servicePrice('beard')} und dauert rund 20 Minuten. Haarschnitt + Bart kostet ${servicePrice('haircut-beard')} und dauert rund 40 Minuten.`,
      paragraphs: [
        'Beim Trimmen werden die Länge angeglichen, die Form aufgebaut und die Konturen an Wange, Hals und Oberlippe gezogen. Bezahlt wird vor Ort in bar.',
      ],
    },
    {
      kind: 'steps',
      id: 'ablauf',
      heading: 'So läuft ein Barttermin ab',
      steps: [
        { title: 'Form besprechen', text: 'Willst du Länge behalten oder kürzer werden? Soll der Bart kantig oder natürlich wirken?' },
        { title: 'Länge angleichen', text: 'Der Bart wird in Wuchsrichtung gekämmt und auf eine gleichmäßige Länge gebracht. Am Kinn bleibt oft etwas mehr stehen.' },
        { title: 'Übergang setzen', text: 'An den Koteletten wird der Bart an den Haarschnitt angepasst, damit keine Kante stehen bleibt.' },
        { title: 'Konturen ziehen', text: 'Wangenlinie, Halslinie und Oberlippe bekommen eine klare Kante.' },
      ],
    },
    {
      kind: 'table',
      id: 'bartform',
      heading: 'Welche Bartform passt zu welchem Gesicht?',
      intro: 'Als Faustregel gleicht der Bart aus, was das Gesicht von selbst nicht mitbringt.',
      columns: ['Gesichtsform', 'Was meist gut wirkt'],
      rows: [
        ['Rund', 'Seiten kurz, am Kinn länger: Das streckt das Gesicht'],
        ['Länglich', 'Seiten voller, am Kinn kürzer'],
        ['Eckig', 'Weiche Kanten, gleichmäßige Länge'],
        ['Schmales Kinn', 'Etwas mehr Volumen am Kinn und Kiefer'],
        ['Lückiger Wuchs', 'Kurz halten, 3 bis 5 mm, mit klarer Wangenlinie'],
      ],
    },
    {
      kind: 'text',
      id: 'halslinie',
      heading: 'Wo endet der Bart am Hals?',
      lead: 'Die Halslinie sitzt etwa ein bis zwei Fingerbreit über dem Adamsapfel und verläuft in einem Bogen zu den Ohren.',
      paragraphs: [
        'Der häufigste Fehler zu Hause ist eine zu hohe Linie direkt am Kieferknochen. Dann wirkt der Bart beim Sprechen wie abgeschnitten und das Kinn optisch kleiner. Eine einmal vom Barber gesetzte Linie kannst du zwischen den Terminen leicht nachrasieren.',
      ],
    },
    {
      kind: 'summary',
      id: 'wie-oft',
      heading: 'Wie oft sollte man den Bart trimmen lassen?',
      points: [
        'Kurzer Bart mit scharfen Konturen: etwa alle 1 bis 2 Wochen.',
        'Mittlere Länge: etwa alle 2 bis 4 Wochen.',
        'Langer Bart: etwa alle 4 bis 6 Wochen, damit Spitzen und Form sauber bleiben.',
        'Wer den Bart wachsen lässt, sollte trotzdem die Konturen pflegen lassen.',
      ],
    },
    {
      kind: 'text',
      id: 'pflege',
      heading: 'Pflege zwischen den Terminen',
      paragraphs: [
        <>Waschen, kämmen und etwas Bartöl reichen für die meisten Bärte. Die komplette Routine steht im Artikel <InlineLink href="/artikel/bart-richtig-pflegen">Bart richtig pflegen</InlineLink>.</>,
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Bart trimmen',
  faq: [
    { question: 'Was kostet Bart trimmen beim Barber in Koblenz?', answer: `Bei VIP FADES kostet Bart trimmen ${servicePrice('beard')}. In Kombination mit einem Haarschnitt sind es ${servicePrice('haircut-beard')}.` },
    { question: 'Wie lange dauert ein Bart-Trim?', answer: 'Rund 20 Minuten. Mit Haarschnitt solltest du etwa 40 Minuten einplanen.' },
    { question: 'Soll ich den Bart vor dem Termin waschen?', answer: 'Ja, sauberes und trockenes Barthaar ohne Öl oder Wachs lässt sich am genauesten schneiden.' },
    { question: 'Wie lang muss der Bart für den ersten Trim sein?', answer: 'Nach etwa drei bis vier Wochen Wachstum ist meist genug Länge da, um eine Form aufzubauen. Konturen kannst du auch früher setzen lassen.' },
  ],
  ctaHeading: 'Bart-Termin in Koblenz buchen',
  ctaText: 'Wähle Bart trimmen oder Haarschnitt + Bart und sichere dir deinen Termin online.',
};

export const metadata = buildArticleMetadata(content);

export default function BartTrimmenArticlePage() {
  return <ArticleTemplate content={content} />;
}
