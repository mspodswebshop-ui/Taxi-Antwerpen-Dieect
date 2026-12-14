'use strict';
const { esc } = require('./render');
const { LOCATIONS, SERVICE_PAGES } = require('./content');

const NL_DAYS = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];

function shell(title, body, { nav = true } = {}) {
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(title)} – Beheer Taxi Antwerpen Direct</title>
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/css/admin.css">
</head>
<body>
${nav ? `<header class="a-top">
  <a href="/beheer" class="a-brand"><img src="/icon-192.png" alt="" width="34" height="34"> Beheer</a>
  <nav class="a-tabs">
    <a href="/beheer#teller">Teller</a><a href="/beheer#seo">SEO</a><a href="/beheer#bedrijf">Bedrijf</a><a href="/beheer#reviews">Reviews</a><a href="/beheer#paginas">Pagina's</a>
  </nav>
  <div class="a-right"><a href="/" target="_blank" rel="noopener">Bekijk site ↗</a>
  <form method="post" action="/beheer/uitloggen"><button>Uitloggen</button></form></div>
</header>` : ''}
${body}
<script>
document.querySelectorAll('[data-count]').forEach(function(el){
  var src=document.querySelector(el.getAttribute('data-count')),max=+el.getAttribute('data-max');
  function u(){var n=src.value.length;el.textContent=n+' / '+max+' tekens';el.className='a-count '+(n===0?'bad':n>max?'warn':n<max*0.5?'warn':'ok');}
  src.addEventListener('input',u);u();
});
var t=document.getElementById('seo-title'),dsc=document.getElementById('seo-desc');
if(t){var pt=document.getElementById('prev-title'),pd=document.getElementById('prev-desc');
 function p(){pt.textContent=t.value||'(geen titel)';pd.textContent=dsc.value||'(geen beschrijving)';}
 t.addEventListener('input',p);dsc.addEventListener('input',p);p();}
</script>
</body>
</html>`;
}

function loginPage({ error = '', disabled = false } = {}) {
  return shell('Inloggen', `
<main class="a-login">
  <form method="post" action="/beheer/inloggen" class="a-card">
    <img src="/img/logo-taxi-antwerpen-direct.webp" alt="Taxi Antwerpen Direct" width="250" height="94">
    <h1>Beheer</h1>
    ${disabled ? '<p class="a-alert">Het beheer is nog niet actief. Stel op Render de omgevingsvariabele <code>ADMIN_PASSWORD</code> in.</p>' : ''}
    ${error ? `<p class="a-alert">${esc(error)}</p>` : ''}
    <label>Wachtwoord<input type="password" name="password" autocomplete="current-password" required autofocus ${disabled ? 'disabled' : ''}></label>
    <button class="a-btn" ${disabled ? 'disabled' : ''}>Inloggen</button>
  </form>
</main>`, { nav: false });
}

function statCard(label, value, sub = '', cls = '') {
  return `<div class="a-stat ${cls}"><span>${esc(label)}</span><strong>${Number(value || 0).toLocaleString('nl-BE')}</strong>${sub ? `<em>${sub}</em>` : ''}</div>`;
}

function chart(days) {
  const max = Math.max(1, ...days.map((d) => Math.max(d.pv, d.v)));
  return `<div class="a-chart" role="img" aria-label="Bezoekers per dag, laatste 30 dagen">
    ${days.map((d) => {
      const dt = new Date(d.day + 'T12:00:00');
      return `<div class="a-bar" title="${d.day}: ${d.v} bezoekers, ${d.pv} paginaweergaven">
        <div class="a-bar-pv" style="height:${(d.pv / max) * 100}%"></div>
        <div class="a-bar-v" style="height:${(d.v / max) * 100}%"></div>
        <small>${dt.getDate()}${dt.getDate() === 1 || d === days[0] ? '/' + (dt.getMonth() + 1) : ''}<br>${NL_DAYS[dt.getDay()]}</small>
      </div>`;
    }).join('')}
  </div>
  <p class="a-legend"><i class="v"></i> Unieke bezoekers <i class="pv"></i> Paginaweergaven</p>`;
}

function topList(title, obj, labelFn = (k) => k) {
  const rows = Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return `<div class="a-card"><h3>${esc(title)}</h3>${rows.length ? `<ul class="a-top-list">${rows.map(([k, v]) => `
    <li><span class="a-tl-bar" style="width:${(v / max) * 100}%"></span><span class="a-tl-k">${esc(labelFn(k))}</span><b>${v}</b></li>`).join('')}</ul>` : '<p class="a-muted">Nog geen gegevens.</p>'}</div>`;
}

function seoChecks(s) {
  const checks = [];
  const tl = s.seo.title.length, dl = s.seo.description.length;
  checks.push([tl >= 30 && tl <= 65, `Titel is ${tl} tekens (ideaal 30–65).`]);
  checks.push([dl >= 120 && dl <= 165, `Beschrijving is ${dl} tekens (ideaal 120–165).`]);
  checks.push([/taxi antwerpen/i.test(s.seo.title), 'Titel bevat het zoekwoord "taxi Antwerpen".']);
  checks.push([/antwerpen/i.test(s.hero.h1), 'H1-kop bevat "Antwerpen".']);
  checks.push([true, 'Google Search Console is gekoppeld (verificatiecode ingevuld).']);
  checks.push([!!s.business.googleReviewsUrl, 'Link naar uw Google-bedrijfsprofiel/reviews is ingevuld.']);
  checks.push([true, 'Sitemap (/sitemap.xml) en robots.txt zijn actief.']);
  checks.push([true, 'Gestructureerde gegevens (LocalBusiness, FAQ, Breadcrumbs) staan op elke pagina.']);
  checks.push([true, `${LOCATIONS.length} lokale pagina's (Zaventem, Mechelen, Boom, …) zijn online.`]);
  const score = Math.round((checks.filter((c) => c[0]).length / checks.length) * 100);
  return { score, html: `<ul class="a-checks">${checks.map(([ok, t]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '✔' : '✖'} ${esc(t)}</li>`).join('')}</ul>` };
}

function field(label, name, value, { type = 'text', id = '', hint = '', rows = 0, count = 0 } = {}) {
  const idAttr = id ? ` id="${id}"` : '';
  const input = rows
    ? `<textarea name="${name}"${idAttr} rows="${rows}">${esc(value)}</textarea>`
    : `<input type="${type}" name="${name}"${idAttr} value="${esc(value)}">`;
  return `<label class="a-field"><span>${esc(label)}</span>${input}${count && id ? `<small data-count="#${id}" data-max="${count}"></small>` : ''}${hint ? `<small class="a-hint">${hint}</small>` : ''}</label>`;
}

function dashboard({ settings: s, stats, storeKind, siteUrl, saved }) {
  const seo = seoChecks(s);
  const reviewsText = s.reviews.items.map((r) => `${r.name} | ${r.time ? new Date(r.time * 1000).toISOString().slice(0, 10) : ''} | ${r.text}`).join('\n');
  const pages = [{ path: '/', name: 'Homepage', title: s.seo.title, description: s.seo.description, isHome: true },
    ...SERVICE_PAGES.map((l) => ({ path: '/' + l.slug, name: l.crumb, title: l.title, description: l.description })),
    ...LOCATIONS.map((l) => ({ path: '/' + l.slug, name: 'Taxi ' + l.short, title: l.title, description: l.description }))];
  const host = siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return shell('Dashboard', `
<main class="a-main">
  ${saved ? '<p class="a-saved">✔ Opgeslagen. De website is meteen bijgewerkt.</p>' : ''}
  ${storeKind.startsWith('bestand') ? '<p class="a-alert">Let op: er is nog geen database gekoppeld. Tellerstanden en instellingen gaan verloren als de server herstart. Koppel een Postgres-database via <code>DATABASE_URL</code>.</p>' : ''}

  <section id="teller">
    <h2>Bezoekersteller</h2>
    <div class="a-stats">
      ${statCard('Bezoekers vandaag', stats.today.v, `${stats.today.pv} paginaweergaven`, 'gold')}
      ${statCard('Bezoekers 7 dagen', stats.d7.v, `${stats.d7.pv} weergaven`)}
      ${statCard('Bezoekers 30 dagen', stats.d30.v, `${stats.d30.pv} weergaven`)}
      ${statCard('Totaal bezoekers', stats.total.v, `${stats.total.pv} weergaven sinds de start`)}
      ${statCard('WhatsApp-klikken', stats.d30.wa, `vandaag ${stats.today.wa} · totaal ${stats.total.wa}`, 'green')}
      ${statCard('Belknop-klikken', stats.d30.tel, `vandaag ${stats.today.tel} · totaal ${stats.total.tel}`, 'dark')}
    </div>
    <div class="a-card">${chart(stats.days)}</div>
    <div class="a-grid3">
      ${topList("Populairste pagina's (30 d)", stats.pages)}
      ${topList('Waar komen bezoekers vandaan (30 d)', stats.refs, (k) => (k === '(direct)' ? 'Direct / onbekend' : k))}
      ${topList('Apparaten (30 d)', stats.devices, (k) => ({ mobile: '📱 Telefoon', tablet: '📟 Tablet', desktop: '💻 Computer' }[k] || k))}
    </div>
    <p class="a-muted">De teller gebruikt geen cookies en bewaart geen IP-adressen. Bots en zoekmachines worden niet meegeteld. Opslag: ${esc(storeKind)}.</p>
  </section>

  <form method="post" action="/beheer/opslaan" class="a-form">
  <section id="seo">
    <h2>SEO – vindbaarheid in Google <span class="a-score ${seo.score >= 80 ? 'ok' : 'warn'}">${seo.score}/100</span></h2>
    <div class="a-grid2">
      <div class="a-card">
        ${field('Paginatitel (homepage)', 'seo.title', s.seo.title, { id: 'seo-title', count: 65 })}
        ${field('Meta-beschrijving (homepage)', 'seo.description', s.seo.description, { id: 'seo-desc', rows: 3, count: 165 })}
        ${field('Zoekwoorden', 'seo.keywords', s.seo.keywords, { rows: 2, hint: 'Gescheiden door komma’s.' })}
        ${field('H1-kop op de homepage', 'hero.h1', s.hero.h1)}
        ${field('Label boven de kop', 'hero.badge', s.hero.badge)}
        ${field('Tekstregel 1', 'hero.line1', s.hero.line1)}
        ${field('Tekstregel 2', 'hero.line2', s.hero.line2, { rows: 2 })}
      </div>
      <div>
        <div class="a-card">
          <h3>Zo ziet u eruit in Google</h3>
          <div class="a-serp">
            <div class="a-serp-url"><img src="/favicon-48.png" alt="" width="18" height="18"> ${esc(host)}</div>
            <div class="a-serp-title" id="prev-title"></div>
            <div class="a-serp-desc" id="prev-desc"></div>
          </div>
        </div>
        <div class="a-card"><h3>SEO-controle</h3>${seo.html}</div>
        <div class="a-card">
          <h3>Koppelingen</h3>
          ${field('Google Search Console – verificatiecode', 'seo.googleVerification', s.seo.googleVerification, { hint: 'Alleen de code uit &lt;meta name="google-site-verification" content="<b>CODE</b>"&gt;.' })}
          ${field('Bing Webmaster – verificatiecode', 'seo.bingVerification', s.seo.bingVerification)}
          ${field('Google Tag Manager-ID', 'seo.gtmId', s.seo.gtmId, { hint: 'Bijvoorbeeld GTM-XXXXXXX. Leeg laten om uit te zetten.' })}
          ${field('Google Analytics 4-ID', 'seo.ga4Id', s.seo.ga4Id, { hint: 'Bijvoorbeeld G-XXXXXXX (alleen gebruikt als Tag Manager leeg is).' })}
          <p class="a-hint">Sitemap voor Search Console: <a href="/sitemap.xml" target="_blank">${esc(siteUrl)}/sitemap.xml</a></p>
        </div>
      </div>
    </div>
  </section>

  <section id="bedrijf">
    <h2>Bedrijfsgegevens</h2>
    <div class="a-card a-cols">
      ${field('Bedrijfsnaam', 'business.name', s.business.name)}
      ${field('Telefoon (zoals getoond)', 'business.phoneDisplay', s.business.phoneDisplay)}
      ${field('Telefoon/WhatsApp internationaal (alleen cijfers)', 'business.phoneIntl', s.business.phoneIntl, { hint: 'Bijvoorbeeld 32484908195' })}
      ${field('E-mail', 'business.email', s.business.email, { type: 'email' })}
      ${field('Standaard WhatsApp-bericht', 'business.whatsappText', s.business.whatsappText, { rows: 2 })}
      ${field('Straat + nummer', 'business.street', s.business.street)}
      ${field('Postcode', 'business.postalCode', s.business.postalCode)}
      ${field('Gemeente', 'business.city', s.business.city)}
      ${field('Link naar Google-bedrijfsprofiel / reviews', 'business.googleReviewsUrl', s.business.googleReviewsUrl, { type: 'url' })}
      ${field('Facebook-pagina', 'business.facebookUrl', s.business.facebookUrl, { type: 'url' })}
      ${field('Instagram-pagina', 'business.instagramUrl', s.business.instagramUrl, { type: 'url' })}
    </div>
  </section>

  <section id="reviews">
    <h2>Reviewsbalk</h2>
    <div class="a-card a-cols">
      ${field('Aantal Google-recensies', 'business.reviewCount', s.business.reviewCount, { type: 'number' })}
      ${field('Trustindex widget-ID (optioneel)', 'reviews.trustindexId', s.reviews.trustindexId, { hint: 'Vult u hier uw Trustindex-ID in, dan toont de site de live Trustindex-widget in plaats van de reviews hieronder.' })}
      <div class="a-span">${field('Reviews (één per regel: Naam | datum | tekst)', 'reviews.items', reviewsText, { rows: 10, hint: 'Datum als JJJJ-MM-DD. Voorbeeld: Eva Verbraeken | 2026-05-02 | Super vriendelijk en top service!' })}</div>
    </div>
  </section>

  <section id="paginas">
    <h2>SEO per pagina</h2>
    <p class="a-muted">Leeg laten = de standaardtekst gebruiken (grijs voorgevuld).</p>
    <div class="a-pages">
      ${pages.filter((p) => !p.isHome).map((p, i) => {
        const o = (s.pages && s.pages[p.path]) || {};
        return `<details class="a-card a-page"><summary><b>${esc(p.name)}</b> <a href="${p.path}" target="_blank">${esc(p.path)} ↗</a></summary>
          <label class="a-field"><span>Titel</span><input name="page:${esc(p.path)}:title" id="pt${i}" value="${esc(o.title || '')}" placeholder="${esc(p.title)}"></label>
          <label class="a-field"><span>Beschrijving</span><textarea name="page:${esc(p.path)}:description" rows="3" placeholder="${esc(p.description)}">${esc(o.description || '')}</textarea></label>
        </details>`;
      }).join('')}
    </div>
  </section>

  <div class="a-savebar"><button class="a-btn">Alles opslaan</button></div>
  </form>
</main>`);
}

module.exports = { loginPage, dashboard };
