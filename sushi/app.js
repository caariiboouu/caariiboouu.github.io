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

// Score colour: pale salmon to deep tuna, between the 5th and 98th percentile of the metro.
const STOPS = [[0, [248, 211, 191]], [.45, [238, 130, 98]], [.75, [200, 55, 63]], [1, [138, 21, 48]]];
let low = 3.6, high = 4.7;
function colour(score) {
  const t = Math.min(1, Math.max(0, (score - low) / (high - low)));
  const i = Math.max(1, STOPS.findIndex(([s]) => t <= s));
  const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], f = (t - a) / (b - a);
  return `rgb(${ca.map((c, k) => Math.round(c + (cb[k] - c) * f))})`;
}
const maki = p => svg('0 0 26 26', ['circle', { class: 'ring', cx: 13, cy: 13, r: 12.5, fill: '#17332b' }], ['circle', { cx: 13, cy: 13, r: 9.4, fill: '#fff' }],
  ['circle', p.score ? { cx: 13, cy: 13, r: 6, fill: colour(p.score) } : { cx: 13, cy: 13, r: 5, fill: 'none', stroke: '#4b635a', 'stroke-width': 1.5, 'stroke-dasharray': '2.5 2.5' }]);

const picks = new Set(read('okc-sushi-picks'));
function read(k) { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch { return []; } }
function savePicks() { try { localStorage.setItem('okc-sushi-picks', JSON.stringify([...picks])); } catch { /* private window: picks last until the tab closes */ } }

const state = { on: new Set(), selected: null, here: null };
let data, map;
const rows = new Map(), pins = new Map();

const TEST = {
  picks: p => picks.has(p.id),
  open: p => openState(p.hours)?.open === true,
  award: p => p.accolades.some(a => a.kind === 'award'),
  omakase: p => p.tags.includes('omakase'),
  ayce: p => p.tags.includes('ayce'),
  sushi: p => p.focus === 'sushi',
};
const miles = (p, h) => 69.05 * Math.hypot(p.lat - h.lat, (p.lon - h.lon) * Math.cos(h.lat * Math.PI / 180));

function visible() {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean), area = $('area').value, sort = $('sort').value;
  const list = data.places.filter(p => (!area || p.area === area) && [...state.on].every(f => TEST[f](p))
    && words.every(w => `${p.name} ${p.branch ?? ''} ${p.address} ${p.area}`.toLowerCase().includes(w)));
  if (sort === 'reviews') list.sort((a, b) => b.reviews - a.reviews);
  if (sort === 'near' && state.here) list.sort((a, b) => miles(a, state.here) - miles(b, state.here));
  return list;
}

function where(p) {
  const bits = [p.branch ? `${p.branch}, ${p.area}` : p.area];
  if (p.price) bits.push(p.price);
  if (state.here && $('sort').value === 'near') bits.push(`${miles(p, state.here).toFixed(1)} mi`);
  const n = p.accolades.filter(a => a.kind === 'award').length;
  if (n) bits.push(n === 1 ? '1 local award' : `${n} local awards`);
  const w = el('span', { class: 'where' }, bits.join(', '));
  if (p.status === 'unverified') w.append(' ', el('b', {}, 'Check it’s open'));
  return w;
}

function row(p) {
  const id = `more-${p.id}`;
  const box = el('input', { type: 'checkbox', 'aria-label': `Add ${p.name}, ${p.branch ?? p.area} to my picks` });
  box.checked = picks.has(p.id);
  box.addEventListener('change', () => { box.checked ? picks.add(p.id) : picks.delete(p.id); savePicks(); if (state.on.has('picks')) render(); });
  const button = el('button', { type: 'button', class: 'open', 'aria-expanded': 'false', 'aria-controls': id, onclick: () => select(state.selected === p.id ? null : p.id, 'list') },
    el('span', {}, el('span', { class: 'name' }, p.name), where(p)),
    p.score ? el('span', { class: 'score' }, makiIcon(p), p.score.toFixed(2)) : el('span', { class: 'score none' }, 'No ratings yet'));
  return el('li', { class: 'row', id: `row-${p.id}` },
    el('div', { class: 'line' }, el('label', { class: 'tick' }, box, svg('0 0 26 26', ['rect', { x: 3, y: 3, width: 20, height: 20 }], ['path', { d: 'M6 13.5 L11.5 19.5 L24 2' }])), button),
    el('div', { class: 'more', id, hidden: true }));
}
function makiIcon(p) { const s = maki(p); s.setAttribute('class', 'maki'); return s; }

const signed = x => `${x < 0 ? '−' : '+'}${Math.abs(x).toFixed(2)}`;
const violations = n => n === 0 ? 'no violations' : n === 1 ? '1 violation' : `${n} violations`;

/** The sum behind the score. Left out when star ratings are all there is. */
function sumUp(p) {
  const extra = [['Food score', p.parts.food], ['Local awards and reviews', p.parts.awards], ['Health inspections', p.parts.inspections]].filter(([, v]) => v);
  if (!extra.length) return [];
  return [el('table', { class: 'sum' }, el('tbody', {},
    el('tr', {}, el('th', { scope: 'row' }, 'Star ratings, combined'), el('td', {}, p.parts.reviews.toFixed(2))),
    extra.map(([name, v]) => el('tr', {}, el('th', { scope: 'row' }, name), el('td', {}, signed(v)))),
    el('tr', {}, el('th', { scope: 'row' }, 'Score'), el('td', {}, p.score.toFixed(2)))))];
}
function inspected(i) {
  const usual = i.visits && ` Over three years it averages ${i.average.toFixed(1)} violations per inspection, against ${i.countyAverage.toFixed(1)} for the ${i.county} County places on this map. Return visits within 30 days count as one inspection, at the highest count.`;
  return el('p', {}, `Last health inspection ${day(i.last)}: ${violations(i.found)}.`, usual, ' ', link(data.inspectionSite, 'State records'));
}

function details(p) {
  const s = openState(p.hours), out = [];
  if (s) {
    const today = s.today.length ? s.today.map(([a, b]) => `${clock(a)} to ${clock(b)}`).join(', ') : 'closed all day';
    out.push(el('p', { class: `now ${s.open ? 'yes' : ''}` }, s.open ? `Open until ${clock(s.closes)}` : 'Closed right now', el('small', {}, `Today: ${today}. Hours as listed ${day(p.hoursAsOf)}.`)));
  }
  if (p.statusNote) out.push(el('p', { class: 'note' }, p.statusNote));
  out.push(el('p', {}, `${p.address}, ${p.area}`, p.approximatePin && el('small', {}, 'The map pin is approximate.')));
  const to = encodeURIComponent(`${p.name}, ${p.address}, ${p.area}, OK`);
  out.push(el('div', { class: 'links' }, link(`https://www.google.com/maps/dir/?api=1&destination=${to}`, 'Directions'),
    p.phone && el('a', { href: `tel:+1${p.phone.replace(/\D/g, '')}` }, p.phone), p.website && link(p.website, 'Website')));
  if (p.parts) out.push(...sumUp(p));
  if (p.ratings.length) out.push(el('table', {},
    el('thead', {}, el('tr', {}, ...['Site', 'Stars', 'Reviews', 'As of'].map(h => el('th', { scope: 'col' }, h)))),
    el('tbody', {}, p.ratings.map(r => el('tr', {}, el('td', {}, link(r.url, SITE[r.source]), r.food && el('small', {}, `Food alone: ${r.food.toFixed(1)}`), r.source !== 'restaurantji' && el('small', {}, r.snapshot ? `${r.via}. Seen ${day(r.asOf)}.` : r.via)),
      el('td', {}, r.rating.toFixed(1)), el('td', {}, r.count.toLocaleString('en-US')), el('td', {}, r.snapshot ? 'Undated' : day(r.asOf)))))));
  if (p.inspection) out.push(inspected(p.inspection));
  if (p.ratingNote) out.push(el('p', {}, p.ratingNote));
  if (p.focus === 'partial') out.push(el('p', {}, 'Sushi is only part of the menu here, and the score covers the whole restaurant.'));
  if (p.accolades.length) out.push(el('ul', {}, p.accolades.map(a => el('li', {}, link(a.url, a.title), ` ${a.publisher}, ${a.year}`))));
  return out;
}

function render() {
  const list = visible(), shown = new Set(list.map(p => p.id));
  $('list').replaceChildren(...list.map(p => { const li = rows.get(p.id); li.querySelector('.where').replaceWith(where(p)); return li; }));
  for (const [id, pin] of pins) pin.hidden = !shown.has(id);
  $('status').textContent = list.length === data.places.length ? `All ${list.length} places` : `${list.length} of ${data.places.length} places`;
  $('empty').hidden = list.length > 0;
  if (!list.length) $('empty-text').textContent = state.on.has('picks') && !picks.size ? 'No picks yet. Tick the box beside any place to add it here.' : 'Nothing matches those filters.';
  if (state.selected && !shown.has(state.selected)) select(null);
  return list;
}

let popup;
function select(id, from) {
  const old = state.selected;
  if (old) {
    const li = rows.get(old); li.classList.remove('on'); li.querySelector('.open').setAttribute('aria-expanded', 'false'); li.querySelector('.more').hidden = true;
    pins.get(old)?.classList.remove('on');
  }
  state.selected = id;
  history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
  if (!id) return;
  const p = data.places.find(x => x.id === id), li = rows.get(id), more = li.querySelector('.more');
  more.replaceChildren(...details(p)); more.hidden = false;
  li.classList.add('on'); li.querySelector('.open').setAttribute('aria-expanded', 'true');
  pins.get(id)?.classList.add('on');
  popup?.remove();
  // Centring a row taller than the window would push its name off the top.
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
    map = new maplibregl.Map({ container: 'map', style: 'https://tiles.openfreemap.org/styles/positron', center: [-97.53, 35.5], zoom: 9.6, attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false });
  } catch { map = null; $('map-error').hidden = false; document.querySelector('.legend').hidden = true; return; }
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  map.on('style.load', () => {
    const tint = (l, k, v) => { if (map.getLayer(l)) map.setPaintProperty(l, k, v); };
    tint('background', 'background-color', '#f3f7f3'); tint('water', 'fill-color', '#c3dcd9'); tint('park', 'fill-color', '#dfebda'); tint('landcover_wood', 'fill-color', '#dfebda');
    // English names only; the default also draws local-script names its font server can't supply.
    for (const l of map.getStyle().layers) if (JSON.stringify(l.layout?.['text-field'] ?? '').includes('name:nonlatin')) {
      map.setLayoutProperty(l.id, 'text-field', ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']]);
    }
  });
  const zoomed = () => $('map').classList.toggle('close-in', map.getZoom() >= 11.8);
  map.on('zoom', zoomed);
  popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 18 });
  // Lowest first, so the best places sit on top where pins overlap.
  for (const p of [...data.places].reverse()) {
    const label = `${p.name}, ${p.branch ?? p.area}${p.score ? `, ${p.score.toFixed(2)}` : ', no ratings yet'}`;
    const pin = el('button', { type: 'button', class: 'pin', 'aria-label': label, onclick: e => { e.stopPropagation(); select(p.id, 'map'); } }, maki(p), p.score && el('span', {}, p.score.toFixed(2)));
    const tip = () => { if (state.selected !== p.id || !phone.matches) popup.setLngLat([p.lon, p.lat]).setText(label).addTo(map); };
    pin.addEventListener('mouseenter', tip); pin.addEventListener('focus', tip);
    pin.addEventListener('mouseleave', () => popup.remove()); pin.addEventListener('blur', () => popup.remove());
    new maplibregl.Marker({ element: pin }).setLngLat([p.lon, p.lat]).addTo(map);
    pins.set(p.id, pin);
  }
  zoomed();
}

function sortNear() {
  if ($('sort').value !== 'near' || state.here) return render();
  const back = msg => { $('sort').value = 'score'; render(); $('status').textContent = msg; };
  if (!navigator.geolocation) return back('This browser can’t share a location, so the list is sorted by score.');
  $('status').textContent = 'Finding where you are…';
  navigator.geolocation.getCurrentPosition(g => { state.here = { lat: g.coords.latitude, lon: g.coords.longitude }; render(); },
    () => back('Location is off for this page, so the list is sorted by score. Allow it in your browser settings to sort by distance.'), { timeout: 10000, maximumAge: 300000 });
}

function method() {
  const o = data.offsets, say = (k, v) => `${SITE[k]} runs ${Math.abs(v).toFixed(2)} stars ${v < 0 ? 'harsher' : 'kinder'}`;
  const rest = Object.entries(o).filter(([k]) => k !== 'restaurantji').map(([k, v]) => say(k, v)).join(' and ');
  $('method').append(...[
    'Every place gets one score out of 5. It starts with its star ratings from each review site, then food scores, local awards and health inspections nudge it up or down.',
    `Sites grade differently. Among places they share, ${rest} than Restaurantji, so each rating is adjusted before they’re combined.`,
    `Ratings with more reviews count for more, and older ones count for less. Places with few reviews are pulled toward the metro average of ${data.metroAverage.toFixed(2)} until more people weigh in.`,
    'Food score: Restaurantji also rates food on its own. A place whose food beats its overall rating by more than usual goes up, and one that trails goes down, by 0.15 at most.',
    'Local awards and reviews: wins, runner-up spots and good reviews from local publications add up to 0.10, and fade with age. They can only help.',
    'Health inspections: the last three years of state records move a score by 0.05 at most, depending on violations per inspection against other places here in the same county. Return visits within 30 days count as one inspection, at the highest count. An inspection is a snapshot of one day, so it counts for little.',
    'Places with no star ratings get no score. Small gaps between scores don’t mean much.',
    'Restaurantji pools reviews from Google, Facebook, Yelp and others, so the sites overlap and more sites doesn’t always mean more opinions.',
    'OpenTable numbers, and about half the Yelp ones, were seen in web search results and not on the site itself, so they count half as much. Each place shows where its numbers came from.',
  ].map(t => el('p', {}, t)));
}

async function start() {
  const res = await fetch('data.json');
  if (!res.ok) throw new Error(res.status);
  data = await res.json();
  const scored = data.places.filter(p => p.score).map(p => p.score).sort((a, b) => a - b);
  low = scored[Math.floor(scored.length * .05)]; high = scored[Math.floor(scored.length * .98)];
  $('legend-low').textContent = low.toFixed(1); $('legend-high').textContent = high.toFixed(1);
  $('summary').textContent = `${data.places.length} places, scored from ${data.ratingCount} ratings on ${Object.keys(data.offsets).length} review sites, plus food scores, local awards and health inspections. Tick the ones you want to try. Updated ${day(data.updated)}.`;
  const count = Map.groupBy(data.places, p => p.area);
  $('area').append(...[...count].sort((a, b) => b[1].length - a[1].length).map(([a, l]) => el('option', { value: a }, `${a} (${l.length})`)));
  for (const p of data.places) rows.set(p.id, row(p));
  $('closed').append(...data.closed.map(c => el('li', {}, c.url ? link(c.url, c.name) : c.name, `: ${c.note}`)));
  method();
  startMap(); fit(render(), true);

  $('filters').addEventListener('submit', e => e.preventDefault());
  $('q').addEventListener('input', () => render());
  $('area').addEventListener('change', () => fit(render()));
  $('sort').addEventListener('change', sortNear);
  for (const b of document.querySelectorAll('[data-filter]')) b.addEventListener('click', () => {
    const f = b.dataset.filter, now = !state.on.has(f);
    now ? state.on.add(f) : state.on.delete(f); b.setAttribute('aria-pressed', now); fit(render());
  });
  $('reset').addEventListener('click', () => {
    state.on.clear(); $('q').value = ''; $('area').value = '';
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', 'false')); fit(render());
  });
  const linked = decodeURIComponent(location.hash.slice(1));
  if (rows.has(linked)) select(linked);
}
start().catch(() => { $('summary').textContent = 'The list couldn’t load. Check your connection and reload the page.'; });
