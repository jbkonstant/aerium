// Po zbudowaniu strony: małe słowniki startowe, żeby obcojęzyczna strona główna nie czekała na cały słownik.
import { readFileSync as cz, writeFileSync as pisz, readdirSync, statSync } from 'node:fs';
const D = process.argv[2] || 'dist', html = cz(D + '/index.html', 'utf8');
const klucz = s => s.replace(/\d+(?:[.,\u202f]\d+)?/g, '#');
const ent = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// teksty i atrybuty widoczne na starcie: nagłówek, strona główna, stopka i napisy, które dokłada gra.js
const poc = html.slice(html.indexOf('<body'), html.indexOf('<script', html.indexOf('<footer')));
const T = new Set(['Aerium: nauka teorii lotniczej', ...[...poc.matchAll(/>([^<]+)</g), ...poc.matchAll(/(?:aria-label|placeholder|title|alt)="([^"]+)"/g)].map(m => ent(m[1]))]);
const gra = cz(D + '/gra.js', 'utf8');
for (const n of ['const RAIL=', 'const GR=', 'function gate()', 'function account()']) { const i = gra.indexOf(n); if (i < 0) throw 'brak ' + n; for (const m of gra.slice(i, gra.indexOf('\n', i)).matchAll(/'([^'\n]+)'/g)) T.add(m[1]); }
const K = new Set(); for (const t of T) { const s = t.trim().replace(/[^\S\u202f]+/g, ' '); for (const x of [s, ...s.split(/(?<=[.!?:;]["”]?) (?=[\p{Lu}„(\d])/u)]) { K.add(x); K.add(klucz(x)); } }
for (const f of readdirSync(D)) if (/^[a-z]{2}(-[A-Z]{2})?\.json$/.test(f)) {
  const S = JSON.parse(cz(`${D}/${f}`, 'utf8')), M = {}; for (const k of K) if (S[k] != null) M[k] = S[k];
  if (Object.keys(M).length < 20) throw 'za mały słownik ' + f;
  pisz(`${D}/${f.replace('.json', '-start.json')}`, JSON.stringify(M));
  console.log(f, Object.keys(M).length, 'zdań,', Math.round(statSync(`${D}/${f.replace('.json', '-start.json')}`).size / 1024), 'kB');
}
