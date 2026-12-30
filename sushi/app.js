import { openState, clock } from './hours.js';

const $ = id => document.getElementById(id);
const SITE = { restaurantji: 'Restaurantji', yelp: 'Yelp', opentable: 'OpenTable' };
const phone = matchMedia('(max-width: 860px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Builds elements from text only, so nothing in the data can become markup. */
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat().filter(k => k != null && k !== false));
  return n;
}
function svg(box, ...shapes) {
  const make = (t, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const s = make('svg', { viewBox: box, 'aria-hidden': 'true' });
  s.append(...shapes.map(([t, a]) => make(t, a)));
  return s;
}
const link = (href, text) => el('a', { href, target: '_blank', rel: 'noopener' }, text);
const day = iso => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const money = x => x != null ? `$${x.toFixed(2)}` : '—';

// Score colour: pale salmon to deep tuna, between the 5th and 98th percentile of the metro.
const STOPS = [[0, [248, 211, 191]], [.45, [238, 130, 98]], [.75, [200, 55, 63]], [1, [138, 21, 48]]];
let low = 54, high = 82;
function colour(score) {
  const t = Math.min(1, Math.max(0, (score - low) / Math.max(1, high - low)));
  const i = Math.max(1, STOPS.findIndex(([s]) => t <= s));
  const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], f = (t - a) / (b - a);
  return `rgb(${ca.map((c, k) => Math.round(c + (cb[k] - c) * f))})`;
}
const maki = p => svg('0 0 26 26', ['circle', { class: 'ring', cx: 13, cy: 13, r: 12.5, fill: '#17332b' }], ['circle', { cx: 13, cy: 13, r: 9.4, fill: '#fff' }],
  ['circle', p.score != null ? { cx: 13, cy: 13, r: 6, fill: colour(p.score) } : { cx: 13, cy: 13, r: 5, fill: 'none', stroke: '#4b635a', 'stroke-width': 1.5, 'stroke-dasharray': '2.5 2.5' }]);

// Picks are scoped by metro (legacy un-prefixed IDs are treated as OKC).
const picks = new Set(read('okc-sushi-picks').map(id => id.includes(':') ? id : `okc:${id}`));
function read(k) { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch { return []; } }
function savePicks() { try { localStorage.setItem('okc-sushi-picks', JSON.stringify([...picks])); } catch { /* private window */ } }
const pickKey = id => `${state.metroId}:${id}`;

const state = { metroId: 'okc', view: 'list', on: new Set(), selected: null, here: null, priceSort: { key: 'miso', dir: 1 } };
let manifest, data, map, popup;
const metroCache = new Map();
const rows = new Map(), pins = new Map(), markers = [];

const TEST = {
  picks: p => picks.has(pickKey(p.id)),
  open: p => openState(p.hours, new Date(), data.metro.timeZone)?.open === true,
  award: p => p.accolades.some(a => a.kind === 'award'),
  omakase: p => p.tags.includes('omakase') || p.menu?.deepCuts?.includes('omakase'),
  ayce: p => p.tags.includes('ayce'),
  sushi: p => p.focus === 'sushi',
  safe: p => p.parts && p.parts.safety >= 16,
  deep: p => (p.menu?.rareFishCount ?? 0) >= 3,
  priced: p => Boolean(p.menu && Object.keys(p.menu.prices ?? {}).length),
};
const miles = (p, h) => 69.05 * Math.hypot(p.lat - h.lat, (p.lon - h.lon) * Math.cos(h.lat * Math.PI / 180));

function syncUrl(placeId = state.selected) {
  const qs = state.metroId === manifest.defaultMetro ? '' : `?metro=${encodeURIComponent(state.metroId)}`;
  const hash = placeId ? `#${encodeURIComponent(placeId)}` : '';
  history.replaceState(null, '', `${location.pathname}${qs}${hash}`);
}

function visible() {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean);
  const area = $('area').value, fish = $('fish').value, sort = $('sort').value;
  const labels = data.priceIndex.deepCutLabels;
  const list = data.places.filter(p => {
    if (area && p.area !== area) return false;
    if (fish && !(p.menu?.deepCuts?.includes(fish) || (fish === 'omakase' && p.tags.includes('omakase')))) return false;
    if (![...state.on].every(f => TEST[f](p))) return false;
    if (words.length) {
      const fishText = (p.menu?.deepCuts ?? []).map(k => `${k} ${labels[k] ?? ''}`).join(' ');
      const hay = `${p.name} ${p.branch ?? ''} ${p.address} ${p.area} ${fishText}`.toLowerCase();
      if (!words.every(w => hay.includes(w))) return false;
    }
    return true;
  });
  if (sort === 'reviews') list.sort((a, b) => b.reviews - a.reviews);
  else if (sort === 'value') list.sort((a, b) => (b.valueIndex ?? -1) - (a.valueIndex ?? -1) || (b.score ?? -1) - (a.score ?? -1));
  else if (sort === 'safety') list.sort((a, b) => (b.parts?.safety ?? -1) - (a.parts?.safety ?? -1) || (b.score ?? -1) - (a.score ?? -1));
  else if (sort === 'craft') list.sort((a, b) => (b.parts?.craft ?? -1) - (a.parts?.craft ?? -1) || (b.score ?? -1) - (a.score ?? -1));
  else if (sort === 'near' && state.here) list.sort((a, b) => miles(a, state.here) - miles(b, state.here));
  return list;
}

function where(p) {
  const bits = [p.branch ? `${p.branch}, ${p.area}` : p.area];
  if (p.menu?.prices?.miso != null) bits.push(`miso ${money(p.menu.prices.miso)}`);
  else if (p.price) bits.push(p.price);
  if (state.here && $('sort').value === 'near') bits.push(`${miles(p, state.here).toFixed(1)} mi`);
  if (p.menu?.rareFishCount >= 5) bits.push(`${p.menu.rareFishCount} deep cuts`);
  const n = p.accolades.filter(a => a.kind === 'award').length;
  if (n) bits.push(n === 1 ? '1 award' : `${n} awards`);
  const w = el('span', { class: 'where' }, bits.join(' · '));
  if (p.menu?.basketIndex != null && p.menu.basketIndex <= 0.9 && p.score >= 65) {
    w.append(' ', el('span', { class: 'deal' }, `${Math.round((1 - p.menu.basketIndex) * 100)}% below metro`));
  }
  if (p.status === 'unverified') w.append(' ', el('b', {}, 'Check it’s open'));
  return w;
}

function row(p) {
  const id = `more-${p.id}`;
  const box = el('input', { type: 'checkbox', 'aria-label': `Add ${p.name}, ${p.branch ?? p.area} to my picks` });
  box.checked = picks.has(pickKey(p.id));
  box.addEventListener('change', () => { box.checked ? picks.add(pickKey(p.id)) : picks.delete(pickKey(p.id)); savePicks(); if (state.on.has('picks')) render(); });
  const button = el('button', { type: 'button', class: 'open', 'aria-expanded': 'false', 'aria-controls': id, onclick: () => select(state.selected === p.id ? null : p.id, 'list') },
    el('span', {}, el('span', { class: 'name' }, p.name), where(p)),
    p.score != null ? el('span', { class: 'score' }, makiIcon(p), p.score.toFixed(1), el('small', {}, '/100')) : el('span', { class: 'score none' }, 'No ratings yet'));
  return el('li', { class: 'row', id: `row-${p.id}` },
    el('div', { class: 'line' }, el('label', { class: 'tick' }, box, svg('0 0 26 26', ['rect', { x: 3, y: 3, width: 20, height: 20 }], ['path', { d: 'M6 13.5 L11.5 19.5 L24 2' }])), button),
    el('div', { class: 'more', id, hidden: true }));
}
function makiIcon(p) { const s = maki(p); s.setAttribute('class', 'maki'); return s; }

const violations = n => n === 0 ? 'no violations' : n === 1 ? '1 violation' : `${n} violations`;

/** 5-pillar 0-100 visual scorecard. */
function scorecard(p) {
  const max = data.pillars;
  const partRows = [
    ['Reviews & food', p.parts.reviews, max.reviews],
    ['Food safety & raw handling', p.parts.safety, max.safety],
    ['Sushi craft & menu', p.parts.craft, max.craft],
    ['Experience & value', p.parts.experience, max.experience],
    ['Local awards & press', p.parts.awards, max.awards],
  ];
  const notes = [];
  if (p.oneStarPct != null) notes.push(`${p.oneStarPct}% 1-star`);
  if (p.spread >= 0.45) notes.push(`sites differ by ${p.spread.toFixed(2)}★`);
  if (p.splitService) notes.push('split lunch/dinner prep');
  return el('div', { class: 'pillars' },
    el('div', { class: 'pillars-head' },
      el('strong', {}, `${p.score.toFixed(1)} / 100`),
      el('span', {}, notes.length ? notes.join(' · ') : `Combined stars: ${p.starScore.toFixed(2)} / 5`)),
    partRows.map(([label, val, cap]) => {
      const pct = Math.min(100, Math.max(0, (val / cap) * 100));
      const tone = pct >= 80 ? 'hi' : pct <= 45 ? 'lo' : '';
      return el('div', { class: 'pillar' },
        el('span', {}, label),
        el('span', { class: 'p-val' }, val.toFixed(1), el('small', {}, ` / ${cap}`)),
        el('span', { class: 'p-bar' }, el('i', { class: tone, style: `width:${pct.toFixed(1)}%` })));
    }));
}

/** Menu pricing & culinary DNA block. */
function menuBlock(p) {
  const m = p.menu;
  if (!m) return null;
  const anchors = data.priceIndex.anchors, meds = data.priceIndex.medians, labels = data.priceIndex.deepCutLabels;
  const chips = anchors.filter(a => m.prices?.[a.key] != null).map(a => {
    const val = m.prices[a.key], med = meds[a.key];
    const cheap = med && val <= med * 0.88;
    return el('div', { class: 'price-chip' },
      el('span', {}, a.short),
      el('strong', { class: cheap ? 'cheap' : '' }, money(val)));
  });

  const tags = [];
  if (m.basketIndex != null) {
    const pct = Math.round((m.basketIndex - 1) * 100);
    const txt = pct === 0 ? 'Right at metro median' : pct < 0 ? `${Math.abs(pct)}% cheaper than metro` : `${pct}% above metro median`;
    tags.push(el('span', { class: `tag ${pct <= -8 ? 'good' : ''}` }, `Basket ~${money(m.basketEst)} (${txt})`));
  }
  if (m.misoRatio != null && m.misoRatio <= 0.72) tags.push(el('span', { class: 'tag good' }, 'Low overhead markup'));
  if (m.dashiMiso) tags.push(el('span', { class: 'tag good' }, 'Fish-stock dashi miso'));
  if (m.originLabeled) tags.push(el('span', { class: 'tag good' }, 'Fish origin labeled'));
  if (m.escolarLabel === 'escolar') tags.push(el('span', { class: 'tag good' }, 'Labels escolar honestly'));
  if (m.escolarLabel === 'white-tuna') tags.push(el('span', { class: 'tag warn' }, 'Calls escolar “white tuna”'));
  for (const cut of m.deepCuts ?? []) tags.push(el('span', { class: 'tag' }, labels[cut] ?? cut));

  return el('div', { class: 'menu-card' },
    el('h3', {}, 'Menu & pricing', m.url && link(m.url, `Source (${day(m.asOf)})`)),
    chips.length > 0 && el('div', { class: 'price-grid' }, chips),
    tags.length > 0 && el('div', { class: 'tags' }, tags));
}

function inspected(i) {
  const bits = [`Last health inspection ${day(i.last)}: ${violations(i.found)}`];
  if (i.lastSushi != null && i.found > 0) bits[0] += ` (${i.lastSushi} raw-fish/cold-chain risk)`;
  bits[0] += '.';
  if (i.visits) {
    bits.push(`Over 3 years (${i.visits} routine visits): ${i.average.toFixed(1)} violations/visit vs ${i.countyAverage.toFixed(1)} for ${i.county} County peers; sushi-weighted risk ${i.weightedAverage.toFixed(1)} vs ${i.countyWeightedAverage.toFixed(1)}.`);
  }
  const extra = [];
  if (i.followUpFails > 0) extra.push(`${i.followUpFails} follow-up visit${i.followUpFails > 1 ? 's' : ''} still had violations`);
  if (i.repeats > 0) extra.push(`${i.repeats} recurring violation type${i.repeats > 1 ? 's' : ''}`);
  if (i.trend >= 2) extra.push('recent visits improving');
  else if (i.trend <= -2) extra.push('recent visits trending worse');

  return el('div', { class: 'safety-box' },
    el('p', {}, bits.join(' '), ' ', link(data.inspectionSite, data.inspectionLabel || 'Public records')),
    extra.length > 0 && el('p', {}, el('small', {}, extra.join(' · '))),
    i.topFlags?.length > 0 && el('div', { class: 'safety-flags' },
      i.topFlags.map(f => el('span', { class: 'tag warn' }, `${f.label} (${f.count}×)`))));
}

function details(p) {
  const s = openState(p.hours, new Date(), data.metro.timeZone), out = [];
  if (s) {
    const today = s.today.length ? s.today.map(([a, b]) => `${clock(a)} to ${clock(b)}`).join(', ') : 'closed all day';
    out.push(el('p', { class: `now ${s.open ? 'yes' : ''}` }, s.open ? `Open until ${clock(s.closes)}` : 'Closed right now', el('small', {}, `Today: ${today}. Hours as listed ${day(p.hoursAsOf)}.`)));
  }
  if (p.statusNote) out.push(el('p', { class: 'note' }, p.statusNote));
  out.push(el('p', {}, `${p.address}, ${p.area}, ${data.metro.state}`, p.approximatePin && el('small', {}, 'The map pin is approximate.')));
  const to = encodeURIComponent(`${p.name}, ${p.address}, ${p.area}, ${data.metro.state}`);
  out.push(el('div', { class: 'links' }, link(`https://www.google.com/maps/dir/?api=1&destination=${to}`, 'Directions'),
    p.phone && el('a', { href: `tel:+1${p.phone.replace(/\D/g, '')}` }, p.phone), p.website && link(p.website, 'Website')));
  if (p.parts) out.push(scorecard(p));
  const mb = menuBlock(p);
  if (mb) out.push(mb);
  if (p.ratings.length) out.push(el('table', {},
    el('thead', {}, el('tr', {}, ...['Site', 'Stars', 'Reviews', 'As of'].map(h => el('th', { scope: 'col' }, h)))),
    el('tbody', {}, p.ratings.map(r => {
      const subs = [r.food && `Food ${r.food.toFixed(1)}`, r.service && `Service ${r.service.toFixed(1)}`, r.atmosphere && `Atmosphere ${r.atmosphere.toFixed(1)}`].filter(Boolean);
      return el('tr', {},
        el('td', {}, link(r.url, SITE[r.source]),
          subs.length > 0 && el('small', {}, subs.join(' · ')),
          r.source !== 'restaurantji' && el('small', {}, r.snapshot ? `${r.via}. Seen ${day(r.asOf)}.` : r.via)),
        el('td', {}, r.rating.toFixed(1)),
        el('td', {}, r.count.toLocaleString('en-US')),
        el('td', {}, r.snapshot ? 'Undated' : day(r.asOf)));
    }))));
  if (p.inspection) out.push(inspected(p.inspection));
  if (p.ratingNote) out.push(el('p', {}, p.ratingNote));
  if (p.focus === 'partial') out.push(el('p', {}, 'Sushi is only part of the menu here, so its Sushi Craft pillar reflects a partial-menu focus.'));
  if (p.accolades.length) out.push(el('ul', {}, p.accolades.map(a => el('li', {}, link(a.url, a.title), ` ${a.publisher}, ${a.year}`))));
  return out;
}

function render() {
  const list = visible(), shown = new Set(list.map(p => p.id));
  $('list').replaceChildren(...list.map(p => { const li = rows.get(p.id); li.querySelector('.where').replaceWith(where(p)); return li; }));
  if (state.view === 'list') for (const [id, pin] of pins) pin.hidden = !shown.has(id);
  $('status').textContent = list.length === data.places.length ? `All ${list.length} places in ${data.metro.name}` : `${list.length} of ${data.places.length} places`;
  $('empty').hidden = list.length > 0;
  if (!list.length) $('empty-text').textContent = state.on.has('picks') && ![...picks].some(k => k.startsWith(`${state.metroId}:`)) ? 'No picks yet in this metro. Tick the box beside any place to add it here.' : 'Nothing matches those filters.';
  if (state.selected && !shown.has(state.selected) && state.view === 'list') select(null);
  return list;
}

/** Renders the Price Index comparison table, cross-metro strip & Quality-vs-Price scatter plot. */
function renderPrices() {
  const area = $('price-area').value;
  const priced = data.places.filter(p => p.menu && Object.keys(p.menu.prices ?? {}).length && (!area || p.area === area));
  const shownIds = new Set(priced.map(p => p.id));
  if (state.view === 'prices') for (const [id, pin] of pins) pin.hidden = !shownIds.has(id);

  // Cross-metro benchmark strip
  $('metro-compare').replaceChildren(...manifest.metros.map(m => el('button', {
    type: 'button',
    class: m.id === state.metroId ? 'on' : '',
    onclick: () => { if (m.id !== state.metroId) switchMetro(m.id); },
  },
    el('strong', {}, m.name),
    el('span', {}, `Miso ${money(m.medianMiso)} · Salmon ${money(m.medianSalmon)} · Top ${m.topScore != null ? m.topScore.toFixed(1) : '—'}`))));

  const { anchors, medians, metroBasket } = data.priceIndex;
  $('price-intro').textContent = `First-party menu prices across ${priced.length} ${data.metro.name} spots${area ? ` in ${area}` : ''}. Click any column to sort, or click a restaurant to open its full breakdown on the map.`;
  const medItems = anchors.filter(a => medians[a.key] != null).map(a => el('div', {}, el('dt', {}, a.short), el('dd', {}, money(medians[a.key]))));
  if (metroBasket > 0) medItems.push(el('div', {}, el('dt', {}, `${Object.keys(medians).length}-item basket`), el('dd', {}, money(metroBasket))));
  $('medians').replaceChildren(...medItems);

  // Quality vs Price scatter plot
  const pts = priced.filter(p => p.score != null && p.menu?.basketEst != null);
  const sw = $('scatter-wrap');
  if (pts.length >= 4) {
    sw.hidden = false;
    const W = 540, H = 200, padL = 36, padR = 16, padT = 16, padB = 26;
    const xs = pts.map(p => p.menu.basketEst), ys = pts.map(p => p.score);
    const xMin = Math.floor(Math.min(...xs) - 3), xMax = Math.ceil(Math.max(...xs) + 3);
    const yMin = Math.max(35, Math.floor(Math.min(...ys) - 4)), yMax = Math.min(100, Math.ceil(Math.max(...ys) + 4));
    const sx = x => padL + ((x - xMin) / Math.max(1, xMax - xMin)) * (W - padL - padR);
    const sy = y => H - padB - ((y - yMin) / Math.max(1, yMax - yMin)) * (H - padT - padB);
    const medX = sx(metroBasket), medY = sy(ys.reduce((a, b) => a + b, 0) / ys.length);

    const ns = 'http://www.w3.org/2000/svg';
    const make = (t, a, txt) => { const n = document.createElementNS(ns, t); for (const k in a) n.setAttribute(k, a[k]); if (txt != null) n.textContent = txt; return n; };
    const chart = make('svg', { viewBox: `0 0 ${W} ${H}`, class: 'scatter-svg', role: 'img', 'aria-label': 'Quality score versus estimated basket price' });
    chart.append(
      make('rect', { x: padL, y: padT, width: Math.max(0, medX - padL), height: Math.max(0, medY - padT), fill: '#dfeee4' }),
      make('line', { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: '#17332b', 'stroke-width': 1 }),
      make('line', { x1: padL, y1: padT, x2: padL, y2: H - padB, stroke: '#17332b', 'stroke-width': 1 }),
      make('line', { x1: medX, y1: padT, x2: medX, y2: H - padB, stroke: '#4b635a', 'stroke-dasharray': '3 3', 'stroke-width': 1 }),
      make('line', { x1: padL, y1: medY, x2: W - padR, y2: medY, stroke: '#4b635a', 'stroke-dasharray': '3 3', 'stroke-width': 1 }),
      make('text', { x: padL + 6, y: padT + 12, fill: '#256b3b', 'font-size': 10, 'font-weight': 600 }, 'BEST VALUE'),
      make('text', { x: padL, y: H - 6, fill: '#4b635a', 'font-size': 10 }, `$${xMin} basket`),
      make('text', { x: W - padR, y: H - 6, fill: '#4b635a', 'font-size': 10, 'text-anchor': 'end' }, `$${xMax} basket`),
      make('text', { x: 4, y: padT + 8, fill: '#4b635a', 'font-size': 10 }, `${yMax}`),
      make('text', { x: 4, y: H - padB, fill: '#4b635a', 'font-size': 10 }, `${yMin}`),
    );
    const tip = el('p', { class: 'scatter-tip' }, 'Hover or click a dot to inspect a spot.');
    for (const p of pts) {
      const dot = make('circle', {
        cx: sx(p.menu.basketEst).toFixed(1),
        cy: sy(p.score).toFixed(1),
        r: state.selected === p.id ? 6.5 : 5,
        fill: colour(p.score),
        stroke: '#fff',
        'stroke-width': 1.2,
        class: state.selected === p.id ? 'on' : '',
      });
      const label = `${p.name} (${p.branch ?? p.area}) — ${p.score.toFixed(1)}/100, est. basket ${money(p.menu.basketEst)}`;
      dot.addEventListener('mouseenter', () => { tip.textContent = label; });
      dot.addEventListener('click', () => { setView('list'); select(p.id, 'table'); });
      chart.append(dot);
    }
    sw.replaceChildren(
      el('div', { class: 'scatter-head' }, el('strong', {}, 'Quality vs. basket price'), el('span', {}, 'Top-left = highest score for the money')),
      chart, tip);
  } else {
    sw.hidden = true;
  }

  // Sortable metro price table
  const cols = [
    { key: 'name', label: 'Place', val: p => p.name },
    { key: 'score', label: 'Score', val: p => p.score ?? -1, defaultDir: -1 },
    ...anchors.map(a => ({ key: a.key, label: a.short, val: p => p.menu?.prices?.[a.key] ?? null, defaultDir: 1 })),
    { key: 'basketEst', label: 'Basket', val: p => p.menu?.basketEst ?? null, defaultDir: 1 },
  ];
  const { key, dir } = state.priceSort;
  const col = cols.find(c => c.key === key) ?? cols[2];
  const sorted = [...priced].sort((a, b) => {
    const va = col.val(a), vb = col.val(b);
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    if (typeof va === 'string') return dir * va.localeCompare(vb);
    return dir * (va - vb);
  });

  const minByKey = {};
  for (const a of anchors) {
    const vals = priced.map(p => p.menu?.prices?.[a.key]).filter(v => v != null);
    if (vals.length >= 2) minByKey[a.key] = Math.min(...vals);
  }

  const head = el('thead', {}, el('tr', {}, cols.map(c => {
    const active = c.key === key;
    const arrow = active ? (dir > 0 ? ' ↑' : ' ↓') : '';
    return el('th', { scope: 'col' }, el('button', {
      type: 'button',
      class: active ? 'on' : '',
      onclick: () => {
        state.priceSort = active ? { key: c.key, dir: -dir } : { key: c.key, dir: c.defaultDir ?? 1 };
        renderPrices();
      },
    }, `${c.label}${arrow}`));
  })));

  const body = el('tbody', {}, sorted.map(p => el('tr', {
    class: state.selected === p.id ? 'on' : '',
    onclick: () => { setView('list'); select(p.id, 'table'); },
  },
    el('td', {}, el('strong', {}, p.name), el('span', { class: 'p-sub' }, p.branch ? `${p.branch}, ${p.area}` : p.area)),
    el('td', {}, p.score != null ? p.score.toFixed(1) : '—'),
    ...anchors.map(a => {
      const v = p.menu?.prices?.[a.key];
      const med = medians[a.key];
      const cls = v == null ? 'empty' : v === minByKey[a.key] ? 'best' : (med && v >= med * 1.3 ? 'hi' : '');
      return el('td', { class: cls }, money(v));
    }),
    el('td', { class: p.menu?.basketEst == null ? 'empty' : p.menu.basketIndex <= 0.9 ? 'best' : '' },
      p.menu?.basketEst != null ? money(p.menu.basketEst) : '—'))));

  $('price-table').replaceChildren(head, body);
  return priced;
}

function setView(v) {
  state.view = v;
  document.body.classList.toggle('wide', v === 'prices');
  $('panel-list').hidden = v !== 'list';
  $('panel-prices').hidden = v !== 'prices';
  for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', b.dataset.view === v);
  if (v === 'prices') { renderPrices(); window.scrollTo({ top: 0 }); } else render();
  if (map) setTimeout(() => map.resize(), 220);
}

function select(id, from) {
  const old = state.selected;
  if (old && rows.has(old)) {
    const li = rows.get(old); li.classList.remove('on'); li.querySelector('.open').setAttribute('aria-expanded', 'false'); li.querySelector('.more').hidden = true;
    pins.get(old)?.classList.remove('on');
  }
  state.selected = id;
  syncUrl(id);
  if (!id) return;
  if (state.view !== 'list') setView('list');
  const p = data.places.find(x => x.id === id), li = rows.get(id), more = li?.querySelector('.more');
  if (!p || !more) return;
  more.replaceChildren(...details(p)); more.hidden = false;
  li.classList.add('on'); li.querySelector('.open').setAttribute('aria-expanded', 'true');
  pins.get(id)?.classList.add('on');
  popup?.remove();
  if (from !== 'list') li.scrollIntoView({ block: phone.matches || li.offsetHeight > innerHeight * 0.8 ? 'start' : 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  if (map && from !== 'map') map.easeTo({ center: [p.lon, p.lat], zoom: Math.max(map.getZoom(), 12.5), duration: calm.matches ? 0 : 500 });
}

function fit(list, instant) {
  if (!map || !list.length) return;
  const b = new maplibregl.LngLatBounds();
  list.forEach(p => b.extend([p.lon, p.lat]));
  map.fitBounds(b, { padding: phone.matches ? 28 : 60, maxZoom: 13.5, duration: instant || calm.matches ? 0 : 500 });
}

function startMap() {
  try {
    map = new maplibregl.Map({ container: 'map', style: 'https://tiles.openfreemap.org/styles/positron', center: data.metro.center, zoom: data.metro.zoom, attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false });
  } catch { map = null; $('map-error').hidden = false; document.querySelector('.legend').hidden = true; return; }
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  map.on('style.load', () => {
    const tint = (l, k, v) => { if (map.getLayer(l)) map.setPaintProperty(l, k, v); };
    tint('background', 'background-color', '#f3f7f3'); tint('water', 'fill-color', '#c3dcd9'); tint('park', 'fill-color', '#dfebda'); tint('landcover_wood', 'fill-color', '#dfebda');
    for (const l of map.getStyle().layers) if (JSON.stringify(l.layout?.['text-field'] ?? '').includes('name:nonlatin')) {
      map.setLayoutProperty(l.id, 'text-field', ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']]);
    }
  });
  const zoomed = () => $('map').classList.toggle('close-in', map.getZoom() >= 11.8);
  map.on('zoom', zoomed);
  popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 18 });
  zoomed();
}

function rebuildPins() {
  if (!map) return;
  popup?.remove();
  while (markers.length) markers.pop().remove();
  pins.clear();
  for (const p of [...data.places].reverse()) {
    const label = `${p.name}, ${p.branch ?? p.area}${p.score != null ? `, ${p.score.toFixed(1)}/100` : ', no ratings yet'}`;
    const pin = el('button', { type: 'button', class: 'pin', 'aria-label': label, onclick: e => { e.stopPropagation(); select(p.id, 'map'); } }, maki(p), p.score != null && el('span', {}, p.score.toFixed(0)));
    const tip = () => { if (state.selected !== p.id || !phone.matches) popup.setLngLat([p.lon, p.lat]).setText(label).addTo(map); };
    pin.addEventListener('mouseenter', tip); pin.addEventListener('focus', tip);
    pin.addEventListener('mouseleave', () => popup.remove()); pin.addEventListener('blur', () => popup.remove());
    markers.push(new maplibregl.Marker({ element: pin }).setLngLat([p.lon, p.lat]).addTo(map));
    pins.set(p.id, pin);
  }
}

function sortNear() {
  if ($('sort').value !== 'near' || state.here) return render();
  const back = msg => { $('sort').value = 'score'; render(); $('status').textContent = msg; };
  if (!navigator.geolocation) return back('This browser can’t share a location, so the list is sorted by score.');
  $('status').textContent = 'Finding where you are…';
  navigator.geolocation.getCurrentPosition(g => { state.here = { lat: g.coords.latitude, lon: g.coords.longitude }; render(); },
    () => back('Location is off for this page, so the list is sorted by score. Allow it in your browser settings to sort by distance.'), { timeout: 10000, maximumAge: 300000 });
}

function renderMethod() {
  const o = data.offsets, say = (k, v) => `${SITE[k]} runs ${Math.abs(v).toFixed(2)} stars ${v < 0 ? 'harsher' : 'kinder'}`;
  const rest = Object.entries(o).filter(([k]) => k !== 'restaurantji').map(([k, v]) => say(k, v)).join(' and ');
  const siteNote = rest ? ` (${rest} than Restaurantji among shared places)` : '';
  $('method').replaceChildren(...[
    'Every rated place across Oklahoma City, Richardson/DFW and Portland/Clackamas is graded with the exact same transparent 0–100 five-pillar rubric.',
    `1. Reviews & food (up to 45 pts): de-biased star ratings${siteNote}, weighted by review volume, freshness and metro average (${data.metroAverage.toFixed(2)}★), mapped 1–5★ onto 0–42 pts, plus standalone food score, 1-star consistency and cross-site agreement.`,
    `2. Food safety & raw handling (up to 20 pts): three years of public health inspections (${data.inspectionLabel}) compared against county peers. Raw-fish/cold-chain violations count 3×, other critical hygiene issues 2×, and core items 1×. Repeat violations, failed 30-day follow-ups and 18-month trend adjust the score. Places without at least 3 routine county records sit at the neutral 13.5 baseline.`,
    '3. Sushi craft & menu (up to 20 pts): dedicated sushi kitchens vs. partial-menu spots, deep-cut fish sourcing (otoro, bluefin, uni, saba, aji, madai, amaebi, real wasabi), traditional formats (omakase, chirashi, oshizushi, handrolls), fish-stock dashi miso, origin and honest escolar labeling, and split lunch/dinner prep.',
    '4. Experience & value (up to 10 pts): Restaurantji service and atmosphere sub-ratings plus the normalized first-party Price Index basket relative to the metro median.',
    '5. Local awards & press (up to 5 pts): Michelin, James Beard, local wins and critic guides, fading with a two-year half-life. They can only help.',
    'Places with no star ratings get no score. Restaurantji pools reviews from Google, Facebook, Yelp and others, so sites overlap; undated search-result snapshots count half as much.',
  ].map(t => el('p', {}, t)));
}

async function loadMetroData(metroId) {
  if (metroCache.has(metroId)) return metroCache.get(metroId);
  const meta = manifest.metros.find(m => m.id === metroId) ?? manifest.metros[0];
  const res = await fetch(meta.dataFile);
  if (!res.ok) throw new Error(res.status);
  const json = await res.json();
  metroCache.set(meta.id, json);
  return json;
}

async function switchMetro(metroId, initialHash = null) {
  const meta = manifest.metros.find(m => m.id === metroId) ?? manifest.metros[0];
  state.metroId = meta.id;
  state.selected = null;
  for (const b of $('metros').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.metro === meta.id);
  $('summary').textContent = `Loading ${meta.name}…`;

  data = await loadMetroData(meta.id);
  document.title = data.metro.title;
  $('title').textContent = data.metro.title;

  const scored = data.places.filter(p => p.score != null).map(p => p.score).sort((a, b) => a - b);
  low = scored.length ? scored[Math.floor(scored.length * .05)] : 50;
  high = scored.length ? scored[Math.floor(scored.length * .98)] : 85;
  $('legend-low').textContent = Math.round(low);
  $('legend-high').textContent = Math.round(high);

  const bits = [`${data.places.length} places (${data.metro.subtitle}) graded 0–100 from ${data.ratingCount} ratings`, `${data.menuCount} menus`];
  if (data.inspectionCount) bits.push(`${data.inspectionCount} inspection histories`);
  $('summary').textContent = `${bits.join(', ')} and local awards. Updated ${day(data.updated)}.`;

  // Rebuild dropdowns
  $('q').value = '';
  state.on.clear();
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', 'false'));

  const count = Map.groupBy(data.places, p => p.area);
  const areaOpts = [...count].sort((a, b) => b[1].length - a[1].length);
  $('area').replaceChildren(el('option', { value: '' }, 'Whole metro'), ...areaOpts.map(([a, l]) => el('option', { value: a }, `${a} (${l.length})`)));
  const pricedByArea = Map.groupBy(data.places.filter(p => p.menu && Object.keys(p.menu.prices ?? {}).length), p => p.area);
  $('price-area').replaceChildren(el('option', { value: '' }, 'Whole metro'), ...[...pricedByArea].sort((a, b) => b[1].length - a[1].length).map(([a, l]) => el('option', { value: a }, `${a} (${l.length})`)));

  const cutCounts = new Map();
  for (const p of data.places) {
    const cuts = new Set(p.menu?.deepCuts ?? []);
    if (p.tags.includes('omakase')) cuts.add('omakase');
    for (const c of cuts) cutCounts.set(c, (cutCounts.get(c) ?? 0) + 1);
  }
  const labels = data.priceIndex.deepCutLabels;
  $('fish').replaceChildren(el('option', { value: '' }, 'Any menu'), ...[...cutCounts].sort((a, b) => b[1] - a[1]).map(([k, n]) => el('option', { value: k }, `${labels[k] ?? k} (${n})`)));

  rows.clear();
  for (const p of data.places) rows.set(p.id, row(p));
  $('closed').replaceChildren(...(data.closed.length ? data.closed.map(c => el('li', {}, c.url ? link(c.url, c.name) : c.name, `: ${c.note}`)) : [el('li', {}, 'None logged yet for this metro.')]));
  renderMethod();

  if (!map) startMap();
  rebuildPins();

  const shown = state.view === 'prices' ? renderPrices() : render();
  fit(shown.length ? shown : data.places, true);
  syncUrl(null);
  if (initialHash && rows.has(initialHash)) select(initialHash);
}

async function start() {
  const res = await fetch('metros.json');
  if (!res.ok) throw new Error(res.status);
  manifest = await res.json();

  $('metros').replaceChildren(...manifest.metros.map(m => el('button', {
    type: 'button',
    'data-metro': m.id,
    'aria-pressed': 'false',
    onclick: () => { if (m.id !== state.metroId) switchMetro(m.id); },
  }, m.name, el('small', {}, String(m.places)))));

  const params = new URLSearchParams(location.search);
  const startMetro = manifest.metros.some(m => m.id === params.get('metro')) ? params.get('metro') : manifest.defaultMetro;
  const linked = decodeURIComponent(location.hash.slice(1));

  for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', () => setView(b.dataset.view));
  $('filters').addEventListener('submit', e => e.preventDefault());
  $('q').addEventListener('input', () => render());
  $('area').addEventListener('change', () => fit(render()));
  $('fish').addEventListener('change', () => fit(render()));
  $('sort').addEventListener('change', sortNear);
  $('price-area').addEventListener('change', () => fit(renderPrices()));
  for (const b of document.querySelectorAll('[data-filter]')) b.addEventListener('click', () => {
    const f = b.dataset.filter, now = !state.on.has(f);
    now ? state.on.add(f) : state.on.delete(f); b.setAttribute('aria-pressed', now); fit(render());
  });
  $('reset').addEventListener('click', () => {
    state.on.clear(); $('q').value = ''; $('area').value = ''; $('fish').value = '';
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', 'false')); fit(render());
  });

  await switchMetro(startMetro, linked);
}
start().catch(() => { $('summary').textContent = 'The list couldn’t load. Check your connection and reload the page.'; });
