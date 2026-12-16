'use strict';
// Live meldingen op de telefoon van de eigenaar (Web Push), zonder extra app of account.
// Signalen: iemand komt via Google op de site, iemand klikt op WhatsApp/bellen,
// en een druk uur (veel bezoekers in de laatste 60 minuten).
const webpush = require('web-push');
const { LOCATIONS, SERVICE_PAGES } = require('./content');

const PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY || '';
const PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY || '';
const enabled = () => !!(PUBLIC_KEY && PRIVATE_KEY);

const DEFAULTS = { google: true, clicks: true, busy: 5 };
const MAX_SUBS = 10;

let configured = false;
function setup(siteUrl) {
  if (configured || !enabled()) return;
  webpush.setVapidDetails(siteUrl, PUBLIC_KEY, PRIVATE_KEY);
  configured = true;
}

function prefs(settings) { return { ...DEFAULTS, ...((settings.notify && settings.notify.prefs) || {}) }; }
function subs(settings) { return (settings.notify && Array.isArray(settings.notify.subs)) ? settings.notify.subs : []; }

function pageName(path) {
  if (path === '/') return 'de homepage';
  if (path === '/werkgebied') return 'Werkgebied';
  const p = [...SERVICE_PAGES, ...LOCATIONS].find((x) => '/' + x.slug === path);
  return p ? (p.crumb || 'Taxi ' + p.short) : path;
}

// Stuurt een melding naar alle toestellen; ruimt verlopen abonnementen op.
async function sendAll({ getSettings, saveSettings, siteUrl }, payload) {
  if (!enabled()) return { sent: 0, total: 0 };
  setup(siteUrl);
  const settings = await getSettings();
  const list = subs(settings);
  if (!list.length) return { sent: 0, total: 0 };
  const dead = new Set();
  let sent = 0;
  await Promise.all(list.map(async (s) => {
    try { await webpush.sendNotification(s, JSON.stringify(payload), { TTL: 600, urgency: 'high' }); sent++; }
    catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) dead.add(s.endpoint);
      else console.error('melding', e.statusCode || e.message);
    }
  }));
  if (dead.size) {
    const fresh = await getSettings();
    fresh.notify = { ...(fresh.notify || {}), subs: subs(fresh).filter((s) => !dead.has(s.endpoint)) };
    await saveSettings(fresh);
  }
  return { sent, total: list.length };
}

// Geheugen voor het drukke-uur-signaal en om niet te veel meldingen te sturen.
const recent = [];           // tijdstippen van nieuwe bezoekers (laatste 60 min)
const lastSent = {};         // soort melding -> tijdstip
const GAP = { google: 2 * 60e3, click: 60e3, busy: 2 * 3600e3 };
function allowed(kind) {
  const now = Date.now();
  if (now - (lastSent[kind] || 0) < GAP[kind]) return false;
  lastSent[kind] = now;
  return true;
}

function createNotifier(deps) {
  const run = (fn) => { fn().catch((e) => console.error('melding', e.message)); };
  return {
    publicKey: PUBLIC_KEY,
    enabled,
    prefs,
    count: (settings) => subs(settings).length,

    // Een nieuwe bezoeker (al gefilterd op robots)
    visitor({ ref, path }) {
      if (!enabled()) return;
      run(async () => {
        const p = prefs(await deps.getSettings());
        const now = Date.now();
        recent.push(now);
        while (recent.length && now - recent[0] > 3600e3) recent.shift();
        if (p.google && /^google\./.test(ref) && allowed('google')) {
          await sendAll(deps, { title: '🔎 Iemand zoekt nu een taxi via Google', body: `Kwam via Google op je site en bekijkt ${pageName(path)}.`, url: '/beheer#teller', tag: 'google' });
        }
        const busy = Number(p.busy) || 0;
        if (busy > 0 && recent.length >= busy && allowed('busy')) {
          await sendAll(deps, { title: '🚕 Druk moment op je site', body: `${recent.length} bezoekers in het laatste uur. Goed moment om Google Ads aan te zetten.`, url: 'https://ads.google.com/', tag: 'busy' });
        }
      });
    },

    // Klik op WhatsApp of bellen
    click({ kind, path }) {
      if (!enabled() || (kind !== 'whatsapp' && kind !== 'phone')) return;
      run(async () => {
        if (!prefs(await deps.getSettings()).clicks || !allowed('click')) return;
        const what = kind === 'whatsapp' ? '💬 Iemand klikt op WhatsApp' : '📞 Iemand klikt op bellen';
        await sendAll(deps, { title: what, body: `Op ${pageName(path || '/')}. Hou je telefoon in de gaten!`, url: '/beheer#teller', tag: 'click' });
      });
    },

    async subscribe(sub) {
      const s = await deps.getSettings();
      const list = subs(s).filter((x) => x.endpoint !== sub.endpoint);
      list.push(sub);
      s.notify = { ...(s.notify || {}), subs: list.slice(-MAX_SUBS) };
      await deps.saveSettings(s);
    },
    async unsubscribe(endpoint) {
      const s = await deps.getSettings();
      s.notify = { ...(s.notify || {}), subs: subs(s).filter((x) => x.endpoint !== endpoint) };
      await deps.saveSettings(s);
    },
    async savePrefs(input) {
      const s = await deps.getSettings();
      const busy = Math.max(0, Math.min(100, parseInt(input.busy, 10) || 0));
      s.notify = { ...(s.notify || {}), prefs: { google: !!input.google, clicks: !!input.clicks, busy } };
      await deps.saveSettings(s);
      return s.notify.prefs;
    },
    test: () => sendAll(deps, { title: '✅ Meldingen werken', body: 'Zo krijg je een melding als het druk is op je site.', url: '/beheer#meldingen', tag: 'test' }),
  };
}

// Geldig push-abonnement uit de browser?
function validSub(x) {
  return x && typeof x.endpoint === 'string' && /^https:\/\//.test(x.endpoint) && x.endpoint.length < 1000
    && x.keys && typeof x.keys.p256dh === 'string' && typeof x.keys.auth === 'string'
    && x.keys.p256dh.length < 200 && x.keys.auth.length < 100;
}

module.exports = { createNotifier, validSub };
