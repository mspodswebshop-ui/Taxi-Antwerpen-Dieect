'use strict';
// AI-assistent in het beheer. Praat met Claude via de officiële Anthropic SDK
// en houdt een harde maandlimiet bij (standaard 2 per maand).
const Anthropic = require('@anthropic-ai/sdk');
const { SERVICES, LOCATIONS, SERVICE_PAGES } = require('./content');
const { POSTS, PRICES: TAXI_PRICES, CAR } = require('./blog');

const MODEL = process.env.AI_MODEL || 'claude-opus-5-5';
// Limiet in euro; intern rekenen we in dollar en tellen 1 dollar als 1 euro,
// zodat het echte bedrag altijd iets onder de limiet blijft.
const BUDGET_EUR = Number(process.env.AI_BUDGET_EUR || 2);
const MAX_OUTPUT = 2500;
const LEADS_OUTPUT = 3500;
const LEADS_SEARCHES = 3;
const SEARCH_USD = 0.01; // web search: 10 dollar per 1000 zoekopdrachten

// Prijs per miljoen tokens in dollar: [input, output, cache lezen, cache schrijven]
const PRICES = {
  'claude-opus-5-5': [4, 20, 0.2, 5],
  'claude-sonnet-5-5': [2, 10, 0.1, 2.5],
  'claude-haiku-5-5': [0.1, 0.5, 0.01, 0.125],
};
// Als Claude een vraag weigert en een ander model het overneemt, kan dat duurder
// zijn. Dan rekenen we voor de zekerheid met dit hogere tarief.
const FALLBACK_PRICE = [5, 25, 0.5, 6.25];

const enabled = () => !!process.env.ANTHROPIC_API_KEY;
let client = null;
const getClient = () => (client ||= new Anthropic());

const MICRO = 1e6; // kosten worden opgeslagen in micro-dollar (hele getallen)

function costMicro(usage, price) {
  const [pin, pout, pread, pwrite] = price;
  const usd = ((usage.input_tokens || 0) * pin + (usage.output_tokens || 0) * pout
    + (usage.cache_read_input_tokens || 0) * pread + (usage.cache_creation_input_tokens || 0) * pwrite) / 1e6;
  return Math.ceil(usd * MICRO);
}

function monthStart(today) { return today.slice(0, 8) + '01'; }

async function spentThisMonth(store, today) {
  const rows = await store.rows(monthStart(today));
  let micro = 0, chats = 0;
  for (const r of rows) {
    if (r.metric !== 'ai') continue;
    if (r.key === 'cost') micro += Number(r.count);
    if (r.key === 'chats') chats += Number(r.count);
  }
  return { eur: micro / MICRO, chats };
}

function budgetInfo(spent) {
  return { enabled: enabled(), model: MODEL, budgetEur: BUDGET_EUR, spentEur: Math.round(spent.eur * 100) / 100, chats: spent.chats };
}

// Vaste uitleg over het bedrijf (bovenaan, zodat de cache het kan hergebruiken)
function staticPrompt(settings, siteUrl) {
  const b = settings.business;
  const pages = [...SERVICE_PAGES, ...LOCATIONS].map((p) => `- ${p.crumb || 'Taxi ' + p.short}: ${siteUrl}/${p.slug}`).join('\n');
  return `Je bent de persoonlijke assistent van de eigenaar van ${b.name}, een taxibedrijf in Antwerpen en omgeving. Je helpt hem in zijn beheerpaneel met marketing, teksten en uitleg over zijn website.

Over het bedrijf:
- Naam: ${b.name}
- Telefoon en WhatsApp: ${b.phoneDisplay}
- E-mail: ${b.email}
- Adres: ${b.street}, ${b.postalCode} ${b.city}
- Website: ${siteUrl}
- 24/7 bereikbaar. Basis in Boom, rijdt in heel de regio Antwerpen, naar alle luchthavens (Zaventem, Antwerp Airport, Charleroi, Eindhoven, Schiphol) en lange afstanden.
- Google-profiel: ${b.reviewCount} reviews${b.rating ? `, score ${b.rating}` : ''}${b.googleReviewsUrl ? ` (${b.googleReviewsUrl})` : ''}
- Diensten: ${SERVICES.map((s) => s.title).join(', ')}
- Wagen: ${CAR}, maximaal 4 passagiers, 3 grote en 3 kleine koffers. Zitverhoger aanwezig, opvouwbare rolstoel kan mee.
- Prijs: op de meter of vooraf een vaste prijs. Richtprijzen vanaf Antwerpen: ${TAXI_PRICES.map((p) => `${p.to} €${p.eur}`).join(', ')}.
- Betalen: cash, Bancontact, bankkaart, Payconiq, instant overschrijving; bedrijven op factuur.
- Werkwijze: reserveren op voorhand of last minute (binnen Antwerpen vaak binnen enkele minuten), bevestiging via WhatsApp/mail/telefoon, live locatie en nummerplaat via WhatsApp, vluchten worden online gevolgd, ophalen aan de Kiss & Ride, vergeten voorwerpen worden teruggebracht.

Pagina's op de website:
${pages}
- Blog: ${siteUrl}/blog
${POSTS.map((p) => `- Blog: ${p.h1}: ${siteUrl}/blog/${p.slug}`).join('\n')}

Waarmee je helpt:
- Berichten voor het Google-bedrijfsprofiel, Facebook en Instagram
- Antwoorden op Google-reviews (ook op negatieve, altijd beleefd en professioneel)
- WhatsApp-berichten voor klanten, bijvoorbeeld om een review te vragen
- Uitleg over de bezoekerscijfers en tips om meer klanten te krijgen
- SEO-advies en teksten voor de website

Hoe je antwoordt:
- In het Nederlands zoals in Vlaanderen gesproken, tenzij hij om een andere taal vraagt.
- De eigenaar is geen techneut: gebruik eenvoudige woorden, korte zinnen en concrete stappen.
- Hou het kort. Teksten die hij kan kopiëren zet je apart, zonder uitleg ertussen.
- Wees eerlijk. Verzin geen prijzen, reviews, cijfers of beloftes die je niet kent. Vraag ernaar als je iets niet weet.
- Raad nooit trucs aan die Google als spam ziet: verborgen tekst, lijsten met zoekwoorden, nepreviews of gekochte links.
- Je kunt zelf niets op de website veranderen. Als hij iets wil aanpassen, leg je uit waar dat kan in het beheerpaneel (tabbladen Teller, SEO, Bedrijf, Reviews, Pagina's).
- Vraag nooit om wachtwoorden of betaalgegevens.`;
}

// Actuele cijfers (veranderen vaak, dus na het vaste deel)
function statsPrompt(stats, today) {
  const top = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k} (${v})`).join(', ') || 'nog geen gegevens';
  return `Cijfers van de website op ${today}:
- Bezoekers vandaag ${stats.today.v}, laatste 7 dagen ${stats.d7.v}, laatste 30 dagen ${stats.d30.v}
- Paginaweergaven laatste 30 dagen: ${stats.d30.pv}
- Klikken op WhatsApp laatste 30 dagen: ${stats.d30.wa}, op bellen: ${stats.d30.tel}
- Meest bekeken pagina's (30 d): ${top(stats.pages)}
- Waar bezoekers vandaan komen (30 d): ${top(stats.refs)}
- Apparaten (30 d): ${top(stats.devices)}`;
}

function cleanHistory(messages) {
  if (!Array.isArray(messages)) return [];
  const out = [];
  for (const m of messages.slice(-12)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
    const text = String(m.content || '').slice(0, 4000).trim();
    if (!text) continue;
    if (out.length && out[out.length - 1].role === m.role) out[out.length - 1].content += '\n\n' + text;
    else out.push({ role: m.role, content: text });
  }
  while (out.length && out[0].role !== 'user') out.shift();
  return out.length && out[out.length - 1].role === 'user' ? out : [];
}

const LEADS_PROMPT = `Je zoekt nu nieuwe zakelijke klanten voor het taxibedrijf. Gebruik de zoekfunctie om echte bedrijven en organisaties te vinden in de regio Antwerpen, Boom en Mechelen die regelmatig taxivervoer nodig hebben, bijvoorbeeld hotels, bedrijven met buitenlandse bezoekers, evenementen- en trouwzalen, reisbureaus, woonzorgcentra, ziekenhuizen, scholen en sportclubs. Volg wat de eigenaar vraagt.

Geef je antwoord zo:
1. Een lijst van maximaal 8 bedrijven. Per bedrijf: naam, gemeente, waarom zij een taxi nodig hebben (1 zin), hun website, en het algemene telefoonnummer of algemene e-mailadres (zoals info@) als dat op hun eigen website staat.
2. Eén korte, persoonlijke voorstelmail (maximaal 120 woorden) die de eigenaar zelf kan sturen. Met: wie hij is, wat hij aanbiedt (24/7, luchthavens, factuur voor bedrijven), zijn telefoonnummer en website, en een slotzin dat ze kunnen laten weten als ze geen berichten meer willen.

Regels:
- Alleen bedrijven en organisaties, nooit privépersonen. Geef geen namen, gsm-nummers of persoonlijke e-mailadressen van medewerkers.
- Verzin niets: noem alleen bedrijven en gegevens die je echt gevonden hebt. Schrijf "niet gevonden" als een gegeven ontbreekt.
- Jij stuurt zelf niets. De eigenaar beslist wie hij contacteert.`;

async function chat({ store, today, settings, stats, siteUrl, messages, mode }) {
  const leads = mode === 'leads';
  const spent = await spentThisMonth(store, today);
  if (!enabled()) return { error: 'De AI-assistent is nog niet aangezet: er is geen API-sleutel ingesteld.', ...budgetInfo(spent) };
  let history = cleanHistory(messages);
  if (leads) history = history.slice(-1); // klanten zoeken: alleen de laatste vraag, zodat de kosten voorspelbaar blijven
  if (!history.length) return { error: 'Typ eerst een vraag.', ...budgetInfo(spent) };

  const system = [
    { type: 'text', text: staticPrompt(settings, siteUrl), cache_control: { type: 'ephemeral' } },
    { type: 'text', text: statsPrompt(stats, today) },
  ];
  if (leads) system.push({ type: 'text', text: LEADS_PROMPT });
  const maxOut = leads ? LEADS_OUTPUT : MAX_OUTPUT;
  // Slechtste geval vooraf schatten (ongeveer 3 tekens per token), zodat de limiet nooit overschreden wordt.
  const price = PRICES[MODEL] || FALLBACK_PRICE;
  const chars = system.reduce((n, s) => n + s.text.length, 0) + history.reduce((n, m) => n + m.content.length, 0);
  // Bij klanten zoeken komen de zoekresultaten erbij: reken met 60.000 extra tokens en het maximum aantal zoekopdrachten.
  const worst = costMicro({ input_tokens: Math.ceil(chars / 3) + (leads ? 60000 : 0), output_tokens: maxOut }, FALLBACK_PRICE.map((p, i) => Math.max(p, price[i])))
    + (leads ? Math.ceil(LEADS_SEARCHES * SEARCH_USD * MICRO) : 0);
  if (spent.eur * MICRO + worst > BUDGET_EUR * MICRO) {
    return { error: `De maandlimiet van €${BUDGET_EUR.toFixed(2).replace('.', ',')} is bereikt. Volgende maand kan je weer verder.`, ...budgetInfo(spent) };
  }

  let response;
  let micro = 0;
  const turns = history.map((m) => ({ role: m.role, content: m.content }));
  const tools = leads ? [{ type: 'web_search_20260318', name: 'web_search', max_uses: LEADS_SEARCHES,
    user_location: { type: 'approximate', city: 'Antwerpen', region: 'Antwerpen', country: 'BE', timezone: 'Europe/Brussels' } }] : undefined;
  const texts = [];
  try {
    let container;
    // Bij zoeken kan de server de beurt pauzeren (pause_turn); dan sturen we het antwoord terug om verder te gaan.
    for (let round = 0; round < 3; round++) {
      response = await getClient().beta.messages.create({
        model: MODEL,
        max_tokens: maxOut,
        output_config: { effort: 'low' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system,
        messages: turns,
        ...(tools ? { tools } : {}),
        ...(container ? { container } : {}),
      });
      if (response.container && response.container.id) container = response.container.id;
      const fallbackRan = (response.usage.iterations || []).some((it) => it.type === 'fallback_message');
      micro += costMicro(response.usage, fallbackRan ? FALLBACK_PRICE : price);
      const searches = (response.usage.server_tool_use && response.usage.server_tool_use.web_search_requests) || 0;
      micro += Math.ceil(searches * SEARCH_USD * MICRO);
      for (const b of response.content) if (b.type === 'text' && b.text) texts.push(b.text);
      if (response.stop_reason !== 'pause_turn') break;
      turns.push({ role: 'assistant', content: response.content });
    }
  } catch (error) {
    if (micro) { await store.add(today, 'ai', 'cost', micro); }
    let msg = 'Er ging iets mis bij de AI-dienst. Probeer het straks opnieuw.';
    if (error instanceof Anthropic.AuthenticationError) msg = 'De API-sleutel klopt niet. Controleer ANTHROPIC_API_KEY in Render.';
    else if (error instanceof Anthropic.PermissionDeniedError) msg = 'De API-sleutel heeft geen toegang. Controleer je Anthropic-account.';
    else if (error instanceof Anthropic.RateLimitError) msg = 'Even te veel vragen tegelijk. Probeer het over een minuutje opnieuw.';
    else if (error instanceof Anthropic.BadRequestError) msg = 'De vraag kon niet verwerkt worden. Begin een nieuw gesprek en probeer het opnieuw.';
    else if (error instanceof Anthropic.APIError && error.status === 402) msg = 'Je Anthropic-tegoed is op. Vul het aan op console.anthropic.com.';
    console.error('AI-assistent:', error && error.status, error && error.message);
    return { error: msg, ...budgetInfo(spent) };
  }

  await store.add(today, 'ai', 'cost', micro);
  await store.add(today, 'ai', 'chats', 1);
  const now = { eur: spent.eur + micro / MICRO, chats: spent.chats + 1 };

  if (response.stop_reason === 'refusal') {
    return { error: 'Op deze vraag kan de assistent niet antwoorden. Stel je vraag anders.', ...budgetInfo(now) };
  }
  const reply = texts.join('').trim();
  return { reply: reply || '(Geen antwoord ontvangen. Probeer het opnieuw.)', cut: response.stop_reason === 'max_tokens' || response.stop_reason === 'pause_turn', ...budgetInfo(now) };
}

module.exports = { chat, spentThisMonth, budgetInfo, enabled };
