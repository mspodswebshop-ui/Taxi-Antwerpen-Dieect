'use strict';
// Opslag voor instellingen en bezoekersteller.
// Met DATABASE_URL (Postgres) blijft alles bewaard; zonder valt hij terug op een JSON-bestand.
const fs = require('fs');
const path = require('path');

const KEEP_VISITOR_DAYS = 2;

function today(d = new Date()) {
  // Belgische datum, zodat "vandaag" klopt rond middernacht.
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(d);
}

function daysAgo(n) {
  return today(new Date(Date.now() - n * 86400000));
}

class FileStore {
  constructor(file) {
    this.file = file;
    this.data = { settings: {}, stats: {}, visitors: {} };
    try {
      this.data = { ...this.data, ...JSON.parse(fs.readFileSync(file, 'utf8')) };
    } catch (_) { /* nieuw bestand */ }
    this.timer = null;
  }
  async init() { fs.mkdirSync(path.dirname(this.file), { recursive: true }); }
  save() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      const tmp = this.file + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(this.data));
      fs.renameSync(tmp, this.file);
    }, 500);
  }
  async getSettings() { return this.data.settings; }
  async saveSettings(s) { this.data.settings = s; this.save(); }
  async incr(day, metric, key) { return this.add(day, metric, key, 1); }
  async add(day, metric, key, n) {
    const d = (this.data.stats[day] ||= {});
    const m = (d[metric] ||= {});
    m[key] = (m[key] || 0) + n;
    this.save();
  }
  async addVisitor(day, hash) {
    const list = (this.data.visitors[day] ||= []);
    if (list.includes(hash)) return false;
    list.push(hash);
    for (const k of Object.keys(this.data.visitors)) if (k < daysAgo(KEEP_VISITOR_DAYS)) delete this.data.visitors[k];
    this.save();
    return true;
  }
  async rows(fromDay) {
    const out = [];
    for (const [day, metrics] of Object.entries(this.data.stats)) {
      if (day < fromDay) continue;
      for (const [metric, keys] of Object.entries(metrics))
        for (const [key, count] of Object.entries(keys)) out.push({ day, metric, key, count });
    }
    return out;
  }
  async totals() {
    const t = {};
    for (const metrics of Object.values(this.data.stats))
      for (const [metric, keys] of Object.entries(metrics))
        for (const c of Object.values(keys)) t[metric] = (t[metric] || 0) + c;
    return t;
  }
  async ping() { return true; }
  async dump() { return { settings: this.data.settings, stats: this.data.stats }; }
  get kind() { return 'bestand (tijdelijk)'; }
}

class PgStore {
  constructor(url) {
    const { Pool } = require('pg');
    this.pool = new Pool({ connectionString: url, ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false }, max: 5 });
  }
  async init() {
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value jsonb NOT NULL);
      CREATE TABLE IF NOT EXISTS stats (day date NOT NULL, metric text NOT NULL, key text NOT NULL, count integer NOT NULL DEFAULT 0, PRIMARY KEY (day, metric, key));
      CREATE TABLE IF NOT EXISTS visitors (day date NOT NULL, hash text NOT NULL, PRIMARY KEY (day, hash));
    `);
  }
  async getSettings() {
    const r = await this.pool.query(`SELECT value FROM settings WHERE key = 'site'`);
    return r.rows[0]?.value || {};
  }
  async saveSettings(s) {
    await this.pool.query(`INSERT INTO settings (key, value) VALUES ('site', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [JSON.stringify(s)]);
  }
  async incr(day, metric, key) { return this.add(day, metric, key, 1); }
  async add(day, metric, key, n) {
    await this.pool.query(
      `INSERT INTO stats (day, metric, key, count) VALUES ($1, $2, $3, $4)
       ON CONFLICT (day, metric, key) DO UPDATE SET count = stats.count + EXCLUDED.count`, [day, metric, key, Math.round(n)]);
  }
  async addVisitor(day, hash) {
    const r = await this.pool.query(`INSERT INTO visitors (day, hash) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [day, hash]);
    if (Math.random() < 0.02) this.pool.query(`DELETE FROM visitors WHERE day < $1`, [daysAgo(KEEP_VISITOR_DAYS)]).catch(() => {});
    return r.rowCount === 1;
  }
  async rows(fromDay) {
    const r = await this.pool.query(`SELECT to_char(day, 'YYYY-MM-DD') AS day, metric, key, count FROM stats WHERE day >= $1`, [fromDay]);
    return r.rows;
  }
  async totals() {
    const r = await this.pool.query(`SELECT metric, SUM(count)::int AS c FROM stats GROUP BY metric`);
    return Object.fromEntries(r.rows.map((x) => [x.metric, x.c]));
  }
  async ping() { await this.pool.query('SELECT 1'); return true; }
  async dump() {
    const st = await this.pool.query(`SELECT to_char(day, 'YYYY-MM-DD') AS day, metric, key, count FROM stats ORDER BY day`);
    const stats = {};
    for (const r of st.rows) ((stats[r.day] ||= {})[r.metric] ||= {})[r.key] = Number(r.count);
    return { settings: await this.getSettings(), stats };
  }
  get kind() { return 'Postgres-database (blijvend)'; }
}

function createStore() {
  if (process.env.DATABASE_URL) return new PgStore(process.env.DATABASE_URL);
  return new FileStore(process.env.DATA_FILE || path.join(__dirname, '..', 'data', 'site.json'));
}

module.exports = { createStore, today, daysAgo };
