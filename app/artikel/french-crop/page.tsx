import ArticleTemplate, {
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'french-crop',
  seoTitle: 'French Crop & Textured Crop: Schnitt, Styling & Wem er steht',
  seoDescription:
    'Was ist ein French Crop? Unterschiede zum Textured Crop, passende Fades, Styling in zwei Minuten und für welche Haartypen der Schnitt geeignet ist. Vom Barber aus Koblenz.',
  titleLine1: 'French Crop:',
  titleLine2: 'Kurz, mit Struktur und schnell gestylt',
  intro:
    'Kurzer Pony, strukturierte Oberseite, saubere Seiten: Der Crop passt zu dünnem, dickem und welligem Haar. Hier steht, worin sich die Varianten unterscheiden und was du beim Barber sagen solltest.',
  breadcrumbName: 'French Crop',
  sections: [
    {
      kind: 'text',
      id: 'was-ist-ein-french-crop',
      heading: 'Was ist ein French Crop?',
      lead: 'Ein French Crop ist ein kurzer Herrenhaarschnitt mit nach vorn getragenem Deckhaar und einem geraden, kurzen Pony. Die Seiten sind kürzer und oft als Fade geschnitten.',
      paragraphs: [
        'Oben bleiben meist zwei bis fünf Zentimeter stehen. Weil das Haar nach vorn fällt, muss es nicht gegen seine Wuchsrichtung gestylt werden. Das macht den Schnitt so unkompliziert.',
      ],
    },
    {
      kind: 'table',
      id: 'varianten',
      heading: 'French Crop, Textured Crop und Caesar Cut',
      columns: ['Schnitt', 'Oberseite', 'Pony'],
      rows: [
        ['French Crop', 'Glatt bis leicht strukturiert', 'Gerade und klar geschnitten'],
        ['Textured Crop', 'Stark strukturiert, bewusst unordentlich', 'Unregelmäßig, fransig'],
        ['Caesar Cut', 'Gleichmäßig kurz', 'Sehr kurz und gerade'],
      ],
    },
    {
      kind: 'text',
      id: 'haartypen',
      heading: 'Für welche Haare eignet sich ein Crop?',
      lead: 'Der Crop funktioniert bei fast jedem Haartyp. Am meisten profitiert feines Haar, weil Struktur es voller wirken lässt.',
      paragraphs: [
        'Dickes, glattes Haar sollte oben ausgedünnt oder punktuell geschnitten werden, sonst steht der Pony wie ein Dach ab. Bei Wellen und Locken entsteht die Struktur von selbst, der Pony darf dann etwas länger bleiben.',
        'Weil das Haar in die Stirn fällt, verdeckt ein Crop auch einen zurückweichenden Haaransatz recht gut.',
      ],
    },
    {
      kind: 'cards',
      id: 'fades',
      heading: 'Welcher Fade passt zum Crop?',
      cards: [
        { title: 'Low oder Taper Fade', text: 'Unauffällig, bürotauglich und wächst sauber heraus.' },
        { title: 'Mid Fade', text: 'Der Standard zum Textured Crop: genug Kontrast, ohne hart zu wirken.' },
        { title: 'High Skin Fade', text: 'Sehr markant. Der Blick geht komplett auf die Oberseite.' },
      ],
    },
    {
      kind: 'steps',
      id: 'styling',
      heading: 'Crop stylen in zwei Minuten',
      steps: [
        { title: 'Antrocknen', text: 'Haar mit dem Handtuch trocknen und mit den Fingern nach vorn föhnen.' },
        { title: 'Wenig Produkt', text: 'Eine erbsengroße Menge matte Paste oder etwas Styling-Puder zwischen den Fingern verreiben.' },
        { title: 'Struktur geben', text: 'Von hinten nach vorn einarbeiten und einzelne Strähnen zwischen den Fingern zwirbeln. Glänzendes Gel nimmt dem Schnitt die Struktur.' },
      ],
    },
    {
      kind: 'summary',
      id: 'beim-barber',
      heading: 'Was du beim Barber sagen kannst',
      points: [
        'Wie kurz der Pony sein soll: Mitte der Stirn oder knapp über den Augenbrauen.',
        'Ob der Pony gerade oder fransig sein soll.',
        'Welche Fade-Höhe du an den Seiten möchtest.',
        'Ob du morgens stylst oder das Haar einfach trocknen lässt.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Crop',
  faq: [
    { question: 'Wie lang müssen die Haare für einen French Crop sein?', answer: 'Oben reichen etwa drei Zentimeter. Für einen stark strukturierten Textured Crop sind vier bis fünf Zentimeter besser.' },
    { question: 'Ist ein Crop gut bei dünnem Haar?', answer: 'Ja. Die kurze, strukturierte Oberseite lässt feines Haar dichter wirken, vor allem mit mattem Produkt.' },
    { question: 'Wie oft muss man einen Crop nachschneiden?', answer: 'Etwa alle drei bis vier Wochen. Der Pony verliert seine Form meist zuerst.' },
    { question: 'Passt ein French Crop zu einem runden Gesicht?', answer: 'Mit einem Mid oder High Fade ja, weil die kurzen Seiten strecken. Der Pony sollte dann eher fransig als schnurgerade sein.' },
  ],
  ctaHeading: 'Crop in Koblenz schneiden lassen',
  ctaText: 'Bring ein Foto mit, buche deinen Termin online und wir passen Pony, Struktur und Fade an dein Haar an.',
};

export const metadata = buildArticleMetadata(content);

export default function FrenchCropArticlePage() {
  return <ArticleTemplate content={content} />;
}
