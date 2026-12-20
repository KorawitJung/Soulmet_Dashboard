// Usage: node scripts/rating-template.mjs > ratings/rater-<yourname>.csv
// Prints a blank scoring sheet (one row per brand, rubric columns empty). Rubric: docs/editorial-rubric.md
import { loadDb, mid } from './lib/load-db.mjs';
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
console.log('brand,origin,price_mid,concept,visual,story,craft,voice,note');
for (const b of loadDb()) console.log([q(b.name), b.origin, mid(b), '', '', '', '', '', ''].join(','));
