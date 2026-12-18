'use strict';
// Blogartikels. Alleen feiten die de eigenaar zelf heeft bevestigd (18-12-2026):
// wagen Seat Leon ST FR, max. 4 passagiers, 3 grote + 3 kleine koffers, zitverhoger, rolstoel kan mee,
// meter of prijsafspraak, richtprijzen hieronder, betaalmiddelen, factuur voor bedrijven,
// bevestiging via WhatsApp/mail/telefoon, live locatie + nummerplaat, vluchten online gevolgd,
// ophalen aan de Kiss & Ride, vergeten voorwerpen worden teruggebracht.

const CAR = 'Seat Leon ST FR';

// Richtprijzen voor een rit vanaf Antwerpen (opgegeven door de eigenaar). slug = bijhorende pagina.
const PRICES = [
  { to: 'Brussels Airport (Zaventem)', eur: 95, slug: 'taxi-zaventem' },
  { to: 'Brussel-Zuid (Brussel-Midi)', eur: 115, slug: 'taxi-brussel' },
  { to: 'Charleroi Airport', eur: 195, slug: 'taxi-charleroi' },
  { to: 'Eindhoven Airport', eur: 195, slug: 'taxi-eindhoven-airport' },
  { to: 'Schiphol (Amsterdam)', eur: 275, slug: 'taxi-schiphol' },
  { to: 'Düsseldorf', eur: 325, slug: 'blog/taxi-antwerpen-dusseldorf-keulen' },
  { to: 'Keulen (Köln)', eur: 365, slug: 'blog/taxi-antwerpen-dusseldorf-keulen' },
];

const PUBLISHED = '2026-12-18';

const POSTS = [
  {
    slug: 'wat-kost-een-taxi-in-antwerpen',
    cat: 'Prijzen',
    title: 'Wat kost een taxi in Antwerpen? Prijzen 2026 | Taxi Antwerpen Direct',
    description: 'Richtprijzen voor een taxi vanuit Antwerpen: Zaventem €95, Brussel-Zuid €115, Charleroi en Eindhoven €195, Schiphol €275. Meter of vaste prijs, u kiest.',
    h1: 'Wat kost een taxi in Antwerpen?',
    intro: 'Een taxi van Antwerpen naar Brussels Airport (Zaventem) kost bij Taxi Antwerpen Direct €95. Voor andere bestemmingen vindt u hieronder onze richtprijzen. U kiest zelf: rijden op de meter of vooraf een vaste prijs afspreken.',
    sections: [
      { h: 'Richtprijzen vanaf Antwerpen', table: true, p: ['Dit zijn onze richtprijzen voor een rit vanuit Antwerpen. De exacte prijs hangt af van uw ophaaladres. Vraag gerust vooraf uw prijs, dan weet u waar u aan toe bent.'] },
      { h: 'Meter of vaste prijs?', p: ['U kunt kiezen: we rijden op de meter, of we spreken vooraf een vaste prijs af. Voor langere ritten, zoals naar een luchthaven, is een vaste prijs handig. Dan betaalt u wat afgesproken is, ook als er onderweg file staat.'] },
      { h: 'Wat hebben we nodig voor een prijs?', list: ['Uw ophaaladres en bestemming', 'Datum en uur van de rit', 'Aantal personen (maximaal 4)', 'Hoeveel koffers u meeneemt'], p: ['Stuur die gegevens via WhatsApp of bel ons, en u krijgt snel een prijs.'] },
      { h: 'Hoe betaalt u?', p: ['U betaalt cash, met Bancontact, met een bankkaart, met Payconiq of via een instant overschrijving. Bedrijven kunnen ook op factuur betalen.'] },
    ],
    faq: [
      ['Wat kost een taxi van Antwerpen naar Zaventem?', 'Een taxi van Antwerpen naar Brussels Airport (Zaventem) kost €95 (richtprijs). Vraag vooraf uw vaste prijs via WhatsApp of telefoon.'],
      ['Wat kost een taxi van Antwerpen naar Schiphol?', 'Een taxi van Antwerpen naar Schiphol kost €275 (richtprijs).'],
      ['Rijden jullie op de meter of met een vaste prijs?', 'Allebei kan. U kiest zelf of we op de meter rijden of vooraf een vaste prijs afspreken.'],
    ],
    link: { href: '/luchthavenvervoer', label: 'Bekijk ons luchthavenvervoer' },
  },
  {
    slug: 'taxi-reserveren-antwerpen',
    cat: 'Reserveren',
    title: 'Taxi reserveren in Antwerpen: zo werkt het | Taxi Antwerpen Direct',
    description: 'Een taxi reserveren in Antwerpen kan via WhatsApp, telefoon of mail, op voorhand of last minute. Binnen Antwerpen zijn we vaak binnen enkele minuten bij u.',
    h1: 'Taxi reserveren in Antwerpen: zo werkt het',
    intro: 'Een taxi reserveren bij Taxi Antwerpen Direct kan via WhatsApp, telefoon of e-mail. Dat kan dagen op voorhand, maar ook last minute: binnen Antwerpen zijn we vaak binnen enkele minuten bij u.',
    sections: [
      { h: 'Stap 1: stuur uw gegevens', list: ['Ophaaladres en bestemming', 'Datum en uur (of: "zo snel mogelijk")', 'Aantal personen en koffers', 'Bij een luchthavenrit: uw vluchtnummer'], p: ['WhatsApp is het snelst. Bellen kan natuurlijk ook, dag en nacht.'] },
      { h: 'Stap 2: u krijgt een bevestiging', p: ['We bevestigen uw rit via WhatsApp, e-mail of telefoon. Zo heeft u zwart op wit wanneer en waar we u ophalen, en eventueel de afgesproken prijs.'] },
      { h: 'Stap 3: we halen u op', p: ['Bij korte ritten sturen we meestal onze live locatie en onze nummerplaat door. Zo ziet u waar de taxi is en herkent u ons meteen. Zijn we door file iets later, dan laten we het u weten.'] },
      { h: 'Last minute een taxi nodig?', p: ['Bel ons gerust. Binnen Antwerpen zijn we vaak binnen enkele minuten bij u. Voor vroege luchthavenritten raden we aan om op voorhand te reserveren.'] },
    ],
    faq: [
      ['Hoe reserveer ik een taxi in Antwerpen?', 'Via WhatsApp, telefoon of e-mail. Stuur uw ophaaladres, bestemming, tijdstip en het aantal personen.'],
      ['Kan ik last minute een taxi bestellen?', 'Ja. Binnen Antwerpen zijn we vaak binnen enkele minuten bij u.'],
      ['Wanneer is mijn rit bevestigd?', 'Zodra u van ons een bevestiging krijgt via WhatsApp, e-mail of telefoon.'],
    ],
    link: { href: '/taxi-antwerpen-centrum', label: 'Taxi in Antwerpen centrum' },
  },
  {
    slug: 'hoeveel-bagage-past-in-de-taxi',
    cat: 'Praktisch',
    title: 'Hoeveel bagage past in de taxi? | Taxi Antwerpen Direct',
    description: 'In onze Seat Leon ST FR passen 3 grote en 3 kleine koffers, voor maximaal 4 personen. Handig voor luchthavenritten vanuit Antwerpen.',
    h1: 'Hoeveel bagage past in de taxi?',
    intro: `In onze taxi, een ${CAR}, passen 3 grote koffers en 3 kleine koffers. Er kunnen maximaal 4 personen mee.`,
    sections: [
      { h: 'Ruimte in de wagen', list: ['Maximaal 4 passagiers', '3 grote koffers (ruimbagage)', '3 kleine koffers of handbagage'], p: [`De ${CAR} is een ruime break (stationwagen) met een grote koffer. Voor een gezin of een groepje dat op reis gaat, is dat meestal genoeg.`] },
      { h: 'Meer bagage of iets speciaals?', p: ['Heeft u een fietskoffer, golftas, kinderwagen of extra koffers bij? Laat het weten bij het reserveren, dan bekijken we samen of alles past.'] },
      { h: 'Tip voor luchthavenritten', p: ['Geef bij het reserveren meteen het aantal personen en koffers door. Dan weten we op voorhand of alles in één rit past en staat u op de dag zelf niet voor verrassingen.'] },
    ],
    faq: [
      ['Hoeveel koffers passen in de taxi?', '3 grote koffers en 3 kleine koffers.'],
      ['Met hoeveel personen kan ik meerijden?', 'Met maximaal 4 personen.'],
    ],
    link: { href: '/luchthavenvervoer', label: 'Taxi naar de luchthaven' },
  },
  {
    slug: 'betalen-in-de-taxi',
    cat: 'Praktisch',
    title: 'Hoe betalen in de taxi? Cash, Bancontact, Payconiq | Taxi Antwerpen Direct',
    description: 'Betaal uw taxirit cash, met Bancontact, bankkaart, Payconiq of instant overschrijving. Bedrijven kunnen op factuur betalen.',
    h1: 'Welke betaalmiddelen kunt u gebruiken in de taxi?',
    intro: 'Bij Taxi Antwerpen Direct betaalt u cash, met Bancontact, met een bankkaart, met Payconiq of via een instant overschrijving. Bedrijven kunnen op factuur betalen.',
    sections: [
      { h: 'Betaalmogelijkheden', list: ['Cash', 'Bancontact', 'Bankkaart', 'Payconiq', 'Instant overschrijving', 'Factuur (voor bedrijven)'] },
      { h: 'Zakelijk rijden op factuur', p: ['Rijdt u voor uw werk? Dan kunnen we een factuur opmaken op naam van uw bedrijf. Vermeld dat bij het reserveren, samen met de bedrijfsgegevens.'] },
      { h: 'Prijs op voorhand weten?', p: ['U kunt op de meter rijden of vooraf een vaste prijs afspreken. Zo weet u bij langere ritten precies wat u gaat betalen.'] },
    ],
    faq: [
      ['Kan ik met Bancontact betalen in de taxi?', 'Ja. U kunt ook cash, met een bankkaart, met Payconiq of via een instant overschrijving betalen.'],
      ['Kan mijn bedrijf op factuur betalen?', 'Ja, voor bedrijven maken we een factuur op.'],
    ],
    link: { href: '/zakelijk-vervoer', label: 'Zakelijk vervoer op factuur' },
  },
  {
    slug: 'taxi-met-kinderen',
    cat: 'Praktisch',
    title: 'Taxi met kinderen in Antwerpen: zitverhoger aanwezig | Taxi Antwerpen Direct',
    description: 'Op reis met kinderen? In onze taxi is een zitverhoger aanwezig. Laat bij het reserveren weten hoeveel kinderen meerijden en hoe oud ze zijn.',
    h1: 'Taxi met kinderen: waar moet u op letten?',
    intro: 'In onze taxi is een zitverhoger aanwezig. Laat bij het reserveren weten hoeveel kinderen meerijden en hoe oud ze zijn, dan staat alles klaar.',
    sections: [
      { h: 'Zitverhoger aanwezig', p: ['Voor oudere kinderen hebben we een zitverhoger in de wagen. Vermeld bij het reserveren dat u hem nodig hebt.'] },
      { h: 'Baby of peuter?', p: ['Heeft uw kind een babyzitje of een stoeltje met gordels nodig? Neem dan uw eigen zitje mee of overleg dat vooraf met ons.'] },
      { h: 'Plaats en bagage', p: ['Er kunnen maximaal 4 personen mee, kinderen inbegrepen. In de koffer passen 3 grote en 3 kleine koffers. Gaat er een kinderwagen mee? Laat het weten, dan houden we er rekening mee.'] },
    ],
    faq: [
      ['Hebben jullie een kinderzitje?', 'We hebben een zitverhoger in de wagen. Voor een babyzitje of peuterstoeltje neemt u best uw eigen zitje mee.'],
      ['Tellen kinderen mee voor het aantal personen?', 'Ja, er kunnen maximaal 4 personen mee, kinderen inbegrepen.'],
    ],
    link: { href: '/luchthavenvervoer', label: 'Met het gezin naar de luchthaven' },
  },
  {
    slug: 'taxi-met-rolstoel',
    cat: 'Praktisch',
    title: 'Taxi met rolstoel in Antwerpen | Taxi Antwerpen Direct',
    description: 'Kan een rolstoel mee in de taxi? Ja, een opvouwbare rolstoel gaat mee in de koffer. Laat het weten bij het reserveren.',
    h1: 'Kan een rolstoel mee in de taxi?',
    intro: 'Ja, een opvouwbare rolstoel kan mee in onze taxi. Laat het weten bij het reserveren, dan houden we er rekening mee.',
    sections: [
      { h: 'Hoe gaat dat in zijn werk?', p: [`Onze ${CAR} is een gewone personenwagen, geen aangepaste rolstoeltaxi. De passagier neemt plaats op een gewone zetel en de opgevouwen rolstoel gaat in de koffer.`] },
      { h: 'Laat het vooraf weten', p: ['Vermeld bij het reserveren dat er een rolstoel meegaat en hoeveel andere bagage u hebt. Zo weten we op voorhand dat alles past en nemen we de tijd bij het instappen.'] },
    ],
    faq: [
      ['Kan een rolstoel mee in de taxi?', 'Ja, een opvouwbare rolstoel kan mee in de koffer. Laat het weten bij het reserveren.'],
    ],
    link: { href: '/taxi-antwerpen-centrum', label: 'Taxi in Antwerpen' },
  },
  {
    slug: 'ophalen-luchthaven-vertraagde-vlucht',
    cat: 'Luchthaven',
    title: 'Ophalen op de luchthaven en vertraagde vlucht | Taxi Antwerpen Direct',
    description: 'Landt uw vlucht later? Wij volgen uw vlucht online en spreken af aan de Kiss & Ride. Zo staat de taxi klaar wanneer u buitenkomt.',
    h1: 'Ophalen op de luchthaven: wat als uw vlucht vertraging heeft?',
    intro: 'Wij volgen uw vlucht online. Landt u later, dan passen wij ons aan. We spreken af aan de Kiss & Ride van de luchthaven.',
    sections: [
      { h: 'Wij volgen uw vlucht', p: ['Geef bij het reserveren uw vluchtnummer door. Wij volgen de vlucht online, zodat we weten wanneer u echt landt. Heeft uw vlucht vertraging, dan hoeft u ons niet zelf te verwittigen.'] },
      { h: 'Afspreken aan de Kiss & Ride', p: ['We spreken met onze klanten af aan de Kiss & Ride van de luchthaven. Dat is een duidelijke plek, vlak bij de terminal, waar we snel kunnen stoppen.'] },
      { h: 'Als u geland bent', p: ['Stuur ons een WhatsApp-bericht zodra u uw bagage hebt. Dan weten we dat u eraan komt en staan we klaar.'] },
    ],
    faq: [
      ['Wat als mijn vlucht vertraging heeft?', 'Wij volgen uw vlucht online en passen ons aan uw echte landingstijd aan.'],
      ['Waar haalt de taxi mij op aan de luchthaven?', 'We spreken af aan de Kiss & Ride van de luchthaven.'],
    ],
    link: { href: '/taxi-zaventem', label: 'Taxi Antwerpen – Zaventem' },
  },
  {
    slug: 'hoe-herken-ik-mijn-taxi',
    cat: 'Reserveren',
    title: 'Hoe herken ik mijn taxi? Live locatie en nummerplaat | Taxi Antwerpen Direct',
    description: 'Bij korte ritten sturen we onze live locatie en nummerplaat via WhatsApp. Zijn we later, dan krijgt u een update. Zo weet u altijd waar uw taxi is.',
    h1: 'Hoe herkent u uw taxi?',
    intro: 'Bij korte ritten sturen we meestal onze live locatie en onze nummerplaat door via WhatsApp. Zo ziet u waar de taxi is en herkent u hem meteen.',
    sections: [
      { h: 'Live locatie via WhatsApp', p: ['Met de live locatie ziet u op uw telefoon waar de taxi rijdt en wanneer hij ongeveer aankomt. Dan hoeft u niet buiten te wachten.'] },
      { h: 'Nummerplaat', p: [`We geven u ook onze nummerplaat. Onze wagen is een ${CAR}. Zo stapt u zeker in de juiste taxi.`] },
      { h: 'Te laat door file?', p: ['Staan we in de file of loopt de rit uit, dan laten we het u altijd weten met een WhatsApp-bericht of via de live locatie.'] },
    ],
    faq: [
      ['Hoe weet ik waar mijn taxi is?', 'We sturen meestal onze live locatie via WhatsApp, zodat u de taxi ziet aankomen.'],
      ['Wat als de taxi te laat is?', 'Dan laten we het u altijd weten met een WhatsApp-bericht of via de live locatie.'],
    ],
    link: { href: '/taxi-antwerpen-centraal', label: 'Taxi aan Antwerpen-Centraal' },
  },
  {
    slug: 'iets-vergeten-in-de-taxi',
    cat: 'Praktisch',
    title: 'Iets vergeten in de taxi? Zo krijgt u het terug | Taxi Antwerpen Direct',
    description: 'Iets laten liggen in onze taxi? Neem contact op via WhatsApp of telefoon. Wij brengen het verloren voorwerp terug naar u.',
    h1: 'Iets vergeten in de taxi? Zo krijgt u het terug',
    intro: 'Heeft u iets laten liggen in onze taxi? Laat het ons zo snel mogelijk weten via WhatsApp of telefoon. Wij brengen het terug naar u.',
    sections: [
      { h: 'Wat moet u doen?', list: ['Stuur ons een WhatsApp-bericht of bel ons', 'Zeg wanneer u met ons reed en wat u kwijt bent', 'Spreek af waar we het terugbrengen'] },
      { h: 'Wij brengen het terug', p: ['Vinden we iets in de wagen, dan brengen we het terug naar de klant. Hoe sneller u ons verwittigt, hoe sneller u het terug hebt.'] },
      { h: 'Tip', p: ['Bewaar het WhatsApp-gesprek of het nummer waarmee u gereserveerd hebt. Dan vindt u ons meteen terug.'] },
    ],
    faq: [
      ['Ik ben iets vergeten in de taxi, wat nu?', 'Neem contact op via WhatsApp of telefoon. Wij brengen het voorwerp terug naar u.'],
    ],
    link: { href: '/', label: 'Contact opnemen' },
  },
  {
    slug: 'taxi-antwerpen-dusseldorf-keulen',
    cat: 'Lange afstand',
    title: 'Taxi Antwerpen naar Düsseldorf of Keulen | Taxi Antwerpen Direct',
    description: 'Taxi van Antwerpen naar Düsseldorf (€325) of Keulen (€365), richtprijzen. Rechtstreeks, zonder overstappen, met plaats voor 4 personen en hun koffers.',
    h1: 'Taxi van Antwerpen naar Düsseldorf of Keulen',
    intro: 'Een taxi van Antwerpen naar Düsseldorf kost €325, naar Keulen (Köln) €365 (richtprijzen). U rijdt rechtstreeks van deur tot deur, zonder overstappen.',
    sections: [
      { h: 'Rechtstreeks naar Duitsland', p: ['Of u nu naar de luchthaven, een beurs, een hotel of een zakelijke afspraak moet: wij halen u op in Antwerpen en zetten u af op het adres dat u kiest.'] },
      { h: 'Prijs en betalen', p: ['Voor zo een lange rit spreekt u best vooraf een vaste prijs af. U betaalt cash, met Bancontact, met een bankkaart, met Payconiq of via een instant overschrijving. Bedrijven kunnen op factuur betalen.'] },
      { h: 'Plaats in de wagen', p: ['Er kunnen maximaal 4 personen mee, met 3 grote en 3 kleine koffers.'] },
    ],
    faq: [
      ['Wat kost een taxi van Antwerpen naar Düsseldorf?', 'Een taxi van Antwerpen naar Düsseldorf kost €325 (richtprijs).'],
      ['Wat kost een taxi van Antwerpen naar Keulen?', 'Een taxi van Antwerpen naar Keulen (Köln) kost €365 (richtprijs).'],
    ],
    link: { href: '/zakelijk-vervoer', label: 'Zakelijk vervoer' },
  },
].map((p) => ({ ...p, date: p.date || PUBLISHED, updated: p.updated || p.date || PUBLISHED }));

module.exports = { POSTS, PRICES, CAR };
