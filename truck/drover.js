// Runs the truck's dashboard (drover.wasm) on a canvas. Built from the same C as the head unit; see web/build-wasm.sh.
'use strict';
(() => {
  const $ = s => document.querySelector(s), cv = $('#screen'), g = cv.getContext('2d', { alpha: false }), KEY = 'drover.settings';
  const enc = new TextEncoder(), dec = new TextDecoder();
  const WASM = '69455cd02a2c';
  let x, px = 0, img = null, buf = null, last = 0, fps = 60, ms = 2, spoke = 0, timer = 0;
  const mem = () => new Uint8Array(x.memory.buffer);
  const str = p => { const m = mem(); let e = p; while (m[e]) e++; return dec.decode(m.slice(p, e)); };
  const store = { get: () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } }, set: v => { try { localStorage.setItem(KEY, v); } catch {} }, clear: () => { try { localStorage.removeItem(KEY); } catch {} } };
  let tmp = 0;
  const pass = (fn, s) => { const b = enc.encode(s).slice(0, 4095); const m = mem(); m.set(b, tmp); m[tmp + b.length] = 0; return fn(tmp); };
  const blob = u8 => { const p = x.w_alloc(u8.length + 1); const m = mem(); m.set(u8, p); m[p + u8.length] = 0; return p; };

  // One short tone pattern per meaning: tap, ok, no, note, caution, warning, data lost, start, goodbye
  const TONES = [[[1320, 0]], [[880, 0]], [[233, 0], [220, .14]], [[659, 0]], [[523, 0], [659, .16]], [[740, 0], [932, 0], [740, .22], [932, .22], [740, .44], [932, .44]], [[466, 0], [349, .18]], [[392, 0], [587, .12], [784, .24]], [[784, 0], [587, .12], [392, .24]]];
  let ac = null;
  const sound = k => {
    if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return;
    try {
      ac = ac || new AudioContext(); ac.resume(); const t0 = ac.currentTime + .01;
      for (const [f, a] of TONES[k] || []) { const o = ac.createOscillator(), v = ac.createGain(), d = k < 2 ? .07 : .5; o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, t0 + a); v.gain.linearRampToValueAtTime(k ? .12 : .05, t0 + a + .01); v.gain.exponentialRampToValueAtTime(.001, t0 + a + d); o.connect(v).connect(ac.destination); o.start(t0 + a); o.stop(t0 + a + d + .05); }
    } catch {}
  };

  // The few system calls the C library makes
  const wasi = new Proxy({
    fd_write: (fd, iov, n, out) => { const v = new DataView(x.memory.buffer); let t = 0; for (let i = 0; i < n; i++) t += v.getUint32(iov + i * 8 + 4, true); v.setUint32(out, t, true); return 0; },
    clock_time_get: (id, p, out) => { new DataView(x.memory.buffer).setBigUint64(out, BigInt(Math.round(performance.now() * 1e6)), true); return 0; },
    environ_sizes_get: (a, b) => { const v = new DataView(x.memory.buffer); v.setUint32(a, 0, true); v.setUint32(b, 0, true); return 0; },
    args_sizes_get: (a, b) => { const v = new DataView(x.memory.buffer); v.setUint32(a, 0, true); v.setUint32(b, 0, true); return 0; },
    proc_exit: c => { throw new Error('stopped with code ' + c); }
  }, { get: (o, k) => o[k] || (() => 8), has: () => true });

  // ---------- Speech: the browser's own recognizer stands in for the truck's microphone
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null;
  const listen = () => {
    if (!SR) { pass(x.w_hear, 'This browser can’t listen. Pick a command below.'); return; }
    rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 5; let done = false;
    rec.onresult = e => { let t = ''; for (const r of e.results) t += r[0].transcript; if (e.results[e.results.length - 1].isFinal) { done = true; pass(x.w_voice, e.results.length === 1 ? [...new Set([...e.results[0]].map(a => a.transcript.trim()))].join('\n').slice(0, 600) : t); } /* every reading, best first */ else pass(x.w_hear, t); };
    rec.onerror = e => pass(x.w_hear, e.error === 'not-allowed' ? 'The microphone is blocked. Pick a command below.' : 'Didn’t catch that. Tap Speak and try again.');
    rec.onend = () => { rec = null; }; try { rec.start(); } catch { rec = null; }
  };
  let was = 0;
  const voice = () => {
    const on = x.w_listening(); if (on && !was) listen(); if (!on && was && rec) { try { rec.stop(); } catch {} } was = on;
    const p = x.w_spoken(); if (p && 'speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(str(p))); }
  };

  // ---------- Page controls follow the truck, so a change made on the screen shows here too
  const state = () => JSON.parse(str(x.w_state()));
  const sync = () => { const s = state(), now = { KEY: s.key, GEAR: s.gear, BLINK: s.blink, LIGHT: s.light, DRIVER: s.driver }; for (const r of document.querySelectorAll('[data-g]')) for (const b of r.children) b.setAttribute('aria-pressed', String(b.dataset.c.split('=')[1] === String(now[r.dataset.g]))); for (const [k, v] of [['BODY.GATE', s.gate], ['BODY.LOCK', s.lock]]) { const b = document.querySelector(`[data-on^="${k}="]`); b.setAttribute('aria-pressed', String(b.dataset.on.endsWith('=' + v))); } };
  const sim = c => { pass(x.w_sim, c); setTimeout(sync, 160); };

  const frame = t => {
    requestAnimationFrame(frame); const dt = last ? (t - last) / 1000 : 0; last = t; const a = performance.now(); x.w_frame(dt, fps, ms);
    if (buf !== x.memory.buffer) { buf = x.memory.buffer; img = new ImageData(new Uint8ClampedArray(buf, px, 800 * 1280 * 4), 800, 1280); }
    g.putImageData(img, 0, 0); if (cover) { cover.remove(); cover = null; } if (x.w_map_retry()) { tall = 0; load(); } if (!tall && !busy && have & TOPO && x.w_topo_want()) heights(); ms += (performance.now() - a - ms) * .05; if (dt > 0) fps += (1 / dt - fps) * .05;
    voice(); if (++timer % 30 === 0) sync();
  };

  const at = e => { const r = cv.getBoundingClientRect(); return [Math.max(0, Math.min(799, Math.round((e.clientX - r.left) / r.width * 800))), Math.max(0, Math.min(1279, Math.round((e.clientY - r.top) / r.height * 1280)))]; };
  const wire = () => {
    const f = [null, null], send = [(...a) => x.w_touch(...a), (...a) => x.w_touch2(...a)]; // two fingers
    cv.addEventListener('pointerdown', e => { const i = f[0] === null ? 0 : f[1] === null ? 1 : -1; if (i < 0 || e.button) return; f[i] = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch {} send[i](0, ...at(e)); });
    cv.addEventListener('pointermove', e => { const i = f.indexOf(e.pointerId); if (i >= 0) send[i](1, ...at(e)); });
    const up = e => { const i = f.indexOf(e.pointerId); if (i >= 0) { f[i] = null; send[i](2, ...at(e)); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', e => { const d = (e.deltaY || e.deltaX) * (e.deltaMode === 1 ? 24 : 1), turn = e.shiftKey; if (x.w_wheel(...at(e), turn ? 1 : Math.exp(-Math.max(-240, Math.min(240, d)) * (e.ctrlKey ? .01 : .0022)), turn ? d * .003 : 0)) e.preventDefault(); }, { passive: false });
    cv.addEventListener('contextmenu', e => e.preventDefault());
    $('#off').onclick = () => pass(x.w_line, 'EVT SCREEN_OFF');
    for (const b of document.querySelectorAll('[data-c]')) b.onclick = () => sim(b.dataset.c);
    for (const b of document.querySelectorAll('[data-line]')) b.onclick = () => pass(x.w_line, b.dataset.line);
    for (const b of document.querySelectorAll('[data-on]')) { b.setAttribute('aria-pressed', 'false'); b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); sim(on ? b.dataset.on : b.dataset.off); }; }
    $('#spd').oninput = e => { $('#spdo').textContent = e.target.value + ' mph'; pass(x.w_sim, 'SPD=' + e.target.value); };
    $('#cold').onclick = () => location.reload(); $('#reset').onclick = () => { store.clear(); location.reload(); };
  };
  const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' answered ' + r.status); return new Uint8Array(await r.arrayBuffer()); };

  // ---------- The map, in parts. The build fills in each file's version and full size. Parts are kept in the browser, so a new build only fetches what changed.
  const MAP = {"guide.dgde": ["3903aec41fa5", 764183], "heights.dhgt": ["5d535d0cee46", 31496832], "houses.dhse": ["2038613f648a", 12944660], "names.didx": ["73a6b131d362", 4509468], "nation.dlin": ["6e26791416c3", 18812], "near.dhgt": ["c59cf130709a", 4496400], "roads.dnet": ["9d0502b944bf", 1843612], "start.dmap": ["1aba14ce84d4", 2729120], "tiles.dmap": ["c19054402505", 31568098]}, wait = ms => new Promise(r => setTimeout(r, ms));
  const kept = 'caches' in window ? caches.open('drover-map').catch(() => null) : Promise.resolve(null);
  const part = async (name, note) => {
    const [v, size] = MAP[name], url = 'map/' + name + '?v=' + v, box = await kept;
    try { const hit = box && await box.match(url); if (hit) { const b = new Uint8Array(await hit.arrayBuffer()); if (b.length === size) return b; } } catch {}
    for (let go = 0; ; go++) {
      const stop = new AbortController(); let dog = setTimeout(() => stop.abort(), 20000); // nothing for 20 seconds: start over
      try {
        const r = await fetch(url, { signal: stop.signal }); if (!r.ok) throw new Error(name + ' answered ' + r.status);
        const b = new Uint8Array(size), rd = r.body.getReader(); let n = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; clearTimeout(dog); dog = setTimeout(() => stop.abort(), 20000); if (n + value.length > size) throw new Error(name + ' is the wrong size'); b.set(value, n); n += value.length; note(n); }
        if (n !== size) throw new Error(name + ' was cut short');
        if (box) box.put(url, new Response(b)).catch(() => {}); return b;
      } catch (e) { note(0); if (go === 2) throw e; await wait(go ? 3000 : 1000); } finally { clearTimeout(dog); }
    }
  };
  const NET = 1, NAMES = 2, GUIDE = 4, HOUSES = 8, ALL = 16, TOPO = 32, REST = [[[GUIDE, 'guide.dgde'], [NET, 'roads.dnet'], [NAMES, 'names.didx']], [[ALL, 'tiles.dmap']], [[HOUSES, 'houses.dhse'], [TOPO, 'near.dhgt']]];
  let cover = $('#wait'), have = 0, begun = false, busy = false;
  const pieces = () => { const F = ['start.dmap', 'nation.dlin'], at = [0, 0], all = F.reduce((s, f) => s + MAP[f][1], 0); return Promise.all(F.map((f, i) => part(f, n => { at[i] = n; if (x) x.w_map_note(0, Math.round((at[0] + at[1]) / all * 100)); }))); };
  let first = null;
  const load = async () => {
    if (busy) return; busy = true;
    try {
      if (!begun) { // enough to draw: the streets around the truck, and the overview
        const got = first || pieces(); first = null; const [t, l] = await got;
        if (!x.w_map_start(blob(t), t.length, blob(l), l.length)) { if (await kept) await caches.delete('drover-map'); throw new Error('the map files are damaged'); } begun = true;
      }
    } catch (e) { console.warn('map:', e.message); x.w_map_note(0, -1); busy = false; return; }
    for (const step of REST) await Promise.all(step.filter(([id]) => !(have & id)).map(async ([id, f]) => {
      try { const b = await part(f, n => x.w_map_note(id, Math.round(n / MAP[f][1] * 100))); if (!x.w_map_add(id, blob(b), b.length)) throw new Error(f + ' is damaged'); have |= id; } catch (e) { console.warn('map:', e.message); x.w_map_note(id, -1); }
    }));
    busy = false; try { const box = await kept; if (box) for (const q of await box.keys()) { const u = new URL(q.url), f = u.pathname.split('/').pop(); if (!MAP[f] || u.search !== '?v=' + MAP[f][0]) box.delete(q); } } catch {} // older builds
  };
  let tall = 0; // the whole state's heights: 1 on the way, 2 here, -1 failed until someone taps Try again
  const heights = async () => { tall = 1; try { const f = 'heights.dhgt', b = await part(f, n => x.w_map_note(TOPO, Math.round(n / MAP[f][1] * 100))); if (!x.w_map_add(TOPO, blob(b), b.length)) throw new Error(f + ' is damaged'); tall = 2; } catch (e) { console.warn('map:', e.message); x.w_map_note(TOPO, -1); tall = -1; } };
  const fail = e => { const f = $('#fail'); f.style.display = 'block'; if (cover) cover.remove(); f.textContent = 'The screen couldn’t start: ' + e.message + '. Reload to try again.'; console.error(e); };
  (async () => {
    first = pieces(); first.catch(() => {}); // alongside the program itself
    const { instance } = await WebAssembly.instantiate(await get('drover.wasm?v=' + WASM), { wasi_snapshot_preview1: wasi, env: { js_sound: sound, js_save: (p, n) => store.set(dec.decode(mem().slice(p, p + n))) } });
    x = instance.exports; if (x._initialize) x._initialize(); tmp = x.w_alloc(4096);
    px = pass(p => x.w_init(p, matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0), store.get()); if (!px) throw new Error('fonts failed to load');
    window.drover = { map: () => ({ begun, have, tall }), state, sim, tap: (a, b) => { x.w_touch(0, a, b); x.w_touch(2, a, b); }, touch: (p, a, b) => x.w_touch(p, a, b), touch2: (p, a, b) => x.w_touch2(p, a, b), say: s => pass(x.w_voice, s), line: s => pass(x.w_line, s) };
    wire(); requestAnimationFrame(frame); sync();
    load();
  })().catch(fail);
})();
