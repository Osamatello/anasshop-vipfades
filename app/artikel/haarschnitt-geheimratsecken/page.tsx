import ArticleTemplate, {
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'haarschnitt-geheimratsecken',
  seoTitle: 'Haarschnitt bei Geheimratsecken & dünnem Haar: 6 gute Optionen',
  seoDescription:
    'Welche Frisur bei Geheimratsecken und dünnem Haar? Sechs Haarschnitte, die funktionieren, was du vermeiden solltest und wie Fade und Bart helfen. Tipps vom Barber.',
  titleLine1: 'Geheimratsecken?',
  titleLine2: 'Diese Haarschnitte funktionieren',
  intro:
    'Ein zurückweichender Haaransatz ist normal und lässt sich mit dem richtigen Schnitt gut tragen. Kaschieren mit Länge klappt selten, mit Kontrast und Struktur dagegen oft.',
  breadcrumbName: 'Haarschnitt bei Geheimratsecken',
  sections: [
    {
      kind: 'text',
      id: 'welche-frisur',
      heading: 'Welche Frisur passt bei Geheimratsecken?',
      lead: 'Am besten funktionieren kurze Schnitte mit kurzen Seiten: Textured Crop, Buzz Cut, Crew Cut und ein kurzer Side Part. Sie verringern den Kontrast zwischen dichtem und dünnem Haar.',
      paragraphs: [
        'Langes, dünnes Haar fällt auseinander und zeigt die Kopfhaut stärker. Kürzeres Haar steht eher auf und wirkt dadurch voller.',
      ],
    },
    {
      kind: 'table',
      id: 'optionen',
      heading: 'Sechs Haarschnitte im Vergleich',
      columns: ['Schnitt', 'Geeignet bei', 'Warum'],
      rows: [
        ['Textured Crop', 'Leichten bis mittleren Ecken', 'Haar fällt nach vorn über den Ansatz'],
        ['Crew Cut', 'Leichten Ecken', 'Kurz, gepflegt, lenkt nicht auf den Ansatz'],
        ['Kurzer Side Part', 'Einseitig stärkeren Ecken', 'Scheitel folgt dem vorhandenen Ansatz'],
        ['Slick Back, kurz', 'Dichtem Haar mit Ecken', 'Zeigt den Ansatz offen und bewusst'],
        ['Buzz Cut', 'Starken Ecken, dünnem Oberkopf', 'Gleicht dichte und dünne Stellen an'],
        ['Glatze oder 1 mm', 'Weit fortgeschrittenem Haarausfall', 'Klar, pflegeleicht, stark mit Bart'],
      ],
    },
    {
      kind: 'text',
      id: 'fade-und-bart',
      heading: 'Was Fade und Bart bewirken',
      lead: 'Kurze Seiten lassen das Haar oben automatisch dichter aussehen. Ein Bart verlagert den Blick nach unten.',
      paragraphs: [
        'Schon ein Low oder Mid Fade reicht für diesen Effekt. Bei wenig Haar oben sollte der Fade nicht zu hoch gehen, damit die Front nicht isoliert wirkt.',
        'Ein gepflegter Bart gibt dem Gesicht Gewicht und Kontur. Auch drei Millimeter mit sauberer Wangenlinie genügen.',
      ],
    },
    {
      kind: 'summary',
      id: 'vermeiden',
      heading: 'Was du eher vermeiden solltest',
      points: [
        'Lange Strähnen über dünne Stellen kämmen: Wind und Schweiß verraten es sofort.',
        'Glänzendes Gel und Wet Look, weil die Kopfhaut dann stärker durchscheint.',
        'Den Haaransatz stark nach hinten ausrasieren lassen, um ihn gerade zu bekommen.',
        'Zu lange warten: Je früher der Schnitt angepasst wird, desto natürlicher der Übergang.',
      ],
    },
    {
      kind: 'text',
      id: 'styling',
      heading: 'Styling für mehr Fülle',
      paragraphs: [
        'Matte Paste oder Styling-Puder geben Griff, ohne zu verkleben. Das Haar vorher anföhnen, am besten gegen die Wuchsrichtung, und nur wenig Produkt verwenden.',
        'Wenn dein Haar plötzlich, kreisrund oder sehr stark ausfällt, ist das ein Fall für eine Hautarztpraxis. Der Barber kann den Schnitt anpassen, die Ursache klärt nur ein Arzt oder eine Ärztin.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen bei Geheimratsecken',
  faq: [
    { question: 'Lieber kurz oder lang bei Geheimratsecken?', answer: 'Meist kurz. Kurzes Haar mit kurzen Seiten verringert den Kontrast zum Haaransatz und wirkt dichter.' },
    { question: 'Kann ein Barber Geheimratsecken verstecken?', answer: 'Leichte Ecken lassen sich mit einem nach vorn getragenen Crop gut verdecken. Bei stärkeren Ecken sieht ein offener, kurzer Schnitt meist besser aus als ein Versteck.' },
    { question: 'Macht häufiges Schneiden das Haar dicker?', answer: 'Nein. Haar wächst aus der Wurzel, Schneiden ändert die Dichte nicht. Frisch geschnittene Spitzen wirken nur stumpfer und dadurch voller.' },
    { question: 'Ab wann ist ein Buzz Cut die bessere Wahl?', answer: 'Wenn du jeden Morgen Zeit brauchst, um dünne Stellen zu ordnen, ist ein Buzz Cut meist die entspanntere Lösung.' },
  ],
  ctaHeading: 'Ehrliche Beratung in Koblenz',
  ctaText: 'Wir schauen uns Ansatz und Dichte an und sagen dir offen, welcher Schnitt bei dir funktioniert.',
};

export const metadata = buildArticleMetadata(content);

export default function HaarschnittGeheimratseckenArticlePage() {
  return <ArticleTemplate content={content} />;
}
