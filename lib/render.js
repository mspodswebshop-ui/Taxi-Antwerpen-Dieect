'use strict';
const GOOGLE_VERIFY = 'eP04E9y72dPUQucvINqnxO2xDWNkMsKIoIYcIECpVpQ'; // Search Console (www.taxiantwerpendirect.be)
const { SERVICES, BENEFITS, STEPS, FAQS, LOCATIONS, SERVICE_PAGES, REGIONS } = require('./content');
const { POSTS, PRICES } = require('./blog');
const { FAQ_GROUPS } = require('./faqpage');
const eur = (n) => '€' + n;
const NL_MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const nlDate = (d) => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${NL_MONTHS[m - 1]} ${y}`; };

const ASSET_V = process.env.RENDER_GIT_COMMIT ? process.env.RENDER_GIT_COMMIT.slice(0, 8) : String(Date.now()).slice(-8);

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const ICON = {
  wa: '<svg class="ico" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M19.11 17.21c-.27-.13-1.58-.78-1.82-.87-.24-.09-.42-.13-.6.13-.18.27-.69.87-.85 1.05-.15.18-.31.2-.58.07-.27-.13-1.13-.42-2.15-1.33-.79-.71-1.33-1.58-1.48-1.85-.16-.27-.02-.41.11-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.82-1.99-.22-.52-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.24.27-.93.91-.93 2.21 0 1.31.95 2.57 1.08 2.75.13.18 1.87 2.86 4.53 4.01.63.27 1.13.44 1.51.56.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.27.22-.63.22-1.17.15-1.28-.06-.11-.24-.18-.51-.31z"/><path d="M16 .4C7.39.4.4 7.39.4 16c0 3.04.87 5.88 2.38 8.29L.4 31.6l7.5-2.32A15.53 15.53 0 0 0 16 31.6c8.61 0 15.6-6.99 15.6-15.6C31.6 7.39 24.61.4 16 .4zm0 28.36c-2.52 0-4.98-.67-7.13-1.95l-.51-.3-4.45 1.38 1.45-4.33-.33-.53A12.7 12.7 0 0 1 3.3 16C3.3 8.98 8.98 3.3 16 3.3S28.7 8.98 28.7 16 23.02 28.76 16 28.76z"/></svg>',
  phone: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2.02z"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
  users: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  cal: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>',
  chevron: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  gStar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F6BB06" d="m12 1.8 3.1 6.5 7.1.9-5.2 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.8 9.2l7.1-.9z"/></svg>',
  google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
  verified: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1A73E8" d="m12 1 2.6 2.3 3.4-.4.9 3.3 3 1.7-1.3 3.1 1.3 3.1-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.3-3.4.4-.9-3.3-3-1.7L3.4 13 2.1 9.9l3-1.7.9-3.3 3.4.4z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m7.5 12.2 3 3 6-6"/></svg>',
};

function ctx(settings, siteUrl) {
  const b = settings.business;
  const wa = `https://wa.me/${b.phoneIntl}?text=${encodeURIComponent(b.whatsappText)}`;
  const tel = `tel:+${b.phoneIntl}`;
  return { s: settings, b, wa, tel, siteUrl: siteUrl.replace(/\/$/, '') };
}

const waBtn = (c, label, cls = '') => `<a class="btn btn-wa ${cls}" href="${esc(c.wa)}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}<span>${esc(label)}</span></a>`;
const telBtn = (c, label, cls = '') => `<a class="btn btn-tel ${cls}" href="${c.tel}" data-track="phone">${ICON.phone}<span>${esc(label || c.b.phoneDisplay)}</span></a>`;

function img(name, alt, { w = 800, h = 533, lazy = true, cls = '', sizes = '(max-width: 768px) 100vw, 33vw' } = {}) {
  return `<img src="/img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" class="${cls}" sizes="${sizes}">`;
}

/* ---------- Gedeelde stukken ---------- */

const NAV = [['/', 'Home'], ['/#diensten', 'Diensten'], ['/#werkwijze', 'Werkwijze'], ['/#voordelen', 'Voordelen'], ['/#reviews', 'Reviews'], ['/veelgestelde-vragen', 'FAQ'], ['/blog', 'Blog'], ['/#contact', 'Contact']];

function header(c, current) {
  const links = NAV.map(([href, label]) => `<li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  return `
<header class="site-header" id="top">
  <div class="header-inner">
    <nav class="nav-desktop" aria-label="Hoofdmenu"><ul>${links}</ul></nav>
    <a class="logo" href="/" aria-label="${esc(c.b.name)} – naar de homepage">
      <img src="/img/logo-taxi-antwerpen-direct.webp" alt="${esc(c.b.name)} logo" width="500" height="187">
    </a>
    <div class="header-cta">${waBtn(c, 'Direct boeken', 'btn-sm')}</div>
    <button class="burger" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="mobile-menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <div class="mm-backdrop" data-close></div>
  <div class="mm-panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="mm-top">
      <img src="/img/logo-taxi-antwerpen-direct-wit.webp" alt="" width="500" height="188" class="mm-logo">
      <button class="mm-close" type="button" aria-label="Menu sluiten" data-close><span></span><span></span></button>
    </div>
    <nav aria-label="Mobiel menu"><ul class="mm-links">
      ${NAV.map(([href, label], i) => `<li style="--i:${i}"><a href="${href}" data-close>${label}<span aria-hidden="true">→</span></a></li>`).join('')}
    </ul></nav>
    <div class="mm-actions">
      ${waBtn(c, 'Reserveer via WhatsApp')}
      ${telBtn(c, 'Bel ' + c.b.phoneDisplay)}
    </div>
    <p class="mm-note">${ICON.clock} 24/7 bereikbaar – dag en nacht</p>
  </div>
</div>`;
}

function reviewsBlock(c) {
  const r = c.s.reviews;
  if (r.trustindexId) {
    return `<div class="ti-embed"><script defer async src="https://cdn.trustindex.io/loader.js?${esc(r.trustindexId)}"></script></div>`;
  }
  // Exact dezelfde opmaak als de Trustindex-widget (layout 5, dark-background) van de oude site.
  const CDN = 'https://cdn.trustindex.io/assets/platform/Google';
  const stars = (cls = '') => `<span class="ti-stars${cls}">${[1, 2, 3, 4, 5].map((i) => `<img loading="lazy" decoding="async" class="ti-star skip-lazy" src="${CDN}/star/f.svg" alt="Google star ${i}" width="17" height="17" />`).join('')}`;
  const avatar = (it) => {
    if (it.img && /^https:\/\/lh3\.googleusercontent\.com\//.test(it.img)) {
      const base = esc(it.img.replace(/=.*$/, ''));
      return `<img decoding="async" class="skip-lazy" src="${base}=w40-h40-c-rp-mo-br100" srcset="${base}=w80-h80-c-rp-mo-br100 2x" alt="${esc(it.name)} profile picture" loading="lazy" />`;
    }
    const letter = esc((it.name || '?').trim().charAt(0).toUpperCase());
    return `<span class="tad-avatar" aria-hidden="true">${letter}</span>`;
  };
  const items = r.items.map((it) => ` <div data-empty="0" data-time="${Number(it.time) || 0}" class="ti-review-item source-Google ti-image-layout-thumbnail" data-language=""> <div class="ti-inner"> <div class="ti-review-header"> <div class="ti-platform-icon ti-with-tooltip"> <span class="ti-tooltip">Geplaatst op Google</span> <img loading="lazy" decoding="async" class="skip-lazy" src="${CDN}/icon.svg" alt="Google" width="20" height="20" /> </div> <div class="ti-profile-img"> ${avatar(it)} </div> <div class="ti-profile-details"> <div class="ti-name"> ${esc(it.name)} </div> <div class="ti-date"></div> </div> </div> ${stars()}<span class="ti-verified-review ti-verified-platform"><span class="ti-verified-tooltip">Trustindex verifieert dat de oorspronkelijke bron van de recensie Google is.</span></span></span> <div class="ti-review-text-container ti-review-content">${esc(it.text)}</div> <span class="ti-read-more" data-container=".ti-review-content" data-collapse-text="Verbergen" data-open-text="Lees verder"></span> </div> </div> `).join('');
  const reviewsLabel = c.b.googleReviewsUrl
    ? `<a href="${esc(c.b.googleReviewsUrl)}" target="_blank" rel="noopener"><strong>${esc(c.b.reviewCount)} recensies</strong></a>`
    : `<strong>${esc(c.b.reviewCount)} recensies</strong>`;
  return `<link rel="stylesheet" href="/css/trustindex.css?v=${ASSET_V}"><div style="opacity: 0;height: 0 !important;overflow: hidden !important" data-css-url="/css/trustindex.css?v=${ASSET_V}" class="ti-widget ti-goog ti-review-text-mode-readmore ti-text-align-left" data-plugin-version="15.1" data-no-translation="true" data-time-locale="%d %s geleden|vandaag|dag|dagen|week|weken|maand|maanden|jaar|jaar" data-layout-id="5" data-layout-category="slider" data-set-id="dark-background" data-pid="wp-widget" data-language="nl" data-close-locale="Sluiten" data-review-target-width="275" data-css-version="2" data-reply-by-locale="Antwoord van eigenaar" data-only-rating-locale="Deze gebruiker heeft alleen een beoordeling achtergelaten." data-pager-autoplay-timeout="6"> <div class="ti-widget-container ti-col-4"> <div class="ti-footer ti-footer-grid source-Google"> <div class="ti-fade-container"> <div class="ti-rating-text"> <strong class="ti-rating ti-rating-large"> UITSTEKEND </strong> </div> ${stars(' star-lg')}</span> <div class="ti-rating-text"> <span class="nowrap">Gebaseerd op ${reviewsLabel}</span> </div> <div class="ti-large-logo"> <div class="ti-v-center"> <img loading="lazy" decoding="async" class="ti-logo-fb skip-lazy" src="${CDN}/logo.svg" width="150" height="25" alt="Google" /> </div> </div> </div> </div> <div class="ti-reviews-container"> <div class="ti-controls"> <div class="ti-next" aria-label="Volgende recensie" role="button" tabindex="0"></div> <div class="ti-prev" aria-label="Vorige recensie" role="button" tabindex="0"></div> </div> <div class="ti-reviews-container-wrapper"> ${items} </div> <div class="ti-controls-line"> <div class="dot"></div> </div> </div> </div> </div>
<script async src="https://cdn.trustindex.io/loader.js"></script>`;
}

function reviewsSection(c) {
  return `
<section class="reviews" id="reviews" aria-labelledby="reviews-title">
  <div class="container">
    <h2 id="reviews-title" class="title-gold">Wat klanten over ons zeggen</h2>
    <p class="lead-light">Snelle service, nette chauffeurs en tevreden klanten in Antwerpen.</p>
    ${reviewsBlock(c)}
  </div>
</section>`;
}

function ctaSection(c, title = 'Direct een taxi nodig in Antwerpen?') {
  return `
<section class="cta-wrap" aria-labelledby="cta-title">
  <div class="cta">
    <h2 id="cta-title" class="title-gold">${esc(title)}</h2>
    <p>Reserveer eenvoudig uw rit of bel ons direct voor snelle en betrouwbare service, dag en nacht beschikbaar.</p>
    <div class="btn-row center">
      ${telBtn(c, c.b.phoneDisplay, 'btn-gold')}
      ${waBtn(c, 'Reserveren via WhatsApp')}
    </div>
  </div>
</section>`;
}

function faqSection(faqs = FAQS) {
  const half = Math.ceil(faqs.length / 2);
  const col = (list, start) => list.map(([q, a], i) => `
      <details class="faq-item"${start + i === 0 ? ' open' : ''}>
        <summary><span>${esc(q)}</span>${ICON.chevron}</summary>
        <div class="faq-body"><p>${esc(a)}</p></div>
      </details>`).join('');
  return `
<section class="faq" id="faq" aria-labelledby="faq-title">
  <div class="container">
    <h2 id="faq-title" class="title-dark center">Veelgestelde vragen</h2>
    <p class="lead center">Hier vindt u antwoorden op de meest gestelde vragen over onze taxiservice in Antwerpen.</p>
    <div class="faq-grid">
      <div>${col(faqs.slice(0, half), 0)}</div>
      <div>${col(faqs.slice(half), half)}</div>
    </div>
  </div>
</section>`;
}

function areaSection(currentSlug) {
  return `
<section class="area" aria-labelledby="area-title">
  <div class="container">
    <h2 id="area-title" class="title-dark center">Ons werkgebied</h2>
    <p class="lead center">Vanuit Boom en Antwerpen rijden wij door heel België en naar alle grote luchthavens.</p>
    <ul class="chips">
      ${LOCATIONS.map((l) => `<li><a href="/${l.slug}"${l.slug === currentSlug ? ' aria-current="page"' : ''}>${ICON.pin}Taxi ${esc(l.short)}</a></li>`).join('')}
    </ul>
    <p class="center area-more"><a class="btn btn-black" href="/werkgebied">Bekijk ons volledige werkgebied</a></p>
  </div>
</section>`;
}

function footer(c) {
  const b = c.b;
  return `
<footer class="site-footer" id="contact">
  <div class="footer-box">
    <div class="footer-grid">
      <div class="f-col f-about">
        <a href="/" class="f-logo"><img src="/img/logo-taxi-antwerpen-direct-wit.webp" alt="${esc(b.name)} logo" width="500" height="188" loading="lazy"></a>
        <p>Snel en betrouwbaar taxivervoer in Antwerpen.<br>24/7 beschikbaar voor luchthavenvervoer, stadsritten en zakelijke ritten.<br>Comfortabel, veilig en altijd op tijd.</p>
        <h3>Contact</h3>
        <address>
          <a href="${c.tel}" data-track="phone">${ICON.phone}${esc(b.phoneDisplay)}</a>
          <a href="${esc(c.wa)}" target="_blank" rel="noopener" data-track="whatsapp" class="f-wa">${ICON.wa}WhatsApp</a>
          <a href="mailto:${esc(b.email)}" data-track="email">${ICON.mail}${esc(b.email)}</a>
          <span>${ICON.pin}${esc(b.street)}, ${esc(b.postalCode)} ${esc(b.city)}</span>
        </address>
      </div>
      <div class="f-col">
        <h3>Navigatie</h3>
        <ul>${NAV.slice(0, 7).map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
      </div>
      <div class="f-col">
        <h3>Diensten</h3>
        <ul>
          ${SERVICES.map((s) => { const sp = SERVICE_PAGES.find((x) => x.serviceId === s.id); return `<li><a href="${sp ? '/' + sp.slug : '/#' + s.id}">${esc(s.title)}</a></li>`; }).join('')}
          <li><a href="/taxi-gent">Lange afstanden</a></li>
        </ul>
      </div>
      <div class="f-col">
        <h3>Werkgebied</h3>
        <ul>${LOCATIONS.map((l) => `<li><a href="/${l.slug}">Taxi ${esc(l.short)}</a></li>`).join('')}<li><a href="/werkgebied"><strong>Volledig werkgebied</strong></a></li></ul>
      </div>
    </div>
    <div class="f-bottom">© ${new Date().getFullYear()} ${esc(b.name)} · Taxi Antwerpen 24/7</div>
  </div>
<div class="weblity-credit" style="text-align:center;padding:12px 16px 4px;font-size:13px;line-height:1.4;opacity:.7">Made by <a href="https://weblity.onrender.com/" target="_blank" rel="noopener" style="color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px">Digital Direct</a></div>
</footer>
<div class="sticky-bar" role="region" aria-label="Snel reserveren">
  ${waBtn(c, 'Reserveer Taxi', 'sticky-btn')}
  ${telBtn(c, c.b.phoneDisplay, 'sticky-btn btn-black')}
</div>`;
}

/* ---------- Structured data ---------- */

function businessSchema(c) {
  const b = c.b;
  const sameAs = [b.facebookUrl, b.instagramUrl, b.googleReviewsUrl].filter(Boolean);
  return {
    '@type': ['LocalBusiness', 'TaxiService'],
    '@id': `${c.siteUrl}/#business`,
    name: b.name,
    url: `${c.siteUrl}/`,
    logo: `${c.siteUrl}/img/logo-taxi-antwerpen-direct.webp`,
    image: `${c.siteUrl}/img/og-taxi-antwerpen-direct.jpg`,
    description: c.s.seo.description,
    telephone: `+${b.phoneIntl}`,
    email: b.email,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Bancontact, Bankkaart, Payconiq, Instant overschrijving, Factuur',
    address: { '@type': 'PostalAddress', streetAddress: b.street, postalCode: b.postalCode, addressLocality: b.city, addressRegion: b.region, addressCountry: b.country },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }],
    areaServed: [...new Set(['Antwerpen', ...REGIONS.flatMap(([, p]) => p)])].map((n) => ({ '@type': 'Place', name: n })),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Taxidiensten', itemListElement: [
      ...SERVICES.map((sv) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: sv.title, description: sv.text } })),
      ...LOCATIONS.map((l) => ({ '@type': 'Offer', url: `${c.siteUrl}/${l.slug}`, itemOffered: { '@type': 'Service', name: l.h1 } })),
    ] },
    serviceType: 'Taxi',
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/* ---------- Pagina-opbouw ---------- */

function layout(c, { path, title, description, body, schema = [], preloadHero = false, current = '/' }) {
  const s = c.s.seo;
  const url = c.siteUrl + (path === '/' ? '/' : path);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': `${c.siteUrl}/#website`, url: `${c.siteUrl}/`, name: c.b.name, inLanguage: 'nl-BE', publisher: { '@id': `${c.siteUrl}/#business` } },
    businessSchema(c),
    ...schema,
  ] };
  const gtm = s.gtmId && /^GTM-[A-Z0-9]+$/.test(s.gtmId) ? s.gtmId : '';
  const ga4 = s.ga4Id && /^G-[A-Z0-9]+$/.test(s.ga4Id) ? s.ga4Id : '';
  return `<!doctype html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${s.keywords ? `<meta name="keywords" content="${esc(s.keywords)}">` : ''}
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="nl-BE" href="${esc(url)}">
<link rel="alternate" hreflang="x-default" href="${esc(url)}">
<meta name="geo.region" content="BE-VAN">
<meta name="geo.placename" content="Antwerpen">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_BE">
<meta property="og:site_name" content="${esc(c.b.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${c.siteUrl}/img/og-taxi-antwerpen-direct.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.b.name)} – taxi in Antwerpen bij nacht">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${c.siteUrl}/img/og-taxi-antwerpen-direct.jpg">
<meta name="theme-color" content="#000000">
<meta name="format-detection" content="telephone=no">
${[...new Set([s.googleVerification, GOOGLE_VERIFY].filter(Boolean))].map((c) => `<meta name="google-site-verification" content="${esc(c)}">`).join('\n')}
${s.bingVerification ? `<meta name="msvalidate.01" content="${esc(s.bingVerification)}">` : ''}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${preloadHero ? `<link rel="preload" as="image" href="/img/taxi-antwerpen-mercedes-nacht-mobiel.webp" media="(max-width: 768px)" fetchpriority="high">
<link rel="preload" as="image" href="/img/taxi-antwerpen-mercedes-nacht.webp" media="(min-width: 769px)" fetchpriority="high">` : ''}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Poppins:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/css/style.css?v=${ASSET_V}">
${jsonLd(graph)}
${gtm ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');</script>` : ''}
${ga4 && !gtm ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4}');</script>` : ''}
</head>
<body>
${gtm ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : ''}
<a class="skip-link" href="#main">Ga naar de inhoud</a>
${header(c, current)}
<main id="main">
${body}
</main>
${footer(c)}
<script src="/js/site.js?v=${ASSET_V}" defer></script>
</body>
</html>`;
}

function pageMeta(c, p, fallbackTitle, fallbackDesc) {
  const o = (c.s.pages && c.s.pages[p]) || {};
  return { title: o.title || fallbackTitle, description: o.description || fallbackDesc };
}

function renderHome(settings, siteUrl) {
  const c = ctx(settings, siteUrl);
  const h = c.s.hero;
  const meta = pageMeta(c, '/', c.s.seo.title, c.s.seo.description);
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-box">
    <picture class="hero-bg">
      <source media="(max-width: 768px)" srcset="/img/taxi-antwerpen-mercedes-nacht-mobiel.webp">
      <img src="/img/taxi-antwerpen-mercedes-nacht.webp" alt="" width="1536" height="1024" fetchpriority="high" decoding="async">
    </picture>
    <div class="hero-content">
      <span class="badge">${esc(h.badge)}</span>
      <h1 id="hero-title">${esc(h.h1)}</h1>
      <p>${esc(h.line1)}</p>
      <p>${esc(h.line2)}</p>
      <div class="btn-row">
        ${waBtn(c, 'Reserveer Taxi')}
        ${telBtn(c, c.b.phoneDisplay, 'btn-outline')}
      </div>
    </div>
    <ul class="hero-usp">
      <li>${ICON.clock}Altijd op tijd</li>
      <li>${ICON.star}5 Sterren Service</li>
      <li>${ICON.users}Professionele gecertificeerde chauffeurs</li>
    </ul>
  </div>
</section>

<section class="services" id="diensten" aria-labelledby="diensten-title">
  <div class="container">
    <h2 id="diensten-title" class="title-dark center">Onze Taxi Diensten</h2>
    <p class="lead center narrow">Van korte ritten in Antwerpen tot luchthavenvervoer en zakelijke ritten. Wij staan 24/7 klaar voor comfortabel en betrouwbaar vervoer.</p>
    <div class="card-grid">
      ${SERVICES.map((s) => `
      <article class="service-card reveal" id="${s.id}">
        ${img(s.img, s.alt)}
        <div class="service-body">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

${reviewsSection(c)}

<section class="benefits" id="voordelen" aria-labelledby="voordelen-title">
  <div class="container">
    <h2 id="voordelen-title" class="title-dark center">Waarom kiezen voor Taxi Antwerpen Direct?</h2>
    <p class="lead center narrow">Bij Taxi Antwerpen Direct staan comfort, betrouwbaarheid en snelle service centraal. Wij zorgen ervoor dat u veilig, comfortabel en altijd op tijd op uw bestemming aankomt. Onze professionele chauffeurs en nette voertuigen maken iedere rit aangenaam, zowel voor particulieren als zakelijke klanten.</p>
    <div class="benefit-grid">
      ${BENEFITS.map(([t, d]) => `<div class="benefit reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="steps" id="werkwijze" aria-labelledby="werkwijze-title">
  <div class="container steps-inner">
    <div class="steps-img">${img('taxi-chauffeur-met-klant', 'Glimlachende taxichauffeur met tevreden klant op de achterbank', { w: 900, h: 601, sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
    <div class="steps-text">
      <h2 id="werkwijze-title" class="title-gold center">Hoe werkt het?</h2>
      <p class="lead-light center">Binnen enkele minuten eenvoudig uw taxi geregeld in Antwerpen.</p>
      <ol class="step-list">
        ${STEPS.map(([t, d], i) => `<li class="step reveal"><span class="step-num">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>

${ctaSection(c)}
${areaSection()}
${faqSection()}
`;
  const faqSchema = { '@type': 'FAQPage', '@id': `${c.siteUrl}/#faq`, mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const webpage = { '@type': 'WebPage', '@id': `${c.siteUrl}/#webpage`, url: `${c.siteUrl}/`, name: meta.title, description: meta.description, isPartOf: { '@id': `${c.siteUrl}/#website` }, about: { '@id': `${c.siteUrl}/#business` }, inLanguage: 'nl-BE', primaryImageOfPage: `${c.siteUrl}/img/taxi-antwerpen-mercedes-nacht.webp` };
  return layout(c, { path: '/', ...meta, body, schema: [webpage, faqSchema], preloadHero: true, current: '/' });
}

// Drie relevante blogartikels onderaan elke lokale pagina (interne links).
const AIRPORT = /zaventem|schiphol|charleroi|eindhoven|airport|luchthaven/;
function tipsSection(loc) {
  const pick = AIRPORT.test(loc.slug)
    ? ['wat-kost-een-taxi-in-antwerpen', 'ophalen-luchthaven-vertraagde-vlucht', 'hoeveel-bagage-past-in-de-taxi']
    : loc.slug === 'zakelijk-vervoer' ? ['betalen-in-de-taxi', 'taxi-reserveren-antwerpen', 'taxi-antwerpen-dusseldorf-keulen']
    : ['taxi-reserveren-antwerpen', 'hoe-herken-ik-mijn-taxi', 'wat-kost-een-taxi-in-antwerpen'];
  const posts = pick.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean);
  return `
<section class="area area-alt" aria-labelledby="tips-title">
  <div class="container">
    <h2 id="tips-title" class="title-dark center">Handig om te weten</h2>
    <div class="blog-grid">${posts.map((p) => `
      <article class="blog-card"><span class="blog-cat">${esc(p.cat)}</span><h3><a href="/blog/${p.slug}">${esc(p.h1)}</a></h3><p>${esc(p.description)}</p><a class="blog-more" href="/blog/${p.slug}">Lees meer →</a></article>`).join('')}
    </div>
  </div>
</section>`;
}

function renderLocation(settings, siteUrl, loc) {
  const c = ctx(settings, siteUrl);
  const meta = pageMeta(c, '/' + loc.slug, loc.title, loc.description);
  const others = LOCATIONS.filter((l) => l.slug !== loc.slug);
  const price = PRICES.find((x) => x.slug === loc.slug);
  const own = [...(price ? [[`Wat kost een taxi van Antwerpen naar ${loc.short}?`, `Een taxi van Antwerpen naar ${price.to} kost ${eur(price.eur)} (richtprijs). U kunt ook op de meter rijden. Vraag vooraf uw vaste prijs via WhatsApp of telefoon.`]] : []), ...(loc.faq || [])];
  const locFaqs = [...own, ...FAQS.slice(0, Math.max(0, 6 - own.length))];
  const body = `
<nav class="breadcrumb container" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(loc.crumb || `Taxi ${loc.short}`)}</li></ol></nav>
<section class="hero hero-sub" aria-labelledby="hero-title">
  <div class="hero-box">
    <picture class="hero-bg">
      <source media="(max-width: 768px)" srcset="/img/taxi-antwerpen-mercedes-nacht-mobiel.webp">
      <img src="/img/taxi-antwerpen-mercedes-nacht.webp" alt="" width="1536" height="1024" fetchpriority="high" decoding="async">
    </picture>
    <div class="hero-content">
      <span class="badge">${esc(loc.badge || `Taxi ${loc.short} · 24/7`)}</span>
      <h1 id="hero-title">${esc(loc.h1)}</h1>
      <p>${esc(loc.intro)}</p>
      <div class="btn-row">
        ${waBtn(c, 'Reserveer Taxi')}
        ${telBtn(c, c.b.phoneDisplay, 'btn-outline')}
      </div>
    </div>
  </div>
</section>

<section class="loc-content" aria-labelledby="loc-title">
  <div class="container loc-grid">
    <div class="loc-text">
      <h2 id="loc-title" class="title-dark">${esc(loc.why || `Waarom een taxi in ${loc.short} met Taxi Antwerpen Direct?`)}</h2>
      ${loc.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      ${price ? `<p class="price-note">Richtprijs vanaf Antwerpen naar ${esc(price.to)}: <strong>${eur(price.eur)}</strong> · <a href="/blog/wat-kost-een-taxi-in-antwerpen">alle prijzen</a></p>` : ''}
      <ul class="check-list">${loc.points.map((p) => `<li>${ICON.check}${esc(p)}</li>`).join('')}</ul>
      <div class="btn-row">${waBtn(c, 'Vraag een prijs via WhatsApp')}${telBtn(c, 'Bel ons', 'btn-black')}</div>
    </div>
    <aside class="loc-card">
      <h3>Snel reserveren</h3>
      <p>Stuur ons uw ophaaladres, bestemming en tijdstip via WhatsApp en ontvang snel een bevestiging.</p>
      <ol class="mini-steps">${STEPS.map(([t]) => `<li>${esc(t)}</li>`).join('')}</ol>
      ${waBtn(c, 'WhatsApp ons', 'btn-block')}
      ${telBtn(c, c.b.phoneDisplay, 'btn-block btn-black')}
    </aside>
  </div>
</section>

<section class="services compact" aria-labelledby="diensten-title">
  <div class="container">
    <h2 id="diensten-title" class="title-dark center">${esc(loc.servicesTitle || `Onze diensten in ${loc.short}`)}</h2>
    <div class="card-grid">
      ${SERVICES.filter((s) => s.id !== loc.serviceId).slice(0, 3).map((s) => `
      <article class="service-card reveal">
        ${img(s.img, s.alt)}
        <div class="service-body"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
      </article>`).join('')}
    </div>
  </div>
</section>

${tipsSection(loc)}
${reviewsSection(c)}
${ctaSection(c, loc.cta || `Taxi nodig in ${loc.short}?`)}
<section class="area" aria-labelledby="area-title">
  <div class="container">
    <h2 id="area-title" class="title-dark center">Ook actief in</h2>
    <ul class="chips">${others.map((l) => `<li><a href="/${l.slug}">${ICON.pin}Taxi ${esc(l.short)}</a></li>`).join('')}</ul>
  </div>
</section>
${faqSection(locFaqs)}
`;
  const url = `${c.siteUrl}/${loc.slug}`;
  const schema = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: meta.title, description: meta.description, isPartOf: { '@id': `${c.siteUrl}/#website` }, inLanguage: 'nl-BE' },
    { '@type': 'Service', '@id': `${url}#service`, name: loc.h1, serviceType: 'Taxi', description: meta.description, provider: { '@id': `${c.siteUrl}/#business` }, areaServed: { '@type': 'Place', name: loc.name }, availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: `+${c.b.phoneIntl}`, contactType: 'reservations', availableLanguage: ['nl', 'en', 'fr'] } } },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: locFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${c.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: loc.crumb || `Taxi ${loc.short}`, item: url },
    ] },
  ];
  return layout(c, { path: '/' + loc.slug, ...meta, body, schema, current: '' });
}

function renderWerkgebied(settings, siteUrl) {
  const c = ctx(settings, siteUrl);
  const meta = pageMeta(c, '/werkgebied', 'Werkgebied taxi Antwerpen en omgeving | Taxi Antwerpen Direct',
    'Taxi Antwerpen Direct rijdt 24/7 in Antwerpen, de Rupelstreek, de Zuidrand, de Kempen, Mechelen en naar alle luchthavens. Bekijk ons werkgebied of bel +32 484 90 81 95.');
  const pageFor = (place) => LOCATIONS.find((l) => place.toLowerCase().startsWith(l.short.toLowerCase()) || l.name.toLowerCase() === place.toLowerCase());
  const chip = (place) => { const l = pageFor(place); return l ? `<li><a href="/${l.slug}">${ICON.pin}Taxi ${esc(place)}</a></li>` : `<li><span>${ICON.pin}Taxi ${esc(place)}</span></li>`; };
  const all = REGIONS.flatMap(([, p]) => p);
  const body = `
<nav class="breadcrumb container" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li aria-current="page">Werkgebied</li></ol></nav>
<section class="loc-content" aria-labelledby="wg-title">
  <div class="container">
    <h1 id="wg-title" class="title-dark center">Ons werkgebied: taxi in Antwerpen en omgeving</h1>
    <p class="lead center">Vanuit onze basis in Boom rijden wij 24/7 in heel de regio Antwerpen, en voor langere ritten door heel België en naar Nederland. Staat uw gemeente er niet bij? Stuur ons gerust een bericht: wij rijden ook daar.</p>
    <div class="btn-row center">${waBtn(c, 'Reserveer via WhatsApp')}${telBtn(c, c.b.phoneDisplay, 'btn-black')}</div>
  </div>
</section>
${REGIONS.map(([region, places], i) => `
<section class="area${i % 2 ? '' : ' area-alt'}" aria-labelledby="r${i}">
  <div class="container">
    <h2 id="r${i}" class="title-dark center">Taxi in ${esc(region)}</h2>
    <ul class="chips">${places.map(chip).join('')}</ul>
  </div>
</section>`).join('')}
${reviewsSection(c)}
${ctaSection(c, 'Taxi nodig in uw gemeente?')}
`;
  const url = `${c.siteUrl}/werkgebied`;
  const schema = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: meta.title, description: meta.description, isPartOf: { '@id': `${c.siteUrl}/#website` }, inLanguage: 'nl-BE' },
    { '@type': 'Service', '@id': `${url}#service`, name: 'Taxivervoer in Antwerpen en omgeving', serviceType: 'Taxi', provider: { '@id': `${c.siteUrl}/#business` }, areaServed: all.map((name) => ({ '@type': 'Place', name })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${c.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Werkgebied', item: url },
    ] },
  ];
  return layout(c, { path: '/werkgebied', ...meta, body, schema, current: '' });
}

/* ---------- Blog ---------- */

function priceTable() {
  return `<div class="table-wrap"><table class="price-table"><thead><tr><th>Van Antwerpen naar</th><th>Richtprijs</th></tr></thead><tbody>${PRICES.map((p) => `<tr><td><a href="/${p.slug}">${esc(p.to)}</a></td><td>${eur(p.eur)}</td></tr>`).join('')}</tbody></table></div>`;
}

function renderBlogIndex(settings, siteUrl) {
  const c = ctx(settings, siteUrl);
  const meta = pageMeta(c, '/blog', 'Blog en tips over taxi in Antwerpen | Taxi Antwerpen Direct',
    'Praktische tips over taxi in Antwerpen: prijzen, reserveren, bagage, betalen, kinderen en ophalen aan de luchthaven. Duidelijke antwoorden van Taxi Antwerpen Direct.');
  const body = `
<nav class="breadcrumb container" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li aria-current="page">Blog</li></ol></nav>
<section class="loc-content blog" aria-labelledby="blog-title">
  <div class="container">
    <h1 id="blog-title" class="title-dark center">Blog: tips en antwoorden over taxi in Antwerpen</h1>
    <p class="lead center">Wat kost een taxi, hoeveel bagage past erin, hoe betaalt u? Hier vindt u korte, duidelijke antwoorden.</p>
    <div class="blog-grid">
      ${POSTS.map((p) => `
      <article class="blog-card">
        <span class="blog-cat">${esc(p.cat)}</span>
        <h2><a href="/blog/${p.slug}">${esc(p.h1)}</a></h2>
        <p>${esc(p.description)}</p>
        <a class="blog-more" href="/blog/${p.slug}">Lees meer →</a>
      </article>`).join('')}
    </div>
  </div>
</section>
${ctaSection(c)}
`;
  const url = `${c.siteUrl}/blog`;
  const schema = [
    { '@type': 'Blog', '@id': `${url}#blog`, url, name: meta.title, description: meta.description, inLanguage: 'nl-BE', publisher: { '@id': `${c.siteUrl}/#business` },
      blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.h1, url: `${url}/${p.slug}`, datePublished: p.date })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${c.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
    ] },
  ];
  return layout(c, { path: '/blog', ...meta, body, schema, current: '/blog' });
}

function renderBlogPost(settings, siteUrl, post) {
  const c = ctx(settings, siteUrl);
  const path = `/blog/${post.slug}`;
  const meta = pageMeta(c, path, post.title, post.description);
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const body = `
<nav class="breadcrumb container" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li><a href="/blog">Blog</a></li><li aria-current="page">${esc(post.h1)}</li></ol></nav>
<article class="loc-content blog-post">
  <div class="container blog-body">
    <span class="blog-cat">${esc(post.cat)}</span>
    <h1 class="title-dark">${esc(post.h1)}</h1>
    <p class="blog-date">Gepubliceerd op <time datetime="${post.date}">${nlDate(post.date)}</time>${post.updated !== post.date ? ` · bijgewerkt op <time datetime="${post.updated}">${nlDate(post.updated)}</time>` : ''}</p>
    <p class="blog-intro">${esc(post.intro)}</p>
    ${post.sections.map((sec) => `
    <h2>${esc(sec.h)}</h2>
    ${(sec.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}
    ${sec.table ? priceTable() : ''}
    ${sec.list ? `<ul class="check-list">${sec.list.map((t) => `<li>${ICON.check}${esc(t)}</li>`).join('')}</ul>` : ''}`).join('')}
    <div class="btn-row">${waBtn(c, 'Reserveer via WhatsApp')}${telBtn(c, c.b.phoneDisplay, 'btn-black')}</div>
    <p class="blog-link">👉 <a href="${post.link.href}">${esc(post.link.label)}</a></p>
  </div>
</article>
${faqSection(post.faq)}
<section class="area" aria-labelledby="more-title">
  <div class="container">
    <h2 id="more-title" class="title-dark center">Lees ook</h2>
    <div class="blog-grid">${others.map((p) => `
      <article class="blog-card"><span class="blog-cat">${esc(p.cat)}</span><h3><a href="/blog/${p.slug}">${esc(p.h1)}</a></h3><a class="blog-more" href="/blog/${p.slug}">Lees meer →</a></article>`).join('')}
    </div>
  </div>
</section>
${ctaSection(c)}
`;
  const url = c.siteUrl + path;
  const schema = [
    { '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url, url, headline: post.h1, description: meta.description, inLanguage: 'nl-BE',
      datePublished: post.date, dateModified: post.updated, image: `${c.siteUrl}/img/og-taxi-antwerpen-direct.jpg`,
      author: { '@id': `${c.siteUrl}/#business` }, publisher: { '@id': `${c.siteUrl}/#business` }, articleSection: post.cat },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: post.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${c.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${c.siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.h1, item: url },
    ] },
  ];
  return layout(c, { path, ...meta, body, schema, current: '/blog' }).replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
}

function renderFaqPage(settings, siteUrl) {
  const c = ctx(settings, siteUrl);
  const meta = pageMeta(c, '/veelgestelde-vragen', 'Veelgestelde vragen over taxi in Antwerpen | Taxi Antwerpen Direct',
    'Antwoorden over taxi in Antwerpen: prijzen (Zaventem €95), reserveren, betalen met Bancontact of Payconiq, bagage, kinderzitje, rolstoel en luchthavenritten.');
  const all = FAQ_GROUPS.flatMap(([, qs]) => qs);
  const body = `
<nav class="breadcrumb container" aria-label="Kruimelpad"><ol><li><a href="/">Home</a></li><li aria-current="page">Veelgestelde vragen</li></ol></nav>
<section class="loc-content" aria-labelledby="fp-title">
  <div class="container blog-body">
    <h1 id="fp-title" class="title-dark">Veelgestelde vragen over taxi in Antwerpen</h1>
    <p class="blog-intro">Korte antwoorden op de vragen die klanten ons het vaakst stellen. Staat uw vraag er niet bij? Stuur ons een WhatsApp-bericht of bel ${esc(c.b.phoneDisplay)}, dag en nacht.</p>
    <nav class="faq-toc" aria-label="Onderwerpen"><ul class="chips">${FAQ_GROUPS.map(([g], i) => `<li><a href="#onderwerp-${i}">${esc(g)}</a></li>`).join('')}</ul></nav>
    ${FAQ_GROUPS.map(([g, qs], i) => `
    <h2 id="onderwerp-${i}">${esc(g)}</h2>
    ${qs.map(([q, a, link]) => `
    <details class="faq-item">
      <summary><span>${esc(q)}</span>${ICON.chevron}</summary>
      <div class="faq-body"><p>${esc(a)}${link ? ` <a href="${link}">Meer info</a>` : ''}</p></div>
    </details>`).join('')}`).join('')}
    <div class="btn-row">${waBtn(c, 'Stel uw vraag via WhatsApp')}${telBtn(c, c.b.phoneDisplay, 'btn-black')}</div>
  </div>
</section>
${ctaSection(c)}
`;
  const url = `${c.siteUrl}/veelgestelde-vragen`;
  const schema = [
    { '@type': 'FAQPage', '@id': `${url}#faq`, url, name: meta.title, inLanguage: 'nl-BE', mainEntity: all.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${c.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Veelgestelde vragen', item: url },
    ] },
  ];
  return layout(c, { path: '/veelgestelde-vragen', ...meta, body, schema, current: '/veelgestelde-vragen' });
}

function render404(settings, siteUrl) {
  const c = ctx(settings, siteUrl);
  const body = `
<section class="notfound container">
  <h1 class="title-dark">Deze pagina bestaat niet</h1>
  <p class="lead">Geen zorgen, uw taxi staat wel klaar. Ga terug naar de homepage of reserveer meteen.</p>
  <div class="btn-row center"><a class="btn btn-black" href="/">Naar de homepage</a>${waBtn(c, 'Reserveer via WhatsApp')}</div>
</section>`;
  return layout(c, { path: '/404', title: `Pagina niet gevonden – ${c.b.name}`, description: c.s.seo.description, body }).replace('index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', 'noindex, follow');
}

module.exports = { renderHome, renderLocation, renderWerkgebied, renderBlogIndex, renderBlogPost, renderFaqPage, render404, POSTS, esc, LOCATIONS, SERVICE_PAGES };
