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
    reviewCount: '56',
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
  { id: 'taxi-antwerpen', title: 'Taxi in Antwerpen', img: 'taxi-taxi-antwerpen', alt: 'Taxi van Taxi Antwerpen Direct in het centrum van Antwerpen',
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
  ['Wat kost een taxirit?', 'U kiest: rijden op de meter of vooraf een vaste prijs afspreken. Richtprijzen vanaf Antwerpen: Zaventem €95, Brussel-Zuid €115, Charleroi €195, Eindhoven €195, Schiphol €275, Düsseldorf €325, Keulen €365.'],
  ['Kan ik zakelijk vervoer boeken?', 'Ja, wij bieden ook professioneel zakelijk vervoer aan voor bedrijven, afspraken en evenementen.'],
  ['Welke betaalmethodes accepteren jullie?', 'U kunt betalen met cash, Bancontact, bankkaart, Payconiq of instant overschrijving. Bedrijven kunnen op factuur betalen.'],
  ['Hoe snel kan ik een taxi verwachten?', 'U kunt op voorhand reserveren of last minute bellen. Binnen Antwerpen zijn we vaak binnen enkele minuten bij u.'],
  ['Met hoeveel personen en koffers kan ik meerijden?', 'Met maximaal 4 personen. In de koffer passen 3 grote en 3 kleine koffers.'],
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
  {
    slug: 'taxi-schiphol', name: 'Schiphol (Amsterdam)', short: 'Schiphol',
    title: 'Taxi Antwerpen naar Schiphol | Vaste prijs, 24/7',
    description: 'Taxi van Antwerpen naar Schiphol Amsterdam of terug. Comfortabel deur-tot-deur, ook voor vroege vluchten. Vraag een vaste prijs via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Schiphol',
    intro: 'Vliegt u vanaf Amsterdam Schiphol? Wij rijden u comfortabel van Antwerpen naar de vertrekhal, zonder overstappen met bagage op de trein.',
    body: [
      'De rit van Antwerpen naar Schiphol duurt meestal ongeveer 1 uur 45 tot 2 uur 15, afhankelijk van het verkeer rond Rotterdam en Amsterdam. Wij vertrekken ruim op tijd, zodat u ontspannen kunt inchecken.',
      'Bij terugkomst volgen wij uw vlucht op en wachten wij u op in de aankomsthal van Schiphol Plaza. Met meerdere personen of veel bagage is een taxi vaak voordeliger en sneller dan de trein.',
    ],
    points: ['Deur-tot-deur, zonder overstappen', 'Vluchtopvolging bij aankomst', 'Ideaal voor gezinnen en groepen', 'Vaste prijs vooraf op aanvraag'],
    faq: [
      ['Hoe lang duurt een taxirit van Antwerpen naar Schiphol?', 'Reken op ongeveer 1 uur 45 tot 2 uur 15, afhankelijk van het tijdstip en het verkeer. Wij plannen altijd met wat marge.'],
      ['Kan ik vooraf een vaste prijs krijgen voor Schiphol?', 'Ja. Stuur ons via WhatsApp uw ophaaladres, datum en aantal personen, dan krijgt u snel een vaste prijs.'],
      ['Halen jullie mij ook op aan Schiphol?', 'Ja, wij volgen uw vlucht en wachten u op in de aankomsthal, ook bij vertraging.'],
    ],
  },
  {
    slug: 'taxi-charleroi', name: 'Charleroi Airport', short: 'Charleroi',
    title: 'Taxi Antwerpen naar Charleroi Airport | 24/7',
    description: 'Taxi van Antwerpen naar Brussels South Charleroi Airport of terug. Stipt, ook voor vluchten in de vroege ochtend. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Charleroi Airport',
    intro: 'Veel goedkope vluchten vertrekken vroeg in de ochtend vanuit Charleroi. Met het openbaar vervoer is dat vanuit Antwerpen lastig. Wij brengen u er stipt naartoe, op elk uur.',
    body: [
      'Een taxirit van Antwerpen naar Brussels South Charleroi Airport duurt doorgaans ongeveer 1 uur tot 1 uur 30. Voor vluchten rond 6 of 7 uur vertrekken wij midden in de nacht, zodat u op tijd bent.',
      'Ook bij terugkomst in Charleroi staan wij voor u klaar. Geen wachten op een shuttlebus, maar meteen naar huis.',
    ],
    points: ['Ook voor nachtelijke vertrektijden', 'Ophalen bij aankomst met vluchtopvolging', 'Ruim plaats voor koffers', 'Vaste prijs vooraf op aanvraag'],
    faq: [
      ['Hoe lang rijdt een taxi van Antwerpen naar Charleroi Airport?', 'Gemiddeld ongeveer 1 uur tot 1 uur 30, afhankelijk van het verkeer rond Brussel.'],
      ['Rijden jullie ook ’s nachts naar Charleroi?', 'Ja, wij rijden 24/7, dus ook voor vluchten vroeg in de ochtend.'],
      ['Hoe reserveer ik een rit naar Charleroi?', 'Stuur ons via WhatsApp uw adres, vluchttijd en aantal personen, of bel +32 484 90 81 95.'],
    ],
  },
  {
    slug: 'taxi-eindhoven-airport', name: 'Eindhoven Airport', short: 'Eindhoven Airport',
    title: 'Taxi Antwerpen naar Eindhoven Airport | 24/7',
    description: 'Taxi van Antwerpen naar Eindhoven Airport of terug. Comfortabel en stipt deur-tot-deur vervoer. Vraag een vaste prijs via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi van Antwerpen naar Eindhoven Airport',
    intro: 'Eindhoven Airport is voor veel Antwerpenaren een handige luchthaven. Wij brengen u er rechtstreeks naartoe, zonder overstappen.',
    body: [
      'De rit van Antwerpen naar Eindhoven Airport duurt meestal ongeveer 1 uur tot 1 uur 15 via de E34 en de A67. Met de trein en bus bent u vaak een stuk langer onderweg.',
      'Wij halen u ook op bij terugkomst in Eindhoven. Laat ons uw vluchtnummer weten, dan houden wij rekening met vertraging.',
    ],
    points: ['Rechtstreeks, zonder overstappen', 'Vluchtopvolging bij aankomst', 'Ideaal voor vroege vluchten', 'Vaste prijs vooraf op aanvraag'],
    faq: [
      ['Hoe lang duurt de rit van Antwerpen naar Eindhoven Airport?', 'Ongeveer 1 uur tot 1 uur 15, afhankelijk van het verkeer.'],
      ['Kan ik een retourrit naar Eindhoven Airport boeken?', 'Ja, u kunt heen- en terugrit samen reserveren. Wij volgen uw terugvlucht op.'],
      ['Krijg ik vooraf een prijs?', 'Ja, via WhatsApp of telefoon krijgt u vooraf een vaste prijs.'],
    ],
  },
  {
    slug: 'taxi-antwerpen-centraal', name: 'Antwerpen-Centraal station', short: 'Antwerpen-Centraal',
    title: 'Taxi Antwerpen-Centraal station | 24/7 ophalen',
    description: 'Taxi aan Antwerpen-Centraal station nodig? Wij halen u op aan het station en brengen u naar elk adres in Antwerpen of daarbuiten. Bel +32 484 90 81 95 of WhatsApp.',
    h1: 'Taxi aan Antwerpen-Centraal station',
    intro: 'Komt u aan met de trein in Antwerpen-Centraal, of moet u er een trein halen? Wij brengen u snel van en naar het station, dag en nacht.',
    body: [
      'Antwerpen-Centraal is een van de drukste stations van België, met treinen naar Brussel, Nederland en Parijs. Laat ons weten met welke trein u aankomt, dan wachten wij u op aan de uitgang van uw keuze.',
      'Vanuit het station rijden wij u naar uw hotel, kantoor, het ziekenhuis, de haven of naar huis. Ook naar Zaventem, Schiphol of Antwerp Airport kunt u bij ons terecht.',
    ],
    points: ['Ophalen aan de uitgang Koningin Astridplein of Kievitplein', 'Ritten naar hotels en kantoren', 'Doorrit naar luchthavens', 'Ook laat ’s avonds en ’s nachts'],
    faq: [
      ['Waar halen jullie mij op aan Antwerpen-Centraal?', 'Meestal aan de kant van het Koningin Astridplein of het Kievitplein. Wij spreken de exacte plek vooraf met u af via WhatsApp.'],
      ['Kan ik een taxi reserveren voor bij aankomst van mijn trein?', 'Ja, stuur ons uw aankomsttijd en treinnummer, dan staan wij klaar.'],
      ['Rijden jullie ook van Antwerpen-Centraal naar de luchthaven?', 'Ja, naar Brussels Airport, Antwerp Airport, Charleroi, Eindhoven en Schiphol.'],
    ],
  },
  {
    slug: 'taxi-berchem', name: 'Berchem', short: 'Berchem',
    title: 'Taxi Berchem 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Berchem nodig? Wij halen u op aan station Berchem, de Grote Steenweg of thuis en rijden 24/7. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Berchem',
    intro: 'Woont of werkt u in Berchem? Taxi Antwerpen Direct rijdt u snel naar het station, de stad, de luchthaven of naar huis.',
    body: [
      'Berchem ligt vlak bij het centrum van Antwerpen en de Ring. Daardoor zijn wij er snel ter plaatse, ook tijdens de spits. Station Berchem is een belangrijk vertrekpunt voor treinen richting Brussel en Nederland.',
      'Wij rijden onder meer van en naar de Grote Steenweg, het Zurenborg, de Kinepolis-buurt, het ZNA-ziekenhuis en de bedrijven langs de Borsbeeksebrug.',
    ],
    points: ['Ophalen aan station Berchem', 'Ritten naar Zaventem en Antwerp Airport', 'Zakelijk vervoer met factuur', 'Dag en nacht bereikbaar'],
    faq: [
      ['Hoe snel is een taxi in Berchem ter plaatse?', 'Dat hangt af van het tijdstip, maar Berchem ligt dichtbij de Ring, dus meestal zijn wij snel bij u. Reserveren vooraf is altijd het zekerst.'],
      ['Halen jullie op aan station Berchem?', 'Ja, laat ons weten met welke trein u aankomt, dan staan wij klaar.'],
    ],
  },
  {
    slug: 'taxi-deurne', name: 'Deurne', short: 'Deurne',
    title: 'Taxi Deurne 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Deurne en naar Antwerp Airport. Snel ter plaatse, comfortabel en 24/7 beschikbaar. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Deurne',
    intro: 'In Deurne rijden wij dagelijks: naar Antwerp Airport, het Rivierenhof, de Sportpaleis-buurt of het centrum van Antwerpen.',
    body: [
      'Deurne is een van de grootste districten van Antwerpen. Met Antwerp Airport vlakbij brengen wij reizigers snel naar de terminal, en ook na een concert in het Sportpaleis of de Lotto Arena rijden wij u veilig naar huis.',
      'Wij kennen de wijken van Deurne-Noord tot Deurne-Zuid en de snelste wegen naar de Ring en de E313.',
    ],
    points: ['Ritten naar Antwerp Airport', 'Vervoer na concerten in het Sportpaleis', 'Ziekenhuis- en doktersritten', '24/7 beschikbaar'],
    faq: [
      ['Rijden jullie na een concert in het Sportpaleis?', 'Ja. Reserveer vooraf via WhatsApp, dan spreken wij een ophaalplaats af na het concert.'],
      ['Hoe ver is Antwerp Airport vanuit Deurne?', 'Vanuit de meeste adressen in Deurne bent u met de taxi binnen ongeveer 5 tot 10 minuten aan de terminal.'],
    ],
  },
  {
    slug: 'taxi-wilrijk', name: 'Wilrijk', short: 'Wilrijk',
    title: 'Taxi Wilrijk 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Wilrijk: naar het UZA, de campus, het centrum of de luchthaven. Snel, stipt en 24/7. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Wilrijk',
    intro: 'Taxi Antwerpen Direct rijdt in heel Wilrijk: naar het UZA in Edegem, de universiteitscampus, de Bist of het centrum van Antwerpen.',
    body: [
      'Vanuit onze basis in Boom zijn wij snel in Wilrijk via de A12. Ideaal voor een rit naar het ziekenhuis, een afspraak in de stad of een vroege vlucht vanuit Zaventem.',
      'Studenten en bezoekers van de campus Drie Eiken en Middelheim brengen wij comfortabel naar het station of hun verblijf.',
    ],
    points: ['Ritten naar het UZA en GZA-ziekenhuizen', 'Snel ter plaatse via de A12', 'Luchthavenvervoer vanuit Wilrijk', 'Dag en nacht beschikbaar'],
    faq: [
      ['Rijden jullie naar het UZA vanuit Wilrijk?', 'Ja, wij rijden dagelijks naar het UZA en andere ziekenhuizen in de buurt, ook voor terugritten.'],
      ['Kan ik vanuit Wilrijk een taxi naar Zaventem reserveren?', 'Ja, stuur ons uw adres en vluchttijd via WhatsApp voor een vaste prijs.'],
    ],
  },
  {
    slug: 'taxi-hoboken', name: 'Hoboken', short: 'Hoboken',
    title: 'Taxi Hoboken 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Hoboken (Antwerpen) nodig? Snel ter plaatse vanuit Boom, voor ritten naar de stad, het station of de luchthaven. Bel +32 484 90 81 95 of WhatsApp.',
    h1: 'Taxi in Hoboken',
    intro: 'Hoboken ligt op een steenworp van onze basis in Boom. Daardoor zijn wij snel bij u voor een rit in Hoboken of daarbuiten.',
    body: [
      'Wij rijden van Hoboken naar het centrum van Antwerpen, Antwerpen-Zuid, Kiel, het station Hoboken-Polder en natuurlijk naar alle luchthavens.',
      'Ook voor een rit naar het ziekenhuis, een feest of een vroege afspraak kunt u op ons rekenen, 24 uur per dag.',
    ],
    points: ['Snel ter plaatse vanuit Boom', 'Ritten naar het centrum en Antwerpen-Zuid', 'Luchthavenvervoer', '24/7 bereikbaar'],
    faq: [
      ['Is een taxi in Hoboken snel beschikbaar?', 'Ja, omdat wij vanuit Boom vertrekken, zijn wij meestal snel in Hoboken. Vooraf reserveren blijft het zekerst.'],
      ['Rijden jullie ook ’s nachts in Hoboken?', 'Ja, wij zijn 24/7 bereikbaar via telefoon en WhatsApp.'],
    ],
  },
  {
    slug: 'taxi-mortsel-edegem', name: 'Mortsel en Edegem', short: 'Mortsel & Edegem',
    title: 'Taxi Mortsel en Edegem 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Mortsel of Edegem: naar het UZA, het station, Antwerpen of de luchthaven. Comfortabel en 24/7. Reserveer via WhatsApp of bel +32 484 90 81 95.',
    h1: 'Taxi in Mortsel en Edegem',
    intro: 'In Mortsel en Edegem brengen wij u naar het UZA, station Mortsel, het centrum van Antwerpen of de luchthaven.',
    body: [
      'Edegem is bekend van het UZA, het Universitair Ziekenhuis Antwerpen. Wij rijden patiënten en bezoekers rustig en op tijd naar hun afspraak, en halen hen ook weer op.',
      'Vanuit Mortsel bent u met de taxi snel in Antwerpen of aan Antwerp Airport. Ook voor ritten naar Zaventem, Charleroi of Schiphol kunt u bij ons terecht.',
    ],
    points: ['Ritten van en naar het UZA', 'Ophalen aan station Mortsel', 'Luchthavenvervoer', 'Vaste prijs vooraf op aanvraag'],
    faq: [
      ['Kunnen jullie mij na een ziekenhuisafspraak in het UZA ophalen?', 'Ja, laat ons het tijdstip weten of bel ons wanneer u klaar bent.'],
      ['Rijden jullie van Mortsel naar Zaventem?', 'Ja, wij rijden 24/7 naar Brussels Airport en andere luchthavens.'],
    ],
  },
  {
    slug: 'taxi-kontich', name: 'Kontich', short: 'Kontich',
    title: 'Taxi Kontich 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Kontich en Waarloos: naar Antwerpen, Mechelen, het station of de luchthaven. Snel ter plaatse, 24/7. Bel +32 484 90 81 95 of reserveer via WhatsApp.',
    h1: 'Taxi in Kontich',
    intro: 'Kontich ligt tussen Antwerpen en Mechelen, vlak bij onze basis in Boom. Wij zijn er snel voor ritten in de buurt en lange afstanden.',
    body: [
      'Wij rijden vanuit Kontich en Waarloos naar Antwerpen, Mechelen, het station Kontich-Lint en alle luchthavens. Ook bedrijven in de industriezones rond de E19 kunnen op ons rekenen voor zakelijk vervoer.',
      'Na een feest, een etentje of een late trein brengen wij u veilig thuis.',
    ],
    points: ['Snel ter plaatse vanuit Boom', 'Zakelijk vervoer met factuur', 'Luchthavenvervoer', '24/7 beschikbaar'],
    faq: [
      ['Rijden jullie van Kontich naar Zaventem?', 'Ja, via de E19 bent u meestal in ongeveer 30 tot 40 minuten aan Brussels Airport.'],
      ['Kunnen bedrijven in Kontich een factuur krijgen?', 'Ja, voor zakelijke ritten maken wij een factuur op.'],
    ],
  },
  {
    slug: 'taxi-schoten-brasschaat', name: 'Schoten en Brasschaat', short: 'Schoten & Brasschaat',
    title: 'Taxi Schoten en Brasschaat 24/7 | Taxi Antwerpen Direct',
    description: 'Taxi in Schoten of Brasschaat naar Antwerpen, het station, Antwerp Airport, Zaventem of Schiphol. Comfortabel en 24/7. Bel +32 484 90 81 95 of WhatsApp.',
    h1: 'Taxi in Schoten en Brasschaat',
    intro: 'Ook in de noordrand van Antwerpen rijden wij: in Schoten, Brasschaat en omgeving voor ritten naar de stad en de luchthavens.',
    body: [
      'Vanuit Schoten en Brasschaat is Schiphol of Eindhoven Airport soms een interessante keuze. Wij rijden u er rechtstreeks naartoe, net als naar Antwerp Airport en Brussels Airport.',
      'Wij brengen u ook naar Antwerpen-Centraal, het centrum of een afspraak in de haven.',
    ],
    points: ['Ritten naar Antwerpen-Centraal', 'Naar Schiphol, Eindhoven en Zaventem', 'Zakelijk vervoer', 'Dag en nacht beschikbaar'],
    faq: [
      ['Rijden jullie van Brasschaat naar Schiphol?', 'Ja, wij rijden rechtstreeks naar Schiphol. Vraag via WhatsApp een vaste prijs.'],
      ['Kan ik een taxi in Schoten vooraf reserveren?', 'Ja, stuur ons uw adres, datum en tijdstip via WhatsApp of bel ons.'],
    ],
  },
];

// Aparte pagina's per dienst (zelfde opmaak als de werkgebied-pagina's)
const SERVICE_PAGES = [
  {
    slug: 'luchthavenvervoer', serviceId: 'luchthavenvervoer', name: 'Antwerpen', short: 'Luchthavenvervoer',
    badge: 'Luchthavenvervoer · 24/7', crumb: 'Luchthavenvervoer', why: 'Luchthavenvervoer zonder stress', cta: 'Een rit naar de luchthaven nodig?', servicesTitle: 'Onze andere diensten',
    title: 'Luchthavenvervoer Antwerpen | Zaventem, Schiphol, Charleroi',
    description: 'Luchthavenvervoer vanuit Antwerpen naar Zaventem, Antwerp Airport, Charleroi, Eindhoven en Schiphol. 24/7, vaste prijs vooraf. Bel +32 484 90 81 95 of WhatsApp.',
    h1: 'Luchthavenvervoer vanuit Antwerpen',
    intro: 'Van uw voordeur tot aan de vertrekhal, en bij terugkomst weer naar huis. Wij rijden 24/7 naar alle luchthavens in België en Nederland.',
    body: [
      'Wij rijden dagelijks naar Brussels Airport (Zaventem), Antwerp Airport (Deurne), Brussels South Charleroi Airport, Eindhoven Airport, Rotterdam The Hague Airport en Amsterdam Schiphol. Vroege vluchten zijn geen probleem: wij rijden dag en nacht.',
      'Bij aankomst volgen wij uw vlucht op. Hebt u vertraging, dan passen wij ons aan. U hoeft niet te zoeken naar een taxi of te sleuren met koffers op de trein.',
    ],
    points: ['Brussels Airport, Antwerp Airport, Charleroi, Eindhoven en Schiphol', 'Vluchtopvolging bij aankomst', 'Ruim plaats voor bagage', 'Vaste prijs vooraf op aanvraag'],
    faq: [
      ['Naar welke luchthavens rijden jullie?', 'Naar Brussels Airport (Zaventem), Antwerp Airport, Charleroi, Eindhoven, Rotterdam en Schiphol, en op aanvraag naar andere luchthavens.'],
      ['Hoe ver op voorhand moet ik een luchthavenrit reserveren?', 'Liefst een dag op voorhand, zeker voor vroege vluchten. Op korte termijn kan vaak ook: stuur ons een WhatsApp-bericht.'],
      ['Wat als mijn vlucht vertraging heeft?', 'Wij volgen uw vlucht op en passen het ophaaltijdstip aan.'],
    ],
  },
  {
    slug: 'zakelijk-vervoer', serviceId: 'zakelijk-vervoer', name: 'Antwerpen', short: 'Zakelijk vervoer',
    badge: 'Zakelijk vervoer · 24/7', crumb: 'Zakelijk vervoer', why: 'Zakelijk vervoer waarop u kunt rekenen', cta: 'Zakelijk vervoer nodig?', servicesTitle: 'Onze andere diensten',
    title: 'Zakelijk taxivervoer Antwerpen | Taxi Antwerpen Direct',
    description: 'Zakelijk taxivervoer in Antwerpen: stipt, discreet en met factuur. Voor medewerkers, klanten en gasten, naar afspraken, stations en luchthavens. Bel +32 484 90 81 95.',
    h1: 'Zakelijk taxivervoer in Antwerpen',
    intro: 'Voor bedrijven die op tijd willen zijn. Wij vervoeren uw medewerkers, klanten en gasten stipt en discreet, met een factuur achteraf.',
    body: [
      'Of het nu gaat om een klant die u wilt laten ophalen aan Antwerpen-Centraal, een medewerker die naar Zaventem moet of een groep gasten na een event: wij regelen het vervoer, zodat u zich kunt focussen op uw zaak.',
      'Wij rijden in een verzorgde wagen, kennen de haven, de kantoorzones en de bedrijventerreinen rond Antwerpen, en werken met duidelijke afspraken en vaste prijzen.',
    ],
    points: ['Factuur voor elke rit', 'Stipt en discreet', 'Ophalen aan kantoor, station of luchthaven', 'Vaste afspraken voor terugkerende ritten'],
    faq: [
      ['Krijgen bedrijven een factuur?', 'Ja, voor elke zakelijke rit maken wij een factuur op met de nodige gegevens.'],
      ['Kunnen wij vaste ritten afspreken?', 'Ja, voor terugkerende ritten maken wij graag vaste afspraken en prijzen.'],
      ['Rijden jullie ook voor gasten van ons bedrijf?', 'Ja, wij halen uw klanten en gasten op en brengen hen naar uw kantoor, hotel of event.'],
    ],
  },
  {
    slug: 'nachttaxi-antwerpen', serviceId: 'nachtvervoer', name: 'Antwerpen', short: 'Nachttaxi',
    badge: 'Nachttaxi · 24/7', crumb: 'Nachttaxi Antwerpen', why: 'Veilig naar huis, ook ’s nachts', cta: 'Nu een nachttaxi nodig?', servicesTitle: 'Onze andere diensten',
    title: 'Nachttaxi Antwerpen 24/7 | Taxi Antwerpen Direct',
    description: 'Nachttaxi in Antwerpen nodig? Wij rijden ook ’s nachts en in het weekend: na een feest, concert of late trein veilig naar huis. Bel +32 484 90 81 95 of WhatsApp.',
    h1: 'Nachttaxi in Antwerpen',
    intro: 'Na een avond uit, een concert of een late trein: Taxi Antwerpen Direct brengt u ook midden in de nacht veilig thuis.',
    body: [
      '’s Nachts rijdt er weinig openbaar vervoer. Wij rijden 24 uur per dag, 7 dagen per week, in Antwerpen en de hele regio. Bel ons of stuur een WhatsApp-bericht, ook om 3 uur ’s nachts.',
      'Wij halen u op aan cafés, restaurants, clubs, het Sportpaleis, de Lotto Arena, het station of het ziekenhuis, en brengen u tot aan uw voordeur.',
    ],
    points: ['24/7 bereikbaar, ook in het weekend', 'Na feesten, concerten en events', 'Tot aan uw voordeur', 'Ook voor ritten buiten Antwerpen'],
    faq: [
      ['Rijden jullie echt de hele nacht?', 'Ja, wij zijn 24/7 bereikbaar via telefoon en WhatsApp.'],
      ['Kan ik vooraf een nachttaxi reserveren?', 'Ja, en dat raden wij aan bij grote events. Stuur ons het ophaaladres en het tijdstip.'],
    ],
  },
];

// Overzicht van het werkgebied (voor de pagina /werkgebied)
const REGIONS = [
  ['Antwerpen-stad', ['Antwerpen Centrum', 'Antwerpen-Zuid', 'Eilandje', 'Berchem', 'Borgerhout', 'Deurne', 'Ekeren', 'Hoboken', 'Merksem', 'Wilrijk', 'Kiel', 'Linkeroever', 'Berendrecht', 'Zandvliet', 'Lillo', 'Zwijndrecht', 'Borsbeek']],
  ['Rupelstreek', ['Boom', 'Niel', 'Schelle', 'Hemiksem', 'Rumst', 'Terhagen', 'Reet', 'Aartselaar', 'Willebroek', 'Puurs-Sint-Amands', 'Bornem']],
  ['Zuidrand', ['Kontich', 'Waarloos', 'Edegem', 'Mortsel', 'Hove', 'Lint', 'Boechout', 'Vremde', 'Wommelgem', 'Ranst', 'Duffel', 'Lier']],
  ['Noordrand en Kempen', ['Schoten', 'Brasschaat', 'Kapellen', 'Stabroek', 'Schilde', '’s-Gravenwezel', 'Zoersel', 'Malle', 'Brecht', 'Wuustwezel', 'Kalmthout', 'Essen', 'Zandhoven', 'Herentals', 'Turnhout']],
  ['Mechelen en omgeving', ['Mechelen', 'Sint-Katelijne-Waver', 'Bonheiden', 'Putte', 'Heist-op-den-Berg', 'Nijlen', 'Berlaar', 'Zemst', 'Vilvoorde']],
  ['Waasland en verder', ['Beveren', 'Kruibeke', 'Temse', 'Sint-Niklaas', 'Gent', 'Brussel', 'Leuven', 'Hasselt']],
  ['Luchthavens en stations', ['Brussels Airport (Zaventem)', 'Antwerp Airport (Deurne)', 'Charleroi Airport', 'Eindhoven Airport', 'Rotterdam The Hague Airport', 'Amsterdam Schiphol', 'Antwerpen-Centraal', 'Antwerpen-Berchem', 'Brussel-Zuid', 'Mechelen station']],
];

module.exports = { DEFAULT_SETTINGS, SERVICES, BENEFITS, STEPS, FAQS, LOCATIONS, SERVICE_PAGES, REGIONS };
