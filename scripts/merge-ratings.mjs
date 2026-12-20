// Usage: node scripts/merge-ratings.mjs ratings/rater-*.csv
// Merges independent rubric ratings (>= 2 raters), reports agreement, flags disagreements,
// compares with the current `editorial` score and re-counts the price x editorial map.
import fs from 'node:fs';
import path from 'node:path';
import { loadDb, mid } from './lib/load-db.mjs';

const files = process.argv.slice(2);
if (files.length < 2) { console.error('Need at least 2 rater files: node scripts/merge-ratings.mjs ratings/rater-*.csv'); process.exit(1); }
const CRIT = ['concept', 'visual', 'story', 'craft', 'voice'];
const db = loadDb();
const byName = new Map(db.map((b) => [b.name, b]));

function parseCsv(text) {
  const rows = []; let row = [], cur = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += c; }
    else if (c === '"') inQ = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.length > 1 || row[0] !== '') rows.push(row); row = []; }
    else cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

const errors = [];
const raters = files.map((f) => {
  const [head, ...rows] = parseCsv(fs.readFileSync(f, 'utf8'));
  const idx = Object.fromEntries(head.map((h, i) => [h.trim(), i]));
  for (const k of ['brand', ...CRIT]) if (!(k in idx)) { console.error(`${f}: missing column "${k}"`); process.exit(1); }
  const scores = new Map();
  for (const r of rows) {
    const name = r[idx.brand];
    if (!byName.has(name)) { errors.push(`${path.basename(f)}: unknown brand "${name}"`); continue; }
    const vals = CRIT.map((k) => r[idx[k]]?.trim());
    if (vals.every((v) => v === '')) continue; // not rated
    if (vals.some((v) => !/^[012]$/.test(v))) { errors.push(`${path.basename(f)}: "${name}" needs integers 0-2 in every criterion`); continue; }
    scores.set(name, vals.reduce((s, v) => s + Number(v), 0));
  }
  return { name: path.basename(f, '.csv'), scores };
});
errors.forEach((e) => console.log('ERROR', e));

const rank = (arr) => { const o = arr.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]); const r = Array(arr.length); for (let i = 0; i < o.length;) { let j = i; while (j + 1 < o.length && o[j + 1][0] === o[i][0]) j++; const avg = (i + j) / 2 + 1; for (let k = i; k <= j; k++) r[o[k][1]] = avg; i = j + 1; } return r; };
const pearson = (a, b) => { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; } return saa && sbb ? sab / Math.sqrt(saa * sbb) : NaN; };
const spearman = (a, b) => pearson(rank(a), rank(b));
const f = (x) => (Number.isFinite(x) ? x.toFixed(2) : 'n/a');

const complete = db.filter((b) => raters.every((r) => r.scores.has(b.name)));
console.log(`\nRaters: ${raters.map((r) => `${r.name} (${r.scores.size} rated)`).join(', ')}`);
console.log(`Brands rated by everyone: ${complete.length} / ${db.length}`);
if (complete.length < 10) { console.log('Too few commonly rated brands for agreement statistics.'); process.exit(errors.length ? 1 : 0); }

console.log('\nPairwise rater agreement on total score (Spearman):');
for (let i = 0; i < raters.length; i++) for (let j = i + 1; j < raters.length; j++) {
  const a = complete.map((b) => raters[i].scores.get(b.name)), b2 = complete.map((b) => raters[j].scores.get(b.name));
  const mad = a.reduce((s, x, k) => s + Math.abs(x - b2[k]), 0) / a.length;
  console.log(`  ${raters[i].name} vs ${raters[j].name}: rho=${f(spearman(a, b2))}, mean abs diff=${f(mad)} pts`);
}

const merged = complete.map((b) => {
  const s = raters.map((r) => r.scores.get(b.name));
  return { b, mean: s.reduce((x, y) => x + y, 0) / s.length, spread: Math.max(...s) - Math.min(...s), s };
});
const rho = spearman(merged.map((m) => m.mean), merged.map((m) => m.b.editorial));
console.log(`\nRubric mean vs current editorial score (Spearman): rho=${f(rho)}  (1 = same ranking)`);
const flagged = merged.filter((m) => m.spread >= 3).sort((a, b) => b.spread - a.spread);
console.log(`\nBrands where raters differ by >= 3 pts (${flagged.length}) - discuss and re-score:`);
flagged.slice(0, 15).forEach((m) => console.log(`  ${m.b.name.padEnd(26)} scores ${m.s.join('/')}  current editorial ${m.b.editorial}`));
const shifts = merged.map((m) => ({ ...m, d: m.mean - m.b.editorial })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
console.log('\nLargest differences vs current editorial score:');
shifts.slice(0, 10).forEach((m) => console.log(`  ${m.b.name.padEnd(26)} rubric ${m.mean.toFixed(1)} vs current ${m.b.editorial} (${m.d > 0 ? '+' : ''}${m.d.toFixed(1)})`));

const bins = [[0, 300], [300, 600], [600, 1000], [1000, 1600], [1600, 2500], [2500, 4000], [4000, 1e9]];
const eds = [[0, 5], [5, 6.5], [6.5, 7.5], [7.5, 8.5], [8.5, 10.1]];
const grid = (get) => bins.map(([lo, hi]) => eds.map(([a, c]) => complete.filter((b) => mid(b) >= lo && mid(b) < hi && get(b) >= a && get(b) < c).length));
const mm = new Map(merged.map((m) => [m.b.name, m.mean]));
const show = (g) => g.map((r, i) => `  ${`${bins[i][0]}-${bins[i][1] > 1e8 ? '+' : bins[i][1]}`.padEnd(11)} ${r.map((n) => String(n).padStart(3)).join(' ')}`).join('\n');
console.log('\nPrice x editorial counts (cols: <5, 5-6.5, 6.5-7.5, 7.5-8.5, >=8.5), commonly rated brands only');
console.log('Current editorial score:\n' + show(grid((b) => b.editorial)));
console.log('Rubric mean (scale 0-10, NOT identical to the old score):\n' + show(grid((b) => mm.get(b.name))));
const gap = (get) => complete.filter((b) => mid(b) < 1000 && get(b) >= 7.5).map((b) => b.name);
console.log(`\nBrands under ฿1,000 with score >= 7.5 - current: [${gap((b) => b.editorial)}]  rubric: [${gap((b) => mm.get(b.name))}]`);

fs.mkdirSync('ratings', { recursive: true });
const out = ['brand,rubric_mean,spread,current_editorial,' + raters.map((r) => r.name).join(',')];
merged.forEach((m) => out.push([`"${m.b.name.replace(/"/g, '""')}"`, m.mean.toFixed(2), m.spread, m.b.editorial, ...m.s].join(',')));
fs.writeFileSync('ratings/editorial-merged.csv', out.join('\n') + '\n');
console.log('\nWrote ratings/editorial-merged.csv');
process.exit(errors.length ? 1 : 0);
