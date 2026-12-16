'use strict';
// AI-assistent in het beheer. Praat met Claude via de officiële Anthropic SDK
// en houdt een harde maandlimiet bij (standaard 2 per maand).
const Anthropic = require('@anthropic-ai/sdk');
const { SERVICES, LOCATIONS, SERVICE_PAGES } = require('./content');

const MODEL = process.env.AI_MODEL || 'claude-opus-5-5';
// Limiet in euro; intern rekenen we in dollar en tellen 1 dollar als 1 euro,
// zodat het echte bedrag altijd iets onder de limiet blijft.
const BUDGET_EUR = Number(process.env.AI_BUDGET_EUR || 2);
const MAX_OUTPUT = 2500;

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

Pagina's op de website:
${pages}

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

async function chat({ store, today, settings, stats, siteUrl, messages }) {
  const spent = await spentThisMonth(store, today);
  if (!enabled()) return { error: 'De AI-assistent is nog niet aangezet: er is geen API-sleutel ingesteld.', ...budgetInfo(spent) };
  const history = cleanHistory(messages);
  if (!history.length) return { error: 'Typ eerst een vraag.', ...budgetInfo(spent) };

  const system = [
    { type: 'text', text: staticPrompt(settings, siteUrl), cache_control: { type: 'ephemeral' } },
    { type: 'text', text: statsPrompt(stats, today) },
  ];
  // Slechtste geval vooraf schatten (ongeveer 3 tekens per token), zodat de limiet nooit overschreden wordt.
  const price = PRICES[MODEL] || FALLBACK_PRICE;
  const chars = system.reduce((n, s) => n + s.text.length, 0) + history.reduce((n, m) => n + m.content.length, 0);
  const worst = costMicro({ input_tokens: Math.ceil(chars / 3), output_tokens: MAX_OUTPUT }, FALLBACK_PRICE.map((p, i) => Math.max(p, price[i])));
  if (spent.eur * MICRO + worst > BUDGET_EUR * MICRO) {
    return { error: `De maandlimiet van €${BUDGET_EUR.toFixed(2).replace('.', ',')} is bereikt. Volgende maand kan je weer verder.`, ...budgetInfo(spent) };
  }

  let response;
  try {
    response = await getClient().beta.messages.create({
      model: MODEL,
      max_tokens: MAX_OUTPUT,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages: history,
    });
  } catch (error) {
    let msg = 'Er ging iets mis bij de AI-dienst. Probeer het straks opnieuw.';
    if (error instanceof Anthropic.AuthenticationError) msg = 'De API-sleutel klopt niet. Controleer ANTHROPIC_API_KEY in Render.';
    else if (error instanceof Anthropic.PermissionDeniedError) msg = 'De API-sleutel heeft geen toegang. Controleer je Anthropic-account.';
    else if (error instanceof Anthropic.RateLimitError) msg = 'Even te veel vragen tegelijk. Probeer het over een minuutje opnieuw.';
    else if (error instanceof Anthropic.BadRequestError) msg = 'De vraag kon niet verwerkt worden. Begin een nieuw gesprek en probeer het opnieuw.';
    else if (error instanceof Anthropic.APIError && error.status === 402) msg = 'Je Anthropic-tegoed is op. Vul het aan op console.anthropic.com.';
    console.error('AI-assistent:', error && error.status, error && error.message);
    return { error: msg, ...budgetInfo(spent) };
  }

  const fallbackRan = (response.usage.iterations || []).some((it) => it.type === 'fallback_message');
  const micro = costMicro(response.usage, fallbackRan ? FALLBACK_PRICE : price);
  await store.add(today, 'ai', 'cost', micro);
  await store.add(today, 'ai', 'chats', 1);
  const now = { eur: spent.eur + micro / MICRO, chats: spent.chats + 1 };

  if (response.stop_reason === 'refusal') {
    return { error: 'Op deze vraag kan de assistent niet antwoorden. Stel je vraag anders.', ...budgetInfo(now) };
  }
  const reply = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
  return { reply: reply || '(Geen antwoord ontvangen. Probeer het opnieuw.)', cut: response.stop_reason === 'max_tokens', ...budgetInfo(now) };
}

module.exports = { chat, spentThisMonth, budgetInfo, enabled };
