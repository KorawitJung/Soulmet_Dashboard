// Usage: node scripts/check-data.mjs
// Validates assets/brands-db.js and prints the counts to copy into README / pages.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'brands-db.js');
const ctx = { window: { addEventListener() {} }, document: { getElementById: () => null, querySelectorAll: () => [] } };
vm.createContext(ctx);
try { vm.runInContext(fs.readFileSync(file, 'utf8'), ctx); } catch (e) { /* UI code may touch the DOM; DB is set first */ }
const db = ctx.window.TH_BRANDS_DB;
if (!Array.isArray(db)) { console.error('FAIL: window.TH_BRANDS_DB not found'); process.exit(1); }

const ORIGINS = ['Thai', 'Asia', 'Global'];
const TIERS = ['Mass', 'Entry SME', 'Mid / Modern Trade', 'Niche', 'Luxury'];
const PROV = ['Verified', 'Market Estimate'];
const errors = [];
const seen = new Set();
const count = (key) => db.reduce((m, b) => ((m[b[key]] = (m[b[key]] || 0) + 1), m), {});

db.forEach((b, i) => {
  const id = `#${i + 1} ${b.name ?? '(no name)'}`;
  if (!b.name) errors.push(`${id}: missing name`);
  if (seen.has(b.name)) errors.push(`${id}: duplicate name`);
  seen.add(b.name);
  if (!ORIGINS.includes(b.origin)) errors.push(`${id}: origin "${b.origin}" not in ${ORIGINS}`);
  if (!TIERS.includes(b.tier)) errors.push(`${id}: tier "${b.tier}" not in ${TIERS}`);
  if (!PROV.includes(b.provenance)) errors.push(`${id}: provenance "${b.provenance}" not in ${PROV}`);
  if (!(b.priceMin > 0) || !(b.priceMax > 0)) errors.push(`${id}: price must be > 0`);
  if (b.priceMin > b.priceMax) errors.push(`${id}: priceMin > priceMax`);
  if (!(b.editorial >= 0 && b.editorial <= 10)) errors.push(`${id}: editorial must be 0-10`);
  if (b.provenance === 'Verified' && !(b.source && b.checkedAt)) errors.push(`WARN ${id}: Verified without source/checkedAt`);
});

console.log(`Brands: ${db.length}`);
console.log('Origin:', count('origin'));
console.log('Tier:', count('tier'));
console.log('Provenance:', count('provenance'));
const hard = errors.filter((e) => !e.startsWith('WARN'));
errors.forEach((e) => console.log(e.startsWith('WARN') ? e : `ERROR ${e}`));
process.exit(hard.length ? 1 : 0);
