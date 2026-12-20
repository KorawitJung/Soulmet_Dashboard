// Export assets/brands-db.js (100 brands) to data/brands.csv for the Python analysis.
import fs from 'node:fs';
import { loadDb, mid } from './lib/load-db.mjs';
const db = loadDb({ includeSoulmet: true });
const cols = ['name', 'origin', 'tier', 'priceMin', 'priceMax', 'priceMid', 'category', 'editorial', 'channels', 'provenance', 'highlight'];
const esc = (v) => { const s = Array.isArray(v) ? v.join('|') : String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const rows = db.map((b) => cols.map((c) => esc(c === 'priceMid' ? mid(b) : c === 'highlight' ? !!b.highlight : b[c])).join(','));
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/brands.csv', [cols.join(','), ...rows].join('\n') + '\n');
console.log(`wrote data/brands.csv (${db.length} rows)`);
