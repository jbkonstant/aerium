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

// Gotowe strony po polsku: ten sam tekst, który rysuje gra.js, dostępny od razu i bez JavaScriptu. Po wczytaniu skryptów gra.js zastępuje go pełną wersją.
import { mkdirSync } from 'node:fs';
import vm from 'node:vm';
const KOR = html.match(/<base href="([^"]+)"/)[1], SITE = (process.env.SITE || 'https://aerium.com.pl').replace(/^http:\/\/(?!localhost)/, 'https://').replace(/\/$/, '');
const ctx = vm.createContext({ console });
vm.runInContext("const LANG='pl',LC='pl-PL',[NIZ,WYZ]='NW';let TT=s=>s;const T=s=>TT(s);" + ['adresy', 'skroty', 'dane', 'lekcje', 'kurs', 'poradnik', 'akro', 'prawo'].map(f => cz(`${D}/${f}.js`, 'utf8')).join('\n;') + '\n;globalThis.W={TEORIA,WYL,JSTR,jez:f=>{TT=f},naAdres,stronaOpis,SUBS,TOR,DZ,KU,L,BRIEF,PORADNIK,ETAPY,LACZ,AKRO,SWIAT}', ctx);
const W = ctx.W, adr = id => W.naAdres(id, KOR), e = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const a = (id, t) => `<a href="${adr(id)}">${t}</a>`, sub = id => W.SUBS.find(s => s.id == id), roz = id => W.DZ[id].map(d => id + '-' + d.id).filter(k => W.L[k]), dz = k => W.DZ[k.split('-')[0]].find(d => d.id == k.split('-')[1]);
const ROZ = W.TOR.flatMap(t => roz(t[0])), BETA = '<p class="uw">Wersja beta. Treści czekają na sprawdzenie przez instruktora.</p>';
const akap = (h, t) => `<section class="ak"><div>${h ? `<h2>${h}</h2>` : ''}<p>${t}</p></div></section>`, lista = L => `<ol class="tr">${L.map(x => `<li>${x}</li>`).join('')}</ol>`;
const czytaj = K => `<article id="czyt">${K.s.map(([h, t]) => akap(h, t)).join('')}<div class="zap"><b>Zapamiętaj</b><p>${K.z}</p></div></article>`;
const obok = (K, L, n, p) => `<div class="roz">${czytaj(K)}<aside><h3>${n}</h3>${lista(L)}</aside></div><nav class="dk">${p.filter(Boolean).join('')}</nav>`;
W.pl = (id, t) => t ? W.stronaOpis(id)[0][0] : W.stronaOpis(id)[1]; // przed wyborem języka, czyli po polsku
const S = {}; // trasa: [dział, gdzie wstawić, treść]
S.start = ['start', 'szy', ['spl|Teoria SPL', 'pytania|Baza pytań', 'egzamin|Egzamin', 'poradnik|Poradnik', 'akrobacja|Akrobacja', 'hangar|Hangar 3D'].map(x => x.split('|')).map(([h, t]) => `<li>${a(h, `<b>${t}</b>`)}</li>`).join('')];
S.spl = ['spl', 'subs', W.TOR.map(([m, x], i) => `<li><div class="pl"><small>Moduł ${i + 1}</small><h2>${a('przedmiot-' + m, sub(m).t)}</h2><p>${x}</p>${lista(roz(m).map(k => a('przedmiot-' + k, dz(k).t)))}</div></li>`).join('')];
for (const [m, x] of W.TOR) {
  S['przedmiot-' + m] = ['przedmiot', 'pm', `${a('spl', 'Teoria SPL')}<h1>${sub(m).t}</h1><p class="wst">${x}</p>${BETA}<ol class="sz pion etm">${roz(m).map(k => `<li><div class="pl"><h3>${a('przedmiot-' + k, dz(k).t)}</h3><p>${W.KU[k].s.map(s => `<span>${s[0]}</span>`).join(', ')}</p></div></li>`).join('')}</ol>${m == 'prawo' ? `<p>${a('przedmiot-prawo-swiat', 'Prawo na świecie')}</p>` : ''}<h2>Zapamiętaj przed egzaminem</h2>${W.BRIEF[m].map(b => `<h3>${b[0]}</h3><p>${b[1]}</p>`).join('')}`];
  for (const v of ['pytania', 'egzamin']) S[v + '-' + m] = [v, v == 'pytania' ? 'py' : 'xq', `${a(v, v == 'pytania' ? 'Baza pytań' : 'Egzamin próbny')}<h1>${sub(m).t}</h1>${v == 'pytania' ? `<p>Pytania ULC z wyjaśnieniami. </p><p>${W.DZ[m].map(d => `<span>${d.t}</span>`).join(', ')}</p>` : `<p>${sub(m).xn} pytań, ${sub(m).xm} minut</p>`}<p>${`<span>Teoria SPL</span>: ${a('przedmiot-' + m, sub(m).t)}`}</p>`];
}
for (const [i, k] of ROZ.entries()) { const m = k.split('-')[0], K = W.KU[k]; S['przedmiot-' + k] = ['przedmiot', 'pm', `<div id="lh">${a('przedmiot-' + m, sub(m).t)}<h1>${dz(k).t}</h1>${BETA}<p class="wst">${K.w}</p></div>` + obok(K, roz(m).map(q => a('przedmiot-' + q, dz(q).t)), 'W tym module', [ROZ[i - 1] && a('przedmiot-' + ROZ[i - 1], dz(ROZ[i - 1]).t), ROZ[i + 1] && a('przedmiot-' + ROZ[i + 1], dz(ROZ[i + 1]).t)])]; }
const KR = W.SWIAT.flatMap(r => r[1]), kraje = `<nav class="krs">${KR.map(c => a('przedmiot-prawo-swiat-' + c.k, c.n)).join('')}</nav>`;
S['przedmiot-prawo-swiat'] = ['przedmiot', 'pm', `${a('przedmiot-prawo', sub('prawo').t)}<h1>Prawo na świecie</h1><p class="wst">Kto wydaje licencje i czego wymaga w innych krajach. Wybierz kraj.</p>${kraje}`];
for (const c of KR) S['przedmiot-prawo-swiat-' + c.k] = ['przedmiot', 'pm', `${a('przedmiot-prawo-swiat', 'Prawo na świecie')}<h1>${c.n}</h1><article class="pl krk"><dl>${c.r.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>${c.b ? `<p><b>Do sprawdzenia:</b> ${c.b}</p>` : ''}<h3>Źródła</h3><ul>${c.z.map(([t, u]) => `<li><a href="${e(encodeURI(u))}" rel="noopener">${t}</a></li>`).join('')}</ul></article><p class="uw">To skrót do nauki, a nie porada prawna. Przepisy zmieniają się często, dlatego przed lotem zawsze sprawdź oryginał. Stan na 31 grudnia 2026 roku.</p>${kraje}`];
S.poradnik = ['poradnik', 'pd', `<h1>Poradnik pilota</h1>${BETA}<p class="wst">${W.pl('poradnik')}</p>${W.ETAPY.map(([k, t, , x]) => `<h2>${t}</h2><p>${x}</p>${lista(W.PORADNIK.filter(p => p[1] == k).map(p => a('poradnik-' + p[0], p[2])))}`).join('')}`];
for (const p of W.PORADNIK) S['poradnik-' + p[0]] = ['poradnik', 'pd', `<article id="pdt">${a('poradnik', 'Poradnik pilota')}<h1>${p[2]}</h1>${BETA}<p class="wst">${W.LACZ[p[0]]}</p>${p[4].map(x => akap('', x)).join('')}<div class="nx pl"><h3>Zadanie na następny lot</h3><p>${p[5]}</p></div><p class="src">Poradnik nie zastępuje instruktora ani instrukcji szybowca.</p></article>`];
const OST = '<p class="uw"><b>Nie próbuj tego sam</b><br> To opis figur, a nie instrukcja ich wykonania. Źle wykonana figura może skończyć się śmiercią. Akrobacji uczy tylko uprawniony instruktor, na szybowcu dopuszczonym do danej figury.</p>';
S.akrobacja = ['akrobacja', 'ak', `<h1>Akrobacja</h1><p class="wst">${W.pl('akrobacja')}</p>${OST}${lista(W.AKRO.map(f => a('akrobacja-' + f[0], f[1]) + `<br>${f[2]}`))}`];
for (const f of W.AKRO) { const K = W.KU['akro-' + f[0]]; S['akrobacja-' + f[0]] = ['akrobacja', 'ak', `<div id="lh">${a('akrobacja', 'Akrobacja')}<h1>${f[1]}</h1>${BETA}${OST}<p class="wst">${K.w}</p></div>` + obok(K, W.AKRO.map(x => a('akrobacja-' + x[0], x[1])), 'Ten dział', [])]; }
S.pytania = ['pytania', 'py', `<h1>Baza pytań</h1><p>Pytania ULC z wyjaśnieniami. Wybierz przedmiot.</p>${lista(W.TOR.map(([m]) => a('pytania-' + m, sub(m).t)))}`];
S.egzamin = ['egzamin', 'xq', `<h1>Egzamin próbny</h1><p>${W.pl('egzamin')}</p><ul>${W.SUBS.map(s => `<li><b>${s.t}</b>, <span>${s.xn} pytań, ${s.xm} minut</span></li>`).join('')}</ul>`];
S.cennik = ['cennik', 'cn', `<h1>Dostęp do Aerium</h1><p>${W.pl('cennik')}</p>`];
if (!W.TEORIA) { for (const k in S) if (W.WYL(k)) S[k] = ['przerwa', 'prz', W.pl(k, 1)]; for (const k in S) if (S[k][2]) S[k][2] = S[k][2].replace(/<li><a [^>]*><b>(Teoria SPL|Poradnik)<\/b><\/a><\/li>/g, '').replace(/<p><span>Teoria SPL<\/span>: .*?<\/p>/g, ''); } // lekcje wyłączone: pod ich adresami krótka informacja, poza wyszukiwarkami
for (const v of ['hangar', 'pogoda', 'lotniska', 'zrodla', 'prywatnosc', 'regulamin', 'lot', 'dziennik', 'statystyki', 'brak']) S[v] = [v];

// Każda strona ma w treści tylko swój dział; pozostałe czekają w <template> i wracają na miejsce w adresy.js
const [pocz, srodek, kon] = (() => { const i = html.indexOf('<main>') + 6, j = html.indexOf('</main>'); return [html.slice(0, i), html.slice(i, j), html.slice(j)]; })();
const DZIALY = srodek.split(/(?=<div data-v=")/).filter(x => x.trim()).map(x => [x.match(/^<div data-v="(\w+)"/)[1], x]);
const jeden = (s, z, n) => { if (s.split(z).length != 2) throw `oczekiwano jednego „${String(z).slice(0, 60)}”, jest ${s.split(z).length - 1}`; return s.replace(z, () => n); };
const ADRESY = new Set(Object.keys(S).filter(x => x != 'brak').map(adr)), MAPA = []; let ile = 0, baj = 0;
// Tłumaczenie gotowego HTML tym samym słownikiem i tą samą funkcją T, których używa strona
const zrT = (s => s.slice(s.indexOf('const T=('), s.indexOf('// Najpierw mały słownik')))(cz(D + '/jezyk.js', 'utf8'));
const tlumacz = l => {
  if (l == 'pl') return { T: s => s, H: s => s };
  const c = vm.createContext({ window: { BRAK: new Set() }, SLOW: JSON.parse(cz(`${D}/${l}.json`, 'utf8')) }); vm.runInContext(`const LANG='${l}',PELNY=true;${zrT};globalThis.T=T`, c);
  const T = c.T, tx = s => e(T(ent(s))).replace(/&quot;/g, '"');
  const H = s => s.replace(/(<(script|style|svg)\b[\s\S]*?<\/\2>|<[^>]*translate="no"[^>]*>[^<]*)|(<[^>]*>)|([^<]+)/g, (m, pom, _, tag, t) => pom ?? (tag ? tag.replace(/ (aria-label|placeholder|title|alt)="([^"]+)"/g, (_, n, v) => ` ${n}="${e(T(ent(v)))}"`) : tx(t)));
  return { T, H, brak: c.window.BRAK };
};
for (const l of ['pl', ...W.JSTR]) {
const { T, H, brak } = tlumacz(l); W.jez(T); const PRE = l == 'pl' ? '' : l + '/', gdzie_ = id => W.naAdres(id, KOR + PRE), loc = s => l == 'pl' ? s : H(s).replace(/href="([^"]*)"/g, (m, u) => u.startsWith(KOR) && ADRESY.has(u) ? `href="${KOR + PRE + u.slice(KOR.length)}"` : m);
for (const [id, [v, gdzie, tresc]] of Object.entries(S)) {
  const [t, opis] = W.stronaOpis(id), tyt = t.length ? [...t.map(T), 'Aerium'].join(' | ') : T('Aerium: nauka teorii lotniczej'), op = opis, url = SITE + gdzie_(id), ukryta = /^(lot|dziennik|statystyki|brak|egzamin-)/.test(id) || v == 'przerwa';
  let g = pocz.replace('<html lang="pl"', `<html lang="${l}"`).replace(/<title>[^<]*<\/title>/, () => `<title>${e(tyt)}</title>`).replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, x) => x + e(op)).replace(/(<meta property="og:title" content=")[^"]*/, (_, x) => x + e(tyt));
  if (v != 'start') g = g.replace(/<link rel="preload" as="image"[^>]*>\s*/g, ''); // zdjęcie strony głównej tylko na niej
  g = jeden(g, '</head>', `${ukryta ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">${['pl', ...W.JSTR].map(k => `<link rel="alternate" hreflang="${k}" href="${SITE}${W.naAdres(id, KOR + (k == 'pl' ? '' : k + '/'))}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}${adr(id)}">`}</head>`);
  const m = DZIALY.map(([n, x]) => { if (n != v) return `<template data-r>${x.replace(/^<div data-v="(\w+)"(?: hidden)?/, '<div data-v="$1" hidden')}</template>`; x = x.replace(/^(<div data-v="\w+") hidden/, '$1'); return gdzie ? x.replace(new RegExp(`(<(\\w+)[^>]*\\bid="${gdzie}"[^>]*>)(</\\2>)`), (_, o, __, z) => { ile++; return o + tresc + z; }) : x; }).map(x => x.startsWith('<template') ? x : loc(x));
  if (!DZIALY.some(d => d[0] == v)) throw 'brak działu ' + v;
  const plik = id == 'brak' && l != 'pl' ? null : id == 'brak' ? D + '/404.html' : `${D}/${gdzie_(id).slice(KOR.length)}index.html`, k = g.indexOf('<body'), w = g.slice(0, k) + loc(g.slice(k)) + m.join('') + loc(kon);
  if (!plik) continue;
  mkdirSync(plik.replace(/[^/]+$/, ''), { recursive: true }); pisz(plik, w); baj += w.length;
  if (!ukryta) MAPA.push(url);
}
if (brak?.size) console.log(l, 'bez tłumaczenia', brak.size, JSON.stringify([...brak]));
}
if (ile != Object.values(S).filter(x => x[1]).length * (1 + W.JSTR.length)) throw `treść wstawiona ${ile} razy`;
pisz(D + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${MAPA.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
pisz(D + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}${KOR}sitemap.xml\n`);
console.log(Object.keys(S).length * (1 + W.JSTR.length), 'stron, w mapie', MAPA.length + ',', Math.round(baj / 1e6), 'MB');
