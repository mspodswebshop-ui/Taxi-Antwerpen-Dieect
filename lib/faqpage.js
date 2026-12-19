'use strict';
// Centrale pagina met veelgestelde vragen (AEO). Alleen bevestigde feiten (zie lib/blog.js).
// Waar iets niet bevestigd is (annuleren, huisdieren, toeslagen), belooft het antwoord niets.
const { PRICES, CAR } = require('./blog');

const p = (slug) => PRICES.find((x) => x.slug === slug).eur;

const FAQ_GROUPS = [
  ['Algemeen', [
    ['Hoe boek ik een taxi in Antwerpen?', 'Stuur een WhatsApp-bericht, bel of mail Taxi Antwerpen Direct. Geef uw ophaaladres, bestemming, datum, uur en het aantal personen door. U krijgt een bevestiging via WhatsApp, e-mail of telefoon.', '/blog/taxi-reserveren-antwerpen'],
    ['Kan ik direct een taxi bestellen?', 'Ja. U kunt last minute bellen. Binnen Antwerpen zijn we vaak binnen enkele minuten bij u.'],
    ['Kan ik een taxi vooraf reserveren?', 'Ja. U kunt dagen op voorhand reserveren. Voor vroege luchthavenritten raden we dat aan.'],
    ['Is er ook een taxi in de nacht?', 'Ja. Taxi Antwerpen Direct is 24/7 bereikbaar, ook voor nachtritten en vroege vluchten.', '/nachttaxi-antwerpen'],
    ['Hoe weet ik dat mijn taxi geboekt is?', 'U krijgt een bevestiging via WhatsApp, e-mail of telefoon, met het tijdstip en het ophaaladres.'],
    ['Hoe herken ik mijn taxi?', `Bij korte ritten sturen we meestal onze live locatie en nummerplaat via WhatsApp. Onze wagen is een ${CAR}.`, '/blog/hoe-herken-ik-mijn-taxi'],
    ['Wat als de taxi later is door file?', 'Dan laten we het u altijd weten met een WhatsApp-bericht of via de live locatie.'],
  ]],
  ['Prijzen en betalen', [
    ['Wat kost een taxi in Antwerpen?', 'U kiest: rijden op de meter of vooraf een vaste prijs afspreken. Voor langere ritten gelden richtprijzen vanaf Antwerpen, bijvoorbeeld Zaventem €' + p('taxi-zaventem') + ' en Schiphol €' + p('taxi-schiphol') + '.', '/blog/wat-kost-een-taxi-in-antwerpen'],
    ['Wat kost een taxi van Antwerpen naar Zaventem?', `€${p('taxi-zaventem')} (richtprijs). Vraag vooraf uw vaste prijs via WhatsApp of telefoon.`, '/taxi-zaventem'],
    ['Wat kost een taxi van Antwerpen naar Charleroi Airport?', `€${p('taxi-charleroi')} (richtprijs).`, '/taxi-charleroi'],
    ['Wat kost een taxi van Antwerpen naar Schiphol?', `€${p('taxi-schiphol')} (richtprijs).`, '/taxi-schiphol'],
    ['Wat kost een taxi van Antwerpen naar Düsseldorf?', `€${p('blog/taxi-antwerpen-dusseldorf-keulen')} (richtprijs). Naar Keulen is dat €365.`, '/blog/taxi-antwerpen-dusseldorf-keulen'],
    ['Kan ik met Bancontact of Payconiq betalen?', 'Ja. U betaalt cash, met Bancontact, met een bankkaart, met Payconiq of via een instant overschrijving.', '/blog/betalen-in-de-taxi'],
    ['Kan ik een factuur krijgen?', 'Ja, bedrijven kunnen op factuur betalen. Geef de bedrijfsgegevens door bij het reserveren.', '/zakelijk-vervoer'],
    ['Kan ik mijn rit wijzigen of annuleren?', 'Laat het ons zo snel mogelijk weten via WhatsApp of telefoon, dan bekijken we het samen.'],
  ]],
  ['Luchthaven', [
    ['Kan ik een taxi boeken voor een vroege vlucht?', 'Ja, we rijden 24/7. Geef uw vluchttijd en gewenste ophaaltijd door bij het reserveren.', '/luchthavenvervoer'],
    ['Wat als mijn vlucht vertraging heeft?', 'Geef uw vluchtnummer door. Wij volgen uw vlucht online en passen ons aan uw echte landingstijd aan.', '/blog/ophalen-luchthaven-vertraagde-vlucht'],
    ['Waar ontmoet ik de chauffeur op de luchthaven?', 'We spreken af aan de Kiss & Ride van de luchthaven.', '/blog/ophalen-luchthaven-vertraagde-vlucht'],
    ['Naar welke luchthavens rijden jullie?', 'Onder andere Brussels Airport (Zaventem), Antwerp Airport (Deurne), Charleroi, Eindhoven, Schiphol en Düsseldorf.', '/luchthavenvervoer'],
  ]],
  ['Bagage, kinderen en rolstoel', [
    ['Hoeveel koffers kan ik meenemen?', '3 grote koffers en 3 kleine koffers. Heeft u extra grote bagage, zoals een fietskoffer of golftas? Laat het vooraf weten.', '/blog/hoeveel-bagage-past-in-de-taxi'],
    ['Met hoeveel personen kan ik meerijden?', 'Met maximaal 4 personen, kinderen inbegrepen.'],
    ['Hebben jullie een kinderzitje?', 'We hebben een zitverhoger in de wagen. Voor een baby- of peuterzitje neemt u best uw eigen zitje mee.', '/blog/taxi-met-kinderen'],
    ['Kan een rolstoel mee in de taxi?', 'Ja, een opvouwbare rolstoel gaat mee in de koffer. Laat het weten bij het reserveren.', '/blog/taxi-met-rolstoel'],
    ['Kan ik in mijn rolstoel blijven zitten tijdens de rit?', `Nee. Onze ${CAR} is geen aangepaste rolstoeltaxi. U neemt plaats op een gewone zetel en de rolstoel gaat in de koffer.`, '/blog/taxi-met-rolstoel'],
    ['Mag mijn huisdier mee?', 'Laat bij het reserveren weten welk dier u wilt meenemen, dan spreken we af wat mogelijk is.'],
    ['Ik ben iets vergeten in de taxi, wat nu?', 'Neem contact op via WhatsApp of telefoon. Wij brengen het voorwerp terug naar u.', '/blog/iets-vergeten-in-de-taxi'],
  ]],
  ['Lokaal en zakelijk', [
    ['Rijden jullie ook in Boom, Niel en Rumst?', 'Ja. Onze basis is in Boom en we rijden in heel de Rupelstreek en de regio Antwerpen.', '/taxi-boom'],
    ['Kan ik een taxi naar Antwerpen-Centraal boeken?', 'Ja. Geef uw ophaaladres en het uur van uw trein door.', '/taxi-antwerpen-centraal'],
    ['Kan ik een taxi naar een hotel of evenement boeken?', 'Ja. Geef het adres, het tijdstip en het aantal personen door. Voor de terugrit spreekt u best meteen een uur af.'],
    ['Kan ik een heen- en terugrit boeken?', 'Ja. Geef beide ritten door met hun eigen tijdstip en adres.'],
    ['Kan ik een taxi naar het ziekenhuis nemen?', 'Ja, voor gewoon vervoer naar een afspraak in het ziekenhuis. Bij een noodgeval belt u altijd 112.'],
    ['Kan een bedrijf een taxi reserveren?', 'Ja. We rijden voor bedrijven en maken een factuur op naam van uw bedrijf.', '/zakelijk-vervoer'],
  ]],
];

module.exports = { FAQ_GROUPS };
