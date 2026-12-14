'use strict';
// Standaardinhoud van de website. Alles wat in het beheerpaneel aanpasbaar is,
// staat in DEFAULT_SETTINGS; de rest (diensten, FAQ, werkgebied) staat hieronder.

const DEFAULT_SETTINGS = {
  business: {
    name: 'Taxi Antwerpen Direct',
    phoneDisplay: '+32 484 90 81 95',
    phoneIntl: '32484908195',
    whatsappText: 'Hallo Taxi Antwerpen Direct, ik wil graag een taxi reserveren.',
    email: 'Taxiantwerpendirect@hotmail.com',
    street: 'Bossen 4a',
    postalCode: '2850',
    city: 'Boom',
    region: 'Antwerpen',
    country: 'BE',
    rating: '5',
    reviewCount: '22',
    googleReviewsUrl: '',
    facebookUrl: '',
    instagramUrl: '',
  },
  seo: {
    title: 'Taxi Antwerpen 24/7 | Luchthavenvervoer | Taxi Antwerpen Direct',
    description:
      'Taxi nodig in Antwerpen? Wij rijden 24/7: stadsritten, luchthavenvervoer naar Zaventem, Charleroi en Schiphol en zakelijk vervoer. Bel +32 484 90 81 95.',
    keywords:
      'taxi antwerpen, taxi antwerpen 24/7, luchthavenvervoer antwerpen, taxi zaventem, taxi naar schiphol, nachttaxi antwerpen, zakelijk vervoer antwerpen, taxi boom',
    googleVerification: 'eP04E9y72dPUQucvINqnxO2xDWNkMsKIoIYcIECpVpQ',
    bingVerification: '',
    ga4Id: '',
    gtmId: 'GTM-P2S2FHL8',
  },
  hero: {
    badge: 'Taxi Antwerpen Direct',
    h1: 'Betrouwbare taxi in Antwerpen dag en nacht',
    line1: 'Snel, betrouwbaar en 24/7 beschikbaar in Antwerpen',
    line2: 'Binnen enkele minuten een taxi nodig? Reserveer direct of bel ons voor een snelle rit.',
  },
  reviews: {
    trustindexId: '',
    items: [
      { name: 'sadık Aktulum', img: 'https://lh3.googleusercontent.com/a-/ALV-UjXJcF1ZaShp_jfG_LpnkSUxXit7hNUQHRQ6o6dm23s46DBBjP8-', time: 1778112000, text: 'Hij is echt een uitstekende chauffeur; deze ervaren chauffeur is misschien wel de beste van België, ik ken niemand die beter is, een echte professionele chauffeur' },
      { name: 'Eva Verbraeken', img: 'https://lh3.googleusercontent.com/a-/ALV-UjVPA3SQ7TwLZVKxN2lHtEVmtId5MQpaYnzeva4VohTNXw1TPxRS', time: 1777680000, text: 'Super vriendelijk en top service!' },
      { name: 'Lorenzo Dilaghi', img: 'https://lh3.googleusercontent.com/a/ACg8ocKqQ8xd3gTZf8P1bSbVFDDBkWhsg67mgO4i-CdoEm9VQFVw', time: 1777680000, text: 'Super Taxi. Consigliatissimo.' },
      { name: 'Sabine Gessler', img: 'https://lh3.googleusercontent.com/a-/ALV-UjUErHPdoANzc14DgujvbYEyCwbltnPxpJGTKDHGlEEY1nMGM3M', time: 1777680000, text: 'Super vlotte rit met Rmamun, en een leuke babbel onderweg.' },
      { name: 'Aron Le Bastard', img: 'https://lh3.googleusercontent.com/a-/ALV-UjU1kKQ20MkrB4vJJAIJFSbj4MPJEh7VUtGNtHIFBnVhs7PHVtRB', time: 1777593600, text: 'Toffe rit gehad met Rmamun! Zeer gezellig👌' },
      { name: 'Yuki Hoshi', img: 'https://lh3.googleusercontent.com/a/ACg8ocJexEk64ie0O0A0KzrmJs3XNpfb60krCVrF5IR0Mbrln4YzGQ', time: 1777593600, text: 'Beste taxichauffeur!! Heel aangenaam persoon & je kan er goed mee lachen ☺️☺️' },
      { name: 'Gilles Van Bouwel', img: 'https://lh3.googleusercontent.com/a-/ALV-UjWZ_N60Zc4eNtBmd2JeYgHcMsZAkF2QCXg1_SsoBVx2E09Eago', time: 1777593600, text: 'Superleuke taxi rit!' },
    ],
  },
  pages: {}, // per pagina: { "/taxi-zaventem": { title, description } }
};

const SERVICES = [
  { id: 'taxi-antwerpen', title: 'Taxi in Antwerpen', img: 'taxi-taxi-antwerpen', alt: 'Zwarte Mercedes taxi in het centrum van Antwerpen',
    text: 'Heeft u snel een taxi nodig in Antwerpen? Wij verzorgen comfortabele ritten binnen de stad en omgeving met snelle service en professionele chauffeurs.' },
  { id: 'luchthavenvervoer', title: 'Luchthavenvervoer', img: 'taxi-luchthavenvervoer', alt: 'Chauffeur laadt bagage in taxi aan de luchthaven',
    text: 'Reis zonder stress naar de luchthaven. Wij bieden betrouwbaar vervoer naar Zaventem, Charleroi, Schiphol, Eindhoven en andere luchthavens.' },
  { id: 'zakelijk-vervoer', title: 'Zakelijk vervoer', img: 'taxi-zakelijk-vervoer', alt: 'Chauffeur opent de deur voor een zakelijke klant',
    text: 'Voor bedrijven en zakelijke klanten bieden wij nette en professionele ritten met focus op comfort, discretie en stiptheid.' },
  { id: 'nachtvervoer', title: 'Nachtvervoer', img: 'taxi-nachtvervoer', alt: 'Taxi in Antwerpen bij nacht',
    text: 'Ook tijdens de avond en nacht kunt u rekenen op onze taxiservice. Veilig en snel vervoer op ieder moment van de dag.' },
  { id: 'hotelservice', title: 'Hotelservice', img: 'taxi-hotelservice', alt: 'Taxi voor de ingang van een hotel in Antwerpen',
    text: 'Wij verzorgen vervoer van en naar hotels in Antwerpen voor toeristen, zakenreizigers en bezoekers.' },
  { id: 'stationvervoer', title: 'Stationvervoer', img: 'taxi-stationvervoer', alt: 'Taxi aan Antwerpen-Centraal station',
    text: 'Snelle ritten naar stations en andere vervoerslocaties zodat u altijd op tijd vertrekt of aankomt.' },
];

const BENEFITS = [
  ['24/7 beschikbaar', 'Dag en nacht staan wij klaar om u snel en veilig naar uw bestemming te brengen.'],
  ['Snelle ophaaltijden', 'Wij zorgen voor een snelle service zodat u nooit lang hoeft te wachten.'],
  ['Vaste en duidelijke prijzen', 'Geen verrassingen achteraf dankzij transparante tarieven vooraf.'],
  ['Professionele chauffeurs', 'Onze ervaren chauffeurs rijden veilig, vriendelijk en professioneel.'],
  ['Comfortabele voertuigen', 'Reis comfortabel in nette en verzorgde taxi’s.'],
  ['Betrouwbare service in Antwerpen', 'Dagelijks vertrouwen klanten op onze betrouwbare taxiservice.'],
];

const STEPS = [
  ['Boek uw taxi', 'Bel ons of reserveer eenvoudig via WhatsApp.'],
  ['Wij bevestigen uw rit', 'U ontvangt snel een bevestiging met duidelijke informatie over uw rit en ophaaltijd.'],
  ['Veilig onderweg', 'Onze professionele chauffeur haalt u op en brengt u veilig naar uw bestemming.'],
];

const FAQS = [
  ['Rijden jullie 24/7?', 'Ja, Taxi Antwerpen Direct is dag en nacht beschikbaar, ook in het weekend en op feestdagen.'],
  ['Kan ik vooraf een taxi reserveren?', 'Ja, u kunt eenvoudig vooraf reserveren via telefoon of WhatsApp. Ideaal voor vroege vluchten of belangrijke afspraken.'],
  ['Doen jullie luchthavenvervoer?', 'Ja, wij verzorgen ritten naar onder andere Brussels Airport (Zaventem), Antwerp Airport, Charleroi, Schiphol en Eindhoven.'],
  ['Wat kost een taxirit?', 'De prijs hangt af van afstand en bestemming. Vraag gerust vooraf een vaste prijsindicatie aan via WhatsApp of telefoon.'],
  ['Kan ik zakelijk vervoer boeken?', 'Ja, wij bieden ook professioneel zakelijk vervoer aan voor bedrijven, afspraken en evenementen.'],
  ['Welke betaalmethodes accepteren jullie?', 'U kunt betalen met contant geld, bankkaart en andere gangbare betaalmethodes.'],
  ['Hoe snel kan ik een taxi verwachten?', 'In veel gevallen kunnen wij binnen korte tijd een taxi sturen in Antwerpen en omgeving.'],
  ['Zijn jullie chauffeurs professioneel?', 'Ja, al onze chauffeurs zijn ervaren, vriendelijk en professioneel opgeleid.'],
];

// Lokale landingspagina's: elk met unieke tekst voor betere vindbaarheid.
const LOCATIONS = [
  {
    slug: 'taxi-antwerpen-centrum', name: 'Antwerpen Centrum', short: 'Antwerpen Centrum',
    title: 'Taxi Antwerpen Centrum 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Antwerpen Centrum nodig? Wij halen u 24/7 op aan de Meir, de Groenplaats, het Eilandje of Antwerpen-Centraal. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Antwerpen Centrum',
    intro: 'Of u nu gaat shoppen op de Meir, uit eten gaat op het Eilandje of een trein moet halen in Antwerpen-Centraal: Taxi Antwerpen Direct staat dag en nacht klaar in het hart van de stad.',
    body: [
      'In het centrum van Antwerpen is parkeren duur en druk. Met een taxi stapt u uit waar u moet zijn, zonder zoeken naar een parkeerplaats. Wij kennen de stad, de lage-emissiezone en de snelste routes, ook tijdens de spits.',
      'Wij rijden onder meer naar en van de Grote Markt, het MAS, het Zuid, de Sportpaleis-buurt, Berchem en Borgerhout. Ook na een avond uit brengen wij u veilig thuis.',
    ],
    points: ['Ophalen aan Antwerpen-Centraal en Berchem station', 'Ritten naar hotels, restaurants en evenementen', 'Ook ’s nachts en in het weekend', 'Vaste prijs vooraf op aanvraag'],
  },
  {
    slug: 'taxi-zaventem', name: 'Zaventem (Brussels Airport)', short: 'Zaventem',
    title: 'Taxi Antwerpen naar Zaventem (Brussels Airport) | 24/7',
    description: 'Taxi van Antwerpen naar Brussels Airport Zaventem of terug. Stipt en 24/7, ook voor vroege vluchten. Vraag een vaste prijs via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Zaventem (Brussels Airport)',
    intro: 'Een vroege vlucht of een late landing? Wij brengen u zonder stress van Antwerpen naar Brussels Airport in Zaventem, en halen u bij terugkomst weer op.',
    body: [
      'De rit van Antwerpen naar Zaventem duurt meestal ongeveer 35 tot 50 minuten, afhankelijk van het verkeer op de Ring en de E19. Wij plannen ruim, zodat u altijd op tijd bent voor het inchecken.',
      'Bij aankomst volgen wij uw vlucht op en wachten wij u op in de aankomsthal. Zo hoeft u na een lange reis niet in de rij te staan voor een taxi of te sleuren met bagage op de trein.',
    ],
    points: ['Ophalen aan huis, hotel of kantoor', 'Vluchtopvolging bij aankomst', 'Ruim plaats voor koffers', 'Vaste prijs vooraf op aanvraag'],
  },
  {
    slug: 'taxi-antwerpen-airport', name: 'Antwerp Airport (Deurne)', short: 'Antwerpen Airport',
    title: 'Taxi Antwerp Airport Deurne | Taxi Antwerpen Direct',
    description: 'Taxi naar of van Antwerp Airport in Deurne. Snel, stipt en comfortabel vervoer vanuit heel Antwerpen en omgeving. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi naar Antwerp Airport (Deurne)',
    intro: 'Antwerp Airport in Deurne ligt dichtbij, maar met bagage is een taxi toch het makkelijkst. Wij brengen u snel naar de terminal en halen u er ook op.',
    body: [
      'Vanuit het centrum van Antwerpen bent u in ongeveer 15 minuten aan Antwerp Airport. Vanuit Boom, Mechelen of de Kempen plannen wij uw rit zo dat u ruim op tijd bent.',
      'Komt u aan in Deurne? Laat ons uw vluchtnummer weten, dan staan wij klaar wanneer u landt, ook bij vertraging.',
    ],
    points: ['Korte ritten vanuit heel Antwerpen', 'Ophalen bij aankomst met vluchtopvolging', 'Ideaal voor zakenreizigers', 'Dag en nacht beschikbaar'],
  },
  {
    slug: 'taxi-mechelen', name: 'Mechelen', short: 'Mechelen',
    title: 'Taxi Mechelen 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Mechelen of van Mechelen naar Antwerpen, Zaventem of Brussel. Comfortabel en betrouwbaar, 24/7. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Mechelen',
    intro: 'Ook in Mechelen kunt u rekenen op Taxi Antwerpen Direct. Wij rijden van en naar Mechelen voor stadsritten, luchthavenvervoer en zakelijke afspraken.',
    body: [
      'Mechelen ligt centraal tussen Antwerpen en Brussel. Een rit naar Antwerpen duurt ongeveer 25 tot 35 minuten, naar Brussels Airport zelfs nog minder.',
      'Wij halen u op aan het station Mechelen, de Grote Markt, het ziekenhuis of gewoon aan uw voordeur.',
    ],
    points: ['Ophalen aan station Mechelen', 'Ritten naar Zaventem en Antwerpen', 'Zakelijk vervoer met factuur', 'Ook ’s nachts beschikbaar'],
  },
  {
    slug: 'taxi-boom', name: 'Boom', short: 'Boom',
    title: 'Taxi Boom 24/7 | Lokale taxi | Taxi Antwerpen Direct',
    description: 'Taxi in Boom en omgeving (Rumst, Niel, Schelle, Hemiksem). Lokale taxi, snel ter plaatse, dag en nacht. Bel +32 484 90 81 95 of reserveer via WhatsApp.',
    h1: 'Taxi in Boom en omgeving',
    intro: 'Taxi Antwerpen Direct heeft zijn basis in Boom. Daardoor zijn wij snel ter plaatse in Boom, Rumst, Niel, Schelle, Hemiksem en Aartselaar.',
    body: [
      'Of het nu gaat om een rit naar het station, naar Antwerpen, naar de luchthaven of naar huis na een feest of festival: wij kennen de regio als geen ander.',
      'Vanuit Boom bent u met de taxi in ongeveer 20 tot 30 minuten in Antwerpen en in ongeveer 30 minuten in Zaventem.',
    ],
    points: ['Lokale taxi, snel ter plaatse', 'Ritten naar Antwerpen, Brussel en luchthavens', 'Vervoer na feesten en evenementen', '24/7 bereikbaar'],
  },
  {
    slug: 'taxi-brussel', name: 'Brussel', short: 'Brussel',
    title: 'Taxi Antwerpen naar Brussel | Taxi Antwerpen Direct',
    description: 'Taxi van Antwerpen naar Brussel of terug. Comfortabel, stipt en discreet vervoer voor privé en zakelijk, 24/7. Vraag een prijs via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Brussel',
    intro: 'Een afspraak in Brussel, een treinverbinding in Brussel-Zuid of een evenement in de hoofdstad? Wij brengen u comfortabel van Antwerpen naar Brussel.',
    body: [
      'De rit van Antwerpen naar Brussel duurt doorgaans ongeveer 45 tot 60 minuten, afhankelijk van het verkeer. Onderweg kunt u rustig werken of ontspannen.',
      'Wij rijden naar de Europese wijk, Brussel-Zuid, Brussel-Centraal, de Heizel en alle andere adressen in het Brussels Gewest.',
    ],
    points: ['Ideaal voor zakelijke afspraken', 'Naar Brussel-Zuid voor Eurostar en TGV', 'Retourrit mogelijk', 'Vaste prijs vooraf op aanvraag'],
  },
  {
    slug: 'taxi-gent', name: 'Gent', short: 'Gent',
    title: 'Taxi Antwerpen naar Gent | Taxi Antwerpen Direct',
    description: 'Taxi van Antwerpen naar Gent of van Gent naar Antwerpen. Comfortabel vervoer over lange afstand, 24/7. Vraag een vaste prijs via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Gent',
    intro: 'Ook voor langere ritten kunt u bij ons terecht. Wij brengen u comfortabel van Antwerpen naar Gent, en weer terug.',
    body: [
      'Een rit van Antwerpen naar Gent duurt ongeveer 50 tot 60 minuten via de E17. Ideaal voor een zakelijke afspraak, een bezoek aan familie of een avond in de Gentse binnenstad.',
      'Wij rijden naar Gent-Sint-Pieters, de Gentse binnenstad, Flanders Expo en elk ander adres in Gent en omgeving.',
    ],
    points: ['Comfortabel over lange afstand', 'Naar Gent-Sint-Pieters en Flanders Expo', 'Retourrit mogelijk', 'Vaste prijs vooraf op aanvraag'],
  },
];

module.exports = { DEFAULT_SETTINGS, SERVICES, BENEFITS, STEPS, FAQS, LOCATIONS };
