import ArticleTemplate, {
  buildArticleMetadata,
  type ArticleContent,
} from '@/components/ArticleTemplate';

const content: ArticleContent = {
  slug: 'trinkgeld-barber',
  seoTitle: 'Trinkgeld beim Barber: Wie viel ist in Deutschland üblich?',
  seoDescription:
    'Wie viel Trinkgeld gibt man beim Barber? Übliche Beträge für 15, 20 und 35 Euro, wann du mehr geben kannst und wie du es richtig übergibst. Kurz erklärt.',
  titleLine1: 'Trinkgeld beim Barber:',
  titleLine2: 'Wie viel ist üblich?',
  intro:
    'Fünf Prozent, zehn Prozent oder einfach aufrunden? Eine feste Regel gibt es nicht, aber eine gute Orientierung.',
  breadcrumbName: 'Trinkgeld beim Barber',
  sections: [
    {
      kind: 'text',
      id: 'wie-viel',
      heading: 'Wie viel Trinkgeld gibt man beim Barber?',
      lead: 'In Deutschland sind beim Barber etwa 5 bis 10 Prozent üblich. Bei einem Haarschnitt für 20 Euro sind das 1 bis 2 Euro.',
      paragraphs: [
        'Viele runden einfach auf den nächsten glatten Betrag auf. Trinkgeld ist freiwillig. Niemand wird schief angeschaut, wenn er den normalen Preis bezahlt.',
      ],
    },
    {
      kind: 'table',
      id: 'tabelle',
      heading: 'Trinkgeld-Tabelle',
      columns: ['Preis', '5 Prozent', '10 Prozent', 'Praktisch gerundet'],
      rows: [
        ['15 €', '0,75 €', '1,50 €', '16 bis 17 €'],
        ['20 €', '1,00 €', '2,00 €', '21 bis 22 €'],
        ['28 €', '1,40 €', '2,80 €', '30 €'],
        ['35 €', '1,75 €', '3,50 €', '37 bis 40 €'],
        ['65 €', '3,25 €', '6,50 €', '70 €'],
      ],
    },
    {
      kind: 'summary',
      id: 'wann-mehr',
      heading: 'Wann du mehr geben kannst',
      points: [
        'Der Schnitt war aufwendig, zum Beispiel ein kompletter Umstieg auf eine neue Frisur.',
        'Du wurdest kurzfristig eingeschoben.',
        'Der Barber hat sich viel Zeit für Beratung genommen.',
        'Vor Feiertagen oder nach vielen Terminen als kleines Dankeschön.',
      ],
    },
    {
      kind: 'text',
      id: 'wie-geben',
      heading: 'Wie gibt man Trinkgeld richtig?',
      lead: 'Am einfachsten nennst du beim Bezahlen den Gesamtbetrag, zum Beispiel: „Mach 22.“ Oder du sagst: „Stimmt so.“',
      paragraphs: [
        'Steht eine Kasse oder ein Glas für Trinkgeld da, kannst du es auch dort hineinwerfen. Bar ist unkompliziert und kommt direkt an.',
        'Bei VIP FADES in Koblenz bezahlst du ausschließlich bar. Denk also vor dem Termin an Bargeld.',
      ],
    },
    {
      kind: 'text',
      id: 'inhaber',
      heading: 'Bekommt auch der Inhaber Trinkgeld?',
      paragraphs: [
        'Früher hieß es oft, dem Chef gebe man kein Trinkgeld. Heute hält sich kaum noch jemand daran. Wenn dir der Schnitt gefällt, kannst du ihn genauso mit einem Trinkgeld belohnen.',
      ],
    },
    {
      kind: 'text',
      id: 'alternative',
      heading: 'Kein Trinkgeld dabei? Das hilft genauso',
      paragraphs: [
        'Eine ehrliche Google-Bewertung oder eine Empfehlung an Freunde bringt einem kleinen Shop oft mehr als zwei Euro. Ein Foto vom frischen Schnitt, auf dem der Shop markiert ist, ebenfalls.',
      ],
    },
  ],
  faqHeading: 'Häufige Fragen zum Trinkgeld',
  faq: [
    { question: 'Wie viel Trinkgeld bei 20 Euro Haarschnitt?', answer: '1 bis 2 Euro sind üblich. Viele geben 22 Euro.' },
    { question: 'Ist Trinkgeld beim Barber Pflicht?', answer: 'Nein. Trinkgeld ist in Deutschland immer freiwillig.' },
    { question: 'Wie viel Trinkgeld gibt man bei Haarschnitt und Bart?', answer: 'Bei 35 Euro sind etwa 2 bis 5 Euro üblich, je nachdem, wie zufrieden du bist.' },
    { question: 'Kann ich bei VIP FADES mit Karte bezahlen?', answer: 'Nein, bei VIP FADES ist nur Barzahlung möglich.' },
  ],
  ctaHeading: 'Nächster Haarschnitt in Koblenz',
  ctaText: 'Alle Preise stehen offen auf der Website. Wähle deine Leistung und buche deinen Termin online.',
};

export const metadata = buildArticleMetadata(content);

export default function TrinkgeldBarberArticlePage() {
  return <ArticleTemplate content={content} />;
}
