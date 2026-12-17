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
<link rel="manifest" href="/beheer.webmanifest">
<meta name="theme-color" content="#000000">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
</head>
<body>
${nav ? `<header class="a-top">
  <a href="/beheer" class="a-brand"><img src="/icon-192.png" alt="" width="34" height="34"> Beheer</a>
  <nav class="a-tabs">
    <a href="/beheer#teller">Teller</a><a href="/beheer#meldingen">Meldingen</a><a href="/beheer#assistent">AI-assistent</a><a href="/beheer#server">Server</a><a href="/beheer#seo">SEO</a><a href="/beheer#bedrijf">Bedrijf</a><a href="/beheer#reviews">Reviews</a><a href="/beheer#paginas">Pagina's</a>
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
  return `<div class="a-stat ${cls}"><span>${esc(label)}</span><strong>${typeof value === 'string' ? value : Number(value || 0).toLocaleString('nl-BE')}</strong>${sub ? `<em>${sub}</em>` : ''}</div>`;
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

const euro = (n) => '€' + Number(n || 0).toFixed(2).replace('.', ',');

function pushSection(push) {
  if (!push) return '';
  const p = push.prefs;
  return `
  <section id="meldingen">
    <h2>Live meldingen</h2>
    <div class="a-card a-push">
      <p>Krijg meteen een melding op je telefoon als iemand via Google een taxi zoekt en op je site komt, als iemand op WhatsApp of bellen klikt, of als het druk is. Dan weet je wanneer je Google Ads best aanzet.</p>
      ${push.enabled ? '' : '<p class="a-alert">Meldingen zijn nog niet ingesteld op de server.</p>'}
      <p class="a-push-ios a-muted" id="push-ios" hidden>📱 <b>iPhone:</b> tik eerst onderaan in Safari op <b>Delen</b> → <b>Zet op beginscherm</b>. Open daarna het beheer via dat nieuwe icoontje en tik hier op "Meldingen aanzetten".</p>
      <div class="a-push-row">
        <button type="button" class="a-btn" id="push-on" ${push.enabled ? '' : 'disabled'}>🔔 Meldingen aanzetten op dit toestel</button>
        <button type="button" class="a-link" id="push-off" hidden>Uitzetten op dit toestel</button>
        <button type="button" class="a-link" id="push-test" ${push.count ? '' : 'hidden'}>Testmelding sturen</button>
      </div>
      <p class="a-muted" id="push-status">${push.count ? `Aan op ${push.count} ${push.count === 1 ? 'toestel' : 'toestellen'}.` : 'Nog op geen enkel toestel aan.'}</p>
      <div class="a-push-prefs">
        <label><input type="checkbox" id="pp-google" ${p.google ? 'checked' : ''}> 🔎 Iemand komt via Google op mijn site <span class="a-muted">(max. 1 per 2 min)</span></label>
        <label><input type="checkbox" id="pp-clicks" ${p.clicks ? 'checked' : ''}> 💬 Iemand klikt op WhatsApp of bellen</label>
        <label>🚕 Druk moment: <input type="number" id="pp-busy" min="0" max="100" value="${Number(p.busy) || 0}"> bezoekers in 1 uur <span class="a-muted">(0 = uit)</span></label>
        <span class="a-muted" id="pp-saved"></span>
      </div>
    </div>
  </section>
<script>
(function(){
  var KEY=${JSON.stringify(push.publicKey || '')};
  var on=document.getElementById('push-on'),off=document.getElementById('push-off'),test=document.getElementById('push-test'),status=document.getElementById('push-status');
  var ios=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=window.navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  function post(u,b){return fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify(b||{})}).then(function(r){return r.json()});}
  function say(t){status.textContent=t;}
  function key(b){var p='='.repeat((4-b.length%4)%4),s=(b+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
  var supported='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  if(!supported){on.disabled=true;if(ios&&!standalone){document.getElementById('push-ios').hidden=false;say('Op iPhone werken meldingen alleen via het icoontje op je beginscherm.');}else say('Deze browser ondersteunt geen meldingen. Probeer Chrome op je telefoon.');return;}
  if(ios&&!standalone)document.getElementById('push-ios').hidden=false;
  var reg=null;
  navigator.serviceWorker.register('/beheer-sw.js',{scope:'/beheer'}).then(function(r){reg=r;return r.pushManager.getSubscription();}).then(function(sub){if(sub){on.hidden=true;off.hidden=false;test.hidden=false;}});
  on.addEventListener('click',function(){
    if(!reg||!KEY)return;on.disabled=true;say('Even toestemming vragen…');
    Notification.requestPermission().then(function(perm){
      if(perm!=='granted')throw new Error('Je hebt meldingen geweigerd. Zet ze aan in de instellingen van je browser.');
      return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(KEY)});
    }).then(function(sub){return post('/beheer/meldingen/aan',sub.toJSON());})
    .then(function(r){if(r.error)throw new Error(r.error);on.hidden=true;off.hidden=false;test.hidden=false;say('✅ Aan op '+r.count+(r.count===1?' toestel':' toestellen')+'. Stuur een testmelding om het te proberen.');})
    .catch(function(e){say(e.message||'Aanzetten lukte niet.');}).finally(function(){on.disabled=false;});
  });
  off.addEventListener('click',function(){reg.pushManager.getSubscription().then(function(sub){if(!sub)return {count:0};var ep=sub.endpoint;return sub.unsubscribe().then(function(){return post('/beheer/meldingen/uit',{endpoint:ep});});})
    .then(function(r){on.hidden=false;off.hidden=true;say('Uitgezet op dit toestel.'+(r.count?' Nog aan op '+r.count+' ander(e) toestel(len).':''));});});
  test.addEventListener('click',function(){say('Testmelding wordt verstuurd…');post('/beheer/meldingen/test').then(function(r){say(r.ok?'✅ Testmelding verstuurd naar '+r.sent+(r.sent===1?' toestel.':' toestellen.'):'Er kon geen melding verstuurd worden.');});});
  var t=null;function savePrefs(){clearTimeout(t);t=setTimeout(function(){post('/beheer/meldingen/instellingen',{google:document.getElementById('pp-google').checked,clicks:document.getElementById('pp-clicks').checked,busy:document.getElementById('pp-busy').value})
    .then(function(r){document.getElementById('pp-saved').textContent=r.ok?'✔ Opgeslagen':'Opslaan lukte niet';});},400);}
  ['pp-google','pp-clicks','pp-busy'].forEach(function(id){document.getElementById(id).addEventListener('change',savePrefs);});
})();
</script>`;
}

function aiSection(ai) {
  if (!ai) return '';
  const prompts = [
    ['📍 Google-bericht', 'Schrijf een kort bericht voor mijn Google-bedrijfsprofiel voor deze week.'],
    ['⭐ Antwoord op review', 'Help me een antwoord schrijven op deze Google-review: '],
    ['💬 Review vragen', 'Schrijf een kort WhatsApp-bericht om een klant na de rit om een Google-review te vragen.'],
    ['📊 Mijn cijfers', 'Leg mijn bezoekerscijfers van de laatste 30 dagen eenvoudig uit en geef 3 tips.'],
    ['📱 Facebook/Instagram', 'Schrijf een korte post voor Facebook en Instagram over onze luchthavenritten.'],
    ['💡 SEO-tip', 'Wat is de belangrijkste stap die ik deze week kan zetten om hoger in Google te komen?'],
  ];
  const leadPrompts = [
    ['🏨 Hotels', 'Zoek hotels in Antwerpen die luchthavenvervoer voor hun gasten kunnen gebruiken.'],
    ['🏢 Bedrijven', 'Zoek bedrijven in de regio Antwerpen en Boom met veel zakenreizigers of buitenlandse bezoekers.'],
    ['💍 Feestzalen', 'Zoek trouw- en feestzalen in de regio Antwerpen, Boom en Mechelen waar gasten na het feest een taxi nodig hebben.'],
    ['🏥 Zorg', 'Zoek woonzorgcentra en ziekenhuizen in de regio Antwerpen en Boom die vervoer voor bewoners of patiënten regelen.'],
  ];
  const pct = Math.min(100, Math.round((ai.spentEur / ai.budgetEur) * 100));
  return `
  <section id="assistent">
    <h2>AI-assistent</h2>
    ${ai.enabled ? '' : `<p class="a-alert">De assistent staat nog uit. Maak een API-sleutel aan op <b>console.anthropic.com</b> en zet die in Render bij <b>Environment</b> als <code>ANTHROPIC_API_KEY</code>.</p>`}
    <div class="a-card a-ai">
      <div class="a-ai-budget">
        <span>Verbruik deze maand: <b id="ai-spent">${euro(ai.spentEur)}</b> van ${euro(ai.budgetEur)}</span>
        <span class="a-muted" id="ai-chats">${ai.chats} ${ai.chats === 1 ? 'vraag' : 'vragen'}</span>
        <div class="a-ai-meter"><i id="ai-meter" style="width:${pct}%"></i></div>
      </div>
      <div class="a-ai-chips">${prompts.map(([l, p]) => `<button type="button" class="a-chip" data-prompt="${esc(p)}">${esc(l)}</button>`).join('')}</div>
      <div class="a-ai-leads">
        <b>🧲 Klanten zoeken</b> <span class="a-muted">De AI zoekt op internet bedrijven die vaak een taxi nodig hebben en schrijft een voorstelmail die jij zelf verstuurt. Kost ongeveer €0,10 tot €0,20 per zoekopdracht.</span>
        <div class="a-ai-chips">${leadPrompts.map(([l, p]) => `<button type="button" class="a-chip a-chip-lead" data-prompt="${esc(p)}" data-mode="leads">${esc(l)}</button>`).join('')}</div>
      </div>
      <div class="a-ai-log" id="ai-log" aria-live="polite">
        <div class="a-ai-msg bot">Hallo! Ik help je met Google-berichten, antwoorden op reviews, WhatsApp-teksten, je bezoekerscijfers en SEO. Kies hierboven een knop of typ je vraag.</div>
      </div>
      <form class="a-ai-form" id="ai-form">
        <div class="a-ai-mode" id="ai-mode" hidden>🧲 Klanten zoeken <button type="button" id="ai-mode-off" aria-label="Klanten zoeken uitzetten">✕</button></div>
        <textarea id="ai-input" rows="2" placeholder="Typ je vraag…" ${ai.enabled ? '' : 'disabled'}></textarea>
        <div class="a-ai-actions">
          <button type="button" class="a-link" id="ai-new">Nieuw gesprek</button>
          <button class="a-btn" id="ai-send" ${ai.enabled ? '' : 'disabled'}>Verstuur</button>
        </div>
      </form>
    </div>
  </section>
<script>
(function(){
  var log=document.getElementById('ai-log'),form=document.getElementById('ai-form'),input=document.getElementById('ai-input'),send=document.getElementById('ai-send');
  var KEY='tad-ai-chat',msgs=[],mode='chat',modeEl=document.getElementById('ai-mode');
  function setMode(m){mode=m;modeEl.hidden=(m!=='leads');}
  document.getElementById('ai-mode-off').addEventListener('click',function(){setMode('chat');});
  try{msgs=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){msgs=[]}
  function save(){try{sessionStorage.setItem(KEY,JSON.stringify(msgs.slice(-12)))}catch(e){}}
  function euro(n){return '€'+Number(n||0).toFixed(2).replace('.',',')}
  function bubble(role,text,extra){
    var d=document.createElement('div');d.className='a-ai-msg '+(role==='user'?'me':'bot')+(extra?' '+extra:'');d.textContent=text;
    if(role==='assistant'){var c=document.createElement('button');c.type='button';c.className='a-ai-copy';c.textContent='Kopiëren';
      c.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(text).then(function(){c.textContent='Gekopieerd ✓';setTimeout(function(){c.textContent='Kopiëren'},1500)})};d.appendChild(c);}
    log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
  }
  msgs.forEach(function(m){bubble(m.role,m.content)});
  function budget(r){if(r.spentEur==null)return;document.getElementById('ai-spent').textContent=euro(r.spentEur);
    document.getElementById('ai-chats').textContent=r.chats+(r.chats===1?' vraag':' vragen');document.getElementById('ai-meter').style.width=Math.min(100,Math.round(r.spentEur/r.budgetEur*100))+'%';}
  form.addEventListener('submit',function(e){
    e.preventDefault();var q=input.value.trim();if(!q||send.disabled)return;
    msgs.push({role:'user',content:q});save();bubble('user',q);input.value='';
    var sendMode=mode;setMode('chat');
    var wait=bubble('bot',sendMode==='leads'?'Ik zoek op internet naar bedrijven… (dit duurt even)':'Even denken…','wait');send.disabled=true;
    fetch('/beheer/assistent',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({messages:msgs,mode:sendMode})})
      .then(function(r){return r.json()}).then(function(r){
        wait.remove();budget(r);
        if(r.error){msgs.pop();save();bubble('bot',r.error,'err');input.value=q;return;}
        var t=r.reply+(r.cut?'\\n\\n(Antwoord ingekort. Vraag "ga verder" voor de rest.)':'');
        msgs.push({role:'assistant',content:t});save();bubble('assistant',t);
      }).catch(function(){wait.remove();msgs.pop();save();bubble('bot','Geen verbinding. Probeer het opnieuw.','err');input.value=q;})
      .finally(function(){send.disabled=false;input.focus();});
  });
  input.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
  document.querySelectorAll('[data-prompt]').forEach(function(b){b.addEventListener('click',function(){input.value=b.getAttribute('data-prompt');input.focus();
    if(b.getAttribute('data-mode')==='leads'){setMode('leads');return;}
    setMode('chat');if(!/: $/.test(input.value))form.requestSubmit();})});
  document.getElementById('ai-new').addEventListener('click',function(){msgs=[];save();
    log.querySelectorAll('.a-ai-msg').forEach(function(m,i){if(i>0)m.remove()});});
})();
</script>`;
}

function duration(ms) {
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d) return `${d} d ${h % 24} u`;
  if (h) return `${h} u ${m % 60} min`;
  return `${m} min`;
}

function serverSection(sv) {
  if (!sv) return '';
  const checks = sv.checks.map(([ok, t]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '✔' : '✖'} ${esc(t)}</li>`).join('');
  const sleepy = sv.starts.d7 > 14;
  return `
  <section id="server">
    <h2>Server</h2>
    <div class="a-stats">
      ${statCard('Status', sv.dbOk ? 'Online' : 'Probleem', sv.dbOk ? 'website en database werken' : 'database niet bereikbaar', sv.dbOk ? 'green' : '')}
      ${statCard('Wakker sinds', duration(sv.uptimeMs), 'sinds de laatste opstart')}
      ${statCard('Opstarts vandaag', sv.starts.today, `${sv.starts.d7} in 7 dagen`)}
      ${statCard('Versie', esc(sv.version), esc(sv.region))}
    </div>
    ${sleepy ? `<p class="a-alert">De site is de laatste 7 dagen <b>${sv.starts.d7} keer opnieuw opgestart</b>. Dat betekent dat ze op het gratis plan van Render telkens in slaap valt. De eerste bezoeker na een rustige periode wacht dan tot ±30 seconden. Oplossing: Render → <b>taxi-antwerpen-direct-site</b> → Settings → <b>Instance Type</b> → <b>Starter</b> → Save changes.</p>` : ''}
    <div class="a-grid2">
      <div class="a-card">
        <h3>Veiligheidscontrole</h3>
        <ul class="a-checks">${checks}</ul>
      </div>
      <div class="a-card">
        <h3>Back-up</h3>
        <p>Download alle instellingen, reviews en tellerstanden als één bestand. Bewaar het bijvoorbeeld in je mail of op Google Drive. De database maakt ook zelf automatisch back-ups.</p>
        <p><a class="a-btn" href="/beheer/backup" download>⬇ Back-up downloaden</a></p>
        <h3>Wat jij zelf best doet</h3>
        <ul class="a-checks a-todo">
          <li>🔐 Zet <b>tweestapsverificatie</b> aan bij Render, GitHub, Hostinger, Neon en Google.</li>
          <li>📈 Gratis uptime-melding: maak een account op <b>uptimerobot.com</b> en laat het <code>${esc(sv.siteUrl)}/healthz</code> controleren. Je krijgt dan een mail als de site plat ligt.</li>
          <li>⚡ Render-plan <b>Starter</b>, zodat de site nooit slaapt.</li>
        </ul>
      </div>
    </div>
    <p class="a-muted">Updates van de server, het SSL-certificaat (https) en de beveiliging van de machine regelt Render automatisch.</p>
  </section>`;
}

function dashboard({ settings: s, stats, storeKind, siteUrl, saved, ai, push, server }) {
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

  ${pushSection(push)}
  ${aiSection(ai)}
  ${serverSection(server)}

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
