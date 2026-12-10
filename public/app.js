/* app.js – Larmlabbet. Elkomponenter som ger ljud, ljus eller rörelse,
   teknik åk 4–6 (Lgr22 TK.4-6.2.4). Allt ritas i kod, ingen bildfil och ingen
   talsyntes – bara förinspelade mp3 via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, vald: null };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- komponenternas former, ritade i SVG ---------- */
function ikon(id) {
  const L = 'stroke="#33525F" stroke-width="2.4" fill="none" stroke-linejoin="round"';
  switch (id) {
    case 'batteri':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="20" width="44" height="26" rx="4" fill="#E8D9A8" ${L}/>
        <rect x="54" y="28" width="6" height="10" rx="2" fill="#B98C2E"/>
        <path d="M22 28v10M17 33h10" stroke="#33525F" stroke-width="2.6"/>
        <path d="M38 28v10" stroke="#33525F" stroke-width="2.6"/></svg>`;
    case 'lampa':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="26" r="16" fill="#FBE8A6" ${L}/>
        <path d="M24 24 q8 -8 16 0" stroke="#B98C2E" stroke-width="2.4" fill="none"/>
        <path d="M26 40h12M27 45h10M29 50h6" stroke="#33525F" stroke-width="3" stroke-linecap="round"/></svg>`;
    case 'summer':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 40 v-16 h12 l14 -10 v36 l-14 -10z" fill="#C9D8DF" ${L}/>
        <path d="M44 22 q7 10 0 20M50 16 q12 16 0 32" stroke="#33525F" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
    case 'motor':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="30" cy="32" r="16" fill="#CFE0D6" ${L}/>
        <g class="rot"><path d="M30 18v28M16 32h28M20 22l20 20M40 22L20 42" stroke="#4E7C63" stroke-width="3"/></g>
        <circle cx="30" cy="32" r="4" fill="#33525F"/>
        <path d="M46 32h10" stroke="#33525F" stroke-width="4"/></svg>`;
    case 'brytare':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M6 44h12M46 44h12" stroke="#33525F" stroke-width="3"/>
        <circle cx="20" cy="44" r="4" fill="#33525F"/><circle cx="44" cy="44" r="4" fill="#33525F"/>
        <path d="M22 42L42 24" stroke="#B98C2E" stroke-width="4" stroke-linecap="round"/>
        <rect x="12" y="50" width="40" height="6" rx="2" fill="#D6D0C4"/></svg>`;
    case 'magnet':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="10" width="20" height="44" rx="2" fill="#DCE6EC" ${L}/>
        <rect x="36" y="18" width="18" height="10" rx="2" fill="#C9453D"/>
        <rect x="36" y="36" width="18" height="10" rx="2" fill="#4E6E7C"/>
        <path d="M30 24h6M30 34h6" stroke="#33525F" stroke-width="2.4" stroke-dasharray="3 3"/></svg>`;
    case 'tryck':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="36" width="48" height="12" rx="3" fill="#C9D8DF" ${L}/>
        <path d="M32 8v18M24 18l8 10 8-10" stroke="#33525F" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    case 'rorelse':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 44 a14 14 0 0 1 28 0z" fill="#E7D9C2" ${L}/>
        <circle cx="32" cy="40" r="3" fill="#C9453D"/>
        <path d="M8 22 q6 8 0 16M56 22 q-6 8 0 16" stroke="#33525F" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M14 46h36" stroke="#33525F" stroke-width="3"/></svg>`;
    case 'ljus':
      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="26" r="11" fill="#FBE8A6" ${L}/>
        <g stroke="#B98C2E" stroke-width="2.6" stroke-linecap="round">
          <path d="M32 6v5M32 41v5M12 26h5M47 26h5M18 12l4 4M42 36l4 4M46 12l-4 4M22 36l-4 4"/></g>
        <rect x="18" y="50" width="28" height="7" rx="2" fill="#D6D0C4" ${L}/></svg>`;
  }
  return '';
}

/* ---------- scenen: batteri, ledningar, brytare, tom plats och måldel ---------- */
function scenSVG(u, klar) {
  const s = u.scen;
  const slotX = s.plats === 'ut' ? 440 : 290;
  const mal = s.mal && !(s.plats === 'ut');
  let g = `<svg id="scenSvg" viewBox="0 0 600 300" aria-hidden="true">
    <rect x="0" y="0" width="600" height="300" fill="#EDF3F6"/>`;
  /* batteri */
  g += `<g>
    <rect x="30" y="110" width="120" height="90" rx="10" fill="#E8D9A8" stroke="#33525F" stroke-width="3"/>
    <rect x="150" y="140" width="10" height="30" rx="3" fill="#B98C2E"/>
    <path d="M62 132v22M51 143h22" stroke="#33525F" stroke-width="4" stroke-linecap="round"/>
    <path d="M112 132v22" stroke="#33525F" stroke-width="4" stroke-linecap="round"/>
    <path d="M92 145l-10 18h12l-8 18 20-24H94l8-12z" fill="#B98C2E"/>
  </g>`;
  /* ledningar */
  const rightOfBat = 160;
  const leftOfSlot = slotX;
  g += `<path d="M${rightOfBat} 155 H ${s.brytare ? 190 : leftOfSlot}" stroke="#33525F" stroke-width="5" fill="none"/>`;
  if (s.brytare) {
    g += `<g>
      <circle cx="196" cy="155" r="6" fill="#33525F"/><circle cx="252" cy="155" r="6" fill="#33525F"/>
      <path d="M200 152 L 248 132" stroke="#B98C2E" stroke-width="6" stroke-linecap="round"/>
      <path d="M252 155 H ${leftOfSlot}" stroke="#33525F" stroke-width="5" fill="none"/>
    </g>`;
  }
  if (mal) {
    g += `<path d="M${slotX + 112} 155 H 430" stroke="#33525F" stroke-width="5" fill="none"/>`;
    g += `<path d="M500 200 V 250 H 90 V 200" stroke="#33525F" stroke-width="5" fill="none"/>`;
    g += `<g id="mal" class="${klar ? 'igang' : 'vilar'}" transform="translate(0,0)">`;
    g += `<rect x="430" y="100" width="130" height="100" rx="12" fill="#FFFFFF" stroke="#BFD2DB" stroke-width="3"/>`;
    g += `<g transform="translate(463,118) scale(1.05)">${ikon(s.mal)}</g>`;
    g += `</g>`;
  } else {
    g += `<path d="M${slotX + 112} 200 V 250 H 90 V 200" stroke="#33525F" stroke-width="5" fill="none"/>`;
  }
  g += `</svg>`;
  return g;
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function byggScen() {
  const u = uppgift();
  const kort = $('#kort');
  kort.innerHTML = '<div id="scen">' + scenSVG(u, S.klar) + '</div>';
  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'plats';
  b.className = 'plats' + (u.scen.plats === 'ut' ? ' ut' : '');
  b.setAttribute('aria-label', 'Tom plats i kretsen');
  b.innerHTML = '<span class="fraga" aria-hidden="true">?</span>';
  b.addEventListener('click', function () { tryckPlats(b); });
  $('#scen').appendChild(b);
  passaScen();
  const kk = document.createElement('div');
  kk.id = 'kotte'; kk.setAttribute('aria-hidden', 'true');
  kk.innerHTML = kotten('tanker');
  kort.appendChild(kk);
}

function passaScen() {
  const k = $('#kort'), sc = $('#scen');
  if (!k || !sc) return;
  const w = k.clientWidth, h = k.clientHeight;
  if (!w || !h) return;
  const W = Math.min(w, h * 2);
  sc.style.width = W + 'px';
  sc.style.height = (W / 2) + 'px';
}

function byggBricka() {
  const box = $('#bricka');
  box.innerHTML = '';
  const ids = uppgift().bricka.slice();
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = ids[i]; ids[i] = ids[j]; ids[j] = t;
  }
  ids.forEach(function (id) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'del';
    b.dataset.del = id;
    b.innerHTML = ikon(id) + '<span>' + D.DELAR[id].kort + '</span>';
    b.addEventListener('click', function () { valjDel(id, b); });
    box.appendChild(b);
  });
}

function valjDel(id, b) {
  if (S.klar) return;
  S.vald = id;
  Array.prototype.forEach.call(document.querySelectorAll('.del'), function (x) { x.classList.remove('vald'); });
  b.classList.add('vald');
  const p = $('#plats');
  if (p) { p.classList.add('redo'); p.innerHTML = ikon(id); }
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.vald = null;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  byggScen();
  byggBricka();
  visaPrickar();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryckPlats(b) {
  if (S.klar) return;
  if (!S.vald) {
    $('#svarText').textContent = D.FRASER.valjDel;
    $('#svarText').className = '';
    tala(D.FRASER.valjDel);
    return;
  }
  const u = uppgift();
  if (S.vald === u.del) return lyckas(b);
  felSvar(b);
}

function felSvar(plats) {
  const u = uppgift();
  S.fel += 1;
  plats.classList.add('felval');
  setTimeout(function () { plats.classList.remove('felval'); }, 500);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  const rattDel = document.querySelector('.del[data-del="' + u.del + '"]');
  if (rattDel) rattDel.classList.add('pulse');
  plats.classList.add('pulse');
}

function lyckas(b) {
  const u = uppgift();
  S.klar = true;
  b.classList.remove('pulse', 'redo');
  b.classList.add('full', 'igang');
  b.innerHTML = ikon(u.del) + '<span class="namn">' + D.DELAR[u.del].kort + '</span>';
  Array.prototype.forEach.call(document.querySelectorAll('.del'), function (x) {
    x.classList.remove('pulse', 'vald');
    if (x.dataset.del === u.del) x.classList.add('anvand');
    x.disabled = true;
  });
  const mal = document.getElementById('mal');
  if (mal) { mal.classList.remove('vilar'); mal.classList.add('igang'); }
  if (S.fel === 0) {
    S.stjarnor[S.niva] += 1;
    $('#stjarnText').textContent = S.stjarnor[S.niva];
  }
  $('#svarText').textContent = u.bra;
  $('#svarText').className = 'ratt';
  const kk = $('#kotte');
  if (kk) { kk.innerHTML = kotten('firar'); kk.className = 'hopp'; }
  tala(u.bra);
  skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
  visaPrickar();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () {
    if (!S.klar || $('#nastarad').hidden) return;
    $('#nastarad').hidden = true;
    stegaVidare();
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', passaScen);
  window.__game = { S: S, passaScen: passaScen, startaNiva: startaNiva, tryckPlats: tryckPlats, valjDel: valjDel, niva: niva, uppgift: uppgift };
}

document.addEventListener('DOMContentLoaded', init);
})();
