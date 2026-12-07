#!/usr/bin/env node
/* verify.cjs – kontrollerar Larmlabbet mot ett handskrivet facit.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const D = require('./public/data.js');

let fel = 0;
const koll = (ok, msg) => { if (!ok) { fel++; console.log('FEL:', msg); } };

/* Handskrivet facit: nivå -> [rätt del, rätt del, ...] */
const FACIT = [
  ['lampa', 'summer', 'motor', 'brytare', 'batteri'],
  ['magnet', 'tryck', 'ljus', 'rorelse', 'ljus'],
  ['summer', 'motor', 'lampa', 'summer', 'batteri']
];

const GILTIGA = Object.keys(D.DELAR);
koll(D.nivaer.length === 3, 'tre nivåer');
koll(D.ANTAL === 15, '15 uppgifter, fick ' + D.ANTAL);

D.nivaer.forEach((n, ni) => {
  koll(n.uppgifter.length === 5, 'nivå ' + (ni + 1) + ' har fem uppgifter');
  koll(!!n.intro && !!n.fel1, 'nivå ' + (ni + 1) + ' har intro och fel1');
  n.uppgifter.forEach((u, ui) => {
    const id = 'nivå ' + (ni + 1) + ' uppgift ' + (ui + 1);
    koll(u.del === FACIT[ni][ui], id + ': facit ' + FACIT[ni][ui] + ' men data säger ' + u.del);
    koll(u.bricka.length === 3, id + ': tre brickor');
    koll(u.bricka.includes(u.del), id + ': rätt del finns bland brickorna');
    koll(new Set(u.bricka).size === 3, id + ': inga dubbletter bland brickorna');
    u.bricka.forEach(b => koll(GILTIGA.includes(b), id + ': okänd del ' + b));
    koll(!!u.q && u.q.endsWith('?'), id + ': frågan slutar med frågetecken');
    koll(!!u.bra && u.bra.length > 20, id + ': förklaring finns');
    koll(!!u.fel2 && u.fel2.length > 20, id + ': andra förklaringen finns');
    koll(u.scen && ['in', 'ut'].includes(u.scen.plats), id + ': scen.plats');
    koll(u.scen.mal === null || GILTIGA.includes(u.scen.mal), id + ': scen.mal');
    koll(typeof u.scen.brytare === 'boolean', id + ': scen.brytare');
    if (u.scen.plats === 'ut') koll(u.scen.mal === null, id + ': ut-plats ska inte ha måldel');
    koll(!/speechSynthesis/i.test(u.q + u.bra + u.fel2), id + ': ingen talsyntes i texten');
  });
});

/* Alla repliker måste ha en mp3-fil */
const linesSrc = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(linesSrc.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
const alla = [...Object.values(D.FRASER)];
D.nivaer.forEach(n => { alla.push(n.intro, n.fel1); n.uppgifter.forEach(u => alla.push(u.q, u.bra, u.fel2)); });
const unika = [...new Set(alla)];
koll(unika.length === 55, 'förväntade 55 unika repliker, fick ' + unika.length);
unika.forEach(t => {
  const f = ROST[t];
  koll(!!f, 'saknar röst: ' + t.slice(0, 60));
  if (f) {
    const p = path.join(__dirname, 'public/ljud', f + '.mp3');
    koll(fs.existsSync(p) && fs.statSync(p).size > 400, 'tom eller saknad mp3: ' + f);
  }
});

/* Ingen talsyntes någonstans i appens kod */
['public/app.js', 'public/index.html'].forEach(f => {
  const s = fs.readFileSync(path.join(__dirname, f), 'utf8');
  koll(!/speechSynthesis/i.test(s), f + ': innehåller speechSynthesis');
});

/* Ikoner och manifest */
['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
 'favicon.svg', 'favicon-48.png', 'site.webmanifest'].forEach(f => {
  koll(fs.existsSync(path.join(__dirname, 'public', f)), 'saknar ' + f);
});

/* Antal frågor som verkligen ställs = ANTAL */
console.log(fel === 0 ? 'OK: ' + D.ANTAL + ' uppgifter, ' + unika.length + ' repliker med mp3, 0 fel'
                      : fel + ' fel');
process.exit(fel === 0 ? 0 : 1);
