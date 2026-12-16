# Taxi Antwerpen Direct

Website + beheerpaneel voor **Taxi Antwerpen Direct** (taxiantwerpendirect.be).
Snelle Node.js-site zonder WordPress, met hetzelfde design als de vorige site.

## Wat zit erin

- **Website** – homepage + 7 lokale SEO-pagina's (`/taxi-zaventem`, `/taxi-mechelen`, `/taxi-boom`, …).
  Volledig responsive, mooi hamburgermenu op telefoon, groene WhatsApp-knoppen, reviewsbalk.
- **SEO** – titel/beschrijving per pagina, canonical, Open Graph, structured data
  (LocalBusiness, FAQ, Breadcrumbs, Service), `sitemap.xml`, `robots.txt`, snelle WebP-afbeeldingen.
- **Beheer** op `/beheer` – bezoekersteller (vandaag / 7 / 30 dagen / totaal, WhatsApp- en belklikken,
  bronnen, apparaten) en alle SEO-instellingen, bedrijfsgegevens en reviews aanpasbaar.
  De teller gebruikt geen cookies en slaat geen IP-adressen op.

## Instellingen (omgevingsvariabelen)

| Variabele | Uitleg |
|---|---|
| `ADMIN_PASSWORD` | Wachtwoord voor `/beheer` (verplicht om het beheer te gebruiken) |
| `DATABASE_URL` | Postgres-database, zodat teller en instellingen bewaard blijven |
| `ANTHROPIC_API_KEY` | Sleutel van console.anthropic.com voor de AI-assistent in het beheer (leeg = assistent uit) |
| `AI_BUDGET_EUR` | Harde maandlimiet voor de AI-assistent (standaard `2`) |
| `AI_MODEL` | Claude-model voor de assistent (standaard `claude-opus-5-5`) |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | Sleutels voor live meldingen op de telefoon (maak ze met `npx web-push generate-vapid-keys`) |
| `SITE_URL` | Hoofdadres van de site, standaard `https://www.taxiantwerpendirect.be` |
| `SESSION_SECRET` | Willekeurige geheime tekst voor de inlog-cookie |

Zonder `DATABASE_URL` wordt alles in `data/site.json` bewaard (op Render gratis gaat dat verloren bij een herstart).

## Lokaal starten

```bash
npm install
ADMIN_PASSWORD=geheim npm start
```

Open daarna http://localhost:3000 en http://localhost:3000/beheer.

## Op Render

`render.yaml` beschrijft de dienst. Na het koppelen van de domeinnaam in Render:
1. zet `SITE_URL` op het echte adres;
2. dien `https://www.taxiantwerpendirect.be/sitemap.xml` in bij Google Search Console.
