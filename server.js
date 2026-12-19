'use strict';
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const compression = require('compression');
const { createStore, today, daysAgo } = require('./lib/store');
const { DEFAULT_SETTINGS, LOCATIONS, SERVICE_PAGES } = require('./lib/content');
const { POSTS } = require('./lib/blog');
const EXTRA_PATHS = [...SERVICE_PAGES.map((p) => '/' + p.slug), '/werkgebied', '/veelgestelde-vragen'];
const BLOG_PATHS = ['/blog', ...POSTS.map((p) => '/blog/' + p.slug)];
const { renderHome, renderLocation, renderWerkgebied, renderBlogIndex, renderBlogPost, renderFaqPage, render404 } = require('./lib/render');
const admin = require('./lib/admin');
const assistant = require('./lib/assistant');
const { createNotifier, validSub } = require('./lib/notify');

const PORT = process.env.PORT || 3000;
const SITE_URL = (process.env.SITE_URL || 'https://www.taxiantwerpendirect.be').replace(/\/$/, '');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SECRET = process.env.SESSION_SECRET || crypto.createHash('sha256').update('tad:' + ADMIN_PASSWORD).digest('hex');
const COOKIE = 'tad_beheer';
const PROD = process.env.NODE_ENV === 'production';

const store = createStore();
const app = express();
app.set('trust proxy', true);
app.disable('x-powered-by');
app.use(compression());

/* ---------- Instellingen (met cache) ---------- */
let settingsCache = null;
function merge(base, extra) {
  const out = { ...base };
  for (const [k, v] of Object.entries(extra || {})) {
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) ? merge(base[k], v) : v;
  }
  return out;
}
async function getSettings() {
  if (!settingsCache) settingsCache = merge(DEFAULT_SETTINGS, await store.getSettings());
  return settingsCache;
}
// Meldingen bewaren alleen hun eigen deel (abonnementen en voorkeuren) in de opgeslagen instellingen.
const notifier = createNotifier({
  siteUrl: SITE_URL,
  getSettings,
  saveSettings: async (s) => {
    const raw = (await store.getSettings()) || {};
    raw.notify = s.notify;
    await store.saveSettings(raw);
    settingsCache = null;
  },
});

/* ---------- Beveiliging & redirects ---------- */
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  if (PROD) res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  // www/zonder-www regelt Render zelf (domein zonder www → www). De canonical-tag wijst naar SITE_URL.
  // trailing slash weg (behalve homepage)
  if (req.path.length > 1 && req.path.endsWith('/') && req.method === 'GET') {
    const q = req.originalUrl.slice(req.path.length);
    return res.redirect(301, req.path.replace(/\/+$/, '') + q);
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public'), {
  index: false,
  setHeaders(res, file) {
    if (/\.(webp|png|jpg|ico|svg|woff2?)$/.test(file)) res.set('Cache-Control', 'public, max-age=2592000, immutable');
    else if (/\.(css|js)$/.test(file)) res.set('Cache-Control', 'public, max-age=604800');
  },
}));

/* ---------- Website ---------- */
function sendHtml(res, html, status = 200) {
  res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': status === 200 ? 'public, max-age=300' : 'no-store' }).send(html);
}

app.get('/', async (req, res, next) => {
  try { sendHtml(res, renderHome(await getSettings(), SITE_URL)); } catch (e) { next(e); }
});

app.get('/werkgebied', async (req, res, next) => {
  try { sendHtml(res, renderWerkgebied(await getSettings(), SITE_URL)); } catch (e) { next(e); }
});

app.get('/veelgestelde-vragen', async (req, res, next) => {
  try { sendHtml(res, renderFaqPage(await getSettings(), SITE_URL)); } catch (e) { next(e); }
});
app.get('/blog', async (req, res, next) => {
  try { sendHtml(res, renderBlogIndex(await getSettings(), SITE_URL)); } catch (e) { next(e); }
});
for (const post of POSTS) {
  app.get('/blog/' + post.slug, async (req, res, next) => {
    try { sendHtml(res, renderBlogPost(await getSettings(), SITE_URL, post)); } catch (e) { next(e); }
  });
}
for (const loc of [...LOCATIONS, ...SERVICE_PAGES]) {
  app.get('/' + loc.slug, async (req, res, next) => {
    try { sendHtml(res, renderLocation(await getSettings(), SITE_URL, loc)); } catch (e) { next(e); }
  });
}

// Oude WordPress-adressen netjes doorsturen
app.get(['/feed', '/comments/feed', '/home', '/index.php', '/contact', '/reserveren'], (req, res) => res.redirect(301, '/'));

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /beheer\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const d = new Date().toISOString().slice(0, 10);
  const urls = [{ loc: '/', p: '1.0' }, ...EXTRA_PATHS.map((loc) => ({ loc, p: '0.9' })), ...LOCATIONS.map((l) => ({ loc: '/' + l.slug, p: '0.8' })), { loc: '/blog', p: '0.7' }, ...POSTS.map((p) => ({ loc: '/blog/' + p.slug, p: '0.6', lastmod: p.updated }))];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${SITE_URL}${u.loc}</loc><lastmod>${u.lastmod || d}</lastmod><changefreq>weekly</changefreq><priority>${u.p}</priority>${u.loc === '/' ? `<image:image><image:loc>${SITE_URL}/img/taxi-antwerpen-mercedes-nacht.webp</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>`);
});

app.get('/site.webmanifest', async (req, res) => {
  const s = await getSettings();
  res.type('application/manifest+json').send(JSON.stringify({
    name: s.business.name, short_name: 'Taxi Direct', lang: 'nl-BE', start_url: '/', display: 'standalone',
    background_color: '#000000', theme_color: '#000000',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  }));
});

app.get('/llms.txt', async (req, res) => {
  const s = await getSettings(); const b = s.business;
  const { PRICES, CAR } = require('./lib/blog');
  res.type('text/plain').send(`# ${b.name}

> ${s.seo.description}

## Contact
- Telefoon/WhatsApp: ${b.phoneDisplay}
- E-mail: ${b.email}
- Adres: ${b.street}, ${b.postalCode} ${b.city}
- Beschikbaar: 24/7, op voorhand of last minute (binnen Antwerpen vaak binnen enkele minuten)

## Feiten
- Wagen: ${CAR}, maximaal 4 passagiers, 3 grote en 3 kleine koffers
- Zitverhoger aanwezig; een opvouwbare rolstoel kan mee in de koffer
- Prijs: op de meter of vooraf een vaste prijs
- Betalen: cash, Bancontact, bankkaart, Payconiq, instant overschrijving; bedrijven op factuur
- Bevestiging via WhatsApp, e-mail of telefoon; live locatie en nummerplaat via WhatsApp
- Luchthaven: vluchten worden online gevolgd; ophalen aan de Kiss & Ride
- Vergeten voorwerpen worden teruggebracht naar de klant

## Richtprijzen vanaf Antwerpen
${PRICES.map((p) => `- ${p.to}: €${p.eur}`).join('\n')}

## Pagina's
- [Home](${SITE_URL}/)
${SERVICE_PAGES.map((l) => `- [${l.crumb}](${SITE_URL}/${l.slug})`).join('\n')}
- [Werkgebied](${SITE_URL}/werkgebied)
- [Veelgestelde vragen](${SITE_URL}/veelgestelde-vragen)
${LOCATIONS.map((l) => `- [Taxi ${l.short}](${SITE_URL}/${l.slug})`).join('\n')}

## Blog
${POSTS.map((p) => `- [${p.h1}](${SITE_URL}/blog/${p.slug})`).join('\n')}
`);
});

app.get('/healthz', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try { await store.ping(); res.send('ok'); } catch (e) { res.status(503).send('database niet bereikbaar'); }
});

/* ---------- Teller ---------- */
const BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|lighthouse|headless|preview|monitor|curl|wget|python|axios|node-fetch/i;
const KNOWN_PATHS = new Set(['/', ...EXTRA_PATHS, ...BLOG_PATHS, ...LOCATIONS.map((l) => '/' + l.slug)]);
const CLICKS = new Set(['whatsapp', 'phone', 'email']);
const ownHost = new URL(SITE_URL).hostname.replace(/^www\./, '');

app.post('/api/track', express.json({ limit: '2kb', type: ['application/json', 'text/plain'] }), async (req, res) => {
  res.status(204).end();
  try {
    const ua = req.get('user-agent') || '';
    if (!ua || BOT.test(ua)) return;
    const b = req.body || {};
    const day = today();
    if (b.t === 'click') {
      if (CLICKS.has(b.k)) { await store.incr(day, 'click', b.k); notifier.click({ kind: b.k, path: KNOWN_PATHS.has(b.p) ? b.p : '/' }); }
      return;
    }
    if (b.t !== 'pageview') return;
    const p = KNOWN_PATHS.has(b.p) ? b.p : null;
    if (!p) return;
    await store.incr(day, 'pageview', p);
    const ip = req.ip || '';
    const hash = crypto.createHmac('sha256', SECRET).update(`${day}|${ip}|${ua}`).digest('hex').slice(0, 24);
    if (await store.addVisitor(day, hash)) {
      await store.incr(day, 'visitor', '');
      const w = Number(b.w) || 0;
      const device = /iPad|Tablet/i.test(ua) || (w >= 600 && w < 1025 && /Mobi|Android/i.test(ua)) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop';
      await store.incr(day, 'device', device);
      let ref = '(direct)';
      try {
        if (b.r) {
          const h = new URL(String(b.r)).hostname.replace(/^www\./, '');
          if (h && h !== ownHost && !h.endsWith('.onrender.com')) ref = h.replace(/^(m|l|lm)\./, '');
        }
      } catch (_) { /* ongeldige referrer */ }
      await store.incr(day, 'ref', ref);
      notifier.visitor({ ref, path: p });
    }
  } catch (e) { console.error('track', e.message); }
});

const BOOT_AT = Date.now();
async function serverInfo() {
  let dbOk = true;
  try { await store.ping(); } catch (_) { dbOk = false; }
  const rows = dbOk ? await store.rows(daysAgo(6)) : [];
  const starts = { today: 0, d7: 0 };
  for (const r of rows) if (r.metric === 'server' && r.key === 'start') { starts.d7 += Number(r.count); if (r.day === today()) starts.today += Number(r.count); }
  const pw = ADMIN_PASSWORD;
  const strong = pw.length >= 14 && /[a-z]/.test(pw) && /[A-Z]/.test(pw) && /\d/.test(pw);
  return {
    dbOk, starts, siteUrl: SITE_URL,
    uptimeMs: Date.now() - BOOT_AT,
    version: (process.env.RENDER_GIT_COMMIT || 'lokaal').slice(0, 7),
    region: process.env.RENDER ? 'Render · Frankfurt' : 'lokaal',
    checks: [
      [PROD && SITE_URL.startsWith('https://'), 'Beveiligde verbinding (https) en HSTS staan aan.'],
      [dbOk && store.kind.startsWith('Postgres'), 'Gegevens staan veilig in de database (met automatische back-ups).'],
      [!!process.env.SESSION_SECRET, 'Inlog-sessies zijn versleuteld met een eigen geheime sleutel.'],
      [true, 'Inloggen wordt 15 minuten geblokkeerd na 8 foute pogingen.'],
      [true, 'Het beheer is verborgen voor Google (noindex).'],
      [strong, strong ? 'Beheerwachtwoord is sterk.' : 'Beheerwachtwoord is zwak: kies er een van minstens 14 tekens met hoofdletters, kleine letters en cijfers (Render → Environment → ADMIN_PASSWORD).'],
    ],
  };
}

app.get('/beheer/backup', async (req, res, next) => {
  noStore(res);
  if (!isAdmin(req)) return res.redirect(303, '/beheer');
  try {
    const data = await store.dump();
    const settings = { ...(data.settings || {}) };
    if (settings.notify) settings.notify = { ...settings.notify, subs: [] }; // telefoon-abonnementen niet mee
    res.set('Content-Disposition', `attachment; filename="taxi-antwerpen-backup-${today()}.json"`);
    res.type('application/json').send(JSON.stringify({ gemaakt: new Date().toISOString(), site: SITE_URL, settings, stats: data.stats }, null, 2));
  } catch (e) { next(e); }
});

async function buildStats() {
  const rows = await store.rows(daysAgo(29));
  const totals = await store.totals();
  const t = today(), d7 = daysAgo(6);
  const empty = () => ({ v: 0, pv: 0, wa: 0, tel: 0 });
  const sums = { today: empty(), d7: empty(), d30: empty() };
  const perDay = {}; const pages = {}; const refs = {}; const devices = {};
  for (const r of rows) {
    const c = Number(r.count);
    const add = (f) => { sums.d30[f] += c; if (r.day >= d7) sums.d7[f] += c; if (r.day === t) sums.today[f] += c; };
    const pd = (perDay[r.day] ||= { v: 0, pv: 0 });
    if (r.metric === 'visitor') { add('v'); pd.v += c; }
    else if (r.metric === 'pageview') { add('pv'); pd.pv += c; pages[r.key] = (pages[r.key] || 0) + c; }
    else if (r.metric === 'click' && r.key === 'whatsapp') add('wa');
    else if (r.metric === 'click' && r.key === 'phone') add('tel');
    else if (r.metric === 'ref') refs[r.key] = (refs[r.key] || 0) + c;
    else if (r.metric === 'device') devices[r.key] = (devices[r.key] || 0) + c;
  }
  const days = [];
  for (let i = 29; i >= 0; i--) { const d = daysAgo(i); days.push({ day: d, ...(perDay[d] || { v: 0, pv: 0 }) }); }
  const clickTotals = await clickTotals_();
  return { ...sums, days, pages, refs, devices, total: { v: totals.visitor || 0, pv: totals.pageview || 0, ...clickTotals } };
}
async function clickTotals_() {
  // Totale klikken per soort (alle dagen)
  const all = await store.rows('2000-01-01');
  const out = { wa: 0, tel: 0 };
  for (const r of all) if (r.metric === 'click') { if (r.key === 'whatsapp') out.wa += Number(r.count); if (r.key === 'phone') out.tel += Number(r.count); }
  return out;
}

/* ---------- Beheer ---------- */
function sign(v) { return crypto.createHmac('sha256', SECRET).update(v).digest('base64url'); }
function makeToken() { const exp = String(Date.now() + 7 * 86400000); return `${exp}.${sign(exp)}`; }
function validToken(tok) {
  if (!tok || !ADMIN_PASSWORD) return false;
  const [exp, sig] = tok.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function getCookie(req, name) {
  const m = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(name + '='));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : '';
}
function isAdmin(req) { return validToken(getCookie(req, COOKIE)); }
function sameOrigin(req) {
  const o = req.get('origin');
  if (!o) return true;
  try { return new URL(o).host === req.get('host'); } catch (_) { return false; }
}
const noStore = (res) => res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });

const attempts = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60000);
  attempts.set(ip, list);
  return list.length >= 8;
}

const form = express.urlencoded({ extended: false, limit: '200kb' });

app.get('/beheer', async (req, res, next) => {
  noStore(res);
  try {
    if (!isAdmin(req)) return res.type('html').send(admin.loginPage({ disabled: !ADMIN_PASSWORD }));
    res.type('html').send(admin.dashboard({ settings: await getSettings(), stats: await buildStats(), storeKind: store.kind, siteUrl: SITE_URL, saved: req.query.opgeslagen === '1', ai: assistant.budgetInfo(await assistant.spentThisMonth(store, today())), push: { enabled: notifier.enabled(), publicKey: notifier.publicKey, prefs: notifier.prefs(await getSettings()), count: notifier.count(await getSettings()) }, server: await serverInfo() }));
  } catch (e) { next(e); }
});

app.post('/beheer/inloggen', form, (req, res) => {
  noStore(res);
  if (!ADMIN_PASSWORD || !sameOrigin(req)) return res.status(403).type('html').send(admin.loginPage({ disabled: !ADMIN_PASSWORD }));
  if (tooMany(req.ip)) return res.status(429).type('html').send(admin.loginPage({ error: 'Te veel pogingen. Probeer het over 15 minuten opnieuw.' }));
  const given = crypto.createHash('sha256').update(String(req.body.password || '')).digest();
  const real = crypto.createHash('sha256').update(ADMIN_PASSWORD).digest();
  if (!crypto.timingSafeEqual(given, real)) {
    attempts.get(req.ip).push(Date.now());
    return res.status(401).type('html').send(admin.loginPage({ error: 'Onjuist wachtwoord.' }));
  }
  res.set('Set-Cookie', `${COOKIE}=${encodeURIComponent(makeToken())}; Path=/beheer; HttpOnly; SameSite=Strict; Max-Age=604800${PROD ? '; Secure' : ''}`);
  res.redirect(303, '/beheer');
});

// AI-assistent (alleen voor de ingelogde beheerder)
const aiRecent = new Map();
app.post('/beheer/assistent', express.json({ limit: '64kb' }), async (req, res) => {
  noStore(res);
  if (!isAdmin(req) || !sameOrigin(req)) return res.status(403).json({ error: 'Geen toegang. Log opnieuw in.' });
  const now = Date.now(); const last = aiRecent.get('admin') || 0;
  if (now - last < 3000) return res.status(429).json({ error: 'Even wachten tot het vorige antwoord binnen is.' });
  aiRecent.set('admin', now);
  try {
    const out = await assistant.chat({ store, today: today(), settings: await getSettings(), stats: await buildStats(), siteUrl: SITE_URL, messages: req.body && req.body.messages, mode: req.body && req.body.mode });
    res.json(out);
  } catch (e) {
    console.error('assistent', e);
    res.status(500).json({ error: 'Er ging iets mis. Probeer het opnieuw.' });
  }
});

// Live meldingen (Web Push)
app.get('/beheer-sw.js', (req, res) => {
  res.set({ 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache', 'Service-Worker-Allowed': '/beheer' });
  res.send(`self.addEventListener('push',function(e){var d={};try{d=e.data.json()}catch(_){d={title:'Taxi Antwerpen Direct',body:e.data&&e.data.text()}}
e.waitUntil(self.registration.showNotification(d.title||'Taxi Antwerpen Direct',{body:d.body||'',icon:'/icon-192.png',badge:'/favicon-48.png',tag:d.tag||'tad',renotify:true,data:{url:d.url||'/beheer'}}));});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=(e.notification.data&&e.notification.data.url)||'/beheer';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if(l[i].url.indexOf('/beheer')>-1&&u.charAt(0)==='/'){l[i].navigate(u);return l[i].focus();}}return clients.openWindow(u);}));});`);
});
app.get('/beheer.webmanifest', (req, res) => {
  res.type('application/manifest+json').send(JSON.stringify({ name: 'Beheer Taxi Antwerpen Direct', short_name: 'TAD Beheer', lang: 'nl-BE', start_url: '/beheer', scope: '/beheer', display: 'standalone', background_color: '#000000', theme_color: '#000000',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] }));
});
const pushJson = express.json({ limit: '8kb' });
function adminOnly(req, res) {
  noStore(res);
  if (!isAdmin(req) || !sameOrigin(req)) { res.status(403).json({ error: 'Geen toegang. Log opnieuw in.' }); return false; }
  return true;
}
app.post('/beheer/meldingen/aan', pushJson, async (req, res) => {
  if (!adminOnly(req, res)) return;
  if (!notifier.enabled()) return res.status(503).json({ error: 'Meldingen zijn nog niet ingesteld op de server.' });
  if (!validSub(req.body)) return res.status(400).json({ error: 'Ongeldig toestel.' });
  await notifier.subscribe({ endpoint: req.body.endpoint, keys: { p256dh: req.body.keys.p256dh, auth: req.body.keys.auth } });
  res.json({ ok: true, count: notifier.count(await getSettings()) });
});
app.post('/beheer/meldingen/uit', pushJson, async (req, res) => {
  if (!adminOnly(req, res)) return;
  if (req.body && typeof req.body.endpoint === 'string') await notifier.unsubscribe(req.body.endpoint);
  res.json({ ok: true, count: notifier.count(await getSettings()) });
});
app.post('/beheer/meldingen/instellingen', pushJson, async (req, res) => {
  if (!adminOnly(req, res)) return;
  res.json({ ok: true, prefs: await notifier.savePrefs(req.body || {}) });
});
app.post('/beheer/meldingen/test', async (req, res) => {
  if (!adminOnly(req, res)) return;
  const r = await notifier.test();
  res.json({ ok: r.sent > 0, ...r });
});

app.post('/beheer/uitloggen', (req, res) => {
  res.set('Set-Cookie', `${COOKIE}=; Path=/beheer; HttpOnly; SameSite=Strict; Max-Age=0`);
  res.redirect(303, '/beheer');
});

app.post('/beheer/opslaan', form, async (req, res, next) => {
  noStore(res);
  if (!isAdmin(req) || !sameOrigin(req)) return res.status(403).send('Geen toegang');
  try {
    const cur = await getSettings();
    const next_ = JSON.parse(JSON.stringify(cur));
    const clean = (v, max = 400) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
    for (const [k, v] of Object.entries(req.body)) {
      const m = k.match(/^(seo|business|hero|reviews)\.(\w+)$/);
      if (m && m[2] !== 'items' && m[1] in next_ && m[2] in DEFAULT_SETTINGS[m[1]]) next_[m[1]][m[2]] = clean(v);
      const p = k.match(/^page:(\/[a-z0-9-]*):(title|description)$/);
      if (p && KNOWN_PATHS.has(p[1])) {
        next_.pages[p[1]] = next_.pages[p[1]] || {};
        next_.pages[p[1]][p[2]] = clean(v, 300);
        if (!next_.pages[p[1]].title && !next_.pages[p[1]].description) delete next_.pages[p[1]];
      }
    }
    next_.business.phoneIntl = next_.business.phoneIntl.replace(/\D/g, '') || DEFAULT_SETTINGS.business.phoneIntl;
    next_.business.reviewCount = String(parseInt(next_.business.reviewCount, 10) || 0);
    next_.reviews.trustindexId = next_.reviews.trustindexId.replace(/[^A-Za-z0-9]/g, '');
    for (const f of ['googleReviewsUrl', 'facebookUrl', 'instagramUrl']) if (next_.business[f] && !/^https:\/\//.test(next_.business[f])) next_.business[f] = '';
    if (typeof req.body['reviews.items'] === 'string') {
      const photos = Object.fromEntries((cur.reviews.items || []).map((x) => [x.name, x.img]));
      next_.reviews.items = req.body['reviews.items'].split(/\r?\n/).map((line) => {
        const parts = line.split('|').map((x) => x.trim());
        if (parts.length < 2) return null;
        const [name, maybeDate, ...rest] = parts;
        const isDate = /^\d{4}-\d{2}-\d{2}$/.test(maybeDate);
        const text = isDate ? rest.join(' | ') : [maybeDate, ...rest].join(' | ');
        if (!name || !text) return null;
        return { name: clean(name, 80), img: photos[clean(name, 80)] || '', time: isDate ? Math.floor(Date.parse(maybeDate + 'T12:00:00Z') / 1000) : 0, text: clean(text, 1200) };
      }).filter(Boolean).slice(0, 40);
    }
    await store.saveSettings(next_);
    settingsCache = null;
    res.redirect(303, '/beheer?opgeslagen=1');
  } catch (e) { next(e); }
});

/* ---------- 404 & fouten ---------- */
app.use(async (req, res) => {
  try { sendHtml(res, render404(await getSettings(), SITE_URL), 404); } catch (_) { res.status(404).send('Niet gevonden'); }
});
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).send('Er ging iets mis. Probeer het later opnieuw.');
});

store.init().then(() => {
  store.incr(today(), 'server', 'start').catch(() => {});
  app.listen(PORT, () => console.log(`Taxi Antwerpen Direct draait op poort ${PORT} (opslag: ${store.kind})`));
}).catch((e) => { console.error('Opslag kon niet starten:', e); process.exit(1); });
