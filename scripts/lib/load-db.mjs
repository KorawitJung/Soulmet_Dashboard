import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Loads window.TH_BRANDS_DB from assets/brands-db.js without a browser.
export function loadDb({ includeSoulmet = false } = {}) {
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'assets', 'brands-db.js');
  const ctx = { window: { addEventListener() {} }, document: { getElementById: () => null, querySelectorAll: () => [] } };
  vm.createContext(ctx);
  try { vm.runInContext(fs.readFileSync(file, 'utf8'), ctx); } catch { /* UI code may touch the DOM; the DB is defined first */ }
  const db = ctx.window.TH_BRANDS_DB;
  if (!Array.isArray(db)) throw new Error('window.TH_BRANDS_DB not found');
  return includeSoulmet ? db : db.filter((b) => !b.highlight);
}
export const mid = (b) => (b.priceMin + b.priceMax) / 2;
