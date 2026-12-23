import ArticleTemplate, {
  InlineLink,
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'buzz-cut',
  seoTitle: 'Buzz Cut: Längen, Kopfform & Fade-Varianten | VIP FADES Koblenz',
  seoDescription:
    'Buzz Cut erklärt: Welche Länge in mm passt, wem er steht, welche Fade-Varianten es gibt und wie oft du nachschneiden musst. Mit Tabelle vom Barber aus Koblenz.',
  titleLine1: 'Buzz Cut:',
  titleLine2: 'Welche Länge passt zu dir?',
  intro:
    'Der Buzz Cut braucht kein Styling und morgens keine Zeit. Dafür verzeiht er wenig: Länge, Haaransatz und Kopfform entscheiden, ob er gut aussieht.',
  breadcrumbName: 'Buzz Cut',
  sections: [
    {
      kind: 'text',
      id: 'was-ist-ein-buzz-cut',
      heading: 'Was ist ein Buzz Cut?',
      lead: 'Ein Buzz Cut ist ein sehr kurzer Haarschnitt, der komplett mit der Maschine geschnitten wird, meist zwischen 1 und 12 Millimetern.',
      paragraphs: [
        'Beim klassischen Buzz Cut ist das Haar überall gleich lang. Moderne Varianten lassen oben etwas mehr stehen und kombinieren die Seiten mit einem Fade. Dadurch wirkt der Schnitt weniger wie eine Rasur und mehr wie eine Frisur.',
      ],
    },
    {
      kind: 'table',
      id: 'laengen',
      heading: 'Buzz-Cut-Längen im Vergleich',
      columns: ['Länge', 'Wirkung', 'Passt gut, wenn'],
      rows: [
        ['1 bis 2 mm', 'Kopfhaut deutlich sichtbar, sehr markant', 'deine Kopfform gleichmäßig ist'],
        ['3 mm', 'Kurz und scharf, Kopfhaut schimmert durch', 'du den klassischen Look willst'],
        ['6 mm', 'Ausgewogen, weicher', 'du zum ersten Mal einen Buzz Cut trägst'],
        ['9 bis 12 mm', 'Dichter, fast ein Crew Cut', 'du kleine Unebenheiten kaschieren willst'],
      ],
      note: 'Im Zweifel länger anfangen. Kürzer geht beim selben Termin immer noch.',
    },
    {
      kind: 'cards',
      id: 'fade-varianten',
      heading: 'Buzz Cut mit Fade',
      cards: [
        { title: 'Low Fade', text: 'Nur um Ohren und Nacken auslaufend. Dezent und alltagstauglich.' },
        { title: 'Mid Fade', text: 'Der Übergang beginnt an den Schläfen und gibt dem Kopf mehr Kontur.' },
        { title: 'Skin Fade', text: 'Seiten bis auf die Haut. Starker Kontrast, muss am häufigsten aufgefrischt werden.' },
      ],
    },
    {
      kind: 'text',
      id: 'wem-steht-er',
      heading: 'Wem steht ein Buzz Cut?',
      lead: 'Am einfachsten trägt sich ein Buzz Cut bei ovalen und eckigen Gesichtern mit klarer Kieferlinie.',
      paragraphs: [
        'Bei runden Gesichtern hilft ein Fade an den Seiten, weil er optisch streckt. Ein Bart gibt zusätzlich Kontur. Narben, Wirbel oder Dellen am Hinterkopf werden bei sehr kurzen Längen sichtbar. Sag das vorher, dann lässt sich die Länge anpassen.',
        <>Bei lichter werdendem Haar ist der Buzz Cut oft die ehrlichste Lösung, weil der Kontrast zwischen dichten und dünnen Stellen kleiner wird. Mehr dazu unter <InlineLink href="/artikel/haarschnitt-geheimratsecken">Haarschnitte bei Geheimratsecken</InlineLink>.</>,
      ],
    },
    {
      kind: 'summary',
      id: 'pflege',
      heading: 'Pflege und Nachschneiden',
      points: [
        'Haar wächst etwa einen Zentimeter im Monat. Ein 3-mm-Buzz-Cut ist nach gut einer Woche schon doppelt so lang.',
        'Für einen durchgehend frischen Look sind 2 bis 3 Wochen ein guter Rhythmus.',
        'Die Kopfhaut braucht im Sommer Sonnenschutz oder eine Kappe.',
        'Styling-Produkte brauchst du nicht, ein mildes Shampoo reicht.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Buzz Cut',
  faq: [
    { question: 'Wie viel mm hat ein Buzz Cut?', answer: 'Meist zwischen 1 und 12 Millimetern. Der klassische Buzz Cut liegt bei 3 bis 6 Millimetern.' },
    { question: 'Was ist der Unterschied zwischen Buzz Cut und Crew Cut?', answer: 'Der Buzz Cut ist überall sehr kurz und wird nur mit der Maschine geschnitten. Beim Crew Cut bleibt oben mehr Länge, die sich nach vorn oder zur Seite stylen lässt.' },
    { question: 'Wie oft muss man einen Buzz Cut nachschneiden?', answer: 'Etwa alle zwei bis drei Wochen. Mit Skin Fade eher alle ein bis zwei Wochen, wenn der Übergang frisch bleiben soll.' },
    { question: 'Kann ich einen Buzz Cut selbst schneiden?', answer: 'Eine einheitliche Länge gelingt zu Hause meist. Schwierig sind Nacken, Konturen und ein Fade.' },
  ],
  ctaHeading: 'Buzz Cut in Koblenz schneiden lassen',
  ctaText: 'Buche einen Herrenhaarschnitt online und besprich mit Anas, welche Länge zu deiner Kopfform passt.',
};

export const metadata = buildArticleMetadata(content);

export default function BuzzCutArticlePage() {
  return <ArticleTemplate content={content} />;
}
