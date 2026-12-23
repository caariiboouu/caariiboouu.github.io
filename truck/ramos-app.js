/*
 * RamOS Clean-Room 2019 Ram 1500 12.1" VP4R Interactive Web Simulator
 * Loads the EXACT binary RMAP0001 Oklahoma City OSM archive (okc.rmap, 47,419 real roads)
 * and executes live sub-millisecond offline A* routing + 60 FPS Canvas rendering directly in-browser.
 */
(() => {
  'use strict';

  const W = 800, H = 1280;
  const canvas = document.getElementById('screen');
  const ctx = canvas.getContext('2d', { alpha: false });
  const statusLog = document.getElementById('statusLog');
  const mapBadge = document.getElementById('mapBadge');

  const COL = {
    BG: '#080C12', CARD: '#111824', CARD_HI: '#192334', CARD_DARK: '#0B1018',
    BORDER: '#233046', BORDER_HI: '#334663', TEXT: '#E8EFF8', MUTED: '#7B8FA8',
    CRIMSON: '#D92632', CYAN: '#2DD4BF', BLUE: '#2563EB', GREEN: '#22C55E',
    AMBER: '#F59E0B', RED: '#EF4444', PURPLE: '#8B5CF6',
  };

  /* ---------- Binary RMAP0001 Parser + Offline A* Router ---------- */
  const nav = {
    loaded: false,
    originLat: 35.475, originLon: -97.515,
    minX: -5000, minY: -5000, maxX: 5000, maxY: 5000,
    gridN: 32, startNode: 0,
    nodeCount: 0, edgeCount: 0, adjCount: 0, polyCount: 0, poiCount: 0,
    nodeX: null, nodeY: null, adjStart: null, adjEnd: null,
    edgeNa: null, edgeNb: null, edgeCls: null, edgeSpd: null, edgeNameOff: null, edgeDist: null,
    adjTo: null, adjEdge: null, adjCost: null,
    gridOff: null, gridEdges: null,
    polys: [], pois: [], stringsBuf: null, strCache: new Map(),
    edgeStamp: null, stampGen: 1,
    gScore: null, prevNode: null, prevEdge: null, visitGen: null, astarGen: 1,

    /* Active route & truck pose */
    guidanceActive: false, /* Default = clean Driving Cruise Overview (no nagging TBT!) */
    routeOverview: false,  /* true = Trip Progress Overview fitting truck + destination */
    destPoiIdx: 0, destName: 'Oklahoma City', destX: 0, destY: 0, hasDest: false,
    routeEdges: [], routeRev: [], routeTotalM: 0, lastRouteMs: 0,
    maneuvers: [], curStep: 0, curSegM: 0, traveledM: 0,
    vehX: 0, vehY: 0, vehHeading: Math.PI / 2, camHeading: Math.PI / 2,
    camX: 0, camY: 0, camPpm: 0.48, camTilt: 1.0, mode3d: true,
    topoAlpha: 1.0, routeAlpha: 0.0, labelAlpha: new Map(),
    headingUp: true, curSpeedLimit: 25, curElevFt: 1205, curGradePct: 0.4,
    curStreet: 'Northwest 7th Street',
    pins: [],
    okStreets: [], /* 75,920 real Oklahoma streets loaded from ok-streets.tsv */
    shardKb: 0,
  };

  function terrainElevFt(wx, wy) {
    return 1205
      + 34 * Math.sin(wx * 0.00055 + 0.4) * Math.cos(wy * 0.00048 - 0.3)
      + 18 * Math.sin((wx * 0.0009 - wy * 0.00075) + 1.1)
      +  9 * Math.cos(wx * 0.0016 + wy * 0.0014);
  }

  const textDec = new TextDecoder('utf-8');
  function navStr(off) {
    if (!nav.loaded || !off || off >= nav.stringsBuf.length) return '';
    let s = nav.strCache.get(off);
    if (s !== undefined) return s;
    let end = off;
    while (end < nav.stringsBuf.length && nav.stringsBuf[end] !== 0) end++;
    s = textDec.decode(nav.stringsBuf.subarray(off, end));
    nav.strCache.set(off, s);
    return s;
  }

  function wrapPi(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function loadRmapBuffer(buf) {
    const dv = new DataView(buf);
    const u8 = new Uint8Array(buf);
    const magic = textDec.decode(u8.subarray(0, 8));
    if (magic !== 'RMAP0001') throw new Error('Bad RMAP magic: ' + magic);

    let o = 8;
    const u32 = () => { const v = dv.getUint32(o, true); o += 4; return v; };
    const f32 = () => { const v = dv.getFloat32(o, true); o += 4; return v; };

    /* version */ u32();
    nav.originLat = f32(); nav.originLon = f32();
    nav.minX = f32(); nav.minY = f32(); nav.maxX = f32(); nav.maxY = f32();
    nav.gridN = u32(); nav.startNode = u32();
    nav.nodeCount = u32(); nav.edgeCount = u32(); nav.adjCount = u32();
    const gridEdgeCount = u32();
    nav.polyCount = u32(); const polyVertCount = u32();
    nav.poiCount = u32(); const strSize = u32();
    const offNodes = u32(), offEdges = u32(), offAdj = u32();
    const offGridOff = u32(), offGridEdges = u32();
    const offPolys = u32(), offPolyVerts = u32(), offPois = u32(), offStrings = u32();

    nav.nodeX = new Float32Array(nav.nodeCount);
    nav.nodeY = new Float32Array(nav.nodeCount);
    nav.adjStart = new Uint32Array(nav.nodeCount);
    nav.adjEnd = new Uint32Array(nav.nodeCount);
    for (let i = 0; i < nav.nodeCount; i++) {
      const p = offNodes + i * 16;
      nav.nodeX[i] = dv.getFloat32(p, true);
      nav.nodeY[i] = dv.getFloat32(p + 4, true);
      nav.adjStart[i] = dv.getUint32(p + 8, true);
      nav.adjEnd[i] = dv.getUint32(p + 12, true);
    }

    nav.edgeNa = new Uint32Array(nav.edgeCount);
    nav.edgeNb = new Uint32Array(nav.edgeCount);
    nav.edgeCls = new Uint8Array(nav.edgeCount);
    nav.edgeSpd = new Uint8Array(nav.edgeCount);
    nav.edgeNameOff = new Uint32Array(nav.edgeCount);
    nav.edgeDist = new Float32Array(nav.edgeCount);
    for (let i = 0; i < nav.edgeCount; i++) {
      const p = offEdges + i * 20;
      nav.edgeNa[i] = dv.getUint32(p, true);
      nav.edgeNb[i] = dv.getUint32(p + 4, true);
      nav.edgeCls[i] = u8[p + 8];
      nav.edgeSpd[i] = u8[p + 9];
      nav.edgeNameOff[i] = dv.getUint32(p + 12, true);
      nav.edgeDist[i] = dv.getFloat32(p + 16, true);
    }

    nav.adjTo = new Uint32Array(nav.adjCount);
    nav.adjEdge = new Uint32Array(nav.adjCount);
    nav.adjCost = new Uint32Array(nav.adjCount);
    for (let i = 0; i < nav.adjCount; i++) {
      const p = offAdj + i * 12;
      nav.adjTo[i] = dv.getUint32(p, true);
      nav.adjEdge[i] = dv.getUint32(p + 4, true);
      nav.adjCost[i] = dv.getUint32(p + 8, true);
    }

    nav.gridOff = new Uint32Array(buf, offGridOff, nav.gridN * nav.gridN + 1);
    nav.gridEdges = new Uint32Array(buf, offGridEdges, gridEdgeCount);

    const pVertX = new Float32Array(polyVertCount);
    const pVertY = new Float32Array(polyVertCount);
    for (let i = 0; i < polyVertCount; i++) {
      const p = offPolyVerts + i * 8;
      pVertX[i] = dv.getFloat32(p, true);
      pVertY[i] = dv.getFloat32(p + 4, true);
    }
    nav.polys = [];
    for (let i = 0; i < nav.polyCount; i++) {
      const p = offPolys + i * 28;
      const type = dv.getUint32(p, true);
      const vs = dv.getUint32(p + 4, true);
      const vc = dv.getUint32(p + 8, true);
      const minx = dv.getFloat32(p + 12, true), miny = dv.getFloat32(p + 16, true);
      const maxx = dv.getFloat32(p + 20, true), maxy = dv.getFloat32(p + 24, true);
      nav.polys.push({ type, vs, vc, minx, miny, maxx, maxy, vx: pVertX, vy: pVertY });
    }

    nav.stringsBuf = u8.subarray(offStrings, offStrings + strSize);
    nav.pois = [];
    for (let i = 0; i < nav.poiCount; i++) {
      const p = offPois + i * 16;
      const noff = dv.getUint32(p, true);
      const nid = dv.getUint32(p + 4, true);
      const x = dv.getFloat32(p + 8, true);
      const y = dv.getFloat32(p + 12, true);
      nav.pois.push({ name: navStr(noff), nodeId: nid, x, y });
    }

    nav.edgeStamp = new Uint32Array(nav.edgeCount + 1);
    nav.gScore = new Uint32Array(nav.nodeCount + 1);
    nav.prevNode = new Int32Array(nav.nodeCount + 1);
    nav.prevEdge = new Int32Array(nav.nodeCount + 1);
    nav.visitGen = new Uint32Array(nav.nodeCount + 1);
    nav.shardKb = Math.round(buf.byteLength / 1024);
    nav.loaded = true;

    mapBadge.textContent = `OKC OSM • ${nav.edgeCount.toLocaleString()} ROADS`;
    if (nav.pois.length > 0) {
      selectDestination(0, false);
      nav.guidanceActive = false; /* Start in clean Driving Mode overview! */
    }
  }

  function computeRoute(startN, goalN, preferTopo) {
    if (!nav.loaded || startN >= nav.nodeCount || goalN >= nav.nodeCount) return false;
    const t0 = performance.now();
    nav.astarGen++;
    const gen = nav.astarGen;
    const gx = nav.nodeX[goalN], gy = nav.nodeY[goalN];

    const hN = [], hF = [];
    const push = (n, f) => {
      let i = hN.length;
      hN.push(n); hF.push(f);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (hF[p] <= hF[i]) break;
        [hN[p], hN[i]] = [hN[i], hN[p]];
        [hF[p], hF[i]] = [hF[i], hF[p]];
        i = p;
      }
    };
    const pop = () => {
      const top = hN[0];
      const ln = hN.pop(), lf = hF.pop();
      if (hN.length > 0) {
        hN[0] = ln; hF[0] = lf;
        let i = 0, len = hN.length;
        while (true) {
          let l = i * 2 + 1, r = l + 1, sm = i;
          if (l < len && hF[l] < hF[sm]) sm = l;
          if (r < len && hF[r] < hF[sm]) sm = r;
          if (sm === i) break;
          [hN[i], hN[sm]] = [hN[sm], hN[i]];
          [hF[i], hF[sm]] = [hF[sm], hF[i]];
          i = sm;
        }
      }
      return top;
    };

    nav.visitGen[startN] = gen;
    nav.gScore[startN] = 0;
    nav.prevNode[startN] = -1;
    nav.prevEdge[startN] = -1;
    push(startN, 0);

    let found = false;
    let expanded = 0;
    while (hN.length > 0 && expanded < 45000) {
      const u = pop();
      if (u === goalN) { found = true; break; }
      expanded++;
      const gu = nav.gScore[u];
      const a0 = nav.adjStart[u], a1 = nav.adjEnd[u];
      for (let k = a0; k < a1; k++) {
        const v = nav.adjTo[k];
        const ei = nav.adjEdge[k];
        let cost = nav.adjCost[k];
        if (preferTopo && nav.edgeCls[ei] <= 1) cost *= 3;
        const ng = gu + cost;
        if (nav.visitGen[v] !== gen || ng < nav.gScore[v]) {
          nav.visitGen[v] = gen;
          nav.gScore[v] = ng;
          nav.prevNode[v] = u;
          nav.prevEdge[v] = ei;
          const dx = nav.nodeX[v] - gx, dy = nav.nodeY[v] - gy;
          const h = Math.round((Math.hypot(dx, dy) / 31.0) * 10);
          push(v, ng + h);
        }
      }
    }
    if (!found) return false;

    const rE = [], rR = [];
    let cur = goalN;
    while (cur !== startN && cur >= 0 && rE.length < 1024) {
      const ei = nav.prevEdge[cur];
      const pn = nav.prevNode[cur];
      if (ei < 0 || pn < 0) break;
      rE.push(ei);
      rR.push(nav.edgeNa[ei] === pn ? 0 : 1);
      cur = pn;
    }
    rE.reverse(); rR.reverse();
    nav.routeEdges = rE;
    nav.routeRev = rR;

    let cum = 0;
    const mans = [];
    let prevAng = null;
    for (let i = 0; i < rE.length; i++) {
      const ei = rE[i], rev = rR[i];
      const a = rev ? nav.edgeNb[ei] : nav.edgeNa[ei];
      const b = rev ? nav.edgeNa[ei] : nav.edgeNb[ei];
      const ang = Math.atan2(nav.nodeY[b] - nav.nodeY[a], nav.nodeX[b] - nav.nodeX[a]);
      if (prevAng !== null) {
        const diff = wrapPi(ang - prevAng);
        const deg = diff * 180 / Math.PI;
        if (Math.abs(deg) > 32) {
          const st = navStr(nav.edgeNameOff[ei]) || 'Road';
          const kind = deg < -55 ? 'R' : (deg > 55 ? 'L' : (deg < 0 ? 'SR' : 'SL'));
          if (mans.length === 0 || (cum - mans[mans.length - 1].cumM > 35)) {
            mans.push({ kind, cumM: cum, street: st });
          }
        }
      }
      prevAng = ang;
      cum += nav.edgeDist[ei];
    }
    mans.push({ kind: 'ARR', cumM: cum, street: nav.destName });
    nav.maneuvers = mans;
    nav.routeTotalM = cum;
    nav.curStep = 0; nav.curSegM = 0; nav.traveledM = 0;
    nav.lastRouteMs = performance.now() - t0;

    if (rE.length > 0) {
      const ei = rE[0], rev = rR[0];
      const a = rev ? nav.edgeNb[ei] : nav.edgeNa[ei];
      const b = rev ? nav.edgeNa[ei] : nav.edgeNb[ei];
      nav.vehX = nav.nodeX[a]; nav.vehY = nav.nodeY[a];
      nav.vehHeading = Math.atan2(nav.nodeY[b] - nav.nodeY[a], nav.nodeX[b] - nav.nodeX[a]);
      nav.camHeading = nav.headingUp ? nav.vehHeading : Math.PI / 2;
      nav.curSpeedLimit = nav.edgeSpd[ei];
      const st = navStr(nav.edgeNameOff[ei]);
      if (st) nav.curStreet = st;
    }
    return true;
  }

  function currentNode() {
    if (nav.routeEdges.length > 0 && nav.curStep < nav.routeEdges.length) {
      const ei = nav.routeEdges[nav.curStep];
      return nav.routeRev[nav.curStep] ? nav.edgeNb[ei] : nav.edgeNa[ei];
    }
    return nav.startNode;
  }

  function selectDestination(idx, preferTopo) {
    if (!nav.loaded || nav.pois.length === 0) return;
    let p = idx % nav.pois.length;
    const fromN = currentNode();
    if (nav.pois[p].nodeId === fromN) p = (p + 1) % nav.pois.length;
    nav.destPoiIdx = p;
    nav.destName = nav.pois[p].name;
    nav.destX = nav.pois[p].x; nav.destY = nav.pois[p].y; nav.hasDest = true;
    nav.guidanceActive = true;
    computeRoute(fromN, nav.pois[p].nodeId, preferTopo);
  }

  /* ---------- Spoken-English Number & Address Normalizer + 75,920-Street Statewide OK Search ---------- */
  const NUM_ONES = { zero: 0, oh: 0, o: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
  const NUM_TEENS = { ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
  const NUM_TENS = { twenty: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  const ORD_MAP = {
    first: '1st', second: '2nd', third: '3rd', fourth: '4th', fifth: '5th', sixth: '6th',
    seventh: '7th', eighth: '8th', ninth: '9th', tenth: '10th', eleventh: '11th', twelfth: '12th',
    thirteenth: '13th', fourteenth: '14th', fifteenth: '15th', sixteenth: '16th', seventeenth: '17th',
    eighteenth: '18th', nineteenth: '19th', twentieth: '20th', thirtieth: '30th', fortieth: '40th', fiftieth: '50th',
  };
  const DIR_EXP = { n: 'north', s: 'south', e: 'east', w: 'west', nw: 'northwest', ne: 'northeast', sw: 'southwest', se: 'southeast' };
  const SUF_EXP = {
    ln: 'lane', st: 'street', ave: 'avenue', av: 'avenue', dr: 'drive', rd: 'road',
    blvd: 'boulevard', ct: 'court', cir: 'circle', pl: 'place', pkwy: 'parkway',
    ter: 'terrace', trl: 'trail', hwy: 'highway', expy: 'expressway', wy: 'way',
  };

  function isNumWord(w) {
    return (w in NUM_ONES) || (w in NUM_TEENS) || (w in NUM_TENS) || w === 'hundred' || w === 'thousand' || w === 'and' || /^\d+$/.test(w);
  }

  function convertNumberWords(words) {
    if (!words.length) return '';
    /* Handle compound hundred / thousand phrases ("one thousand seven hundred one", "twenty four hundred") */
    if (words.includes('hundred') || words.includes('thousand')) {
      let total = 0, cur = 0;
      for (const w of words) {
        if (w === 'and') continue;
        if (/^\d+$/.test(w)) cur += parseInt(w, 10);
        else if (w in NUM_ONES) cur += NUM_ONES[w];
        else if (w in NUM_TEENS) cur += NUM_TEENS[w];
        else if (w in NUM_TENS) cur += NUM_TENS[w];
        else if (w === 'hundred') cur = (cur || 1) * 100;
        else if (w === 'thousand') { total += (cur || 1) * 1000; cur = 0; }
      }
      return String(total + cur);
    }
    /* Digit-by-digit ("one seven zero one") & paired ("seventeen oh one", "twenty three forty five") */
    let out = '';
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w === 'and') continue;
      if (/^\d+$/.test(w)) { out += w; continue; }
      if (w in NUM_TENS) {
        const nxt = words[i + 1];
        if (nxt && (nxt in NUM_ONES) && NUM_ONES[nxt] > 0) {
          out += String(NUM_TENS[w] + NUM_ONES[nxt]);
          i++;
        } else {
          out += String(NUM_TENS[w]);
        }
      } else if (w in NUM_TEENS) {
        out += String(NUM_TEENS[w]);
      } else if (w in NUM_ONES) {
        out += String(NUM_ONES[w]);
      }
    }
    return out;
  }

  function normalizeSpokenAddress(raw) {
    let s = String(raw || '').toLowerCase()
      .replace(/[.,;?!'"–—]/g, ' ')
      .replace(/\s+/g, ' ').trim();
    /* Strip leading voice navigation filler phrases */
    s = s.replace(/^(please\s+)?(take me to|navigate to|route to|route me to|directions to|go to|drive to|find|search for|search|show me how far to|how far to|how far is|where is)\s+/i, '').trim();
    const rawToks = s ? s.split(' ') : [];

    /* Extract leading spoken or numeric house number (e.g. "seventeen oh one" or "one seven zero one" -> "1701") */
    let numToks = [];
    let idx = 0;
    while (idx < rawToks.length) {
      const w = rawToks[idx];
      if (w === 'and' && numToks.length === 0) break;
      if (isNumWord(w)) {
        /* Stop if "and" isn't followed by another number word */
        if (w === 'and' && (!rawToks[idx + 1] || !isNumWord(rawToks[idx + 1]))) break;
        numToks.push(w);
        idx++;
      } else {
        break;
      }
    }
    const houseNum = convertNumberWords(numToks);
    const restToks = rawToks.slice(idx);

    /* Convert spoken ordinals inside street names (e.g. "thirty sixth" -> "36th", "seventh" -> "7th") */
    const streetToks = [];
    for (let i = 0; i < restToks.length; i++) {
      const w = restToks[i], nxt = restToks[i + 1];
      if ((w in NUM_TENS) && nxt && (nxt in ORD_MAP)) {
        const ordNum = parseInt(ORD_MAP[nxt], 10);
        if (ordNum >= 1 && ordNum <= 9) {
          const v = NUM_TENS[w] + ordNum;
          const suf = (v % 10 === 1) ? 'st' : (v % 10 === 2 ? 'nd' : (v % 10 === 3 ? 'rd' : 'th'));
          streetToks.push(`${v}${suf}`);
          i++; continue;
        }
      }
      if (w in ORD_MAP) { streetToks.push(ORD_MAP[w]); continue; }
      streetToks.push(w);
    }

    const streetQuery = streetToks.join(' ').trim();
    const prettyStreet = streetToks.map(t => t ? (t[0].toUpperCase() + t.slice(1)) : '').join(' ');
    const displayAddr = houseNum ? (prettyStreet ? `${houseNum} ${prettyStreet}` : houseNum) : prettyStreet;
    return { houseNum, streetQuery, displayAddr };
  }

  function streetCanonical(str) {
    const toks = String(str || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
    const expanded = toks.map(t => DIR_EXP[t] || SUF_EXP[t] || t);
    return {
      spaced: expanded.join(' '),
      compact: expanded.join(''), /* merges "green leaf lane" <-> "greenleaf lane" automatically! */
    };
  }

  function routeToNode(nid, label, preferTopo) {
    if (!nav.loaded) return;
    nav.destName = label;
    nav.destX = nav.nodeX[nid]; nav.destY = nav.nodeY[nid]; nav.hasDest = true;
    nav.guidanceActive = true;
    computeRoute(currentNode(), nid, preferTopo);
  }

  function routeToMatch(match, preferTopo, wantTrip = false) {
    if (!nav.loaded || !match) return;
    if (match.nodeId >= 0) {
      routeToNode(match.nodeId, match.name, preferTopo);
      nav.routeOverview = wantTrip;
      return;
    }
    /* Statewide Oklahoma address outside downtown .rmap: route via A* to nearest corridor exit toward target lat/lon! */
    const cosLat = Math.cos((nav.originLat || 35.475) * Math.PI / 180);
    const tx = (match.lon - (nav.originLon || -97.515)) * 111320 * cosLat;
    const ty = (match.lat - (nav.originLat || 35.475)) * 111320;
    let bestN = nav.startNode, bestD2 = Infinity;
    const step = Math.max(1, Math.floor(nav.nodeCount / 4000));
    for (let i = 0; i < nav.nodeCount; i += step) {
      const dx = nav.nodeX[i] - tx, dy = nav.nodeY[i] - ty;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestD2) { bestD2 = d2; bestN = i; }
    }
    nav.destName = match.name;
    nav.destX = nav.nodeX[bestN]; nav.destY = nav.nodeY[bestN]; nav.hasDest = true;
    nav.guidanceActive = true;
    computeRoute(currentNode(), bestN, preferTopo);
    /* Preserve real statewide Oklahoma distance for ETA & Trip Progress! */
    const realDistM = Math.max(nav.routeTotalM, match.distMi * 1609.34);
    nav.routeTotalM = realDistM;
    nav.routeOverview = wantTrip;
  }

  function searchOffline(query) {
    if (!nav.loaded) return [];
    const parsed = normalizeSpokenAddress(query);
    const qStreet = parsed.streetQuery || (query || '').trim().toLowerCase();
    const qHouse = parsed.houseNum;
    const qCan = streetCanonical(qStreet);
    const results = [];
    const seen = new Set();

    const curLat = (nav.originLat || 35.475) + nav.vehY / 111320;
    const curLon = (nav.originLon || -97.515) + nav.vehX / (111320 * Math.cos((nav.originLat || 35.475) * Math.PI / 180));

    /* 1. Local OKC POIs */
    if (!qHouse) {
      for (const p of nav.pois) {
        const pc = streetCanonical(p.name);
        if (qCan.compact && !pc.compact.includes(qCan.compact) && !p.name.toLowerCase().includes(qStreet)) continue;
        const dMi = Math.hypot(p.x - nav.vehX, p.y - nav.vehY) / 1609.34;
        const score = (pc.compact === qCan.compact ? 0 : (pc.compact.startsWith(qCan.compact) ? 2 : 5)) + dMi * 0.05;
        results.push({ name: p.name, nodeId: p.nodeId, isPoi: true, distMi: dMi, score, scope: 'OKC' });
        seen.add(pc.compact);
      }
    }

    /* 2. Local Loaded OKC .rmap Streets */
    const seenOff = new Set();
    for (let ei = 0; ei < nav.edgeCount; ei++) {
      const off = nav.edgeNameOff[ei];
      if (!off || seenOff.has(off)) continue;
      seenOff.add(off);
      const nm = navStr(off);
      if (!nm) continue;
      const nc = streetCanonical(nm);
      if (qCan.compact && !nc.compact.includes(qCan.compact)) continue;
      if (seen.has(nc.compact)) continue;
      seen.add(nc.compact);
      const nid = nav.edgeNa[ei];
      const dMi = Math.hypot(nav.nodeX[nid] - nav.vehX, nav.nodeY[nid] - nav.vehY) / 1609.34;
      const disp = qHouse ? `${qHouse} ${nm}` : nm;
      const score = (nc.compact === qCan.compact ? 0 : (nc.compact.startsWith(qCan.compact) ? 1.5 : 4)) + dMi * 0.04;
      results.push({ name: disp, street: nm, nodeId: nid, isPoi: false, distMi: dMi, score, scope: 'OKC' });
    }

    /* 3. Statewide 75,920-Street Real Oklahoma Index (ok-streets.tsv) — <3 ms offline! */
    if (qCan.compact.length >= 3 && nav.okStreets.length > 0) {
      const cosLat = Math.cos(curLat * Math.PI / 180);
      for (let i = 0; i < nav.okStreets.length; i++) {
        const st = nav.okStreets[i];
        if (!st.k.includes(qCan.compact)) continue;
        const dLat = (st.lat - curLat) * 69.05;
        const dLon = (st.lon - curLon) * 69.05 * cosLat;
        const dMi = Math.hypot(dLat, dLon);
        const exact = (st.k === qCan.compact);
        const pref = st.k.startsWith(qCan.compact);
        const disp = qHouse ? `${qHouse} ${st.nm}` : st.nm;
        const dedupKey = `${st.nm.toLowerCase()}@${Math.round(st.lat * 20)},${Math.round(st.lon * 20)}`;
        if (seen.has(dedupKey)) continue;
        seen.add(dedupKey);
        const score = (exact ? 0.1 : (pref ? 1.8 : 4.5)) + dMi * 0.03;
        results.push({ name: disp, street: st.nm, nodeId: -1, lat: st.lat, lon: st.lon, isPoi: false, distMi: dMi, score, scope: 'OK' });
      }
    }

    results.sort((a, b) => a.score - b.score);
    return results.slice(0, 6);
  }

  function navTick(dt, speedMph, targetZoom, preferTopo) {
    if (!nav.loaded) return;

    const ez = 1 - Math.exp(-dt * 8.0);
    /* Smooth eased fade-in/out alphas for Topo contours & Route overlay */
    nav.topoAlpha += ((preferTopo ? 1 : 0) - nav.topoAlpha) * ez;
    nav.routeAlpha += ((nav.guidanceActive ? 1 : 0) - nav.routeAlpha) * ez;

    /* Smooth exponential easing on zoom level OR Trip Overview auto-fit */
    const ppmLut = [0.22, 0.26, 0.48, 0.86, 1.42];
    const zi = Math.max(1, Math.min(4, targetZoom));
    const spdScale = (!nav.guidanceActive && speedMph > 45) ? 0.88 : 1.0;
    let tgtPpm = ppmLut[zi] * spdScale;
    let tgtCx = nav.vehX, tgtCy = nav.vehY;
    let tgtTilt = nav.mode3d ? 1.0 : 0.0;

    if (nav.routeOverview && nav.guidanceActive && nav.hasDest) {
      tgtCx = (nav.vehX + nav.destX) * 0.5;
      tgtCy = (nav.vehY + nav.destY) * 0.5;
      const spanM = Math.hypot(nav.destX - nav.vehX, nav.destY - nav.vehY) + 260;
      tgtPpm = Math.max(0.08, Math.min(0.72, 310 / spanM));
      tgtTilt = 0.0;
    }

    nav.camPpm += (tgtPpm - nav.camPpm) * ez;
    nav.camTilt += (tgtTilt - nav.camTilt) * (1 - Math.exp(-dt * 7.5));
    if (nav.camX === 0 && nav.camY === 0) { nav.camX = tgtCx; nav.camY = tgtCy; }
    nav.camX += (tgtCx - nav.camX) * ez;
    nav.camY += (tgtCy - nav.camY) * ez;

    if (nav.routeEdges.length === 0) return;
    const mps = (speedMph > 5 ? speedMph : 22) * 0.44704;
    const stepM = mps * dt;
    nav.curSegM += stepM;
    nav.traveledM += stepM;
    while (nav.curStep < nav.routeEdges.length) {
      const d = nav.edgeDist[nav.routeEdges[nav.curStep]];
      if (nav.curSegM < d) break;
      nav.curSegM -= d;
      nav.curStep++;
    }
    if (nav.curStep >= nav.routeEdges.length) {
      const wasG = nav.guidanceActive;
      selectDestination(nav.destPoiIdx + 1, preferTopo);
      nav.guidanceActive = wasG;
      return;
    }
    const ei = nav.routeEdges[nav.curStep], rev = nav.routeRev[nav.curStep];
    const a = rev ? nav.edgeNb[ei] : nav.edgeNa[ei];
    const b = rev ? nav.edgeNa[ei] : nav.edgeNb[ei];
    const dist = nav.edgeDist[ei];
    const frac = Math.min(1, dist > 0.1 ? nav.curSegM / dist : 0);
    nav.vehX = nav.nodeX[a] + (nav.nodeX[b] - nav.nodeX[a]) * frac;
    nav.vehY = nav.nodeY[a] + (nav.nodeY[b] - nav.nodeY[a]) * frac;
    nav.vehHeading = Math.atan2(nav.nodeY[b] - nav.nodeY[a], nav.nodeX[b] - nav.nodeX[a]);
    nav.curSpeedLimit = nav.edgeSpd[ei];
    const st = navStr(nav.edgeNameOff[ei]);
    if (st) nav.curStreet = st;

    const e0 = terrainElevFt(nav.vehX, nav.vehY);
    const e1 = terrainElevFt(nav.vehX + Math.cos(nav.vehHeading) * 60, nav.vehY + Math.sin(nav.vehHeading) * 60);
    nav.curElevFt = e0;
    nav.curGradePct = ((e1 - e0) / (60 * 3.28084)) * 100;

    const targetH = (nav.headingUp && !nav.routeOverview) ? nav.vehHeading : Math.PI / 2;
    const diff = wrapPi(targetH - nav.camHeading);
    nav.camHeading = wrapPi(nav.camHeading + diff * Math.min(0.35, dt * 4.5));
  }

  /* ---------- Vehicle & Dashboard State ---------- */
  const veh = {
    gear: 'D', speed: 54, rpm: 1750, trans: 181, oilPsi: 44, coolant: 195, batt: 14.3,
    drvTemp: 68, pasTemp: 70, fan: 4, lastFan: 4, ac: true, auto: true, sync: false,
    defF: false, defR: false, recirc: false, ventMode: 0,
    drvHeat: 0, drvVent: 2, pasHeat: 1, pasVent: 0, wheelHeat: false,
    extTemp: 72, tpms: [39, 39, 38, 39], pitch: 1, roll: 0, steer: 0,
    towHaul: false, drivetrain: '4AUTO', trlGain: 6.5,
    blinker: 0, wifiHome: true,
    dtcs: [],
  };

  const SWC_ACTIONS = ['Offline Search', '12" Mirror', 'Stealth Night', 'Save DVR Clip', 'Rear/Hitch Cam', 'OBD-II Read'];
  const TRACKS = [
    { t: 'Midnight City', a: 'M83 • iPhone (BIP Art)', src: 'BT Audio', col: '#EC4899', bg: '#1E1136', sub: '#8B5CF6' },
    { t: 'The Chain', a: 'Fleetwood Mac • HD1', src: 'FM Radio', col: '#38BDF8', bg: '#1A1E2E', sub: '#6366F1' },
    { t: 'Free Fallin\'', a: 'Tom Petty • Ch 25', src: 'SiriusXM', col: '#F59E0B', bg: '#2B1610', sub: '#EF4444' },
    { t: 'Highway Tune', a: 'Greta Van Fleet • FLAC', src: 'USB FLAC', col: '#22C55E', bg: '#102924', sub: '#14B8A6' },
  ];

  /* 300-sample (5:00 @ 1 Hz) rolling telemetry history ring buffer */
  const HIST_N = 300;
  const hist = {
    mpg: new Float32Array(HIST_N), load: new Float32Array(HIST_N),
    trans: new Float32Array(HIST_N), coolant: new Float32Array(HIST_N),
    oil: new Float32Array(HIST_N), batt: new Float32Array(HIST_N),
    head: 0, count: HIST_N, lastSec: -1,
  };
  for (let i = 0; i < HIST_N; i++) {
    const t = i / HIST_N;
    const mpg = Math.max(8.5, Math.min(27.0, 17.8 + 4.8 * Math.sin(t * 7.2) + 2.4 * Math.cos(t * 15)));
    const spd = 54 + 6 * Math.sin(t * 7.2);
    hist.mpg[i] = mpg;
    hist.load[i] = Math.max(12, Math.min(92, 36 - (mpg - 17.5) * 1.9));
    hist.trans[i] = 172 + 11 * t + 3 * Math.sin(t * 6);
    hist.coolant[i] = 191 + 5 * Math.sin(t * 5 + 0.8);
    hist.oil[i] = 38 + (spd / 60) * 10 + 2.5 * Math.cos(t * 13);
    hist.batt[i] = 14.25 + 0.12 * Math.sin(t * 9);
  }
  function calcInstMpg(tSec) {
    if (veh.speed <= 2) return 0;
    const load = 34 + 8 * Math.sin(tSec * 0.45);
    const base = (veh.towHaul ? 11.8 : 18.6) - (load - 34) * 0.18;
    return Math.max(6.5, Math.min(28.5, base));
  }
  function histAvg(arr) {
    let s = 0;
    for (let i = 0; i < HIST_N; i++) s += arr[i];
    return s / HIST_N;
  }
  function sampleHistory(tSec) {
    const sec = Math.floor(tSec);
    if (sec === hist.lastSec) return;
    hist.lastSec = sec;
    const i = hist.head;
    const mpg = calcInstMpg(tSec);
    hist.mpg[i] = mpg;
    hist.load[i] = Math.round(34 + 8 * Math.sin(tSec * 0.45));
    hist.trans[i] = veh.trans; hist.coolant[i] = veh.coolant;
    hist.oil[i] = veh.oilPsi;  hist.batt[i] = veh.batt;
    hist.head = (i + 1) % HIST_N;
  }
  function histMinMax(arr) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < HIST_N; i++) { if (arr[i] < lo) lo = arr[i]; if (arr[i] > hi) hi = arr[i]; }
    return [lo, hi];
  }
  function drawSparkline(arr, minV, maxV, x, y, w, h, col, lw = 2) {
    const span = Math.max(0.001, maxV - minV);
    ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round';
    const start = hist.head;
    for (let i = 0; i < HIST_N; i += 2) {
      const v = arr[(start + i) % HIST_N];
      const f = Math.max(0, Math.min(1, (v - minV) / span));
      const px = x + (i / (HIST_N - 1)) * w;
      const py = y + h - f * h;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  const ds = {
    profile: 'MASTER', dispMode: 'NORMAL', stealthColor: 0, backlight: 100,
    editModal: false, editTab: 0, obdModal: false, graphsModal: false, searchModal: false,
    voiceModal: false, voiceListening: false, voiceThinking: false, voiceTtsOn: true,
    voiceTranscript: 'Speak an address (e.g. "1701 Green Leaf Lane") or tap a preset',
    voiceNormalized: '',
    voiceMatches: [],
    voiceJson: '{"status":"ready","ok_streets":75920,"cap":"50% CPU / 768MB RAM"}',
    voiceReply: 'Statewide Oklahoma Voice Search ready (75,920 roads • <=50% cap).',
    aiCpuUsed: 2, aiRamUsed: 318, aiLastMs: 0, aiLastTok: 0,
    modalKind: 0, modalLastBlinker: 0, modalT: 0, modalLastMs: 0,
    searchQuery: '', searchResults: [],
    modCamera: true, modNav: true, modTelem: true, modMedia: true, modClimate: true,
    dvrEnabled: true, blindspotAutopop: true, autocamDismissed: false, autocamHitch: false,
    camExpanded: false, navExpanded: false, telemExpanded: false, mediaExpanded: false, climateExpanded: false,
    mediaVizMode: 0, camAngle: 0,
    navTopo: true, navZoom: 2, mediaPlaying: true, mediaMuted: false, mediaIdx: 0, mediaVol: 22,
    towTrailerIdx: 0, towBrakeMode: 1, towLightUntil: 0, offrdLocker: false, offrdMaxPitch: 0, offrdMaxRoll: 0,
    audioTarget: 0, audioCalibrating: false, audioCalStart: 0, audioRoadEq: true,
    audioEqDb: new Float32Array(10),
    toast: '', toastUntil: 0,
    fps: 60, renderMs: 4.0,
    hits: [],
  };

  function solveAudioEq() {
    const rawCab = [-4.2, -1.5, 4.4, 2.1, -1.2, -0.6, 1.0, 3.6, 0.4, -2.2];
    const targets = [
      [3.2, 2.6, 1.0, 0.0, 0.0, 0.0, 0.5, 0.8, 0.4, 0.0],   /* Harman Truck */
      [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],   /* Reference Flat */
      [1.0, 0.5, -0.5, 0.0, 1.2, 2.4, 2.6, 1.2, 0.4, 0.0],  /* Vocal Clarity */
      [5.0, 4.2, 1.8, 0.0, -0.4, 0.0, 0.4, 0.5, 0.2, 0.0],  /* Deep Sub */
    ];
    const t = targets[ds.audioTarget & 3];
    for (let i = 0; i < 10; i++) {
      ds.audioEqDb[i] = Math.max(-6.0, Math.min(6.0, t[i] - rawCab[i]));
    }
  }
  solveAudioEq();

  function showToast(msg, ms = 2500) {
    ds.toast = msg; ds.toastUntil = performance.now() + ms;
    statusLog.textContent = msg;
  }

  function clearExpanded() {
    ds.camExpanded = ds.navExpanded = ds.telemExpanded = ds.mediaExpanded = ds.climateExpanded = false;
  }

  function setProfile(p) {
    ds.profile = p; clearExpanded();
    ds.editModal = false; ds.obdModal = false; ds.searchModal = false; ds.voiceModal = false; ds.graphsModal = false;
    if (p === 'MASTER') {
      ds.modCamera = ds.modNav = ds.modTelem = ds.modMedia = ds.modClimate = true;
      ds.camAngle = 0; ds.navTopo = true;
    } else if (p === 'TOW') {
      ds.modCamera = ds.modNav = ds.modTelem = ds.modClimate = true;
      ds.modMedia = false; ds.camAngle = 1; ds.navTopo = false;
    } else if (p === 'OFFRD') {
      ds.modCamera = ds.modNav = ds.modTelem = ds.modClimate = true;
      ds.modMedia = false; ds.camAngle = 3; ds.navTopo = true;
    }
  }

  function cycleScreenOff() {
    if (ds.dispMode === 'NORMAL') {
      ds.dispMode = 'STEALTH'; ds.backlight = 18;
      ds.editModal = ds.obdModal = ds.searchModal = false;
      statusLog.textContent = 'Physical SCREEN OFF (1/2) -> Stealth Night Wireframe (BL 18%)';
    } else if (ds.dispMode === 'STEALTH') {
      ds.dispMode = 'OFF'; ds.backlight = 0;
      statusLog.textContent = 'Physical SCREEN OFF (2/2) -> Panel Off (BL 0%)';
    } else {
      ds.dispMode = 'NORMAL'; ds.backlight = 100;
      statusLog.textContent = 'Physical SCREEN OFF (3/3) -> Wake Full UI (BL 100%)';
    }
  }

  function wakeNormal() {
    if (ds.dispMode !== 'NORMAL') {
      ds.dispMode = 'NORMAL'; ds.backlight = 100;
      statusLog.textContent = 'Wake -> Full Dashboard (BL 100%)';
    }
  }

  function fireSwc(slot) {
    const act = ds.swcMap[slot];
    const name = SWC_ACTIONS[act];
    if (act === 2) { cycleScreenOff(); return; }
    wakeNormal();
    if (act === 0) { ds.searchModal = !ds.searchModal; ds.searchResults = searchOffline(ds.searchQuery); ds.editModal = ds.obdModal = false; }
    else if (act === 1) { ds.profile = (ds.profile === 'MIRROR') ? 'MASTER' : 'MIRROR'; }
    else if (act === 3) { showToast('DASHCAM CLIP LOCKED (LAST 60S SAVED)'); }
    else if (act === 4) { ds.camExpanded = !ds.camExpanded; ds.navExpanded = false; }
    else if (act === 5) { ds.obdModal = !ds.obdModal; ds.editModal = ds.searchModal = false; }
    statusLog.textContent = `SWC CAN Trigger -> ${name}`;
  }

  /* ---------- 50%-Capped Instant Voice Map Co-Pilot (Spoken-Address Normalizer + 75,920 OK Streets) ---------- */
  const VOICE_PRESETS = [
    ['ADDR',  'Seventeen oh one Green Leaf Lane',     COL.GREEN],
    ['TRIP',  'Show me how far to Bricktown',         COL.CYAN],
    ['PIN',   'Drop a pin here — good boat ramp',     COL.AMBER],
    ['RANGE', 'Can I make it to Tulsa on this tank?', COL.BLUE],
    ['VIEW',  'Switch to 3D topo and zoom in',        COL.PURPLE],
    ['CLEAR', 'Clear route, back to driving mode',    COL.RED],
  ];
  let speechRec = null;

  function speakReply(text) {
    if (!ds.voiceTtsOn || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.08; u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function updateVoiceInterim(rawText) {
    const q = String(rawText || '').trim();
    if (!q) return;
    const parsed = normalizeSpokenAddress(q);
    ds.voiceTranscript = `"${q}"`;
    ds.voiceNormalized = parsed.displayAddr || q;
    if (parsed.streetQuery.length >= 3) {
      ds.voiceMatches = searchOffline(q).slice(0, 3);
    } else {
      ds.voiceMatches = [];
    }
  }

  function pickVoiceMatch(match, wantTrip = false) {
    const t0 = performance.now();
    routeToMatch(match, ds.navTopo, wantTrip);
    const lat = Math.max(1, Math.round(performance.now() - t0));
    ds.voiceJson = JSON.stringify({
      act: wantTrip ? 'trip_overview' : 'route_address',
      dest: match.name, dist_mi: Number(match.distMi.toFixed(1)), scope: match.scope || 'OK',
    });
    ds.voiceReply = `${wantTrip ? 'Trip overview to' : 'Routed to'} ${match.name} (${match.distMi.toFixed(1)} mi • ${lat} ms).`;
    ds.aiLastMs = lat; ds.aiLastTok = 16; ds.aiCpuUsed = 2; ds.voiceThinking = false;
    showToast(`Voice Route: ${match.name} (${match.distMi.toFixed(1)} mi)`);
    statusLog.textContent = `Voice AI (50% Cap): ${ds.voiceReply}`;
    speakReply(ds.voiceReply);
    ds.voiceModal = false;
    ds.voiceListening = false;
    if (speechRec) { try { speechRec.stop(); } catch (_) {} }
  }

  function runVoiceMapQuery(rawText) {
    const q = String(rawText || '').trim();
    if (!q) return;
    const ql = q.toLowerCase();
    const t0 = performance.now();
    const parsed = normalizeSpokenAddress(q);
    ds.voiceTranscript = `"${q}"`;
    ds.voiceNormalized = parsed.displayAddr || q;
    ds.voiceListening = false;
    ds.voiceThinking = false;
    ds.aiCpuUsed = 38; /* Brief Core 1 burst, strictly <=50% */

    let jsonOut = '', replyOut = '', tok = 14, closeModal = false;
    if (ql.includes('clear') || ql.includes('stop nav') || ql.includes('cancel')) {
      nav.guidanceActive = false; nav.routeOverview = false;
      ds.voiceMatches = [];
      jsonOut = '{"act":"clear_route","mode":"driving"}';
      replyOut = 'Route cleared — back to clean Driving Overview.';
      tok = 10; closeModal = true;
    } else if (ql.includes('pin') || ql.includes('mark') || ql.includes('bookmark')) {
      let cat = 'SPOT', lbl = 'Saved Spot';
      if (ql.includes('boat') || ql.includes('ramp')) { cat = 'BOAT'; lbl = 'Boat Ramp'; }
      else if (ql.includes('camp')) { cat = 'CAMP'; lbl = 'Camp Spot'; }
      else if (ql.includes('hazard')) { cat = 'WARN'; lbl = 'Road Hazard'; }
      if (nav.pins.length >= 16) nav.pins.shift();
      nav.pins.push({ x: nav.vehX, y: nav.vehY, label: lbl, cat });
      ds.voiceMatches = [];
      jsonOut = JSON.stringify({ act: 'drop_pin', cat, label: lbl });
      replyOut = `Dropped offline pin "${lbl}" at current GPS (${nav.curStreet || 'OKC'}).`;
      showToast(`Voice Pin Dropped: ${lbl}`);
      tok = 15; closeModal = true;
    } else if (ql.includes('tulsa') || ql.includes('tank') || ql.includes('range')) {
      const mpg = Math.max(8, calcInstMpg(performance.now() / 1000));
      const rangeMi = ds.profile === 'TOW' ? 248 : 312;
      ds.voiceMatches = [];
      jsonOut = JSON.stringify({ act: 'range_check', dest: 'Tulsa', dist_mi: 106, range_mi: rangeMi });
      replyOut = `Yes — Tulsa is ~106 mi away; current range is ${rangeMi} mi at ${mpg.toFixed(1)} MPG (~${rangeMi - 106} mi reserve).`;
      tok = 19;
    } else if (ql.includes('3d') || ql.includes('2d') || ql.includes('topo') || ql.includes('zoom')) {
      if (ql.includes('2d')) nav.mode3d = false;
      else if (ql.includes('3d')) nav.mode3d = true;
      if (ql.includes('topo')) ds.navTopo = true;
      if (ql.includes('zoom in')) ds.navZoom = Math.min(4, ds.navZoom + 1);
      if (ql.includes('zoom out')) ds.navZoom = Math.max(1, ds.navZoom - 1);
      ds.voiceMatches = [];
      jsonOut = JSON.stringify({ act: 'map_ctrl', '3d': nav.mode3d, topo: ds.navTopo, zoom: ds.navZoom });
      replyOut = `Map updated: ${nav.mode3d ? '3D' : '2D'} ${ds.navTopo ? 'Topo' : 'Road'}, Zoom Z${ds.navZoom}.`;
      tok = 14; closeModal = true;
    } else if (ql.includes('hill') || ql.includes('grade') || ql.includes('elev')) {
      ds.voiceMatches = [];
      jsonOut = JSON.stringify({ act: 'terrain_query', elev_ft: Math.round(nav.curElevFt), grade: Number(nav.curGradePct.toFixed(1)) });
      replyOut = `Elevation ${Math.round(nav.curElevFt)} ft, current grade ${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}% on ${nav.curStreet || 'OKC'}.`;
      tok = 13;
    } else {
      const wantTrip = ql.includes('how far') || ql.includes('trip') || ql.includes('overview');
      const matches = searchOffline(q);
      ds.voiceMatches = matches.slice(0, 3);
      if (matches.length > 0) {
        pickVoiceMatch(matches[0], wantTrip);
        return;
      } else {
        jsonOut = JSON.stringify({ act: 'search_miss', normalized: parsed.displayAddr.slice(0, 32) });
        replyOut = `No Oklahoma street matched "${parsed.displayAddr || q}". Try saying street name clearly.`;
        tok = 12;
      }
    }
    const lat = Math.max(1, Math.round(performance.now() - t0));
    ds.voiceJson = jsonOut;
    ds.voiceReply = replyOut;
    ds.aiCpuUsed = 2;
    ds.aiLastMs = lat;
    ds.aiLastTok = tok;
    statusLog.textContent = `Voice AI (50% Cap): ${replyOut}`;
    speakReply(replyOut);
    if (closeModal) ds.voiceModal = false;
  }

  function startBrowserVoiceMic(forceStart = false) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      ds.voiceListening = false;
      ds.voiceTranscript = 'Browser Mic API unavailable — tap any command below to test!';
      return;
    }
    if (ds.voiceListening && speechRec && !forceStart) {
      try { speechRec.stop(); } catch (_) {}
      ds.voiceListening = false; ds.aiCpuUsed = 2;
      return;
    }
    try {
      if (speechRec) { try { speechRec.abort(); } catch (_) {} }
      speechRec = new SR();
      speechRec.lang = 'en-US';
      speechRec.interimResults = true;
      speechRec.continuous = false;
      speechRec.maxAlternatives = 1;
      ds.voiceListening = true;
      ds.aiCpuUsed = 18;
      ds.voiceMatches = [];
      ds.voiceNormalized = '';
      ds.voiceTranscript = 'Listening now — speak an address or map command!';
      speechRec.onresult = (ev) => {
        const res = ev.results[ev.results.length - 1];
        const txtIn = res[0].transcript;
        updateVoiceInterim(txtIn);
        if (res.isFinal) {
          ds.voiceListening = false;
          runVoiceMapQuery(txtIn);
        }
      };
      speechRec.onerror = (ev) => {
        ds.voiceListening = false; ds.aiCpuUsed = 2;
        if (ev.error !== 'aborted') {
          ds.voiceTranscript = `Mic ${ev.error} — tap SPEAK or pick a command below`;
        }
      };
      speechRec.onend = () => { ds.voiceListening = false; if (!ds.voiceThinking) ds.aiCpuUsed = 2; };
      speechRec.start();
    } catch (_) {
      ds.voiceListening = false; ds.aiCpuUsed = 2;
    }
  }

  /* ---------- Canvas 2D Helpers ---------- */
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }
  function card(x, y, w, h, r, fill, border, lw = 1.2) {
    rr(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function txt(text, x, y, size, color, weight = '600', align = 'left', mono = false) {
    ctx.font = `${weight} ${size}px ${mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'system-ui, -apple-system, sans-serif'}`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'top';
    ctx.fillText(text, x, y);
  }
  function fitText(text, maxW, size, weight = '600', mono = false) {
    const s = String(text || '');
    ctx.font = `${weight} ${size}px ${mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'system-ui, -apple-system, sans-serif'}`;
    if (ctx.measureText(s).width <= maxW) return s;
    const ell = '…';
    let lo = 0, hi = s.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ctx.measureText(s.slice(0, mid) + ell).width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return s.slice(0, lo).trimEnd() + ell;
  }
  function addHit(x, y, w, h, fn) { ds.hits.push({ x, y, w, h, fn }); }
  function btn(x, y, w, h, label, active, accent, fpx, fn) {
    const fill = active ? accent : COL.CARD_HI;
    const bdr = active ? accent : COL.BORDER;
    const darkTxt = active && (accent === COL.AMBER || accent === COL.CYAN || accent === COL.GREEN);
    card(x, y, w, h, h <= 28 ? 7 : 9, fill, bdr);
    txt(label, x + w / 2, y + (h - fpx) / 2, fpx, darkTxt ? '#070A0F' : (active ? '#FFFFFF' : COL.TEXT), '700', 'center');
    if (fn) addHit(x, y, w, h, fn);
  }
  function wireBtn(x, y, w, h, label, col, fpx, fn) {
    card(x, y, w, h, 7, null, col, 1.2);
    txt(label, x + w / 2, y + (h - fpx) / 2, fpx, col, '700', 'center');
    if (fn) addHit(x, y, w, h, fn);
  }
  function bar(x, y, w, h, frac, col, bg) {
    const f = Math.max(0, Math.min(1, frac));
    card(x, y, w, h, h / 2, bg, null);
    if (f > 0.01) card(x, y, Math.max(h, w * f), h, h / 2, col, null);
  }

  /* ---------- Real OKC OSM Vector Map Renderer ---------- */
  function drawRealMap(mx, my, mw, mh, stealthPalette) {
    ctx.save();
    ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();

    const bg = stealthPalette ? '#000000' : (ds.navTopo ? '#0E1813' : '#0B121D');
    ctx.fillStyle = bg; ctx.fillRect(mx, my, mw, mh);
    if (!nav.loaded) {
      txt('Loading real Oklahoma City OpenStreetMap...', mx + mw / 2, my + mh / 2 - 10, 18, COL.CYAN, '700', 'center');
      ctx.restore(); return;
    }

    const ppm = nav.camPpm;
    const tilt = stealthPalette ? 0 : nav.camTilt;
    const camX = nav.camX, camY = nav.camY;
    const ax = mx + mw * 0.50;
    const ay = my + mh * ((nav.headingUp && !nav.routeOverview) ? (0.68 + 0.05 * tilt) : 0.54);
    const rot = Math.PI / 2 - nav.camHeading;
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const pDiv = mh * 1.15;
    const w2s = (wx, wy) => {
      const dx = wx - camX, dy = wy - camY;
      const rx = dx * ca - dy * sa, ry = dx * sa + dy * ca;
      const fx = rx * ppm, fy = ry * ppm;
      if (tilt > 0.005) {
        const zp = Math.max(0.22, 1.0 + (fy / pDiv) * (0.85 * tilt));
        return [ax + fx / zp, ay - (fy * (1.0 - 0.34 * tilt)) / zp];
      }
      return [ax + fx, ay - fy];
    };
    const w2sX = (wx, wy) => w2s(wx, wy)[0];
    const w2sY = (wx, wy) => w2s(wx, wy)[1];

    const viewR = (Math.hypot(mw, mh) * (0.56 + 0.32 * tilt)) / ppm;
    const wMinX = camX - viewR, wMaxX = camX + viewR;
    const wMinY = camY - viewR, wMaxY = camY + viewR;

    /* 0. Topographical 20ft Elevation Contours with Smooth Eased Fade (nav.topoAlpha) */
    if (!stealthPalette && nav.topoAlpha > 0.02) {
      const step = 140;
      const cols = 18, rows = 16;
      const xb = Math.floor((camX - cols * step * 0.5) / step) * step;
      const yb = Math.floor((camY - rows * step * 0.5) / step) * step;
      ctx.lineWidth = 1.1;
      for (const majorBand of [false, true]) {
        ctx.beginPath();
        ctx.strokeStyle = majorBand
          ? `rgba(74, 222, 128, ${(0.28 * nav.topoAlpha).toFixed(3)})`
          : `rgba(52, 211, 153, ${(0.13 * nav.topoAlpha).toFixed(3)})`;
        for (let r = 0; r < rows; r++) {
          const wy0 = yb + r * step, wy1 = wy0 + step;
          for (let c = 0; c < cols; c++) {
            const wx0 = xb + c * step, wx1 = wx0 + step;
            const e00 = terrainElevFt(wx0, wy0), e10 = terrainElevFt(wx1, wy0);
            const e01 = terrainElevFt(wx0, wy1), e11 = terrainElevFt(wx1, wy1);
            const b00 = Math.floor(e00 / 20), b10 = Math.floor(e10 / 20);
            const b01 = Math.floor(e01 / 20), b11 = Math.floor(e11 / 20);
            const bMax = Math.max(b00, b10, b01, b11), bMin = Math.min(b00, b10, b01, b11);
            if (bMax === bMin) continue;
            const lvl = bMax * 20;
            const isMajor = (lvl % 40 === 0);
            if (isMajor !== majorBand) continue;
            const pts = [];
            const lerpPt = (xa, ya, ea, xb2, yb2, eb) => {
              if ((ea < lvl) !== (eb < lvl)) {
                const t = (lvl - ea) / (eb - ea);
                pts.push(w2s(xa + (xb2 - xa) * t, ya + (yb2 - ya) * t));
              }
            };
            lerpPt(wx0, wy0, e00, wx1, wy0, e10);
            lerpPt(wx1, wy0, e10, wx1, wy1, e11);
            lerpPt(wx1, wy1, e11, wx0, wy1, e01);
            lerpPt(wx0, wy1, e01, wx0, wy0, e00);
            if (pts.length >= 2) {
              ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]);
            }
          }
        }
        ctx.stroke();
      }
    }

    /* 1. Parks & Water Polygons (normal mode only — zero fills in Stealth!) */
    if (!stealthPalette) {
      for (const p of nav.polys) {
        if (p.maxx < wMinX || p.minx > wMaxX || p.maxy < wMinY || p.miny > wMaxY) continue;
        ctx.beginPath();
        for (let i = 0; i < p.vc; i++) {
          const sx = w2sX(p.vx[p.vs + i], p.vy[p.vs + i]);
          const sy = w2sY(p.vx[p.vs + i], p.vy[p.vs + i]);
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fillStyle = p.type === 0 ? '#0F2B47' : (ds.navTopo ? '#153121' : '#10241C');
        ctx.fill();
        ctx.strokeStyle = p.type === 0 ? '#1A4B75' : '#193B28';
        ctx.lineWidth = 1; ctx.stroke();
      }
    }

    /* 2. Spatial Grid Frustum Cull */
    const gn = nav.gridN;
    const cw = Math.max(100, nav.maxX - nav.minX) / gn;
    const ch = Math.max(100, nav.maxY - nav.minY) / gn;
    const gx0 = Math.max(0, Math.min(gn - 1, Math.floor((wMinX - nav.minX) / cw)));
    const gx1 = Math.max(0, Math.min(gn - 1, Math.floor((wMaxX - nav.minX) / cw)));
    const gy0 = Math.max(0, Math.min(gn - 1, Math.floor((wMinY - nav.minY) / ch)));
    const gy1 = Math.max(0, Math.min(gn - 1, Math.floor((wMaxY - nav.minY) / ch)));

    const sgen = ++nav.stampGen;
    const maxCls = stealthPalette ? 4 : (ds.navZoom === 1 ? 3 : (ds.navZoom === 2 ? 4 : 6));
    const minor = [], major = [], hwy = [];

    for (let gy = gy0; gy <= gy1; gy++) {
      const row = gy * gn;
      for (let gx = gx0; gx <= gx1; gx++) {
        const c0 = nav.gridOff[row + gx], c1 = nav.gridOff[row + gx + 1];
        for (let k = c0; k < c1; k++) {
          const ei = nav.gridEdges[k];
          if (nav.edgeStamp[ei] === sgen) continue;
          nav.edgeStamp[ei] = sgen;
          const cls = nav.edgeCls[ei];
          if (cls > maxCls) continue;
          if (cls <= 1) hwy.push(ei);
          else if (cls <= 3) major.push(ei);
          else minor.push(ei);
        }
      }
    }

    const strokeBatch = (arr, color, lw) => {
      if (!arr.length) return;
      ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
      for (let i = 0; i < arr.length; i++) {
        const ei = arr[i], na = nav.edgeNa[ei], nb = nav.edgeNb[ei];
        ctx.moveTo(w2sX(nav.nodeX[na], nav.nodeY[na]), w2sY(nav.nodeX[na], nav.nodeY[na]));
        ctx.lineTo(w2sX(nav.nodeX[nb], nav.nodeY[nb]), w2sY(nav.nodeX[nb], nav.nodeY[nb]));
      }
      ctx.stroke();
    };

    if (stealthPalette) {
      strokeBatch(minor, stealthPalette.dim, 1);
      strokeBatch(major, stealthPalette.mid, 1.2);
      strokeBatch(hwy,   stealthPalette.mid, 2);
    } else {
      strokeBatch(minor, ds.navTopo ? '#263B2F' : '#25364F', 1.6);
      strokeBatch(major, '#435C7D', ds.navZoom >= 3 ? 4.2 : 3.0);
      strokeBatch(hwy, '#925418', ds.navZoom >= 3 ? 8 : 6);
      strokeBatch(hwy, '#D9822B', ds.navZoom >= 3 ? 5 : 3.5);
    }

    /* 3. Active A* Route Polyline with smooth eased fade (nav.routeAlpha) */
    if (nav.routeAlpha > 0.02 && nav.routeEdges.length > 0) {
      const drawRoutePath = () => {
        ctx.beginPath();
        for (let i = nav.curStep; i < nav.routeEdges.length; i++) {
          const ei = nav.routeEdges[i], rev = nav.routeRev[i];
          const x0 = (i === nav.curStep) ? nav.vehX : nav.nodeX[rev ? nav.edgeNb[ei] : nav.edgeNa[ei]];
          const y0 = (i === nav.curStep) ? nav.vehY : nav.nodeY[rev ? nav.edgeNb[ei] : nav.edgeNa[ei]];
          const nb = rev ? nav.edgeNa[ei] : nav.edgeNb[ei];
          ctx.moveTo(w2sX(x0, y0), w2sY(x0, y0));
          ctx.lineTo(w2sX(nav.nodeX[nb], nav.nodeY[nb]), w2sY(nav.nodeX[nb], nav.nodeY[nb]));
        }
      };
      ctx.save();
      ctx.globalAlpha = stealthPalette ? 1 : nav.routeAlpha;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (stealthPalette) {
        drawRoutePath(); ctx.strokeStyle = stealthPalette.hi; ctx.lineWidth = 3.2; ctx.stroke();
      } else {
        drawRoutePath(); ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 9; ctx.stroke();
        drawRoutePath(); ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 4.8; ctx.stroke();
      }
      ctx.restore();
    }

    /* 4. Destination Pin + Deduplicated Real Street Labels (normal mode) */
    if (!stealthPalette) {
      const boxes = [];
      const fits = (x, y, w, h) => {
        if (boxes.length >= 8) return false;
        for (const b of boxes) {
          if (x < b.x + b.w + 8 && x + w > b.x - 8 && y < b.y + b.h + 8 && y + h > b.y - 8) return false;
        }
        boxes.push({ x, y, w, h }); return true;
      };
      /* Voice-dropped / saved offline GPS pins */
      for (const pin of nav.pins) {
        const [px, py] = w2s(pin.x, pin.y);
        if (px > mx + 12 && px < mx + mw - 12 && py > my + 44 && py < my + mh - 20) {
          ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2);
          ctx.fillStyle = COL.AMBER; ctx.fill();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
          ctx.font = '700 11px system-ui, sans-serif';
          const tw = ctx.measureText(pin.label).width + 16;
          const bx = Math.max(mx + 6, Math.min(mx + mw - tw - 6, px - tw / 2));
          card(bx, py - 30, tw, 20, 6, '#261A07', COL.AMBER);
          txt(pin.label, bx + tw / 2, py - 25, 11, COL.AMBER, '700', 'center');
          fits(bx, py - 30, tw, 20);
        }
      }
      if (nav.guidanceActive && nav.hasDest) {
        const dx = w2sX(nav.destX, nav.destY), dy = w2sY(nav.destX, nav.destY);
        if (dx > mx + 20 && dx < mx + mw - 20 && dy > my + 76 && dy < my + mh - 40) {
          ctx.beginPath(); ctx.arc(dx, dy, 9, 0, Math.PI * 2);
          ctx.fillStyle = COL.CRIMSON; ctx.fill();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.2; ctx.stroke();
          ctx.font = '700 12px system-ui, sans-serif';
          const tw = ctx.measureText(nav.destName).width + 16;
          const bx = Math.max(mx + 8, Math.min(mx + mw - tw - 8, dx - tw / 2));
          card(bx, dy - 32, tw, 22, 6, '#0B1018', COL.CRIMSON);
          txt(nav.destName, bx + tw / 2, dy - 27, 12, COL.TEXT, '700', 'center');
          fits(bx, dy - 32, tw, 22);
        }
      }
      const isMini = (mw < 460 || mh < 240);
      const maxLbls = isMini ? 3 : 8;
      const topGuard = isMini ? 46 : 84, botGuard = isMini ? 44 : 66, sideGuard = isMini ? 44 : 80;
      const usedNames = new Set();
      for (const [isHwy, arr] of [[true, hwy], [false, major]]) {
        for (let i = 0; i < arr.length && boxes.length < maxLbls; i += 2) {
          const ei = arr[i], off = nav.edgeNameOff[ei];
          if (!off || usedNames.has(off) || nav.edgeDist[ei] < 25) continue;
          const nmRaw = navStr(off);
          if (!nmRaw) continue;
          const nm = fitText(nmRaw, isMini ? 104 : 132, isMini ? 10 : 11, '600');
          const na = nav.edgeNa[ei], nb = nav.edgeNb[ei];
          const lx = (w2sX(nav.nodeX[na], nav.nodeY[na]) + w2sX(nav.nodeX[nb], nav.nodeY[nb])) * 0.5;
          const ly = (w2sY(nav.nodeX[na], nav.nodeY[na]) + w2sY(nav.nodeX[nb], nav.nodeY[nb])) * 0.5;
          if (lx < mx + sideGuard || lx > mx + mw - sideGuard || ly < my + topGuard || ly > my + mh - botGuard) continue;
          ctx.font = `600 ${isMini ? 10 : 11}px system-ui, sans-serif`;
          const tw = ctx.measureText(nm).width + 14;
          if (fits(lx - tw / 2, ly - 10, tw, 18)) {
            usedNames.add(off);
            const prevA = nav.labelAlpha.get(off) || 0;
            const curA = prevA + (1 - prevA) * 0.16;
            nav.labelAlpha.set(off, curA);
            ctx.save();
            ctx.globalAlpha = curA;
            card(lx - tw / 2, ly - 9, tw, 18, 5, isHwy ? '#2E1D0C' : '#0D1522', isHwy ? '#B46A22' : '#2B3B52');
            txt(nm, lx, ly - 5, isMini ? 10 : 11, isHwy ? '#FDE68A' : '#CBD5E1', '600', 'center');
            ctx.restore();
          }
        }
      }
      /* Gently decay labels that scrolled off-screen */
      for (const [k, a] of nav.labelAlpha.entries()) {
        if (!usedNames.has(k)) {
          if (a < 0.05) nav.labelAlpha.delete(k);
          else nav.labelAlpha.set(k, a * 0.82);
        }
      }
    }

    /* 5. Vehicle GPS Chevron (projected at real truck world pos!) */
    const [vxS, vyS] = w2s(nav.vehX, nav.vehY);
    ctx.save();
    ctx.translate(vxS, vyS);
    if (!nav.headingUp || nav.routeOverview) ctx.rotate(Math.PI / 2 - nav.vehHeading);
    if (stealthPalette) {
      ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.strokeStyle = stealthPalette.hi; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-8, 8); ctx.lineTo(0, 3); ctx.lineTo(8, 8); ctx.closePath();
      ctx.strokeStyle = stealthPalette.hi; ctx.lineWidth = 2; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#132F4C'; ctx.fill();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(-9.5, 9.5); ctx.lineTo(0, 3.5); ctx.lineTo(9.5, 9.5); ctx.closePath();
      ctx.fillStyle = '#FFFFFF'; ctx.fill();
    }
    ctx.restore();

    /* Subtle 3D Horizon Atmospheric Haze at top of viewport when tilted */
    if (!stealthPalette && tilt > 0.2) {
      const hazeH = Math.round(mh * 0.16 * tilt);
      const hg = ctx.createLinearGradient(0, my, 0, my + hazeH);
      hg.addColorStop(0, bg); hg.addColorStop(1, 'rgba(11,18,29,0)');
      ctx.fillStyle = hg; ctx.fillRect(mx, my, mw, hazeH);
    }

    /* 6. Compact Mini-Map HUD vs Full Hero HUD */
    if (!stealthPalette && (mw < 460 || mh < 240)) {
      let deg = Math.round(90 - nav.vehHeading * 180 / Math.PI);
      deg = ((deg % 360) + 360) % 360;
      const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
      const cdir = dirs[Math.floor((deg + 22.5) / 45) & 7];
      if (nav.guidanceActive) {
        const remM = Math.max(0, nav.routeTotalM - nav.traveledM);
        const remMin = Math.floor((remM / ((veh.speed > 15 ? veh.speed : 28) * 0.44704)) / 60) + 1;
        card(mx + 6, my + 6, mw - 12, 32, 8, 'rgba(11,36,25,0.92)', COL.GREEN);
        txt(fitText(`To: ${nav.destName}`, mw - 134, 12, '700'), mx + 14, my + 14, 12, COL.TEXT, '700');
        txt(`${remMin}m • ${(remM / 1609.34).toFixed(1)}mi`, mx + mw - 14, my + 14, 11, COL.GREEN, '700', 'right', true);
      } else {
        const swPill = mw - 122;
        card(mx + 6, my + 6, swPill, 32, 8, 'rgba(11,16,24,0.88)', COL.BORDER_HI);
        txt(fitText(nav.curStreet || 'Oklahoma City', swPill - 16, 12, '700'), mx + 14, my + 9, 12, COL.TEXT, '700');
        txt(`${cdir} ${String(deg).padStart(3, '0')}° • ${nav.mode3d ? '3D' : '2D'}`, mx + 14, my + 24, 9.5, COL.CYAN, '600', 'left', true);
        card(mx + mw - 110, my + 6, 104, 32, 8, 'rgba(11,16,24,0.88)', ds.navTopo ? COL.GREEN : COL.BORDER_HI);
        txt(`${Math.round(nav.curElevFt).toLocaleString()} ft`, mx + mw - 58, my + 9, 11, ds.navTopo ? COL.GREEN : COL.TEXT, '700', 'center', true);
        txt(`GRD ${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}%`, mx + mw - 58, my + 23, 9.5, COL.MUTED, '600', 'center', true);
      }
      card(mx + 8, my + mh - 44, 38, 36, 6, '#F8FAFC', '#1E293B', 1.4);
      txt('LIMIT', mx + 27, my + mh - 41, 8, '#0F172A', '700', 'center');
      txt(String(nav.curSpeedLimit), mx + 27, my + mh - 29, 16, '#0F172A', '800', 'center', true);

      card(mx + mw - 112, my + mh - 28, 104, 20, 6, 'rgba(8,12,18,0.9)', COL.BORDER);
      txt('Tap to Expand', mx + mw - 60, my + mh - 23, 10, COL.CYAN, '600', 'center', true);
      ctx.restore();
      return;
    }

    /* 6. Trip Progress Overview Banner vs Turn-by-Turn vs Clean Driving Cruise HUD */
    if (!stealthPalette) {
      if (nav.guidanceActive && nav.routeOverview) {
        const totM = Math.max(1, nav.routeTotalM);
        const remM = Math.max(0, totM - nav.traveledM);
        const pct = Math.max(0, Math.min(1, nav.traveledM / totM));
        const remMin = Math.floor((remM / ((veh.speed > 15 ? veh.speed : 28) * 0.44704)) / 60) + 1;
        card(mx + 10, my + 10, mw - 20, 62, 12, 'rgba(11,19,32,0.92)', COL.CYAN);
        txt(fitText(`Trip to ${nav.destName}`, mw - 260, 16, '700'), mx + 24, my + 16, 16, COL.TEXT, '700');
        txt(`${Math.round(pct * 100)}%  •  ${(remM / 1609.34).toFixed(1)} mi left  •  ${remMin} min`, mx + mw - 24, my + 17, 14, COL.CYAN, '700', 'right', true);
        const bx = mx + 24, bw = mw - 48, by = my + 46;
        bar(bx, by, bw, 10, pct, COL.CYAN, '#1E293B');
        const dotX = bx + pct * bw;
        ctx.beginPath(); ctx.arc(dotX, by + 5, 7, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = COL.CYAN; ctx.lineWidth = 2; ctx.stroke();
      } else if (nav.guidanceActive) {
        const m = nextManeuver();
        const banW = mw > 520 ? 454 : mw - 16;
        card(mx + 10, my + 10, banW, 58, 12, '#0B2419', COL.GREEN);
        drawTurnIcon(mx + 34, my + 39, m.kind, COL.GREEN);
        txt(fitText(`${m.distStr}  •  ${m.street}`, banW - 76, 19, '700'), mx + 64, my + 15, 19, COL.TEXT, '700');
        txt(fitText(`${m.verb} ${m.street}`, banW - 76, 12, '500'), mx + 64, my + 40, 12, '#86EFAC', '500');

        if (mw > 560) {
          const remM = Math.max(0, nav.routeTotalM - nav.traveledM);
          const remMin = Math.floor((remM / ((veh.speed > 15 ? veh.speed : 28) * 0.44704)) / 60) + 1;
          const etaW = 216, etaX = mx + mw - etaW - 10;
          card(etaX, my + 10, etaW, 58, 12, '#0B1018', COL.BORDER_HI);
          txt(fitText(`${remMin} min  •  ${(remM / 1609.34).toFixed(1)} mi`, etaW - 20, 15, '700'),
              etaX + etaW / 2, my + 16, 15, COL.TEXT, '700', 'center');
          txt(fitText(`To: ${nav.destName}`, etaW - 20, 12, '500'),
              etaX + etaW / 2, my + 39, 12, COL.CYAN, '500', 'center');
        }
      } else {
        /* Uncluttered Driving Mode Overview HUD (No Turn-by-Turn Nagging!) */
        let deg = Math.round(90 - nav.vehHeading * 180 / Math.PI);
        deg = ((deg % 360) + 360) % 360;
        const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const cdir = dirs[Math.floor((deg + 22.5) / 45) & 7];
        card(mx + 10, my + 10, 316, 46, 10, 'rgba(11,16,24,0.88)', COL.BORDER_HI);
        txt(fitText(nav.curStreet || 'Oklahoma City', 292, 15, '700'), mx + 22, my + 15, 15, COL.TEXT, '700');
        txt(`DRIVING MODE  •  ${cdir} ${String(deg).padStart(3, '0')}°  •  ${nav.mode3d ? '3D' : '2D'}`, mx + 22, my + 35, 11, COL.CYAN, '600', 'left', true);

        if (mw > 540) {
          card(mx + mw - 210, my + 10, 200, 46, 10, 'rgba(11,16,24,0.88)', ds.navTopo ? COL.GREEN : COL.BORDER_HI);
          txt(`ELEV ${Math.round(nav.curElevFt).toLocaleString()} ft`, mx + mw - 198, my + 15, 14, ds.navTopo ? COL.GREEN : COL.TEXT, '700', 'left', true);
          txt(`GRADE ${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}%  •  ${ds.navTopo ? 'TOPO 20ft' : 'ROAD'}`, mx + mw - 198, my + 35, 11, COL.MUTED, '600', 'left', true);
        }
      }

      card(mx + 12, my + mh - 60, 50, 48, 8, '#F8FAFC', '#1E293B', 1.5);
      txt('LIMIT', mx + 37, my + mh - 55, 10, '#0F172A', '700', 'center');
      txt(String(nav.curSpeedLimit), mx + 37, my + mh - 40, 22, '#0F172A', '800', 'center', true);

      const pill = nav.guidanceActive
        ? `${nav.curStreet}  •  A* ${nav.lastRouteMs.toFixed(1)}ms  •  Z${ds.navZoom}`
        : `Cruise Overview  •  ${nav.mode3d ? '3D Tilt' : '2D Flat'}  •  Z${ds.navZoom}`;
      ctx.font = '600 11px ui-monospace, monospace';
      const iw = Math.min(mw - 90, ctx.measureText(pill).width + 24);
      card(mx + mw - iw - 10, my + mh - 32, iw, 22, 7, '#080C12', COL.BORDER);
      txt(pill, mx + mw - iw / 2 - 10, my + mh - 27, 11, COL.CYAN, '600', 'center', true);
    }

    ctx.restore();
  }

  function nextManeuver() {
    let nm = nav.maneuvers.find(m => m.cumM > nav.traveledM + 5) || nav.maneuvers[nav.maneuvers.length - 1] || { kind: 'ARR', cumM: 0, street: nav.destName };
    const dm = Math.max(0, nm.cumM - nav.traveledM);
    let distStr;
    if (dm < 300) {
      let ft = Math.max(50, Math.round((dm * 3.28084) / 50) * 50);
      distStr = `${ft} ft`;
    } else {
      distStr = `${(dm / 1609.34).toFixed(1)} mi`;
    }
    const verbs = { R: 'Turn right onto', L: 'Turn left onto', SR: 'Keep right onto', SL: 'Keep left onto', ARR: 'Arrive at' };
    return { kind: nm.kind, distStr, street: nm.street, verb: verbs[nm.kind] || 'Continue on' };
  }

  function drawTurnIcon(cx, cy, kind, col) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath();
    if (kind === 'L' || kind === 'SL') {
      ctx.moveTo(cx + 8, cy + 12); ctx.lineTo(cx + 8, cy - 6); ctx.lineTo(cx - 8, cy - 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 16, cy - 6); ctx.lineTo(cx - 6, cy - 13); ctx.lineTo(cx - 6, cy + 1); ctx.fill();
    } else if (kind === 'R' || kind === 'SR') {
      ctx.moveTo(cx - 6, cy + 12); ctx.lineTo(cx - 6, cy - 6); ctx.lineTo(cx + 10, cy - 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 18, cy - 6); ctx.lineTo(cx + 8, cy - 13); ctx.lineTo(cx + 8, cy + 1); ctx.fill();
    } else {
      ctx.moveTo(cx, cy + 12); ctx.lineTo(cx, cy - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 17); ctx.lineTo(cx - 8, cy - 6); ctx.lineTo(cx + 8, cy - 6); ctx.fill();
    }
  }

  /* ---------- Camera Viewport Renderer (Shared by Tile + Auto Modals) ---------- */
  function drawCamFeed(vx, vy, vw, vh, mode, tSec) {
    ctx.save();
    ctx.beginPath(); ctx.rect(vx, vy, vw, vh); ctx.clip();
    const hy = vy + Math.round(vh * 0.27);
    ctx.fillStyle = mode === 'BLIND' ? '#101B2B' : '#131F31'; ctx.fillRect(vx, vy, vw, hy - vy);
    ctx.fillStyle = '#181F28'; ctx.fillRect(vx, hy, vw, vy + vh - hy);
    ctx.fillStyle = '#334155'; ctx.fillRect(vx, hy, vw, 1.5);

    const cx = vx + vw / 2;
    const phase = (tSec * (veh.speed > 5 ? veh.speed * 0.04 : 0.45)) % 1;

    if (mode === 'BLIND_L' || mode === 'BLIND_R') {
      const side = mode === 'BLIND_L' ? -1 : 1;
      const vanX = cx - side * 140;
      ctx.strokeStyle = COL.AMBER; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(vanX, hy); ctx.lineTo(vx + (side < 0 ? 20 : vw - 20), vy + vh); ctx.stroke();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(vanX + side * 80, hy); ctx.lineTo(cx + side * 260, vy + vh); ctx.stroke();
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const p0 = (i / 6 + phase) % 1, p1 = Math.min(1, p0 + 0.08);
        ctx.beginPath();
        ctx.moveTo(vanX + side * p0 * 170, hy + p0 * p0 * (vy + vh - hy));
        ctx.lineTo(vanX + side * p1 * 170, hy + p1 * p1 * (vy + vh - hy));
        ctx.stroke();
      }
      const px = side < 0 ? vx + 20 : vx + vw - 230;
      card(px, vy + 18, 210, 44, 10, '#0B2419', COL.GREEN);
      txt(side < 0 ? 'LEFT LANE CLEAR' : 'RIGHT LANE CLEAR', px + 105, vy + 32, 14, COL.GREEN, '700', 'center');
    } else {
      ctx.strokeStyle = '#3A4657'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - vw / 8, hy); ctx.lineTo(vx + 10, vy + vh);
      ctx.moveTo(cx + vw / 8, hy); ctx.lineTo(vx + vw - 10, vy + vh);
      ctx.stroke();

      const curve = veh.steer * 0.025;
      const botY = vy + vh - 12, topY = hy + (vy + vh - hy) * 0.15;
      const steps = 16;
      let plx = 0, prx = 0, py = 0;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const gy = botY - u * (botY - topY);
        const hw = vw * (0.34 - 0.19 * u);
        const sh = curve * u * u * vw * 0.7;
        const lx = cx - hw + sh, rx = cx + hw + sh;
        const gc = u < 0.25 ? COL.RED : (u < 0.60 ? COL.AMBER : COL.GREEN);
        if (s > 0) {
          ctx.strokeStyle = gc; ctx.lineWidth = vw > 500 ? 4 : 3;
          ctx.beginPath(); ctx.moveTo(plx, py); ctx.lineTo(lx, gy); ctx.moveTo(prx, py); ctx.lineTo(rx, gy); ctx.stroke();
          if (s === 4 || s === 10 || s === steps) {
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(lx, gy); ctx.lineTo(rx, gy); ctx.stroke();
            if (vw > 500) txt(s === 4 ? '1 ft' : (s === 10 ? '3 ft' : '6 ft'), rx + 10, gy - 7, 12, gc, '700', 'left', true);
          }
        }
        plx = lx; prx = rx; py = gy;
      }
      if (mode === 'HITCH') {
        ctx.strokeStyle = COL.CYAN; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx, botY); ctx.lineTo(cx, topY); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, botY - 18, 9, 0, Math.PI * 2);
        ctx.fillStyle = COL.AMBER; ctx.fill();
      } else if (mode === '360') {
        card(cx - 22, vy + vh / 2 - 42, 44, 84, 9, '#1E293B', COL.CYAN);
        txt('RAM', cx, vy + vh / 2 - 7, 12, COL.TEXT, '700', 'center');
      }
    }
    ctx.restore();
  }

  /* ---------- Stealth Night Wireframe Mode (Zero Fills!) ---------- */
  function drawStealth() {
    ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H);
    const pals = [
      { name: 'Amber', hi: '#C26D1F', mid: '#7A4211', dim: '#381D06' },
      { name: 'Red',   hi: '#C22828', mid: '#781717', dim: '#360A0A' },
      { name: 'Green', hi: '#228B4E', mid: '#145730', dim: '#0A2B18' },
    ];
    const pal = pals[ds.stealthColor];

    txt('RAMOS', 16, 13, 18, pal.hi, '800');
    txt(`STEALTH NIGHT  •  BL ${ds.backlight}%  •  ${veh.extTemp}°F  •  ${Math.round(ds.fps)} FPS`, 100, 16, 13, pal.mid, '600', 'left', true);
    wireBtn(540, 9, 76, 28, pal.name, pal.mid, 12, () => { ds.stealthColor = (ds.stealthColor + 1) % 3; });
    wireBtn(624, 9, 78, 28, 'Scr Off', pal.mid, 12, cycleScreenOff);
    wireBtn(710, 9, 74, 28, 'Wake', pal.hi, 12, wakeNormal);
    ctx.fillStyle = pal.dim; ctx.fillRect(0, 46, W, 1);

    /* Speed + Next Turn Wireframe Cards */
    card(16, 60, 232, 154, 12, null, pal.mid, 1.2);
    card(28, 76, 48, 58, 8, null, pal.hi, 1.2);
    txt(veh.gear, 52, 86, 34, pal.hi, '700', 'center', true);
    txt(String(veh.speed), 90, 72, 52, pal.hi, '700', 'left', true);
    txt('MPH', 176, 98, 14, pal.mid, '700');
    txt(`${veh.rpm} RPM  •  4WD ${veh.drivetrain}`, 28, 154, 13, pal.mid, '600', 'left', true);
    txt(fitText(`LIMIT ${nav.curSpeedLimit} MPH • ${nav.curStreet}`, 206, 11, '600', true), 28, 182, 11, pal.mid, '600', 'left', true);

    const m = nextManeuver();
    card(260, 60, 524, 154, 12, null, pal.mid, 1.2);
    card(276, 80, 56, 76, 10, null, pal.dim, 1.2);
    drawTurnIcon(304, 118, m.kind, pal.hi);
    txt(m.distStr, 348, 82, 24, pal.hi, '700');
    txt(fitText(m.street, 420, 18, '700'), 348, 116, 18, pal.hi, '700');
    ctx.fillStyle = pal.dim; ctx.fillRect(276, 170, 492, 1);
    const remM = Math.max(0, nav.routeTotalM - nav.traveledM);
    const rmin = Math.floor((remM / 12.5) / 60) + 1;
    txt(fitText(`ETA ${rmin} min (${(remM / 1609.34).toFixed(1)} mi)  •  Dest: ${nav.destName}`, 484, 13, '600', true), 280, 182, 13, pal.mid, '600', 'left', true);

    /* Wireframe OSM Map */
    card(16, 228, 768, 724, 12, null, pal.dim, 1.2);
    drawRealMap(18, 230, 764, 720, pal);

    /* Wireframe Vital Gauges */
    card(16, 966, 768, 122, 12, null, pal.dim, 1.2);
    const vals = [['TRANS', `${veh.trans}°F`], ['OIL PSI', `${veh.oilPsi}`], ['COOLANT', `${veh.coolant}°F`], ['BATTERY', `${veh.batt.toFixed(1)}V`]];
    vals.forEach(([k, v], i) => {
      const gx = 28 + i * 188;
      card(gx, 978, 178, 66, 8, null, pal.dim, 1.2);
      txt(k, gx + 12, 986, 11, pal.mid, '600');
      txt(v, gx + 12, 1006, 24, pal.hi, '700', 'left', true);
    });
    txt(`TPMS  FL ${veh.tpms[0]}  FR ${veh.tpms[1]}  RL ${veh.tpms[2]}  RR ${veh.tpms[3]} PSI   •   PITCH ${veh.pitch >= 0 ? '+' : ''}${veh.pitch}°  ROLL ${veh.roll >= 0 ? '+' : ''}${veh.roll}°   •   OBD-II: ${veh.dtcs.length} FAULTS`,
        30, 1058, 12, pal.mid, '600', 'left', true);

    /* Wireframe Climate */
    card(16, 1102, 768, 136, 12, null, pal.dim, 1.2);
    txt('DRIVER CLIMATE', 32, 1114, 11, pal.mid, '600');
    wireBtn(32, 1140, 46, 46, '-', pal.mid, 20, () => { veh.drvTemp = Math.max(60, veh.drvTemp - 1); });
    txt(`${veh.drvTemp}°`, 125, 1146, 30, pal.hi, '700', 'center', true);
    wireBtn(172, 1140, 46, 46, '+', pal.mid, 20, () => { veh.drvTemp = Math.min(85, veh.drvTemp + 1); });

    const vmodes = ['Face', 'Bi-Lvl', 'Floor', 'Flr+Def'];
    txt(veh.fan === 0 ? 'AIR SYSTEM OFF  •  TAP PWR OR +' : `BLOWER ${veh.fan}/7  •  AIR: ${vmodes[veh.ventMode]}`, 400, 1114, 11, pal.mid, '600', 'center');
    wireBtn(236, 1140, 44, 46, veh.fan === 0 ? 'ON' : 'OFF', veh.fan === 0 ? pal.hi : pal.mid, 12, () => {
      if (veh.fan > 0) { veh.lastFan = veh.fan; veh.fan = 0; veh.auto = false; }
      else { veh.fan = Math.max(1, veh.lastFan || 4); }
    });
    wireBtn(286, 1140, 40, 46, '-', pal.mid, 20, () => { veh.fan = Math.max(0, veh.fan - 1); if (veh.fan > 0) veh.lastFan = veh.fan; veh.auto = false; });
    for (let f = 0; f < 7; f++) {
      const fx = 334 + f * 24;
      card(fx, 1146, 18, 34, 3, null, f < veh.fan ? pal.hi : pal.dim, 1.2);
      addHit(fx - 2, 1140, 22, 46, () => { veh.fan = f + 1; veh.lastFan = f + 1; veh.auto = false; });
    }
    wireBtn(506, 1140, 40, 46, '+', pal.mid, 20, () => { veh.fan = Math.min(7, veh.fan + 1); veh.lastFan = veh.fan; veh.auto = false; });

    txt('PASSENGER CLIMATE', 582, 1114, 11, pal.mid, '600');
    wireBtn(582, 1140, 46, 46, '-', pal.mid, 20, () => { veh.pasTemp = Math.max(60, veh.pasTemp - 1); });
    txt(`${veh.pasTemp}°`, 675, 1146, 30, pal.hi, '700', 'center', true);
    wireBtn(722, 1140, 46, 46, '+', pal.mid, 20, () => { veh.pasTemp = Math.min(85, veh.pasTemp + 1); });

    txt('Physical SCREEN OFF (1/2): Reduced-Brightness Wireframe  •  Press SCREEN OFF again to turn panel off',
        400, 1204, 11, pal.mid, '500', 'center');
  }

  /* ---------- Full 12.1" Portrait Phone Mirroring Demo ---------- */
  function drawMirrorMode(tSec) {
    ctx.fillStyle = '#070A0F'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0E141F'; ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = COL.PURPLE; ctx.fillRect(0, 46, W, 2);
    btn(12, 8, 112, 30, '◀ Master', true, COL.CRIMSON, 13, () => { ds.profile = 'MASTER'; });
    txt('12.1" FULL-PORTRAIT MIRROR  •  iPhone 16 Pro (60 FPS NEON)', 400, 15, 13, COL.TEXT, '700', 'center');
    txt('60 FPS', 782, 15, 13, COL.GREEN, '700', 'right', true);

    /* Simulated crisp full-portrait iOS screen utilizing 100% of 800x1232 canvas */
    const grad = ctx.createLinearGradient(0, 48, W, H);
    grad.addColorStop(0, '#0F172A'); grad.addColorStop(0.5, '#1E1B4B'); grad.addColorStop(1, '#090D16');
    ctx.fillStyle = grad; ctx.fillRect(0, 48, W, H - 48);

    const now = new Date();
    const hh = String(now.getHours() % 12 || 12), mm = String(now.getMinutes()).padStart(2, '0');
    txt(`${hh}:${mm}`, 400, 120, 92, '#FFFFFF', '800', 'center');
    txt('iPhone Full-Portrait AirPlay / Android USB Mirror Active', 400, 232, 18, '#A5B4FC', '600', 'center');
    txt('Zero black bars • 100% 800×1280 portrait fill • 16.6ms locked 60 FPS', 400, 264, 14, COL.MUTED, '500', 'center');

    const apps = [
      ['Maps', '#22C55E'], ['Spotify', '#16A34A'], ['Messages', '#3B82F6'], ['Phone', '#10B981'],
      ['YouTube', '#EF4444'], ['Waze', '#38BDF8'], ['Podcasts', '#8B5CF6'], ['Weather', '#0EA5E9'],
    ];
    apps.forEach(([nm, c], i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const ax = 120 + col * 150, ay = 360 + row * 155;
      card(ax, ay, 110, 110, 26, c, '#FFFFFF33', 1.5);
      txt(nm[0], ax + 55, ay + 28, 46, '#FFFFFF', '800', 'center');
      txt(nm, ax + 55, ay + 120, 14, '#E2E8F0', '600', 'center');
      addHit(ax, ay, 110, 110, () => showToast(`Forwarded HID Touch -> iPhone ${nm}`));
    });

    /* Live Moving 60fps Video Test Banner proving zero frame drops */
    card(60, 740, 680, 390, 20, '#0B1018', COL.PURPLE, 1.5);
    txt('LIVE 60 FPS H.264 PORTRAIT STREAM DEMO', 400, 766, 15, COL.PURPLE, '700', 'center');
    const bx = 110 + ((Math.sin(tSec * 2.2) + 1) * 0.5) * 520;
    ctx.beginPath(); ctx.arc(bx, 930, 38, 0, Math.PI * 2);
    ctx.fillStyle = COL.CYAN; ctx.fill();
    txt('60Hz', bx, 922, 16, '#070A0F', '800', 'center');
    txt('Tap anywhere on screen to send native HID touch back to phone', 400, 1086, 13, COL.MUTED, '500', 'center');
  }

  /* ---------- Modals: Auto-Cam, Search, Edit, OBD-II, 5m Graphs (All 1.0s Eased Top Pop-In!) ---------- */
  function drawAutoCamModal(tSec, yOff, isRev, blinkSide) {
    const isL = !isRev && blinkSide === 1;
    const accent = isRev ? COL.RED : COL.AMBER;
    const my = 152 + yOff;
    card(16, my, 768, 516, 16, '#0B1018', accent, 1.8);

    if (isRev) {
      ctx.beginPath(); ctx.arc(40, my + 28, 7, 0, Math.PI * 2); ctx.fillStyle = COL.RED; ctx.fill();
      txt(ds.autocamHitch ? 'REVERSE  •  HITCH ZOOM 16:9' : 'REVERSE BACKUP CAMERA  •  16:9', 56, my + 17, 19, COL.TEXT, '700');
      btn(546, my + 10, 114, 34, ds.autocamHitch ? 'Wide Rear' : 'Hitch Zoom', ds.autocamHitch, COL.AMBER, 13, () => { ds.autocamHitch = !ds.autocamHitch; });
      btn(668, my + 10, 100, 34, 'Save Clip', false, COL.RED, 13, () => showToast('REVERSE DVR CLIP LOCKED (60S)'));
      drawCamFeed(24, my + 54, 752, 423, ds.autocamHitch ? 'HITCH' : 'REAR', tSec);
    } else {
      const pulse = (Math.floor(tSec * 3) & 1) === 0;
      ctx.beginPath(); ctx.arc(40, my + 28, 7, 0, Math.PI * 2); ctx.fillStyle = pulse ? COL.AMBER : '#55360A'; ctx.fill();
      txt(isL ? 'LEFT BLIND-SPOT CAMERA  •  TURN SIGNAL' : 'RIGHT BLIND-SPOT CAMERA  •  TURN SIGNAL', 56, my + 17, 19, COL.AMBER, '700');
      btn(668, my + 10, 100, 34, 'Dismiss', false, COL.BORDER_HI, 13, () => { ds.autocamDismissed = true; });
      drawCamFeed(24, my + 54, 752, 423, isL ? 'BLIND_L' : 'BLIND_R', tSec);
    }

    ctx.fillStyle = 'rgba(7,10,15,0.82)'; ctx.fillRect(24, my + 445, 752, 32);
    txt(isRev ? 'AUTO REVERSE ACTIVE  •  STEERING GUIDELINES LIVE' : 'AUTO BLIND-SPOT MODAL  •  CLOSES WHEN SIGNAL CANCELS', 38, my + 454, 12, accent, '700');
    txt(`GEAR ${veh.gear}  •  ${veh.speed} MPH  •  STEER ${veh.steer >= 0 ? '+' : ''}${veh.steer}°`, 762, my + 454, 12, COL.CYAN, '700', 'right', true);
    txt(isRev ? 'Shift out of Reverse (R) to return automatically to Master Dashboard' : 'Cancel turn signal stalk to close automatically', 400, my + 490, 12, COL.MUTED, '500', 'center');
  }

  function drawSearchModal(yOff) {
    const mx = 30, my = 86 + yOff, mw = 740, mh = 930;
    card(mx, my, mw, mh, 18, '#0F1622', COL.CYAN, 1.5);
    txt('Offline Navigation Search', mx + 24, my + 18, 22, COL.TEXT, '700');
    txt(`Instant local search across Oklahoma City .rmap (${nav.shardKb} KB, ${nav.edgeCount.toLocaleString()} roads) • Zero cellular`, mx + 24, my + 48, 12, COL.MUTED, '500');
    btn(mx + mw - 102, my + 16, 78, 36, 'Close', true, COL.BLUE, 14, () => { ds.searchModal = false; });

    const qy = my + 78;
    card(mx + 24, qy, mw - 144, 48, 10, COL.CARD_DARK, COL.CYAN);
    if (ds.searchQuery) txt(ds.searchQuery + '_', mx + 40, qy + 13, 20, COL.TEXT, '700');
    else txt('Tap keys to search OKC roads/places (e.g. BROADWAY, ROBINSON, I-40)...', mx + 40, qy + 16, 14, COL.MUTED, '500');
    btn(mx + mw - 110, qy, 86, 48, 'Clear', false, COL.AMBER, 14, () => { ds.searchQuery = ''; ds.searchResults = searchOffline(''); });

    const ry = qy + 62;
    txt(`OFFLINE MATCHES (${ds.searchResults.length})  •  TAP TO ROUTE VIA A*`, mx + 24, ry, 13, COL.CYAN, '700');
    ds.searchResults.forEach((r, i) => {
      const y = ry + 22 + i * 58;
      card(mx + 24, y, mw - 48, 50, 10, COL.CARD_HI, COL.BORDER_HI);
      card(mx + 36, y + 12, 62, 26, 6, r.isPoi ? COL.CRIMSON : COL.BLUE, null);
      txt(r.isPoi ? 'PLACE' : 'ROAD', mx + 67, y + 19, 11, '#FFFFFF', '700', 'center');
      txt(r.name, mx + 112, y + 16, 16, COL.TEXT, '700');
      txt(`${r.distMi.toFixed(1)} mi  •  Go`, mx + mw - 38, y + 18, 13, COL.CYAN, '600', 'right', true);
      addHit(mx + 24, y, mw - 48, 50, () => {
        routeToMatch(r, ds.navTopo, false);
        ds.searchModal = false;
        showToast(`Routed to ${r.name} (${r.distMi.toFixed(1)} mi • ${nav.lastRouteMs.toFixed(1)} ms A*)`);
      });
    });

    const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    const ky0 = my + mh - 320, kw = 64, kh = 58, kgap = 6;
    rows.forEach((row, r) => {
      const rw = row.length * kw + (row.length - 1) * kgap;
      const kx = mx + (mw - rw) / 2, ky = ky0 + r * (kh + 10);
      for (let c = 0; c < row.length; c++) {
        const bx = kx + c * (kw + kgap), ch = row[c];
        btn(bx, ky, kw, kh, ch, false, COL.BORDER_HI, 20, () => {
          if (ds.searchQuery.length < 24) { ds.searchQuery += ch; ds.searchResults = searchOffline(ds.searchQuery); }
        });
      }
    });
    const kb = ky0 + 3 * (kh + 10);
    '123456'.split('').forEach((ch, c) => {
      btn(mx + 26 + c * 54, kb, 48, 52, ch, false, COL.BORDER, 17, () => {
        if (ds.searchQuery.length < 24) { ds.searchQuery += ch; ds.searchResults = searchOffline(ds.searchQuery); }
      });
    });
    btn(mx + 356, kb, 224, 52, 'SPACE', false, COL.BORDER_HI, 15, () => {
      if (ds.searchQuery.length < 24) { ds.searchQuery += ' '; ds.searchResults = searchOffline(ds.searchQuery); }
    });
    btn(mx + 588, kb, 126, 52, 'BKSP', true, '#7F1D1D', 15, () => {
      ds.searchQuery = ds.searchQuery.slice(0, -1); ds.searchResults = searchOffline(ds.searchQuery);
    });
  }

  function drawEditModal(yOff) {
    const mx = 52, my = 96 + yOff, mw = 696, mh = 910;
    card(mx, my, mw, mh, 18, '#101723', COL.CYAN, 1.5);
    txt('RamOS Settings & Audio', mx + 26, my + 20, 22, COL.TEXT, '700');
    btn(mx + mw - 278, my + 16, 118, 34, 'Layout', ds.editTab === 0, COL.CYAN, 13, () => { ds.editTab = 0; });
    btn(mx + mw - 152, my + 16, 128, 34, 'Audio & Wi-Fi', ds.editTab === 1, COL.CYAN, 13, () => { ds.editTab = 1; });

    if (ds.editTab === 0) {
      txt('Enable only the modules you want — layout reflows automatically', mx + 26, my + 52, 13, COL.MUTED, '500');
      const items = [
        ['Always-On Camera', '16:9 Rear / Hitch / Cargo / 360 live view', 'modCamera'],
        ['Turn-Signal Blind Spot', 'Auto-pop 16:9 Blind-Spot modal on Left/Right blink', 'blindspotAutopop'],
        ['Vector Navigation', 'Hero 60 FPS 3D Driving Map, Topo & offline A*', 'modNav'],
        ['Truck Telemetry', '5-min live sparklines, TPMS, Pitch/Roll & OBD-II', 'modTelem'],
        ['Media & Radio', 'BT AVRCP 1.6 Album Art, FM HD1, SXM & USB FLAC', 'modMedia'],
        ['Dual-Zone Climate', 'HVAC temps, fan, seat heat & seat vent', 'modClimate'],
        ['Dashcam DVR Loop', 'Continuous camera recording + Clip lock', 'dvrEnabled'],
      ];
      items.forEach(([nm, desc, key], i) => {
        const iy = my + 84 + i * 82;
        card(mx + 24, iy, mw - 48, 70, 12, COL.CARD_DARK, ds[key] ? COL.GREEN : COL.BORDER);
        txt(nm, mx + 42, iy + 14, 16, COL.TEXT, '700');
        txt(desc, mx + 42, iy + 39, 12, COL.MUTED, '500');
        btn(mx + mw - 146, iy + 13, 104, 44, ds[key] ? 'Enabled' : 'Hidden', ds[key], COL.GREEN, 14, () => { ds[key] = !ds[key]; });
      });
      const py = my + 694;
      txt('Quick Layout Presets', mx + 26, py - 22, 12, COL.MUTED, '600');
      btn(mx + 24, py, 154, 46, 'All-in-One', false, COL.CRIMSON, 14, () => setProfile('MASTER'));
      btn(mx + 188, py, 154, 46, 'Tow / Haul', false, COL.AMBER, 14, () => setProfile('TOW'));
      btn(mx + 352, py, 154, 46, 'Off-Road', false, COL.GREEN, 14, () => setProfile('OFFRD'));
      btn(mx + 516, py, 156, 46, 'Minimal', false, COL.CYAN, 14, () => {
        ds.modCamera = ds.modMedia = false; ds.modNav = ds.modTelem = ds.modClimate = true; ds.editModal = false;
      });
    } else {
      txt('Cabin-Mic Acoustic Auto-EQ (TI C66x DSP + Overhead Mic) & Home Wi-Fi', mx + 26, my + 52, 13, COL.MUTED, '500');
      const ay = my + 84;
      let calProg = 0;
      if (ds.audioCalibrating) {
        calProg = (performance.now() - ds.audioCalStart) / 4000;
        if (calProg >= 1) { ds.audioCalibrating = false; solveAudioEq(); calProg = 1; showToast('Cabin Mic Auto-EQ Locked (10-Band DSP)'); }
      }
      card(mx + 24, ay, mw - 48, 466, 14, COL.CARD_DARK, ds.audioCalibrating ? COL.AMBER : COL.CYAN);
      txt('Cabin-Mic Stereo Auto-EQ', mx + 42, ay + 16, 16, COL.CYAN, '700');
      if (ds.audioCalibrating) {
        const hz = Math.round(32 * Math.pow(500, calProg));
        txt(`MIC LISTENING  •  Sweep ${hz} Hz (${Math.round(calProg * 100)}%)...`, mx + 42, ay + 40, 12, COL.AMBER, '700', 'left', true);
      } else {
        txt('Overhead mic measures cab resonance & solves 10-band DSP correction', mx + 42, ay + 40, 12, COL.MUTED, '500');
      }
      btn(mx + mw - 216, ay + 14, 174, 42, ds.audioCalibrating ? 'Listening...' : 'Run Mic Auto-Tune', true,
          ds.audioCalibrating ? COL.AMBER : COL.CYAN, 13, () => { ds.audioCalibrating = true; ds.audioCalStart = performance.now(); });

      /* 10-Band Acoustic Visualizer */
      const gx = mx + 42, gy = ay + 74, gw = mw - 84, gh = 204, midY = gy + gh / 2;
      card(gx, gy, gw, gh, 10, '#070B11', '#1E293B');
      ctx.fillStyle = '#263548'; ctx.fillRect(gx + 10, midY, gw - 20, 1);
      txt('+6dB', gx + 8, gy + 6, 10, COL.MUTED, '600', 'left', true);
      txt(' 0dB', gx + 8, midY - 12, 10, COL.MUTED, '600', 'left', true);
      txt('-6dB', gx + 8, gy + gh - 18, 10, COL.MUTED, '600', 'left', true);

      const flbl = ['32', '64', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'];
      const slotW = (gw - 54) / 10;
      for (let i = 0; i < 10; i++) {
        const bx = gx + 44 + i * slotW;
        let db = ds.audioEqDb[i];
        if (ds.audioCalibrating) {
          const dist = Math.abs(i / 9 - calProg);
          db = dist < 0.16 ? (4.5 * (1 - dist / 0.16)) : (db * 0.35);
        }
        const bh = Math.max(3, (Math.abs(db) / 6.5) * (gh / 2 - 22));
        const by = db >= 0 ? midY - bh : midY;
        const bcol = ds.audioCalibrating ? COL.AMBER : (db >= 0 ? COL.CYAN : COL.GREEN);
        card(bx + 8, by, slotW - 16, bh, 4, bcol, null);
        txt(flbl[i], bx + slotW / 2, gy + gh - 16, 10, COL.MUTED, '600', 'center', true);
        txt(`${db >= 0 ? '+' : ''}${db.toFixed(1)}`, bx + slotW / 2, db >= 0 ? by - 13 : by + bh + 2, 9, bcol, '700', 'center', true);
      }

      const ty = ay + 294;
      txt('Target Sound Curve (Auto-Recalculates 10-Band EQ)', mx + 42, ty, 12, COL.MUTED, '600');
      const tnames = ['Harman Truck', 'Flat Ref', 'Vocal Clarity', 'Deep Sub'];
      const tw = (mw - 84 - 24) / 4;
      tnames.forEach((tn, i) => {
        const tx = mx + 42 + i * (tw + 8);
        btn(tx, ty + 22, tw, 40, tn, ds.audioTarget === i, COL.CYAN, 12, () => { ds.audioTarget = i; solveAudioEq(); });
      });

      const ry = ay + 374;
      card(mx + 42, ry, mw - 84, 74, 10, '#09111B', ds.audioRoadEq ? COL.GREEN : COL.BORDER);
      txt('Live Road-Noise Mic Compensation', mx + 58, ry + 12, 14, COL.TEXT, '700');
      const dba = 56 + Math.floor(veh.speed / 5);
      const boost = ds.audioRoadEq ? (veh.speed * 0.045) : 0;
      txt(`Cabin Mic: ${dba} dBA  •  Dynamic Low/Vocal Boost: +${boost.toFixed(1)} dB`, mx + 58, ry + 36, 12, ds.audioRoadEq ? COL.GREEN : COL.MUTED, '600', 'left', true);
      btn(mx + mw - 156, ry + 17, 100, 40, ds.audioRoadEq ? 'Active' : 'Off', ds.audioRoadEq, COL.GREEN, 13, () => { ds.audioRoadEq = !ds.audioRoadEq; });

      const wy = ay + 482;
      txt('Home Wi-Fi & Driveway Auto-Sync (VP4R QCA WCNSS)', mx + 26, wy, 15, COL.GREEN, '700');
      card(mx + 24, wy + 26, mw - 48, 136, 12, COL.CARD_DARK, COL.GREEN);
      ctx.beginPath(); ctx.arc(mx + 46, wy + 52, 6, 0, Math.PI * 2); ctx.fillStyle = COL.GREEN; ctx.fill();
      txt('Home Wi-Fi Connected  •  Driveway Mode', mx + 62, wy + 42, 15, COL.TEXT, '700');
      txt('Auto-pulls incremental Geofabrik US OSM state deltas when parked at home', mx + 42, wy + 72, 12, COL.MUTED, '500');
      txt(`Oklahoma OKC loaded (${nav.shardKb} KB)  •  VP4R /navi_map: 17.6 GB (Full 50-State Ready)`, mx + 42, wy + 96, 12, COL.CYAN, '600', 'left', true);
      btn(mx + mw - 186, wy + 38, 144, 42, 'Sync Maps Now', true, COL.GREEN, 13, () => showToast('Home Wi-Fi Sync: Oklahoma + US OSM Shards Up To Date'));
    }
    btn(mx + (mw - 220) / 2, my + mh - 68, 220, 48, 'Done', true, COL.BLUE, 18, () => { ds.editModal = false; });
  }

  function drawObdModal(tSec, yOff) {
    const mx = 42, my = 86 + yOff, mw = 716, mh = 1090;
    card(mx, my, mw, mh, 18, '#0F1622', COL.CYAN, 1.5);
    txt('OBD-II Diagnostics', mx + 26, my + 22, 24, COL.TEXT, '700');
    card(mx + 26, my + 56, 300, 26, 7, '#0C2336', COL.CYAN);
    txt('Read-Only Mode  •  No SGW Bypass Required', mx + 38, my + 63, 12, COL.CYAN, '600');
    btn(mx + mw - 216, my + 24, 102, 40, 'Scan Now', true, COL.BLUE, 14, () => showToast('OBD-II Read Scan Complete'));
    btn(mx + mw - 104, my + 24, 80, 40, 'Close', false, COL.CRIMSON, 14, () => { ds.obdModal = false; });

    let cy = my + 102;
    txt('Diagnostic Trouble Codes (Mode 03 / 07)', mx + 26, cy, 15, COL.TEXT, '700');
    txt(`${veh.dtcs.length} Active`, mx + mw - 26, cy + 2, 12, veh.dtcs.length ? COL.RED : COL.GREEN, '700', 'right', true);
    cy += 28;
    if (!veh.dtcs.length) {
      card(mx + 24, cy, mw - 48, 74, 12, '#0B2419', COL.GREEN);
      txt('No Active or Pending Fault Codes', mx + 44, cy + 16, 17, COL.GREEN, '700');
      txt('PCM, TCM, ABS & BCM report healthy (click "Inject 2 DTCs" in controls to test)', mx + 44, cy + 44, 12, '#86EFAC', '500');
      cy += 92;
    } else {
      veh.dtcs.forEach((d) => {
        card(mx + 24, cy, mw - 48, 76, 12, '#2B1317', COL.RED);
        txt(d.code, mx + 42, cy + 12, 22, COL.RED, '800', 'left', true);
        txt(`${d.type} • ${d.mod}`, mx + 148, cy + 18, 12, COL.AMBER, '700', 'left', true);
        txt(d.desc, mx + 42, cy + 46, 13, COL.TEXT, '500');
        cy += 86;
      });
    }

    cy += 16;
    txt('Live Powertrain PIDs (Mode 01)', mx + 26, cy, 15, COL.TEXT, '700');
    cy += 28;
    const pids = [
      ['Short-Term Trim B1', `${(1.6 + 0.4 * Math.sin(tSec)).toFixed(1)}%`, COL.CYAN],
      ['Long-Term Trim B1', '-2.3%', COL.CYAN],
      ['Timing Advance', `+${(14.5 + 1.2 * Math.cos(tSec * 0.6)).toFixed(1)}°`, COL.GREEN],
      ['Calculated Load', `${Math.round(34 + 6 * Math.sin(tSec * 0.4))}%`, COL.BLUE],
      ['Intake Air Temp', '84°F', COL.TEXT],
      ['Manifold (MAP)', '11.2 psi', COL.CYAN],
      ['Air / Fuel Ratio', '14.7:1', COL.GREEN],
      ['Knock Retard', '0.0°', COL.GREEN],
    ];
    const pw = (mw - 48 - 30) / 4;
    pids.forEach(([n, v, c], i) => {
      const px = mx + 24 + (i % 4) * (pw + 10), py = cy + Math.floor(i / 4) * 84;
      card(px, py, pw, 74, 10, COL.CARD_DARK, COL.BORDER);
      txt(n, px + 12, py + 12, 11, COL.MUTED, '600');
      txt(v, px + 12, py + 34, 21, c, '700', 'left', true);
    });
    cy += 186;

    txt('Emissions I/M Readiness Monitors', mx + 26, cy, 15, COL.TEXT, '700');
    cy += 28;
    const mons = ['Misfire', 'Fuel Sys', 'Catalyst', 'EVAP', 'O2 Sensor', 'EGR / VVT'];
    const rw = (mw - 48 - 20) / 3;
    mons.forEach((m, i) => {
      const rx = mx + 24 + (i % 3) * (rw + 10), ry = cy + Math.floor(i / 3) * 48;
      const warn = veh.dtcs.length > 0 && (i === 0 || i === 3);
      card(rx, ry, rw, 38, 9, warn ? '#36240B' : '#0B2419', warn ? COL.AMBER : COL.GREEN);
      txt(m, rx + 14, ry + 12, 13, COL.TEXT, '700');
      txt(warn ? 'CHECK' : 'READY', rx + rw - 14, ry + 13, 12, warn ? COL.AMBER : COL.GREEN, '700', 'right', true);
    });
    card(mx + 24, my + mh - 66, mw - 48, 44, 10, COL.CARD_DARK, COL.BORDER);
    txt('Read-Only Diagnostics active  •  DTC Clear unlocks automatically if 12+8 SGW bypass is attached',
        mx + mw / 2, my + mh - 50, 12, COL.MUTED, '500', 'center');
  }

  function drawGraphsModal(yOff) {
    const mx = 28, my = 72 + yOff, mw = 744, mh = 1152;
    card(mx, my, mw, mh, 18, '#0F1622', COL.CYAN, 1.5);
    txt('5-Minute Live Telemetry Graphs', mx + 24, my + 18, 22, COL.TEXT, '700');
    txt('300-second rolling history (1 Hz CAN-IHS / OBD-II ring buffer) • Spot thermal & pressure trends early', mx + 24, my + 48, 12, COL.MUTED, '500');
    btn(mx + mw - 102, my + 18, 78, 36, 'Close', true, COL.BLUE, 14, () => { ds.graphsModal = false; });

    const drawChart = (y, title, l1, c1, a1, min1, max1, v1, l2, c2, a2, min2, max2, v2, warn1) => {
      const cx = mx + 20, cw = mw - 40, ch = 326;
      card(cx, y, cw, ch, 14, COL.CARD_DARK, COL.BORDER_HI);
      txt(title, cx + 16, y + 12, 16, COL.TEXT, '700');
      card(cx + 16, y + 38, 10, 10, 3, c1, null);
      txt(`${l1}: ${v1}`, cx + 32, y + 36, 12, c1, '700', 'left', true);
      card(cx + 286, y + 38, 10, 10, 3, c2, null);
      txt(`${l2}: ${v2}`, cx + 302, y + 36, 12, c2, '700', 'left', true);

      const gx = cx + 16, gy = y + 60, gw = cw - 32, gh = ch - 88;
      card(gx, gy, gw, gh, 8, '#070B11', '#1B2638');
      ctx.fillStyle = '#131D2B';
      for (let r = 1; r <= 3; r++) ctx.fillRect(gx + 1, gy + (gh * r) / 4, gw - 2, 1);
      for (let m = 1; m <= 4; m++) ctx.fillRect(gx + (gw * m) / 5, gy + 1, 1, gh - 2);
      if (warn1 > min1 && warn1 < max1) {
        const wy = gy + gh - ((warn1 - min1) / (max1 - min1)) * gh;
        ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(gx + 4, wy); ctx.lineTo(gx + gw - 4, wy); ctx.stroke();
        ctx.setLineDash([]);
      }
      drawSparkline(a1, min1, max1, gx + 4, gy + 6, gw - 8, gh - 12, c1, 2.2);
      drawSparkline(a2, min2, max2, gx + 4, gy + 6, gw - 8, gh - 12, c2, 2.2);
      ['-5m', '-4m', '-3m', '-2m', '-1m', 'NOW'].forEach((tl, i) => {
        const tx = gx + (gw * i) / 5;
        txt(tl, i === 5 ? gx + gw : tx, gy + gh + 6, 10, i === 5 ? COL.CYAN : COL.MUTED, '600', i === 5 ? 'right' : 'left', true);
      });
    };

    const curMpg = calcInstMpg(performance.now() / 1000);
    const avgMpg = histAvg(hist.mpg);
    const [, ldHi] = histMinMax(hist.load);
    const curLd = Math.round(34 + 8 * Math.sin((performance.now() / 1000) * 0.45));
    drawChart(my + 82, 'Fuel Economy & Engine Load (5-Min Rolling)',
      'MPG', COL.GREEN, hist.mpg, 6, 30, `${curMpg.toFixed(1)} MPG (avg ${avgMpg.toFixed(1)})`,
      'Load', COL.AMBER, hist.load, 0, 100, `${curLd}% (peak ${Math.round(ldHi)}%)`, avgMpg);

    const [, trHi] = histMinMax(hist.trans), [, clHi] = histMinMax(hist.coolant);
    drawChart(my + 426, 'Thermal Trends (Towing Watch • 210°F Warn)',
      'Trans', COL.GREEN, hist.trans, 140, 235, `${veh.trans}°F (max ${Math.round(trHi)}°F)`,
      'Coolant', COL.BLUE, hist.coolant, 140, 235, `${veh.coolant}°F (max ${Math.round(clHi)}°F)`, 210);

    const [oilLo] = histMinMax(hist.oil), [batLo] = histMinMax(hist.batt);
    drawChart(my + 770, 'Oil Pressure & Charging System Voltage',
      'Oil PSI', COL.CYAN, hist.oil, 10, 75, `${veh.oilPsi} PSI (min ${Math.round(oilLo)})`,
      'Battery', COL.GREEN, hist.batt, 11.5, 15.2, `${veh.batt.toFixed(1)}V (min ${batLo.toFixed(1)}V)`, 20);

    txt('2019 Ram 1500 Live Ring Buffer  •  Tap Close to return to Master Dashboard', mx + mw / 2, my + mh - 32, 11, COL.MUTED, '600', 'center', true);
  }

  function drawVoiceModal(tSec, yOff) {
    const mx = 36, my = 86 + yOff, mw = 728, mh = 932;
    const acc = ds.voiceListening ? COL.PURPLE : (ds.voiceThinking ? COL.AMBER : COL.CYAN);
    card(mx, my, mw, mh, 18, '#0F1622', acc, 1.6);

    txt('Offline Voice Map Co-Pilot', mx + 24, my + 18, 22, COL.TEXT, '700');
    txt('Sherpa-ONNX STT + Qwen2.5-0.5B Q4_0 JSON Tool-Calling  •  Live Mic + Offline Map', mx + 24, my + 48, 12, COL.MUTED, '500');
    btn(mx + mw - 208, my + 16, 98, 36, ds.voiceTtsOn ? 'TTS: ON' : 'TTS: Off', ds.voiceTtsOn, COL.GREEN, 12, () => { ds.voiceTtsOn = !ds.voiceTtsOn; });
    btn(mx + mw - 102, my + 16, 78, 36, 'Close', true, COL.BLUE, 14, () => { ds.voiceModal = false; ds.voiceListening = false; });

    /* Hard 50% System Resource Limit Monitor */
    const ry = my + 78, hw = Math.floor((mw - 60) / 2);
    card(mx + 24, ry, hw, 74, 11, COL.CARD_DARK, COL.GREEN);
    txt('CPU CAP: 50% MAX (CORE 1 ONLY)', mx + 36, ry + 10, 12, COL.GREEN, '700');
    txt(`${ds.aiCpuUsed}% / 50%`, mx + 24 + hw - 12, ry + 10, 12, COL.TEXT, '700', 'right', true);
    bar(mx + 36, ry + 32, hw - 24, 10, ds.aiCpuUsed / 100, COL.GREEN, '#1E293B');
    ctx.fillStyle = COL.RED; ctx.fillRect(mx + 36 + (hw - 24) / 2, ry + 29, 2, 16);
    txt('Core 0 locked 100% for 60 FPS UI & CAN', mx + 36, ry + 50, 10, COL.MUTED, '600', 'left', true);

    const rx2 = mx + 36 + hw;
    card(rx2, ry, hw, 74, 11, COL.CARD_DARK, COL.CYAN);
    txt('RAM CAP: 50% MAX (768 MB)', rx2 + 12, ry + 10, 12, COL.CYAN, '700');
    txt(`${ds.aiRamUsed} / 768 MB`, rx2 + hw - 12, ry + 10, 12, COL.TEXT, '700', 'right', true);
    bar(rx2 + 12, ry + 32, hw - 24, 10, ds.aiRamUsed / 1536, COL.CYAN, '#1E293B');
    ctx.fillStyle = COL.RED; ctx.fillRect(rx2 + 12 + (hw - 24) / 2, ry + 29, 2, 16);
    txt('Qwen2.5-0.5B Q4_0 + Sherpa STT • Isolated', rx2 + 12, ry + 50, 10, COL.MUTED, '600', 'left', true);

    /* Live Mic + 20-bar Waveform */
    const my2 = ry + 88;
    card(mx + 24, my2, mw - 48, 178, 14, '#0A0F1A', acc, 1.4);
    const wcx = mx + 122, wcy = my2 + 78;
    ctx.beginPath(); ctx.arc(wcx, wcy, 44, 0, Math.PI * 2);
    ctx.fillStyle = ds.voiceListening ? '#2E1049' : COL.CARD_HI; ctx.fill();
    ctx.strokeStyle = acc; ctx.lineWidth = 2.6; ctx.stroke();
    txt(ds.voiceListening ? 'MIC ON' : 'SPEAK', wcx, wcy - 12, 14, acc, '800', 'center');
    txt('TAP MIC', wcx, wcy + 10, 10, COL.MUTED, '600', 'center', true);
    addHit(wcx - 48, wcy - 48, 96, 96, startBrowserVoiceMic);

    const wx0 = mx + 190, ww = mw - 234, bw = ww / 20;
    for (let i = 0; i < 20; i++) {
      const env = Math.sin((i / 19) * Math.PI);
      const amp = ds.voiceListening
        ? (0.18 + 0.82 * Math.abs(Math.sin(tSec * 7.5 + i * 0.55)) * env)
        : (ds.voiceThinking ? (0.35 * env) : 0.08);
      const bh = 6 + amp * 66;
      ctx.fillStyle = (i & 1) ? COL.CYAN : acc;
      ctx.fillRect(wx0 + i * bw + 3, wcy - bh / 2, bw - 6, bh);
    }
    txt(fitText(ds.voiceTranscript, mw - 88, 15, '700'), mx + 44, my2 + 128, 15, COL.TEXT, '700');
    if (ds.voiceNormalized) {
      txt(fitText(`Parsed Address: ${ds.voiceNormalized}`, mw - 88, 12, '700', true), mx + 44, my2 + 152, 12, COL.GREEN, '700', 'left', true);
    }

    /* Live Streaming Address Matches (tap immediately while speaking!) OR Structured Tool-Call Box */
    const jy = my2 + 190;
    if (ds.voiceMatches.length > 0) {
      card(mx + 24, jy, mw - 48, 118, 12, '#0A1C16', COL.GREEN);
      txt('INSTANT OKLAHOMA MATCHES — TAP TO ROUTE NOW', mx + 40, jy + 8, 11, COL.GREEN, '700');
      ds.voiceMatches.slice(0, 2).forEach((m, i) => {
        const ryM = jy + 26 + i * 44;
        card(mx + 36, ryM, mw - 72, 38, 8, COL.CARD_HI, COL.GREEN);
        txt(fitText(m.name, mw - 230, 14, '700'), mx + 50, ryM + 11, 14, COL.TEXT, '700');
        txt(`${m.distMi.toFixed(1)} mi  •  ${m.scope || 'OK'}  •  Go`, mx + mw - 50, ryM + 12, 12, COL.CYAN, '700', 'right', true);
        addHit(mx + 36, ryM, mw - 72, 38, () => pickVoiceMatch(m, false));
      });
    } else {
      card(mx + 24, jy, mw - 48, 118, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('TINY-LLM STRUCTURED MAP TOOL CALL', mx + 40, jy + 10, 12, COL.CYAN, '700');
      if (ds.aiLastMs > 0) {
        txt(`${ds.aiLastTok} tok  •  ${ds.aiLastMs} ms  •  Core 1`, mx + mw - 40, jy + 10, 11, COL.GREEN, '700', 'right', true);
      }
      card(mx + 38, jy + 32, mw - 76, 34, 7, '#070B11', '#1E293B');
      txt(fitText(ds.voiceJson, mw - 96, 12, '600', true), mx + 48, jy + 42, 12, COL.AMBER, '600', 'left', true);
      txt(fitText(ds.voiceReply, mw - 80, 14, '600'), mx + 40, jy + 82, 14, COL.GREEN, '600');
    }

    /* 6 One-Tap Natural-Language Voice Commands */
    const py0 = jy + 134;
    txt('TRY NATURAL VOICE COMMANDS (TAP TO TEST OR SPEAK INTO YOUR MIC ABOVE)', mx + 26, py0, 12, COL.MUTED, '700');
    const pw = Math.floor((mw - 60) / 2);
    VOICE_PRESETS.forEach(([tag, phrase, col], i) => {
      const colI = i % 2, rowI = Math.floor(i / 2);
      const bx = mx + 24 + colI * (pw + 12), by = py0 + 26 + rowI * 82;
      card(bx, by, pw, 70, 11, COL.CARD_HI, COL.BORDER_HI);
      card(bx + 12, by + 12, 54, 22, 6, '#0D1522', col);
      txt(tag, bx + 39, by + 17, 10, col, '700', 'center', true);
      txt(fitText(`"${phrase}"`, pw - 24, 13, '700'), bx + 12, by + 40, 13, COL.TEXT, '700');
      addHit(bx, by, pw, 70, () => runVoiceMapQuery(phrase));
    });

    txt(`Saved Offline Pins: ${nav.pins.length}  •  Strict 50% CPU/RAM Hardware Cap`, mx + mw / 2, my + mh - 32, 11, COL.MUTED, '600', 'center', true);
  }

  function drawTopBar() {
    ctx.fillStyle = '#0E141F'; ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = COL.CRIMSON; ctx.fillRect(0, 46, W, 2);
    txt('RAMOS', 14, 11, 22, COL.CRIMSON, '800');
    txt(`${veh.extTemp}°F`, 112, 15, 15, COL.MUTED, '600', 'left', true);

    btn(168, 8, 82, 30, 'Master', ds.profile === 'MASTER' && !ds.editModal, COL.CRIMSON, 13, () => setProfile('MASTER'));
    btn(256, 8, 66, 30, 'Tow', ds.profile === 'TOW' && !ds.editModal, COL.AMBER, 13, () => setProfile('TOW'));
    btn(328, 8, 78, 30, 'Off-Rd', ds.profile === 'OFFRD' && !ds.editModal, COL.GREEN, 13, () => setProfile('OFFRD'));
    btn(412, 8, 82, 30, 'Mirror', ds.profile === 'MIRROR', COL.PURPLE, 13, () => { ds.profile = 'MIRROR'; ds.editModal = ds.obdModal = ds.searchModal = ds.graphsModal = false; });
    btn(500, 8, 64, 30, 'Edit', ds.editModal, COL.CYAN, 13, () => { ds.editModal = !ds.editModal; ds.obdModal = ds.searchModal = ds.graphsModal = false; });

    txt(`${Math.round(ds.fps)} FPS`, 578, 8, 14, COL.GREEN, '700', 'left', true);
    txt(`${ds.renderMs.toFixed(1)}ms  OKC OSM`, 578, 26, 11, COL.MUTED, '600', 'left', true);
    ctx.beginPath(); ctx.arc(728, 23, 5, 0, Math.PI * 2); ctx.fillStyle = COL.GREEN; ctx.fill();
    txt('CAN', 739, 16, 13, COL.GREEN, '700');
  }

  /* ---------- Master Dashboard Composite Render (800x1280 + 1.0s Eased Modals) ---------- */
  function render(tSec) {
    ds.hits = [];

    if (ds.dispMode === 'OFF') {
      ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H);
      addHit(0, 0, W, H, wakeNormal);
      return;
    }
    if (ds.dispMode === 'STEALTH') { drawStealth(); return; }
    if (ds.profile === 'MIRROR') { drawMirrorMode(tSec); return; }

    ctx.fillStyle = COL.BG; ctx.fillRect(0, 0, W, H);

    /* Advance Unified 1.0s Eased Modal Pop-In / Slide-Out State */
    const nowMs = performance.now();
    const dt = ds.modalLastMs > 0 ? Math.min(0.1, (nowMs - ds.modalLastMs) / 1000) : 0.016;
    ds.modalLastMs = nowMs;
    const wantRev = veh.gear === 'R';
    const wantBs = !wantRev && ds.blindspotAutopop && veh.blinker !== 0 && !ds.autocamDismissed;
    let targetModal = 0;
    if (wantRev) targetModal = 1;
    else if (wantBs) { targetModal = 2; ds.modalLastBlinker = veh.blinker; }
    else if (ds.voiceModal) targetModal = 7;
    else if (ds.searchModal) targetModal = 3;
    else if (ds.editModal) targetModal = 4;
    else if (ds.graphsModal) targetModal = 5;
    else if (ds.obdModal) targetModal = 6;

    if (targetModal !== 0) {
      if (ds.modalKind !== targetModal) { ds.modalKind = targetModal; ds.modalT = 0; }
      ds.modalT = Math.min(1, ds.modalT + dt); /* exact 1.0s pop-in */
    } else if (ds.modalKind !== 0) {
      ds.modalT = Math.max(0, ds.modalT - dt * 2.2);
      if (ds.modalT <= 0) ds.modalKind = 0;
    }

    /* Dynamic Auto-Reflow Layout */
    const pad = 10, fullW = W - 20;
    let curY = 56;
    const availBot = H - pad;
    const climH = ds.modClimate ? 162 : 0;
    const workH = availBot - curY - (ds.modClimate ? climH + pad : 0);

    const drawNavCard = (x, y, w, h) => {
      card(x, y, w, h, 14, ds.navTopo ? '#0E1813' : '#0B121D', COL.BORDER);
      txt(nav.guidanceActive ? 'Navigation' : (ds.navTopo ? 'Topo Drive' : 'Drive Map'), x + 14, y + 11, 16, COL.CYAN, '700');
      if (nav.loaded && !nav.guidanceActive) txt(`OKC • ${nav.mode3d ? '3D' : '2D'}`, x + 116, y + 14, 12, COL.MUTED, '500');
      btn(x + w - 554, y + 6, 50, 26, 'Voice', ds.voiceModal, COL.PURPLE, 12, () => {
        ds.voiceModal = !ds.voiceModal;
        ds.editModal = ds.obdModal = ds.searchModal = ds.graphsModal = false;
        if (ds.voiceModal) startBrowserVoiceMic(true);
      });
      if (nav.guidanceActive) {
        btn(x + w - 498, y + 6, 48, 26, 'Trip', nav.routeOverview, COL.CYAN, 11, () => { nav.routeOverview = !nav.routeOverview; });
        btn(x + w - 446, y + 6, 56, 26, 'Clear', true, COL.AMBER, 12, () => {
          nav.guidanceActive = false; nav.routeOverview = false; showToast('Driving Cruise Mode (Overview)');
        });
      } else {
        btn(x + w - 446, y + 6, 56, 26, 'Trip', false, COL.CYAN, 12, () => {
          selectDestination(nav.destPoiIdx, ds.navTopo); nav.routeOverview = true;
          showToast(`Trip Overview -> ${nav.destName}`);
        });
      }
      btn(x + w - 384, y + 6, 60, 26, 'Search', ds.searchModal, COL.CYAN, 12, () => {
        ds.searchModal = true; ds.searchResults = searchOffline(ds.searchQuery);
      });
      btn(x + w - 318, y + 6, 46, 26, nav.mode3d ? '3D' : '2D', nav.mode3d, COL.PURPLE, 12, () => {
        nav.mode3d = !nav.mode3d; nav.routeOverview = false;
        statusLog.textContent = nav.mode3d ? 'Map Camera -> Smooth 3D Driving Perspective' : 'Map Camera -> Smooth 2D Top-Down';
      });
      btn(x + w - 266, y + 6, 48, 26, nav.headingUp ? 'Hdg' : 'N-Up', nav.headingUp, COL.CYAN, 12, () => { nav.headingUp = !nav.headingUp; });
      btn(x + w - 212, y + 6, 52, 26, ds.navTopo ? 'Topo' : 'Road', ds.navTopo, COL.GREEN, 12, () => { ds.navTopo = !ds.navTopo; });
      btn(x + w - 154, y + 6, 44, 26, 'Dest', false, COL.CRIMSON, 12, () => {
        selectDestination(nav.destPoiIdx + 1, ds.navTopo);
        showToast(`Routed to ${nav.destName} (${nav.lastRouteMs.toFixed(1)} ms A*)`);
      });
      btn(x + w - 104, y + 6, 28, 26, '-', false, COL.CYAN, 15, () => { ds.navZoom = Math.max(1, ds.navZoom - 1); });
      btn(x + w - 72,  y + 6, 28, 26, '+', false, COL.CYAN, 15, () => { ds.navZoom = Math.min(4, ds.navZoom + 1); });
      btn(x + w - 40,  y + 6, 34, 26, ds.navExpanded ? 'Min' : 'Exp', ds.navExpanded, COL.BLUE, 11, () => { ds.navExpanded = !ds.navExpanded; ds.camExpanded = false; });
      drawRealMap(x + 6, y + 38, w - 12, h - 44, null);
    };

    const drawCamCard = (x, y, w, h) => {
      card(x, y, w, h, 14, '#0B1018', COL.BORDER);
      const names = ['Rear Cam', 'Hitch Cam', 'Cargo Bed', '360 View'];
      const modes = ['REAR', 'HITCH', 'REAR', '360'];
      ctx.beginPath(); ctx.arc(x + 16, y + 18, 4, 0, Math.PI * 2); ctx.fillStyle = COL.RED; ctx.fill();
      txt(names[ds.camAngle], x + 26, y + 10, 15, COL.TEXT, '700');
      if (ds.dvrEnabled) btn(x + w - 164, y + 6, 48, 24, 'Clip', false, COL.RED, 12, () => showToast('DASHCAM CLIP LOCKED (LAST 60S SAVED)'));
      btn(x + w - 110, y + 6, 52, 24, 'View', false, COL.CYAN, 12, () => { ds.camAngle = (ds.camAngle + 1) % 4; });
      btn(x + w - 52,  y + 6, 44, 24, ds.camExpanded ? 'Min' : 'Exp', ds.camExpanded, COL.BLUE, 12, () => { ds.camExpanded = !ds.camExpanded; ds.navExpanded = false; });
      const vx = x + 6, vy = y + 36, vw = w - 12, vh = h - 42;
      drawCamFeed(vx, vy, vw, vh, modes[ds.camAngle], tSec);
      ctx.fillStyle = 'rgba(7,10,15,0.78)'; ctx.fillRect(vx, vy + vh - 24, vw, 24);
      txt(ds.dvrEnabled ? 'LIVE  •  DVR REC' : 'ALWAYS-ON LIVE', vx + 8, vy + vh - 18, 11, ds.dvrEnabled ? COL.RED : COL.GREEN, '700');
      txt(`STEER ${veh.steer >= 0 ? '+' : ''}${veh.steer}°`, vx + vw - 8, vy + vh - 18, 11, COL.AMBER, '600', 'right', true);
    };

    const drawMediaCard = (x, y, w, h) => {
      const tr = TRACKS[ds.mediaIdx];
      card(x, y, w, h, 14, COL.CARD, COL.BORDER);
      /* 72x72 AVRCP 1.6 BIP / iAP2 Album Cover Art Thumbnail + Dynamic Accent Glow */
      const ax = x + 14, ay = y + 12, asz = 72;
      card(ax, ay, asz, asz, 10, tr.bg, tr.col, 1.5);
      addHit(ax, ay, asz, asz, () => { clearExpanded(); ds.mediaExpanded = true; });
      const acx = ax + asz / 2, acy = ay + asz / 2;
      ctx.beginPath(); ctx.arc(acx, acy - 3, 22, 0, Math.PI * 2); ctx.fillStyle = tr.col; ctx.fill();
      ctx.beginPath(); ctx.arc(acx, acy - 3, 11, 0, Math.PI * 2); ctx.fillStyle = tr.bg; ctx.fill();
      ctx.beginPath(); ctx.arc(acx, acy - 3, 22, 0, Math.PI * 2); ctx.strokeStyle = '#FFFFFFCC'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = tr.sub; ctx.fillRect(ax + 7, acy + 8, asz - 14, 3);
      ctx.fillStyle = tr.col; ctx.fillRect(ax + 12, acy + 15, asz - 24, 2);

      const tx = ax + 84;
      btn(tx, y + 12, 84, 24, tr.src, true, tr.col, 11, () => { ds.mediaIdx = (ds.mediaIdx + 1) % TRACKS.length; });
      btn(x + w - 48, y + 12, 36, 24, 'Exp', ds.mediaExpanded, COL.BLUE, 11, () => { const on = !ds.mediaExpanded; clearExpanded(); ds.mediaExpanded = on; });
      /* Live animated EQ bars tinted to album cover accent */
      for (let i = 0; i < 6; i++) {
        const bh = ds.mediaPlaying ? (6 + Math.abs(Math.sin(tSec * 4.5 + i * 1.1)) * 16) : 4;
        ctx.fillStyle = i % 2 === 0 ? tr.col : COL.CYAN;
        ctx.fillRect(x + w - 118 + i * 10, y + 34 - bh, 6, bh);
      }
      txt(tr.t, tx, y + 42, 18, COL.TEXT, '700');
      txt(tr.a, tx, y + 66, 12, COL.MUTED, '500');
      bar(x + 14, y + 94, w - 28, 6, (tSec * 0.04) % 1, tr.col, '#1E293B');

      const bw = Math.floor((w - 44) / 3);
      btn(x + 14, y + 112, bw, 46, '◀◀', false, COL.BORDER_HI, 16, () => { ds.mediaIdx = (ds.mediaIdx + 3) % 4; });
      btn(x + 22 + bw, y + 112, bw, 46, ds.mediaPlaying ? '❚❚' : '▶', ds.mediaPlaying, COL.GREEN, 16, () => { ds.mediaPlaying = !ds.mediaPlaying; });
      btn(x + 30 + bw * 2, y + 112, bw, 46, '▶▶', false, COL.BORDER_HI, 16, () => { ds.mediaIdx = (ds.mediaIdx + 1) % 4; });

      txt(ds.mediaMuted ? 'Volume (MUTED)' : 'Master Volume', x + 14, y + 168, 12, ds.mediaMuted ? COL.RED : COL.MUTED, '600');
      txt(ds.mediaMuted ? 'MUTE' : String(ds.mediaVol), x + w - 14, y + 167, 14, ds.mediaMuted ? COL.RED : COL.TEXT, '700', 'right', true);
      bar(x + 14, y + 186, w - 28, 6, ds.mediaMuted ? 0 : (ds.mediaVol / 38), COL.CRIMSON, '#1E293B');
      const vw = Math.floor((w - 40) / 3);
      btn(x + 14, y + 200, vw, 30, ds.mediaMuted ? 'Unmute' : 'Mute', ds.mediaMuted, COL.RED, 12, () => { ds.mediaMuted = !ds.mediaMuted; });
      btn(x + 20 + vw, y + 200, vw, 30, '-', false, COL.BORDER_HI, 18, () => { ds.mediaMuted = false; ds.mediaVol = Math.max(0, ds.mediaVol - 1); });
      btn(x + 26 + vw * 2, y + 200, vw, 30, '+', false, COL.BORDER_HI, 18, () => { ds.mediaMuted = false; ds.mediaVol = Math.min(38, ds.mediaVol + 1); });
    };

    const drawMiniMapCard = (x, y, w, h) => {
      card(x, y, w, h, 14, ds.navTopo ? '#0E1813' : '#0B121D', COL.BORDER_HI);
      txt('Mini Map', x + 12, y + 10, 14, COL.CYAN, '700');

      btn(x + w - 230, y + 6, 38, 24, 'Mic', ds.voiceModal, COL.PURPLE, 11, () => {
        ds.voiceModal = !ds.voiceModal;
        ds.editModal = ds.obdModal = ds.searchModal = ds.graphsModal = false;
        if (ds.voiceModal) startBrowserVoiceMic(true);
      });
      btn(x + w - 188, y + 6, 34, 24, nav.mode3d ? '3D' : '2D', nav.mode3d, COL.PURPLE, 11, () => {
        nav.mode3d = !nav.mode3d; nav.routeOverview = false;
      });
      btn(x + w - 150, y + 6, 44, 24, 'Topo', ds.navTopo, COL.GREEN, 11, () => { ds.navTopo = !ds.navTopo; });
      btn(x + w - 102, y + 6, 26, 24, '-', false, COL.CYAN, 14, () => { ds.navZoom = Math.max(1, ds.navZoom - 1); });
      btn(x + w - 72,  y + 6, 26, 24, '+', false, COL.CYAN, 14, () => { ds.navZoom = Math.min(4, ds.navZoom + 1); });
      btn(x + w - 42,  y + 6, 36, 24, 'Exp', false, COL.BLUE, 11, () => { ds.navExpanded = true; ds.camExpanded = false; });

      const mx = x + 6, my = y + 36, mw = w - 12, mh = h - 42;
      drawRealMap(mx, my, mw, mh, null);
      addHit(mx, my, mw, mh, () => { ds.navExpanded = true; ds.camExpanded = false; });
    };

    const drawCompactMediaStrip = (x, y, w, h) => {
      const tr = TRACKS[ds.mediaIdx & 3];
      card(x, y, w, h, 10, COL.CARD_DARK, COL.BORDER_HI);
      const ay = y + (h - 36) / 2;
      card(x + 8, ay, 36, 36, 7, tr.bg, tr.col, 1.3);
      addHit(x + 6, y + 4, 266, h - 8, () => { clearExpanded(); ds.mediaExpanded = true; });
      ctx.beginPath(); ctx.arc(x + 26, ay + 16, 10, 0, Math.PI * 2); ctx.fillStyle = tr.col; ctx.fill();
      ctx.beginPath(); ctx.arc(x + 26, ay + 16, 5, 0, Math.PI * 2); ctx.fillStyle = tr.bg; ctx.fill();

      txt(fitText(tr.t, 218, 14, '700'), x + 54, y + 8, 14, COL.TEXT, '700');
      txt(fitText(tr.a, 218, 11, '500'), x + 54, y + 27, 11, tr.col, '500');

      const by = y + (h - 34) / 2;
      btn(x + 282, by, 54, 34, '◀◀', false, COL.BORDER_HI, 13, () => { ds.mediaIdx = (ds.mediaIdx + 3) % 4; });
      btn(x + 342, by, 54, 34, ds.mediaPlaying ? '❚❚' : '▶', ds.mediaPlaying, COL.GREEN, 13, () => { ds.mediaPlaying = !ds.mediaPlaying; });
      btn(x + 402, by, 54, 34, '▶▶', false, COL.BORDER_HI, 13, () => { ds.mediaIdx = (ds.mediaIdx + 1) % 4; });

      const vx = x + w - 252;
      txt(ds.mediaMuted ? 'MUTE' : `VOL ${ds.mediaVol}`, vx, y + (h - 14) / 2, 13, ds.mediaMuted ? COL.RED : COL.TEXT, '700', 'left', true);
      btn(vx + 64,  by, 68, 34, ds.mediaMuted ? 'Unmute' : 'Mute', ds.mediaMuted, COL.RED, 12, () => { ds.mediaMuted = !ds.mediaMuted; });
      btn(vx + 138, by, 48, 34, '-', false, COL.CRIMSON, 18, () => { ds.mediaMuted = false; ds.mediaVol = Math.max(0, ds.mediaVol - 1); });
      btn(vx + 192, by, 48, 34, '+', false, COL.CRIMSON, 18, () => { ds.mediaMuted = false; ds.mediaVol = Math.min(38, ds.mediaVol + 1); });
    };

    const drawTowHero = (x, y, w, h) => {
      card(x, y, w, h, 14, COL.CARD, COL.AMBER, 1.5);
      ctx.fillStyle = COL.AMBER; ctx.fillRect(x + 14, y, w - 28, 2);

      txt('Trailer & Tow Command', x + 16, y + 11, 18, COL.AMBER, '700');
      const profs = ['Boat • 5,800 lb', 'Camper • 7,400 lb', 'Flatbed • 4,200 lb', 'Utility • 2,100 lb'];
      const gcwrs = [11420, 13020, 9820, 7720];
      const tongs = [620, 840, 460, 260];
      const pidx = ds.towTrailerIdx & 3;
      btn(x + w - 274, y + 8, 170, 28, profs[pidx], true, COL.AMBER, 12, () => { ds.towTrailerIdx = (ds.towTrailerIdx + 1) & 3; });
      btn(x + w - 96,  y + 8, 84,  28, 'Full Map', false, COL.CYAN, 12, () => { ds.navExpanded = true; ds.camExpanded = false; });

      const pad = 12, mediaH = h >= 460 ? 50 : 0;
      const bodyY = y + 46, bodyH = h - 46 - (mediaH ? mediaH + 10 : 0) - 10;
      const row1H = Math.floor(bodyH * 0.55), row2H = bodyH - row1H - 10;
      const colW = Math.floor((w - pad * 3) / 2);
      const lx = x + pad, rx = lx + colW + pad;

      /* Row 1 Left: ITBM Brake Gain & Sway */
      card(lx, bodyY, colW, row1H, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('Integrated Trailer Brake (ITBM)', lx + 14, bodyY + 12, 14, COL.TEXT, '700');
      card(lx + colW - 118, bodyY + 8, 106, 24, 6, '#0B2419', COL.GREEN);
      txt('SWAY: OK', lx + colW - 65, bodyY + 14, 11, COL.GREEN, '700', 'center', true);

      const gy = bodyY + 44;
      btn(lx + 16, gy, 68, 56, '-', false, COL.AMBER, 28, () => { veh.trlGain = Math.max(0, Math.round((veh.trlGain - 0.5) * 10) / 10); });
      txt(veh.trlGain.toFixed(1), lx + colW / 2, gy + 6, 44, COL.AMBER, '700', 'center', true);
      btn(lx + colW - 84, gy, 68, 56, '+', false, COL.AMBER, 28, () => { veh.trlGain = Math.min(10, Math.round((veh.trlGain + 0.5) * 10) / 10); });

      const oy = gy + 68;
      txt('Brake Output Force', lx + 16, oy, 11, COL.MUTED, '600');
      txt(`${(veh.trlGain * 1.25).toFixed(1)} A  •  ${Math.round(veh.trlGain * 10)}%`, lx + colW - 16, oy, 12, COL.AMBER, '700', 'right', true);
      bar(lx + 16, oy + 19, colW - 32, 12, veh.trlGain / 10, COL.AMBER, '#1E293B');

      const bmy = oy + 42, bmodes = ['Light Elec', 'Heavy Elec', 'Elec / Hyd'];
      const bmw = Math.floor((colW - 32 - 12) / 3);
      bmodes.forEach((bm, i) => {
        const bx = lx + 16 + i * (bmw + 6), on = (ds.towBrakeMode % 3) === i;
        card(bx, bmy, bmw, 30, 7, on ? '#33220A' : COL.CARD_HI, on ? COL.AMBER : COL.BORDER);
        txt(bm, bx + bmw / 2, bmy + 9, 11, on ? COL.AMBER : COL.MUTED, '700', 'center');
        addHit(bx, bmy, bmw, 30, () => { ds.towBrakeMode = i; });
      });

      if (row1H >= 210) {
        const wy = bodyY + row1H - 30;
        txt(`GCWR ${gcwrs[pidx].toLocaleString()} lb`, lx + 16, wy, 11, COL.CYAN, '600', 'left', true);
        txt(`Est. Tongue: ${tongs[pidx]} lb`, lx + colW - 16, wy, 11, COL.MUTED, '600', 'right', true);
      }

      /* Row 1 Right: 7-Pin Trailer Visual & Animated Light Check */
      const nowMs = performance.now();
      const chk = ds.towLightUntil > nowMs;
      const chkPhase = !chk ? 0 : ((ds.towLightUntil - nowMs > 3000) ? 1 : ((ds.towLightUntil - nowMs > 1500) ? 2 : 3));
      card(rx, bodyY, colW, row1H, 12, COL.CARD_DARK, chk ? COL.GREEN : COL.BORDER_HI);
      txt('7-Pin Trailer & Light Check', rx + 14, bodyY + 12, 14, COL.TEXT, '700');
      ctx.beginPath(); ctx.arc(rx + colW - 86, bodyY + 19, 5, 0, Math.PI * 2); ctx.fillStyle = COL.GREEN; ctx.fill();
      txt('7-PIN OK', rx + colW - 14, bodyY + 13, 11, COL.GREEN, '700', 'right', true);

      const dcx = rx + colW / 2, dy0 = bodyY + 42;
      card(dcx - 38, dy0, 76, 30, 6, '#1E293B', COL.BORDER_HI);
      txt('RAM 1500', dcx, dy0 + 9, 11, COL.MUTED, '700', 'center');
      ctx.beginPath(); ctx.arc(dcx, dy0 + 36, 4, 0, Math.PI * 2); ctx.fillStyle = COL.AMBER; ctx.fill();
      ctx.strokeStyle = COL.AMBER; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(dcx, dy0 + 36); ctx.lineTo(dcx - 28, dy0 + 62);
      ctx.moveTo(dcx, dy0 + 36); ctx.lineTo(dcx + 28, dy0 + 62); ctx.stroke();

      const trH = Math.max(68, row1H - 156);
      card(dcx - 46, dy0 + 60, 92, trH, 8, '#131D2B', chk ? COL.GREEN : COL.AMBER, 1.4);
      txt('TRAILER', dcx, dy0 + 60 + trH / 2 - 6, 11, COL.TEXT, '700', 'center', true);
      for (let ax = 0; ax < 2; ax++) {
        const wy = dy0 + 74 + ax * 24;
        card(dcx - 56, wy, 10, 18, 3, '#334155', COL.GREEN);
        card(dcx + 46, wy, 10, 18, 3, '#334155', COL.GREEN);
      }
      txt('L1 64 PSI', rx + 18, dy0 + 72, 11, COL.GREEN, '600', 'left', true);
      txt('L2 65 PSI', rx + 18, dy0 + 94, 11, COL.GREEN, '600', 'left', true);
      txt('R1 64 PSI', rx + colW - 18, dy0 + 72, 11, COL.GREEN, '600', 'right', true);
      txt('R2 64 PSI', rx + colW - 18, dy0 + 94, 11, COL.GREEN, '600', 'right', true);

      const pulse = (Math.floor(nowMs / 250) & 1) === 0;
      const lampL = (chkPhase === 1 && pulse) ? COL.AMBER : (chkPhase === 3 ? COL.RED : '#3F1D22');
      const lampR = (chkPhase === 2 && pulse) ? COL.AMBER : (chkPhase === 3 ? COL.RED : '#3F1D22');
      card(dcx - 42, dy0 + 60 + trH - 6, 22, 8, 3, lampL, null);
      card(dcx + 20, dy0 + 60 + trH - 6, 22, 8, 3, lampR, null);

      const chkLbl = chkPhase === 1 ? 'Testing: LEFT TURN LAMP...'
        : (chkPhase === 2 ? 'Testing: RIGHT TURN LAMP...'
        : (chkPhase === 3 ? 'Testing: BRAKE & TAIL LAMPS...' : 'Run Trailer Light Check'));
      btn(rx + 14, bodyY + row1H - 46, colW - 28, 34, chkLbl, chk, chk ? COL.GREEN : COL.AMBER, 13, () => {
        ds.towLightUntil = performance.now() + 4500;
        showToast('Running Trailer Light Check (L / R / Brake / Tail)');
      });

      /* Row 2 Left: 5-Min Tow Thermal Watch */
      const r2y = bodyY + row1H + 10;
      card(lx, r2y, colW, row2H, 12, COL.CARD_DARK, veh.trans > 205 ? COL.RED : COL.BORDER);
      txt('5-Min Tow Thermal Watch', lx + 14, r2y + 10, 13, COL.TEXT, '700');
      txt('TCC: LOCKED', lx + colW - 14, r2y + 10, 11, COL.GREEN, '700', 'right', true);
      txt(`Trans ${veh.trans}°F`, lx + 14, r2y + 30, 13, veh.trans > 205 ? COL.RED : COL.GREEN, '700', 'left', true);
      txt(`Coolant ${veh.coolant}°F`, lx + 124, r2y + 30, 13, COL.BLUE, '700', 'left', true);
      txt('210° Warn', lx + colW - 14, r2y + 30, 11, COL.RED, '700', 'right', true);

      const tgx = lx + 14, tgy = r2y + 54, tgw = colW - 28, tgh = row2H - 68;
      if (tgh >= 40) {
        card(tgx, tgy, tgw, tgh, 8, '#070B11', '#1E293B');
        const wyWarn = tgy + tgh - ((210 - 155) / 75) * tgh;
        ctx.fillStyle = '#7F1D1D'; ctx.fillRect(tgx + 4, wyWarn, tgw - 8, 1);
        drawSparkline(hist.trans, 155, 230, tgx + 4, tgy + 4, tgw - 8, tgh - 8, veh.trans > 205 ? COL.RED : COL.GREEN, 2);
        drawSparkline(hist.coolant, 155, 230, tgx + 4, tgy + 4, tgw - 8, tgh - 8, COL.BLUE, 2);
      }
      addHit(lx, r2y, colW, row2H, () => { ds.graphsModal = true; });

      /* Row 2 Right: Towing Efficiency & Grade Load */
      card(rx, r2y, colW, row2H, 12, COL.CARD_DARK, COL.BORDER);
      txt('Towing Efficiency & Grade', rx + 14, r2y + 10, 13, COL.TEXT, '700');
      txt(`GRADE ${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}%`, rx + colW - 14, r2y + 10, 11, COL.CYAN, '700', 'right', true);
      const towMpg = Math.max(6.5, 11.4 - nav.curGradePct * 0.45);
      const towGph = veh.speed > 2 ? (veh.speed / towMpg) : 0.9;
      txt(towMpg.toFixed(1), rx + 14, r2y + 32, 30, COL.CYAN, '700', 'left', true);
      txt('MPG', rx + 98, r2y + 46, 13, COL.MUTED, '700');
      txt(`${towGph.toFixed(1)} gph`, rx + colW - 14, r2y + 36, 13, COL.TEXT, '600', 'right', true);
      txt('Tow Range: 248 mi', rx + colW - 14, r2y + 54, 11, COL.AMBER, '600', 'right', true);

      const lby = r2y + row2H - 54;
      const towLoad = Math.min(96, Math.round(56 + 8 * Math.sin(tSec * 0.45)));
      txt('Engine Load (Tow/Haul Shift Map)', rx + 14, lby, 11, COL.MUTED, '600');
      txt(`${towLoad}%`, rx + colW - 14, lby, 11, towLoad > 75 ? COL.AMBER : COL.GREEN, '700', 'right', true);
      bar(rx + 14, lby + 18, colW - 28, 10, towLoad / 100, towLoad > 75 ? COL.AMBER : COL.CYAN, '#1E293B');
      txt('8-Speed Grade Hold • Downshift Braking Ready', rx + 14, lby + 34, 10, COL.MUTED, '600', 'left', true);
      addHit(rx, r2y, colW, row2H, () => { ds.graphsModal = true; });

      if (mediaH > 0) drawCompactMediaStrip(x + pad, y + h - mediaH - 10, w - pad * 2, mediaH);
    };

    const drawOffRoadHero = (x, y, w, h) => {
      card(x, y, w, h, 14, COL.CARD, COL.GREEN, 1.5);
      ctx.fillStyle = COL.GREEN; ctx.fillRect(x + 14, y, w - 28, 2);

      txt('4x4 Trail & Articulation', x + 16, y + 11, 18, COL.GREEN, '700');
      txt(`ELEV ${Math.round(nav.curElevFt).toLocaleString()} ft  •  GRADE ${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}%`,
          x + 250, y + 14, 12, COL.CYAN, '700', 'left', true);
      btn(x + w - 196, y + 8, 92, 28, 'Reset Peaks', false, COL.GREEN, 12, () => { ds.offrdMaxPitch = 0; ds.offrdMaxRoll = 0; });
      btn(x + w - 96,  y + 8, 84, 28, 'Full Map',    false, COL.CYAN,  12, () => { ds.navExpanded = true; ds.camExpanded = false; });

      const pad = 12, mediaH = h >= 460 ? 50 : 0;
      const bodyY = y + 46, bodyH = h - 46 - (mediaH ? mediaH + 10 : 0) - 10;
      const row1H = Math.floor(bodyH * 0.64), row2H = bodyH - row1H - 10;
      const lw = 342, rw = w - pad * 3 - lw;
      const lx = x + pad, rx = lx + lw + pad;

      /* Row 1 Left: 4x4 Chassis + Steerable Front Tires + TPMS + Lockers */
      card(lx, bodyY, lw, row1H, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('4x4 Drivetrain & Steering', lx + 14, bodyY + 12, 14, COL.TEXT, '700');
      txt(`STEER ${veh.steer >= 0 ? '+' : ''}${veh.steer}°`, lx + lw - 14, bodyY + 13, 12, COL.CYAN, '700', 'right', true);

      const dcx = lx + lw / 2, fAy = bodyY + 72, rAy = Math.max(fAy + 74, bodyY + row1H - 94);
      const is4wd = veh.drivetrain !== '2WD';
      const fCol = is4wd ? COL.GREEN : '#475569';
      const rCol = ds.offrdLocker ? COL.AMBER : COL.GREEN;

      ctx.strokeStyle = '#263548'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(dcx - 26, fAy - 12); ctx.lineTo(dcx - 26, rAy + 12);
      ctx.moveTo(dcx + 26, fAy - 12); ctx.lineTo(dcx + 26, rAy + 12); ctx.stroke();

      ctx.strokeStyle = fCol; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(dcx - 56, fAy); ctx.lineTo(dcx + 56, fAy); ctx.stroke();
      ctx.strokeStyle = rCol; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(dcx - 56, rAy); ctx.lineTo(dcx + 56, rAy); ctx.stroke();
      ctx.strokeStyle = COL.GREEN; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(dcx, fAy); ctx.lineTo(dcx, rAy); ctx.stroke();

      const tcy = (fAy + rAy) / 2;
      card(dcx - 26, tcy - 14, 52, 28, 6, is4wd ? '#0B2419' : COL.CARD_HI, fCol);
      txt(veh.drivetrain, dcx, tcy - 6, 11, is4wd ? COL.GREEN : COL.MUTED, '700', 'center', true);
      ctx.beginPath(); ctx.arc(dcx, rAy, 9, 0, Math.PI * 2); ctx.fillStyle = rCol; ctx.fill();
      ctx.beginPath(); ctx.arc(dcx, rAy, 4, 0, Math.PI * 2); ctx.fillStyle = COL.CARD_DARK; ctx.fill();

      const sRad = veh.steer * Math.PI / 180;
      const drawWheel = (wx, wy, ang, col) => {
        ctx.save(); ctx.translate(wx, wy); ctx.rotate(ang);
        card(-7, -17, 14, 34, 4, col, COL.TEXT, 1.2);
        ctx.restore();
      };
      drawWheel(dcx - 60, fAy, sRad, fCol);
      drawWheel(dcx + 60, fAy, sRad, fCol);
      drawWheel(dcx - 60, rAy, 0, rCol);
      drawWheel(dcx + 60, rAy, 0, rCol);

      txt(`${veh.tpms[0]} PSI`, lx + 16, fAy - 8, 14, COL.GREEN, '700', 'left', true);
      txt(`${veh.tpms[1]} PSI`, lx + lw - 16, fAy - 8, 14, COL.GREEN, '700', 'right', true);
      txt(`${veh.tpms[2]} PSI`, lx + 16, rAy - 8, 14, COL.GREEN, '700', 'left', true);
      txt(`${veh.tpms[3]} PSI`, lx + lw - 16, rAy - 8, 14, COL.GREEN, '700', 'right', true);

      const obw = Math.floor((lw - 36) / 2), byOff = bodyY + row1H - 46;
      btn(lx + 14, byOff, obw, 34, veh.drivetrain, true, COL.GREEN, 13, () => {
        const ms = ['2WD', '4AUTO', '4HIGH', '4LOW'];
        veh.drivetrain = ms[(ms.indexOf(veh.drivetrain) + 1) % ms.length];
      });
      btn(lx + 22 + obw, byOff, obw, 34, ds.offrdLocker ? 'Rear: LOCKED' : 'Rear: Open', ds.offrdLocker, COL.AMBER, 13, () => {
        ds.offrdLocker = !ds.offrdLocker;
      });

      /* Row 1 Right: Dual-Axis Precision Clinometer */
      card(rx, bodyY, rw, row1H, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('Dual-Axis Trail Clinometer', rx + 14, bodyY + 12, 14, COL.TEXT, '700');
      let deg = Math.round(90 - nav.vehHeading * 180 / Math.PI);
      deg = ((deg % 360) + 360) % 360;
      txt(`HDG ${String(deg).padStart(3, '0')}°`, rx + rw - 14, bodyY + 13, 12, COL.CYAN, '700', 'right', true);

      const gw = Math.floor((rw - 36) / 2), gcy = bodyY + Math.floor(row1H / 2) - 4, gr = 54;
      const drawDial = (dx, title, angle, col, invert) => {
        const cxD = dx + gw / 2;
        card(dx, bodyY + 38, gw, row1H - 86, 10, '#070B11', '#1E293B');
        txt(title, cxD, bodyY + 44, 11, COL.MUTED, '700', 'center');
        ctx.beginPath(); ctx.arc(cxD, gcy, gr, 0, Math.PI * 2); ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.strokeStyle = '#263548'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cxD - gr - 6, gcy); ctx.lineTo(cxD + gr + 6, gcy); ctx.stroke();
        const rad = angle * Math.PI / 180;
        const rdx = Math.cos(rad) * (gr - 6), rdy = Math.sin(rad) * (gr - 6) * (invert ? -1 : 1);
        ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cxD - rdx, gcy - rdy); ctx.lineTo(cxD + rdx, gcy + rdy); ctx.stroke();
        ctx.beginPath(); ctx.arc(cxD, gcy, 5, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        txt(`${angle >= 0 ? '+' : ''}${angle}°`, cxD, bodyY + row1H - 80, 22, col, '700', 'center', true);
      };
      drawDial(rx + 12, 'ROLL (SIDE TILT)', veh.roll, COL.AMBER, false);
      drawDial(rx + 24 + gw, 'PITCH (CLIMB / DIP)', veh.pitch, COL.GREEN, true);

      txt(`Peak Roll: ${ds.offrdMaxRoll}°`, rx + 16, bodyY + row1H - 32, 12, COL.AMBER, '700', 'left', true);
      txt(`Peak Pitch: ${ds.offrdMaxPitch}°`, rx + rw - 16, bodyY + row1H - 32, 12, COL.GREEN, '700', 'right', true);

      /* Row 2: 3 Trail Metric Cards */
      const r2y = bodyY + row1H + 10, c3w = Math.floor((w - pad * 4) / 3);
      const c1x = x + pad, c2x = c1x + c3w + pad, c3x = c2x + c3w + pad;
      card(c1x, r2y, c3w, row2H, 12, COL.CARD_DARK, COL.BORDER);
      txt('Trail Thermal Watch', c1x + 12, r2y + 10, 12, COL.MUTED, '700');
      txt(`Trans   ${veh.trans}°F`, c1x + 12, r2y + 32, 14, COL.GREEN, '700', 'left', true);
      txt(`Coolant ${veh.coolant}°F`, c1x + 12, r2y + 54, 14, COL.BLUE, '700', 'left', true);
      txt(`Oil PSI ${veh.oilPsi}`, c1x + 12, r2y + 76, 14, COL.CYAN, '700', 'left', true);
      addHit(c1x, r2y, c3w, row2H, () => { ds.graphsModal = true; });

      card(c2x, r2y, c3w, row2H, 12, COL.CARD_DARK, COL.GREEN);
      txt('Terrain & Elevation', c2x + 12, r2y + 10, 12, COL.GREEN, '700');
      txt(`${Math.round(nav.curElevFt).toLocaleString()} ft`, c2x + 12, r2y + 30, 22, COL.TEXT, '700', 'left', true);
      txt(`${nav.curGradePct >= 0 ? '+' : ''}${nav.curGradePct.toFixed(1)}%`, c2x + c3w - 12, r2y + 36, 12, COL.GREEN, '700', 'right', true);
      drawSparkline(hist.load, 10, 90, c2x + 12, r2y + row2H - 38, c3w - 24, 28, COL.GREEN, 2);

      card(c3x, r2y, c3w, row2H, 12, COL.CARD_DARK, COL.BORDER);
      txt('Traction & Status', c3x + 12, r2y + 10, 12, COL.MUTED, '700');
      txt(`T-Case: ${veh.drivetrain}`, c3x + 12, r2y + 32, 13, is4wd ? COL.GREEN : COL.TEXT, '700', 'left', true);
      txt(`E-Lock: ${ds.offrdLocker ? 'LOCKED' : 'OPEN'}`, c3x + 12, r2y + 54, 13, ds.offrdLocker ? COL.AMBER : COL.MUTED, '700', 'left', true);
      txt(`Batt:   ${veh.batt.toFixed(1)}V`, c3x + 12, r2y + 76, 13, COL.CYAN, '700', 'left', true);

      if (mediaH > 0) drawCompactMediaStrip(x + pad, y + h - mediaH - 10, w - pad * 2, mediaH);
    };

    const drawTelemCard = (x, y, w, h) => {
      card(x, y, w, h, 14, COL.CARD, COL.BORDER);
      txt('2019 Ram 1500 Telemetry', x + 14, y + 11, 15, COL.TEXT, '700');
      txt(`4WD ${veh.drivetrain}  •  Gain ${veh.trlGain.toFixed(1)}`, x + w - 150, y + 13, 12, COL.CYAN, '600', 'right', true);
      btn(x + w - 140, y + 6, 86, 24, '5m Graphs', ds.graphsModal, COL.CYAN, 11, () => { ds.graphsModal = true; });
      btn(x + w - 48,  y + 6, 36, 24, 'Exp', ds.telemExpanded, COL.BLUE, 11, () => { const on = !ds.telemExpanded; clearExpanded(); ds.telemExpanded = on; });

      const cy = y + 36, lx = x + 12;
      const instMpg = calcInstMpg(tSec);
      const avgMpg = histAvg(hist.mpg);
      const gph = instMpg > 1 ? (veh.speed / instMpg) : 0.75;
      const curLoad = Math.round(34 + 8 * Math.sin(tSec * 0.45));
      const ecoMds = instMpg >= avgMpg && curLoad < 42 && !veh.towHaul;
      const mpgCol = ecoMds ? COL.GREEN : (instMpg < 13 ? COL.AMBER : COL.CYAN);

      card(lx, cy, 204, 124, 10, COL.CARD_DARK, ecoMds ? COL.GREEN : COL.BORDER_HI);
      txt('Fuel Efficiency', lx + 10, cy + 7, 11, COL.MUTED, '600');
      card(lx + 124, cy + 5, 70, 18, 5, ecoMds ? '#0B2419' : '#1E293B', ecoMds ? COL.GREEN : COL.BORDER);
      txt(ecoMds ? 'ECO 4-CYL' : 'HEMI V8', lx + 159, cy + 9, 9.5, ecoMds ? COL.GREEN : COL.MUTED, '700', 'center', true);

      txt(instMpg.toFixed(1), lx + 10, cy + 23, 30, mpgCol, '700', 'left', true);
      txt('MPG', lx + 92, cy + 36, 12, COL.MUTED, '700');
      txt(`Avg ${avgMpg.toFixed(1)}`, lx + 194, cy + 26, 11, COL.TEXT, '600', 'right', true);
      txt(`${gph.toFixed(1)} gph`, lx + 194, cy + 42, 10, COL.MUTED, '600', 'right', true);

      ctx.fillStyle = '#1E293B'; ctx.fillRect(lx + 10, cy + 78, 184, 1);
      drawSparkline(hist.mpg, 8, 28, lx + 10, cy + 60, 184, 36, mpgCol, 2);
      txt('Range: 312 mi', lx + 10, cy + 103, 10, COL.CYAN, '600', 'left', true);
      txt(`Load ${curLoad}%`, lx + 194, cy + 103, 10, COL.MUTED, '600', 'right', true);
      addHit(lx, cy, 204, 124, () => { ds.graphsModal = true; });

      const hasD = veh.dtcs.length > 0;
      card(lx, cy + 132, 204, 34, 8, hasD ? '#3D161A' : '#0B2419', hasD ? COL.RED : COL.GREEN);
      txt(`OBD-II: ${veh.dtcs.length} Faults`, lx + 12, cy + 142, 13, hasD ? '#FCA5A5' : '#86EFAC', '700');
      txt(hasD ? 'Inspect' : 'Read', lx + 194, cy + 143, 11, hasD ? COL.AMBER : COL.MUTED, '600', 'right');
      addHit(lx, cy + 132, 204, 34, () => { ds.obdModal = true; });

      const mx = lx + 216, cw = 158, ch = 84;
      const drawStat = (sx, sy, lbl, val, arr, minV, maxV, col) => {
        card(sx, sy, cw, ch, 10, COL.CARD_DARK, COL.BORDER);
        txt(lbl, sx + 12, sy + 7, 11, COL.MUTED, '600');
        txt('5m', sx + cw - 10, sy + 7, 10, COL.MUTED, '600', 'right', true);
        txt(val, sx + 12, sy + 22, 23, col, '700', 'left', true);
        drawSparkline(arr, minV, maxV, sx + 10, sy + ch - 26, cw - 20, 20, col, 1.8);
        addHit(sx, sy, cw, ch, () => { ds.graphsModal = true; });
      };
      drawStat(mx, cy, 'Trans Temp', `${veh.trans}°F`, hist.trans, 155, 220, COL.GREEN);
      drawStat(mx + cw + 10, cy, 'Oil Pressure', `${veh.oilPsi} PSI`, hist.oil, 15, 65, COL.CYAN);
      drawStat(mx, cy + ch + 8, 'Coolant', `${veh.coolant}°F`, hist.coolant, 170, 230, COL.BLUE);
      drawStat(mx + cw + 10, cy + ch + 8, 'Battery', `${veh.batt.toFixed(1)}V`, hist.batt, 12.0, 15.0, COL.GREEN);

      const rx = mx + cw * 2 + 20, rw = x + w - rx - 12;
      card(rx, cy, rw, ch, 10, COL.CARD_DARK, COL.BORDER);
      txt('TPMS (PSI)', rx + rw / 2, cy + 7, 11, COL.MUTED, '600', 'center');
      card(rx + rw / 2 - 14, cy + 25, 28, 48, 6, '#1E293B', '#475569');
      txt(String(veh.tpms[0]), rx + 14, cy + 26, 15, COL.GREEN, '700', 'left', true);
      txt(String(veh.tpms[1]), rx + rw - 14, cy + 26, 15, COL.GREEN, '700', 'right', true);
      txt(String(veh.tpms[2]), rx + 14, cy + 54, 15, COL.GREEN, '700', 'left', true);
      txt(String(veh.tpms[3]), rx + rw - 14, cy + 54, 15, COL.GREEN, '700', 'right', true);

      const py = cy + ch + 8;
      card(rx, py, rw, ch, 10, COL.CARD_DARK, COL.BORDER);
      txt('Pitch & Roll', rx + rw / 2, py + 7, 11, COL.MUTED, '600', 'center');
      const hcx = rx + rw / 2, hcy = py + 44;
      const rad = veh.roll * Math.PI / 180;
      ctx.strokeStyle = COL.AMBER; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(hcx - Math.cos(rad) * 44, hcy - Math.sin(rad) * 44);
      ctx.lineTo(hcx + Math.cos(rad) * 44, hcy + Math.sin(rad) * 44);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(hcx, hcy, 3.5, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      txt(`P ${veh.pitch >= 0 ? '+' : ''}${veh.pitch}°`, rx + 12, py + 64, 11, COL.AMBER, '600', 'left', true);
      txt(`R ${veh.roll >= 0 ? '+' : ''}${veh.roll}°`, rx + rw - 12, py + 64, 11, COL.AMBER, '600', 'right', true);
    };

    const drawSeatBtn = (x, y, w, h, lbl, lvl, col, fn) => {
      card(x, y, w, h, 9, lvl > 0 ? (col === COL.CYAN ? '#0C2A3D' : '#3D161A') : COL.CARD_HI, lvl > 0 ? col : COL.BORDER);
      txt(lbl, x + w / 2, y + 14, 12, lvl > 0 ? '#FFFFFF' : COL.TEXT, '700', 'center');
      const px0 = x + (w - 40) / 2;
      for (let i = 0; i < 3; i++) {
        card(px0 + i * 15, y + h - 16, 10, 6, 3, i < lvl ? col : '#263142', null);
      }
      addHit(x, y, w, h, fn);
    };

    const drawPowerIcon = (cx, cy, col) => {
      ctx.save();
      ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy + 1, 8.5, -Math.PI * 0.25, Math.PI * 1.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 9.5); ctx.lineTo(cx, cy - 1);
      ctx.stroke();
      ctx.restore();
    };

    const drawAirflowGlyph = (x, y, mode, col) => {
      const ox = x + 3, oy = y + 8;
      ctx.save();
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(ox, oy, 2.1, 0, Math.PI * 2); ctx.fill();
      const arrow = (x1, y1, x2, y2) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - Math.cos(ang - 0.65) * 4.5, y2 - Math.sin(ang - 0.65) * 4.5);
        ctx.lineTo(x2 - Math.cos(ang + 0.65) * 4.5, y2 - Math.sin(ang + 0.65) * 4.5);
        ctx.closePath(); ctx.fill();
      };
      if (mode === 0) {
        arrow(ox + 3, oy, ox + 15, oy);
      } else if (mode === 1) {
        arrow(ox + 3, oy - 3, ox + 15, oy - 3);
        arrow(ox + 3, oy + 1, ox + 14, oy + 6);
      } else if (mode === 2) {
        arrow(ox + 3, oy - 2, ox + 14, oy + 6);
      } else {
        arrow(ox + 3, oy - 1, ox + 14, oy - 6);
        arrow(ox + 3, oy + 1, ox + 14, oy + 6);
      }
      ctx.restore();
    };

    const drawClimateCard = (x, y, w, h) => {
      const hvacOn = veh.fan > 0;
      card(x, y, w, h, 14, '#0E141F', COL.BORDER_HI);
      ctx.fillStyle = !hvacOn ? '#5B2129' : (veh.auto ? COL.GREEN : COL.CYAN);
      ctx.fillRect(x + 14, y, w - 28, 2);

      const divL = x + 208, divR = x + w - 208;
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(divL, y + 12, 1, h - 24);
      ctx.fillRect(divR, y + 12, 1, h - 24);

      const cyc3 = v => (v === 0 ? 3 : v - 1);
      const ty = y + 10;
      const tempCol = hvacOn ? COL.TEXT : '#64748B';

      /* Left Zone: Driver Temperature + Seat Comfort */
      const lx = x + 12;
      txt('DRIVER', lx + 2, ty, 11, COL.CYAN, '700');
      if (veh.sync) txt('SYNC', lx + 186, ty, 10, COL.BLUE, '700', 'right', true);
      btn(lx, ty + 18, 44, 44, '-', false, COL.BLUE, 22, () => { veh.drvTemp = Math.max(60, veh.drvTemp - 1); if (veh.sync) veh.pasTemp = veh.drvTemp; });
      txt(`${veh.drvTemp}°`, lx + 93, ty + 21, 34, tempCol, '700', 'center', true);
      addHit(lx + 46, ty + 18, 94, 44, () => { clearExpanded(); ds.climateExpanded = true; });
      btn(lx + 142, ty + 18, 44, 44, '+', false, COL.CRIMSON, 22, () => { veh.drvTemp = Math.min(85, veh.drvTemp + 1); if (veh.sync) veh.pasTemp = veh.drvTemp; });
      drawSeatBtn(lx, ty + 72, 58, 68, 'Heat', veh.drvHeat, COL.CRIMSON, () => { veh.drvHeat = cyc3(veh.drvHeat); if (veh.drvHeat) veh.drvVent = 0; });
      drawSeatBtn(lx + 64, ty + 72, 58, 68, 'Vent', veh.drvVent, COL.CYAN, () => { veh.drvVent = cyc3(veh.drvVent); if (veh.drvVent) veh.drvHeat = 0; });

      /* Heated Steering Wheel */
      const wx = lx + 128, wy = ty + 72;
      card(wx, wy, 58, 68, 9, veh.wheelHeat ? '#3D161A' : COL.CARD_HI, veh.wheelHeat ? COL.CRIMSON : COL.BORDER);
      ctx.beginPath(); ctx.arc(wx + 29, wy + 24, 9, 0, Math.PI * 2);
      ctx.strokeStyle = veh.wheelHeat ? COL.CRIMSON : COL.TEXT; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(wx + 29, wy + 24, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = veh.wheelHeat ? COL.CRIMSON : COL.TEXT; ctx.fill();
      txt('Wheel', wx + 29, wy + 40, 11, veh.wheelHeat ? '#FFFFFF' : COL.MUTED, '700', 'center');
      card(wx + 17, wy + 56, 24, 5, 2, veh.wheelHeat ? COL.CRIMSON : '#263142', null);
      addHit(wx, wy, 58, 68, () => { veh.wheelHeat = !veh.wheelHeat; });

      /* Right Zone: Passenger Temperature + Seat Comfort */
      const px = x + w - 198;
      txt('PASSENGER', px + 2, ty, 11, COL.AMBER, '700');
      if (veh.sync) txt('LINKED', px + 186, ty, 10, COL.MUTED, '700', 'right', true);
      btn(px, ty + 18, 44, 44, '-', false, COL.BLUE, 22, () => { veh.pasTemp = Math.max(60, veh.pasTemp - 1); veh.sync = false; });
      txt(`${veh.pasTemp}°`, px + 93, ty + 21, 34, tempCol, '700', 'center', true);
      addHit(px + 46, ty + 18, 94, 44, () => { clearExpanded(); ds.climateExpanded = true; });
      btn(px + 142, ty + 18, 44, 44, '+', false, COL.CRIMSON, 22, () => { veh.pasTemp = Math.min(85, veh.pasTemp + 1); veh.sync = false; });
      drawSeatBtn(px, ty + 72, 90, 68, 'Seat Heat', veh.pasHeat, COL.CRIMSON, () => { veh.pasHeat = cyc3(veh.pasHeat); if (veh.pasHeat) veh.pasVent = 0; });
      drawSeatBtn(px + 96, ty + 72, 90, 68, 'Seat Vent', veh.pasVent, COL.CYAN, () => { veh.pasVent = cyc3(veh.pasVent); if (veh.pasVent) veh.pasHeat = 0; });

      /* Center Zone: Clean Air System Command */
      const cx = divL + 10, cw = divR - divL - 20;
      const vnames = ['Face', 'Bi-Lvl', 'Floor', 'Flr+Def'];
      txt('AIR SYSTEM  •  FULL', cx + 2, ty, 11, hvacOn ? COL.MUTED : COL.RED, '700');
      if (!hvacOn) {
        txt('OFF  •  TAP PWR', cx + cw - 2, ty, 11, COL.RED, '700', 'right', true);
      } else if (veh.auto) {
        txt(`AUTO  •  SPEED ${veh.fan}/7`, cx + cw - 2, ty, 11, COL.GREEN, '700', 'right', true);
      } else {
        txt(`SPEED ${veh.fan}/7  •  ${vnames[veh.ventMode]}`, cx + cw - 2, ty, 11, COL.CYAN, '700', 'right', true);
      }
      addHit(cx, ty - 4, cw, 20, () => { clearExpanded(); ds.climateExpanded = true; });

      /* Row 1: Inline Power + [-] + Direct-Tap 7-Speed Blower Track + [+] */
      const by = ty + 18, bh = 44;
      card(cx, by, 48, bh, 9, hvacOn ? '#0B2419' : '#3D161A', hvacOn ? COL.GREEN : COL.RED);
      drawPowerIcon(cx + 24, by + 22, hvacOn ? COL.GREEN : '#FCA5A5');
      addHit(cx, by, 48, bh, () => {
        if (veh.fan > 0) { veh.lastFan = veh.fan; veh.fan = 0; veh.auto = false; }
        else { veh.fan = Math.max(1, veh.lastFan || 4); }
      });

      btn(cx + 54, by, 38, bh, '-', false, COL.CYAN, 22, () => {
        veh.fan = Math.max(0, veh.fan - 1);
        if (veh.fan > 0) veh.lastFan = veh.fan;
        veh.auto = false;
      });

      const tx0 = cx + 98, tw0 = cw - 142;
      card(tx0, by, tw0, bh, 9, COL.CARD_DARK, hvacOn ? '#263548' : '#1E293B');
      const barGap = 4, barW = Math.floor((tw0 - 10 - 6 * barGap) / 7);
      const bx0 = tx0 + Math.floor((tw0 - (7 * barW + 6 * barGap)) / 2);
      const fanCol = veh.auto ? COL.GREEN : COL.CYAN;
      for (let i = 0; i < 7; i++) {
        const segH = 10 + i * 4;
        const sx = bx0 + i * (barW + barGap);
        const lit = i < veh.fan;
        card(sx, by + bh - 5 - segH, barW, segH, 3, lit ? fanCol : '#1E293B', null);
        addHit(sx - 2, by, barW + barGap, bh, () => {
          veh.fan = i + 1; veh.lastFan = i + 1; veh.auto = false;
        });
      }

      btn(cx + cw - 38, by, 38, bh, '+', false, COL.CYAN, 22, () => {
        veh.fan = Math.min(7, veh.fan + 1);
        veh.lastFan = veh.fan;
        veh.auto = false;
      });

      /* Row 2: Direct 4-Way Visual Airflow Zone Selector */
      const ay = ty + 70, ah = 34, aw = Math.floor((cw - 12) / 4);
      for (let m = 0; m < 4; m++) {
        const ax = cx + m * (aw + 4);
        const sel = hvacOn && veh.ventMode === m;
        card(ax, ay, aw, ah, 8, sel ? '#0C2A3D' : COL.CARD_DARK, sel ? COL.CYAN : COL.BORDER);
        drawAirflowGlyph(ax + 6, ay + 9, m, sel ? COL.CYAN : (hvacOn ? '#94A3B8' : '#475569'));
        txt(vnames[m], ax + 27, ay + 11, 11, sel ? '#FFFFFF' : (hvacOn ? COL.TEXT : '#64748B'), '700');
        addHit(ax, ay, aw, ah, () => {
          veh.ventMode = m;
          if (veh.fan === 0) veh.fan = Math.max(1, veh.lastFan || 4);
          veh.auto = false;
        });
      }

      /* Row 3: Unified Single-Row Mode Toggles */
      const my = ty + 110, mh = 30, mw = Math.floor((cw - 20) / 6);
      const remPx = cw - (mw * 6 + 20);
      const mods = [
        ['Auto', hvacOn && veh.auto, COL.GREEN, () => {
          if (!hvacOn) { veh.fan = Math.max(1, veh.lastFan || 4); veh.auto = true; }
          else { veh.auto = !veh.auto; }
        }],
        ['A/C', hvacOn && veh.ac, COL.CYAN, () => { veh.ac = !veh.ac; }],
        ['Sync', veh.sync, COL.BLUE, () => { veh.sync = !veh.sync; if (veh.sync) veh.pasTemp = veh.drvTemp; }],
        ['Recirc', hvacOn && veh.recirc, COL.BLUE, () => { veh.recirc = !veh.recirc; }],
        ['Fr Def', veh.defF, COL.AMBER, () => {
          veh.defF = !veh.defF;
          if (veh.defF && veh.fan === 0) veh.fan = Math.max(4, veh.lastFan || 5);
        }],
        ['Rr Def', veh.defR, COL.AMBER, () => { veh.defR = !veh.defR; }],
      ];
      let curMx = cx;
      mods.forEach(([lbl, on, col, fn], i) => {
        const bw = mw + (i < remPx ? 1 : 0);
        btn(curMx, my, bw, mh, lbl, on, col, 11, fn);
        curMx += bw + 4;
      });
    };

    /* ---------- Full-Screen Studio Views (Telemetry, Media Visualizer, Climate) ---------- */
    const drawTelemFull = (x, y, w, h) => {
      card(x, y, w, h, 14, COL.CARD, COL.CYAN, 1.5);
      ctx.fillStyle = COL.CYAN; ctx.fillRect(x + 14, y, w - 28, 2);
      txt('2019 Ram 1500 Telemetry Studio', x + 16, y + 12, 20, COL.TEXT, '700');
      txt(`4WD ${veh.drivetrain}  •  5-MIN LIVE`, x + 354, y + 16, 12, COL.CYAN, '700', 'left', true);
      btn(x + w - 246, y + 8, 92, 30, '5m Graphs', false, COL.CYAN,  12, () => { ds.graphsModal = true; });
      btn(x + w - 148, y + 8, 84, 30, 'OBD-II',    false, COL.GREEN, 12, () => { ds.obdModal = true; });
      btn(x + w - 58,  y + 8, 46, 30, 'Min',       true,  COL.BLUE,  12, () => { ds.telemExpanded = false; });

      const p = 12, innerW = w - p * 2, rx = x + p;
      const r1y = y + 48, r1h = 246;
      const instMpg = calcInstMpg(tSec), avgMpg = histAvg(hist.mpg);
      const gph = instMpg > 1 ? (veh.speed / instMpg) : 0.75;
      const curLoad = Math.round(34 + 8 * Math.sin(tSec * 0.45));
      const ecoMds = instMpg >= avgMpg && curLoad < 42 && !veh.towHaul;
      const mpgCol = ecoMds ? COL.GREEN : (instMpg < 13 ? COL.AMBER : COL.CYAN);

      card(rx, r1y, innerW, r1h, 12, COL.CARD_DARK, ecoMds ? COL.GREEN : COL.BORDER_HI);
      txt('Fuel Economy & HEMI MDS Eco Intelligence', rx + 16, r1y + 12, 15, COL.TEXT, '700');
      card(rx + innerW - 134, r1y + 9, 120, 24, 6, ecoMds ? '#0B2419' : '#1E293B', ecoMds ? COL.GREEN : COL.BORDER);
      txt(ecoMds ? 'MDS: ECO 4-CYL' : 'MDS: HEMI V8', rx + innerW - 74, r1y + 15, 11, ecoMds ? COL.GREEN : COL.AMBER, '700', 'center', true);

      txt(instMpg.toFixed(1), rx + 16, r1y + 44, 48, mpgCol, '700', 'left', true);
      txt('MPG', rx + 148, r1y + 66, 16, COL.MUTED, '700');
      txt(`5m Avg:  ${avgMpg.toFixed(1)} MPG`, rx + 16, r1y + 108, 14, COL.TEXT, '600', 'left', true);
      txt(`Burn:    ${gph.toFixed(1)} gal/hr`, rx + 16, r1y + 132, 14, COL.CYAN, '600', 'left', true);
      txt('Range:   312 mi', rx + 16, r1y + 156, 14, COL.GREEN, '600', 'left', true);
      txt(`Load:    ${curLoad}%`, rx + 16, r1y + 180, 14, COL.AMBER, '600', 'left', true);
      txt('4-Cyl Eco Duty (5m): 64%', rx + 16, r1y + 206, 11, COL.MUTED, '600', 'left', true);

      const gx = rx + 226, gy = r1y + 42, gw = innerW - 242, gh = r1h - 56;
      card(gx, gy, gw, gh, 10, '#070B11', '#1E293B');
      ctx.fillStyle = '#131D2B';
      for (let g = 1; g < 4; g++) ctx.fillRect(gx + 6, gy + (gh * g) / 4, gw - 12, 1);
      txt('MPG (8..28)', gx + 10, gy + 8, 11, mpgCol, '700', 'left', true);
      txt('Engine Load (0..100%)', gx + gw - 10, gy + 8, 11, COL.AMBER, '700', 'right', true);
      drawSparkline(hist.load, 0, 100, gx + 8, gy + 26, gw - 16, gh - 46, COL.AMBER, 2);
      drawSparkline(hist.mpg, 8, 28, gx + 8, gy + 26, gw - 16, gh - 46, mpgCol, 3);
      txt('-5:00', gx + 10, gy + gh - 18, 10, COL.MUTED, '600', 'left', true);
      txt('-2:30', gx + gw / 2, gy + gh - 18, 10, COL.MUTED, '600', 'center', true);
      txt('LIVE', gx + gw - 10, gy + gh - 18, 10, COL.MUTED, '600', 'right', true);

      const r2y = r1y + r1h + 12, r2h = 256, halfW = Math.floor((innerW - p) / 2), r2x = rx + halfW + p;
      card(rx, r2y, halfW, r2h, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('Thermal Triangle (5-Min)', rx + 14, r2y + 12, 14, COL.TEXT, '700');
      txt('210° Warn', rx + halfW - 14, r2y + 13, 11, COL.RED, '700', 'right', true);
      txt(`Trn ${veh.trans}°`, rx + 14, r2y + 38, 18, COL.GREEN, '700', 'left', true);
      txt(`Clt ${veh.coolant}°`, rx + 134, r2y + 38, 18, COL.BLUE, '700', 'left', true);
      txt('Oil 203°', rx + 252, r2y + 38, 18, COL.AMBER, '700', 'left', true);
      const tgx = rx + 14, tgy = r2y + 70, tgw = halfW - 28, tgh = r2h - 84;
      card(tgx, tgy, tgw, tgh, 9, '#070B11', '#1E293B');
      ctx.fillStyle = '#7F1D1D'; ctx.fillRect(tgx + 6, tgy + tgh - ((210 - 155) / 75) * tgh, tgw - 12, 1);
      drawSparkline(hist.trans, 155, 230, tgx + 6, tgy + 8, tgw - 12, tgh - 16, COL.GREEN, 2.2);
      drawSparkline(hist.coolant, 155, 230, tgx + 6, tgy + 8, tgw - 12, tgh - 16, COL.BLUE, 2.2);

      card(r2x, r2y, halfW, r2h, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('Oil Pressure & Charging', r2x + 14, r2y + 12, 14, COL.TEXT, '700');
      txt(`${veh.oilPsi} PSI`, r2x + 14, r2y + 38, 22, COL.CYAN, '700', 'left', true);
      txt(`${veh.batt.toFixed(1)} V`, r2x + halfW - 14, r2y + 38, 22, COL.GREEN, '700', 'right', true);
      const ogx = r2x + 14, ogy = r2y + 70, ogw = halfW - 28, ogh = r2h - 84;
      card(ogx, ogy, ogw, ogh, 9, '#070B11', '#1E293B');
      drawSparkline(hist.oil, 15, 65, ogx + 6, ogy + 8, ogw - 12, ogh - 16, COL.CYAN, 2.2);
      drawSparkline(hist.batt, 12, 15, ogx + 6, ogy + 8, ogw - 12, ogh - 16, COL.GREEN, 2.2);

      const r3y = r2y + r2h + 12, r3h = 230;
      card(rx, r3y, halfW, r3h, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('4-Corner TPMS & Tire Watch', rx + 14, r3y + 12, 14, COL.TEXT, '700');
      txt('ALL NOMINAL', rx + halfW - 14, r3y + 13, 11, COL.GREEN, '700', 'right', true);
      const tcx = rx + halfW / 2, tcy = r3y + 124;
      card(tcx - 34, tcy - 72, 68, 144, 14, '#131E2E', COL.BORDER_HI);
      txt('RAM', tcx, tcy - 8, 12, COL.MUTED, '700', 'center');
      [[-46, -60], [34, -60], [-46, 30], [34, 30]].forEach(([dx, dy]) => card(tcx + dx, tcy + dy, 12, 30, 4, COL.GREEN, COL.TEXT));
      txt(String(veh.tpms[0]), rx + 22, r3y + 62, 24, COL.GREEN, '700', 'left', true);
      txt('FL PSI • 82°F', rx + 22, r3y + 90, 10, COL.MUTED, '600', 'left', true);
      txt(String(veh.tpms[1]), rx + halfW - 22, r3y + 62, 24, COL.GREEN, '700', 'right', true);
      txt('FR PSI • 83°F', rx + halfW - 22, r3y + 90, 10, COL.MUTED, '600', 'right', true);
      txt(String(veh.tpms[2]), rx + 22, r3y + 150, 24, COL.GREEN, '700', 'left', true);
      txt('RL PSI • 80°F', rx + 22, r3y + 178, 10, COL.MUTED, '600', 'left', true);
      txt(String(veh.tpms[3]), rx + halfW - 22, r3y + 150, 24, COL.GREEN, '700', 'right', true);
      txt('RR PSI • 81°F', rx + halfW - 22, r3y + 178, 10, COL.MUTED, '600', 'right', true);

      card(r2x, r3y, halfW, r3h, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('Chassis IMU & Steering', r2x + 14, r3y + 12, 14, COL.TEXT, '700');
      txt(`STEER ${veh.steer >= 0 ? '+' : ''}${veh.steer}°`, r2x + halfW - 14, r3y + 13, 11, COL.CYAN, '700', 'right', true);
      const hcx = r2x + halfW / 2, hcy = r3y + 114, rad = veh.roll * Math.PI / 180;
      ctx.beginPath(); ctx.arc(hcx, hcy, 62, 0, Math.PI * 2); ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.strokeStyle = COL.AMBER; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hcx - Math.cos(rad) * 56, hcy - Math.sin(rad) * 56 + veh.pitch);
      ctx.lineTo(hcx + Math.cos(rad) * 56, hcy + Math.sin(rad) * 56 + veh.pitch); ctx.stroke();
      ctx.beginPath(); ctx.arc(hcx, hcy, 5, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      txt(`PITCH ${veh.pitch >= 0 ? '+' : ''}${veh.pitch}°`, r2x + 16, r3y + r3h - 32, 14, COL.AMBER, '700', 'left', true);
      txt(`ROLL ${veh.roll >= 0 ? '+' : ''}${veh.roll}°`, r2x + halfW - 16, r3y + r3h - 32, 14, COL.AMBER, '700', 'right', true);

      const r4y = r3y + r3h + 12, r4h = (y + h - 12) - r4y;
      if (r4h >= 120) {
        const hasD = veh.dtcs.length > 0;
        card(rx, r4y, innerW, r4h, 12, COL.CARD_DARK, hasD ? COL.RED : COL.GREEN);
        txt('Live OBD-II Engine PIDs (Read-Only • No SGW Bypass)', rx + 14, r4y + 12, 14, COL.TEXT, '700');
        txt(hasD ? `${veh.dtcs.length} FAULT CODES` : '0 ACTIVE FAULTS', rx + innerW - 14, r4y + 13, 12, hasD ? COL.RED : COL.GREEN, '700', 'right', true);
        const pids = [
          ['STFT Bank 1', `${(1.6 + 0.4 * Math.sin(tSec)).toFixed(1)}%`, COL.CYAN],
          ['LTFT Bank 1', '-2.3%', COL.CYAN],
          ['Timing Adv', `${(14.5 + 1.2 * Math.cos(tSec * 0.6)).toFixed(1)}°`, COL.GREEN],
          ['Intake Air', '84°F', COL.AMBER],
          ['Air/Fuel', '14.7', COL.GREEN],
          ['Knock Ret', '0.0°', COL.GREEN],
        ];
        const pw = Math.floor((innerW - 28 - 40) / 6);
        pids.forEach(([k, val, c], i) => {
          const px2 = rx + 14 + i * (pw + 8);
          card(px2, r4y + 42, pw, r4h - 56, 9, '#09101A', COL.BORDER);
          txt(k, px2 + pw / 2, r4y + 52, 11, COL.MUTED, '600', 'center');
          txt(val, px2 + pw / 2, r4y + 76, 20, c, '700', 'center', true);
        });
        addHit(rx, r4y, innerW, r4h, () => { ds.obdModal = true; });
      }
    };

    const drawITunesViz = (vx, vy, vw, vh, mode, acc, sub) => {
      ctx.save();
      card(vx, vy, vw, vh, 14, '#05070C', acc, 1.5);
      ctx.beginPath(); ctx.roundRect(vx + 2, vy + 2, vw - 4, vh - 4, 12); ctx.clip();

      const spd = ds.mediaPlaying ? 1.0 : 0.12;
      const t = tSec * spd;
      const beat = ds.mediaPlaying ? (0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(tSec * 6.8), 2)) : 0.2;
      const cx = vx + vw / 2, cy = vy + vh / 2;

      const radG = ctx.createRadialGradient(cx, cy, 12, cx, cy, vh * 0.65);
      radG.addColorStop(0, `${acc}33`); radG.addColorStop(0.55, `${sub}18`); radG.addColorStop(1, '#05070C00');
      ctx.fillStyle = radG; ctx.fillRect(vx, vy, vw, vh);

      if (mode === 0) {
        const rcols = [sub, acc, COL.CYAN, '#A855F7', '#F8FAFC'];
        for (let r = 0; r < 5; r++) {
          ctx.beginPath();
          ctx.strokeStyle = rcols[r];
          ctx.lineWidth = r === 4 ? 1.8 : (r === 1 ? 3.5 : 2.5);
          ctx.shadowColor = rcols[r]; ctx.shadowBlur = r === 4 ? 10 : 14;
          for (let sx = vx + 8; sx <= vx + vw - 8; sx += 6) {
            const u = (sx - vx) / vw;
            const env = Math.sin(u * Math.PI);
            const w1 = Math.sin(u * (5.5 + r * 1.3) + t * (2.6 + r * 0.45));
            const w2 = Math.cos(u * (9.2 - r * 0.8) - t * (1.9 + r * 0.35));
            const sy = cy + (w1 * 0.65 + w2 * 0.35) * (vh * 0.34) * env * (0.55 + 0.45 * beat) * (1 - r * 0.1);
            if (sx === vx + 8) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
        ctx.shadowBlur = 16;
        ctx.strokeStyle = acc; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, cy, 44 + beat * 46, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = COL.CYAN; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx, cy, (44 + beat * 46) * 0.65, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;

        for (let p = 0; p < 28; p++) {
          const ang = t * (0.7 + (p % 5) * 0.18) + p * 0.618 * Math.PI * 2;
          const rad = (48 + (p * 13 % 165)) * (0.85 + 0.25 * beat);
          const px2 = cx + Math.cos(ang) * rad * 1.45, py2 = cy + Math.sin(ang) * rad * 0.82;
          ctx.beginPath(); ctx.arc(px2, py2, p % 4 === 0 ? 3.8 : 2, 0, Math.PI * 2);
          ctx.fillStyle = p % 3 === 0 ? '#FFFFFF' : (p % 3 === 1 ? COL.CYAN : acc);
          ctx.fill();
        }
        const nbars = 32, bw = (vw - 48) / nbars;
        for (let i = 0; i < nbars; i++) {
          const f = Math.abs(Math.sin(t * 4.2 + i * 0.42)) * Math.abs(Math.cos(t * 2.1 - i * 0.19));
          const bh = 6 + f * 62 * beat;
          card(vx + 24 + i * bw, vy + vh - 10 - bh, bw - 4, bh, 2, (i & 1) ? COL.CYAN : acc, null);
        }
      } else if (mode === 1) {
        const nbars = 32, bw = (vw - 40) / nbars;
        for (let i = 0; i < nbars; i++) {
          const dc = Math.abs(i - 15.5) / 15.5;
          const wave = 0.25 + 0.75 * Math.abs(Math.sin(t * 5.2 + i * 0.48)) * (1.15 - 0.55 * dc);
          const bh = Math.max(6, wave * (vh / 2 - 26) * (0.65 + 0.35 * beat));
          const bx = vx + 20 + i * bw;
          const colU = i < 10 ? acc : (i < 22 ? COL.CYAN : sub);
          card(bx, cy - bh, bw - 4, bh, 3, colU, null);
          card(bx, cy + 2, bw - 4, bh * 0.65, 3, `${colU}44`, null);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(bx, cy - bh - 9 - Math.abs(Math.sin(t * 2.2 + i)) * 9, bw - 4, 3);
        }
      } else if (mode === 2) {
        const pts = [];
        for (let i = 0; i < 28; i++) {
          const ph = t * 1.45 + i * 0.23;
          pts.push([
            cx + Math.sin(ph * 2 + 0.5) * Math.cos(ph * 0.7) * vw * 0.39,
            cy + Math.sin(ph * 3) * Math.cos(ph * 0.5) * vh * 0.37,
          ]);
        }
        ctx.lineWidth = 2;
        for (let i = 0; i < pts.length - 1; i++) {
          ctx.strokeStyle = (i & 1) ? COL.CYAN : acc;
          ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
        }
        pts.forEach(([ox, oy], i) => {
          const r = 4 + (0.5 + 0.5 * Math.sin(t * 4 + i)) * 8 * beat;
          ctx.beginPath(); ctx.arc(ox, oy, r, 0, Math.PI * 2);
          ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? acc : COL.CYAN); ctx.fill();
        });
        ctx.strokeStyle = sub; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx, cy, 32 + beat * 38, 0, Math.PI * 2); ctx.stroke();
      } else {
        const vr = vh / 2 - 34;
        ctx.beginPath(); ctx.arc(cx, cy, vr, 0, Math.PI * 2); ctx.fillStyle = '#0B0F17'; ctx.fill();
        for (let g = 1; g <= 5; g++) {
          ctx.beginPath(); ctx.arc(cx, cy, vr - g * 18, 0, Math.PI * 2); ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1.2; ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, vr, 0, Math.PI * 2); ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fillStyle = acc; ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fillStyle = '#05070C'; ctx.fill();
        for (let k = 0; k < 2; k++) {
          const a = t * 1.9 + k * Math.PI;
          ctx.strokeStyle = COL.CYAN; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
          ctx.lineTo(cx + Math.cos(a) * (vr - 12), cy + Math.sin(a) * (vr - 12)); ctx.stroke();
        }
        for (let ch = 0; ch < 2; ch++) {
          const baseY = ch === 0 ? vy + 54 : vy + vh - 54;
          ctx.beginPath(); ctx.strokeStyle = ch ? COL.CYAN : acc; ctx.lineWidth = 2.2;
          for (let sx = vx + 16; sx <= vx + vw - 16; sx += 6) {
            const u = (sx - vx) / vw;
            const sy = baseY + Math.sin(u * 22 + t * (ch ? -8 : 7.5)) * Math.sin(u * Math.PI) * 30 * beat;
            if (sx === vx + 16) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawMediaFull = (x, y, w, h) => {
      const tr = TRACKS[ds.mediaIdx & 3];
      const vnames = ['Nebula', 'Spectrum', 'Orbs', 'Wave'];
      card(x, y, w, h, 14, COL.CARD, tr.col, 1.5);
      ctx.fillStyle = tr.col; ctx.fillRect(x + 14, y, w - 28, 2);

      txt('Media Studio', x + 16, y + 12, 19, COL.TEXT, '700');
      vnames.forEach((vn, i) => {
        btn(x + 170 + i * 82, y + 9, 76, 28, vn, ds.mediaVizMode === i, tr.col, 11, () => { ds.mediaVizMode = i; });
      });
      btn(x + w - 150, y + 9, 86, 28, 'Auto-EQ', false, COL.CYAN, 12, () => { ds.editModal = true; ds.editTab = 1; });
      btn(x + w - 58,  y + 9, 46, 28, 'Min',     true,  COL.BLUE, 12, () => { ds.mediaExpanded = false; });

      const p = 14, vizY = y + 48, vizH = Math.max(280, h - 430);
      drawITunesViz(x + p, vizY, w - p * 2, vizH, ds.mediaVizMode, tr.col, tr.sub);
      addHit(x + p, vizY, w - p * 2, vizH, () => { ds.mediaVizMode = (ds.mediaVizMode + 1) & 3; });
      card(x + p + 12, vizY + 12, 254, 24, 7, 'rgba(10,14,23,0.88)', COL.BORDER_HI);
      txt(`VISUALIZER: ${vnames[ds.mediaVizMode]} • TAP CYCLE`, x + p + 22, vizY + 18, 11, tr.col, '700', 'left', true);

      const npy = vizY + vizH + 14;
      card(x + p, npy, w - p * 2, 168, 12, COL.CARD_DARK, COL.BORDER_HI);
      const ax = x + p + 14, ay = npy + 14, asz = 140;
      card(ax, ay, asz, asz, 12, tr.bg, tr.col, 1.6);
      ctx.beginPath(); ctx.arc(ax + 70, ay + 64, 44, 0, Math.PI * 2); ctx.fillStyle = tr.col; ctx.fill();
      ctx.beginPath(); ctx.arc(ax + 70, ay + 64, 22, 0, Math.PI * 2); ctx.fillStyle = tr.bg; ctx.fill();
      ctx.beginPath(); ctx.arc(ax + 70, ay + 64, 44, 0, Math.PI * 2); ctx.strokeStyle = '#FFFFFFCC'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = tr.sub; ctx.fillRect(ax + 14, ay + 90, 112, 5);
      ctx.fillStyle = tr.col; ctx.fillRect(ax + 24, ay + 104, 92, 3);

      const tx = x + p + 172;
      btn(tx, npy + 16, 108, 28, tr.src, true, tr.col, 12, () => { ds.mediaIdx = (ds.mediaIdx + 1) % TRACKS.length; });
      txt('TI C66x DSP • 10-BAND EQ ACTIVE', x + w - p - 18, npy + 21, 12, COL.GREEN, '700', 'right', true);
      txt(tr.t, tx, npy + 54, 28, COL.TEXT, '700');
      txt(tr.a, tx, npy + 92, 14, COL.MUTED, '500');
      const prog = (tSec * (ds.mediaPlaying ? 0.025 : 0) + 0.32) % 1;
      const secCur = Math.floor(prog * 243);
      bar(tx, npy + 124, w - p * 2 - 190, 9, prog, tr.col, '#1E293B');
      txt(`${Math.floor(secCur / 60)}:${String(secCur % 60).padStart(2, '0')}`, tx, npy + 139, 12, COL.MUTED, '600', 'left', true);
      txt('4:03', x + w - p - 18, npy + 139, 12, COL.MUTED, '600', 'right', true);

      const tby = npy + 182, tbw = Math.floor((w - p * 2 - 20) / 3);
      btn(x + p, tby, tbw, 68, '◀◀', false, COL.BORDER_HI, 22, () => { ds.mediaIdx = (ds.mediaIdx + 3) % 4; });
      btn(x + p + tbw + 10, tby, tbw, 68, ds.mediaPlaying ? '❚❚' : '▶', ds.mediaPlaying, COL.GREEN, 24, () => { ds.mediaPlaying = !ds.mediaPlaying; });
      btn(x + p + (tbw + 10) * 2, tby, tbw, 68, '▶▶', false, COL.BORDER_HI, 22, () => { ds.mediaIdx = (ds.mediaIdx + 1) % 4; });

      const vy = tby + 84;
      card(x + p, vy, w - p * 2, 86, 12, COL.CARD_DARK, COL.BORDER);
      txt(ds.mediaMuted ? 'MASTER VOLUME (MUTED)' : 'MASTER VOLUME', x + p + 16, vy + 10, 13, ds.mediaMuted ? COL.RED : COL.MUTED, '700');
      txt(ds.mediaMuted ? 'MUTE' : `${ds.mediaVol} / 38`, x + w - p - 16, vy + 8, 18, ds.mediaMuted ? COL.RED : COL.TEXT, '700', 'right', true);
      bar(x + p + 16, vy + 32, w - p * 2 - 32, 8, ds.mediaMuted ? 0 : (ds.mediaVol / 38), ds.mediaMuted ? COL.MUTED : COL.CRIMSON, '#1E293B');
      const vbw = Math.floor((w - p * 2 - 48) / 3);
      btn(x + p + 16, vy + 46, vbw, 32, ds.mediaMuted ? 'Unmute' : 'Mute', ds.mediaMuted, COL.RED, 14, () => { ds.mediaMuted = !ds.mediaMuted; });
      btn(x + p + 24 + vbw, vy + 46, vbw, 32, '-', false, COL.CRIMSON, 22, () => { ds.mediaMuted = false; ds.mediaVol = Math.max(0, ds.mediaVol - 1); });
      btn(x + p + 32 + vbw * 2, vy + 46, vbw, 32, '+', false, COL.CRIMSON, 22, () => { ds.mediaMuted = false; ds.mediaVol = Math.min(38, ds.mediaVol + 1); });
    };

    const tempColor = tf => (tf <= 68 ? COL.CYAN : (tf <= 72 ? '#60A5FA' : (tf <= 76 ? COL.AMBER : COL.CRIMSON)));
    const drawClimateFull = (x, y, w, h) => {
      const hvacOn = veh.fan > 0;
      const topAcc = !hvacOn ? '#5B2129' : (veh.auto ? COL.GREEN : COL.CYAN);
      card(x, y, w, h, 14, '#0E141F', topAcc, 1.5);
      ctx.fillStyle = topAcc; ctx.fillRect(x + 14, y, w - 28, 2);

      txt('Cabin Climate & Comfort Studio', x + 16, y + 12, 20, COL.TEXT, '700');
      btn(x + w - 252, y + 8, 86, 30, 'Max A/C', veh.ac && veh.fan === 7 && veh.drvTemp === 60, COL.CYAN, 12, () => {
        veh.drvTemp = veh.pasTemp = 60; veh.fan = veh.lastFan = 7; veh.ac = true; veh.recirc = true; veh.ventMode = 0; veh.auto = false;
      });
      btn(x + w - 160, y + 8, 94, 30, 'Max Def', veh.defF && veh.fan === 7, COL.AMBER, 12, () => {
        veh.fan = veh.lastFan = 7; veh.defF = true; veh.ventMode = 3; veh.recirc = false; veh.auto = false;
      });
      btn(x + w - 60, y + 8, 48, 30, 'Min', true, COL.BLUE, 12, () => { ds.climateExpanded = false; });

      const p = 14, innerW = w - p * 2, rx = x + p, cyc3 = v => (v === 0 ? 3 : v - 1);
      const cabY = y + 48, cabH = 556;
      card(rx, cabY, innerW, cabH, 14, '#080D15', COL.BORDER_HI);

      const ccx = rx + innerW / 2, bodyW = 348, bodyH = 486, bx0 = ccx - bodyW / 2, by0 = cabY + 34;
      card(bx0 - 24, by0 + 70, 22, 42, 6, '#162030', COL.BORDER_HI);
      card(bx0 + bodyW + 2, by0 + 70, 22, 42, 6, '#162030', COL.BORDER_HI);
      card(bx0, by0, bodyW, bodyH, 38, '#101826', COL.BORDER_HI, 1.5);
      card(bx0 + 24, by0 + 18, bodyW - 48, 56, 16, '#0B192B', veh.defF ? COL.AMBER : '#263548');
      txt(veh.defF ? 'FRONT DEFROST ACTIVE' : 'WINDSHIELD', ccx, by0 + 38, 11, veh.defF ? COL.AMBER : COL.MUTED, '700', 'center', true);
      card(bx0 + 20, by0 + 84, bodyW - 40, 32, 8, '#182334', COL.BORDER);
      card(ccx - 24, by0 + 88, 48, 24, 5, '#0D1B2A', COL.CYAN);
      txt('12"', ccx, by0 + 95, 10, COL.CYAN, '700', 'center', true);

      const swx = bx0 + 86, swy = by0 + 132;
      ctx.beginPath(); ctx.arc(swx, swy, 20, 0, Math.PI * 2); ctx.strokeStyle = veh.wheelHeat ? COL.CRIMSON : '#64748B'; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.arc(swx, swy, 5, 0, Math.PI * 2); ctx.fillStyle = veh.wheelHeat ? COL.CRIMSON : '#64748B'; ctx.fill();
      addHit(swx - 24, swy - 24, 48, 48, () => { veh.wheelHeat = !veh.wheelHeat; });

      const dSx = bx0 + 34, pSx = bx0 + bodyW - 134, fSy = by0 + 164;
      const dBg = veh.drvHeat ? '#3D161A' : (veh.drvVent ? '#0C2A3D' : '#1A2435');
      const dBd = veh.drvHeat ? COL.CRIMSON : (veh.drvVent ? COL.CYAN : COL.BORDER_HI);
      card(dSx, fSy, 100, 118, 16, dBg, dBd, 1.5);
      txt('DRIVER', dSx + 50, fSy + 28, 12, COL.TEXT, '700', 'center');
      txt(veh.drvHeat ? `HEAT ${veh.drvHeat}/3` : (veh.drvVent ? `VENT ${veh.drvVent}/3` : 'SEAT'), dSx + 50, fSy + 52, 12, dBd, '700', 'center', true);
      addHit(dSx, fSy, 100, 118, () => { if (veh.drvVent) veh.drvVent = cyc3(veh.drvVent); else veh.drvHeat = cyc3(veh.drvHeat); });

      const pBg = veh.pasHeat ? '#3D161A' : (veh.pasVent ? '#0C2A3D' : '#1A2435');
      const pBd = veh.pasHeat ? COL.CRIMSON : (veh.pasVent ? COL.CYAN : COL.BORDER_HI);
      card(pSx, fSy, 100, 118, 16, pBg, pBd, 1.5);
      txt('PASS', pSx + 50, fSy + 28, 12, COL.TEXT, '700', 'center');
      txt(veh.pasHeat ? `HEAT ${veh.pasHeat}/3` : (veh.pasVent ? `VENT ${veh.pasVent}/3` : 'SEAT'), pSx + 50, fSy + 52, 12, pBd, '700', 'center', true);
      addHit(pSx, fSy, 100, 118, () => { if (veh.pasVent) veh.pasVent = cyc3(veh.pasVent); else veh.pasHeat = cyc3(veh.pasHeat); });

      card(ccx - 24, fSy + 6, 48, 110, 10, '#131C2B', COL.BORDER);
      card(bx0 + 30, by0 + 302, bodyW - 60, 74, 14, '#162030', COL.BORDER);
      txt('CREW CAB REAR ZONE', ccx, by0 + 324, 12, COL.MUTED, '700', 'center');
      txt(hvacOn ? 'REAR CONSOLE VENTS ACTIVE' : 'REAR VENTS OFF', ccx, by0 + 346, 11, hvacOn ? COL.CYAN : COL.MUTED, '700', 'center', true);
      card(bx0 + 44, by0 + 388, bodyW - 88, 18, 6, '#0B192B', veh.defR ? COL.AMBER : '#263548');
      if (veh.defR) txt('REAR DEFROST ON', ccx, by0 + 392, 10, COL.AMBER, '700', 'center', true);

      if (hvacOn) {
        const flowSpd = 2.5 + veh.fan * 1.1;
        const dCol = tempColor(veh.drvTemp), pCol = tempColor(veh.pasTemp), vm = veh.ventMode & 3;
        if (vm === 0 || vm === 1) {
          for (const [sx, col] of [[dSx + 50, dCol], [pSx + 50, pCol]]) {
            for (const lane of [-18, 18]) {
              ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
              for (let k = 0; k <= 12; k++) {
                const ny = by0 + 116 + k * 14;
                const nx = sx + lane + Math.sin(k * 0.7 - tSec * flowSpd) * 7;
                if (k === 0) ctx.moveTo(nx, ny); else ctx.lineTo(nx, ny);
              }
              ctx.stroke();
            }
          }
        }
        if (vm === 1 || vm === 2 || vm === 3) {
          for (const [sx, col] of [[dSx + 50, dCol], [pSx + 50, pCol]]) {
            for (let k = 0; k < 4; k++) {
              const ph = (tSec * flowSpd * 0.35 + k * 0.25) % 1;
              ctx.beginPath(); ctx.arc(sx - 16 + k * 11, by0 + 122 + ph * 48, 4, 0, Math.PI * 2);
              ctx.fillStyle = col; ctx.fill();
            }
          }
        }
        if (vm === 3 || veh.defF) {
          const defc = veh.defF ? COL.AMBER : dCol;
          for (let k = 0; k < 5; k++) {
            const wx = bx0 + 62 + k * 55;
            ctx.beginPath(); ctx.strokeStyle = defc; ctx.lineWidth = 3;
            for (let s = 0; s <= 5; s++) {
              const ny = by0 + 82 - s * 11, nx = wx + Math.sin(s * 0.9 - tSec * flowSpd) * 6;
              if (s === 0) ctx.moveTo(nx, ny); else ctx.lineTo(nx, ny);
            }
            ctx.stroke();
          }
        }
      } else {
        card(ccx - 120, cabY + cabH / 2 - 22, 240, 44, 10, '#3D161A', COL.RED, 1.5);
        txt('AIR SYSTEM OFF', ccx, cabY + cabH / 2 - 8, 16, '#FCA5A5', '700', 'center');
      }

      txt('DRIVER ZONE', rx + 18, cabY + 22, 12, COL.CYAN, '700');
      txt(`${veh.drvTemp}°F`, rx + 18, cabY + 42, 34, hvacOn ? tempColor(veh.drvTemp) : COL.MUTED, '700', 'left', true);
      txt(`Outside: ${veh.extTemp}°F`, rx + 18, cabY + 88, 11, COL.MUTED, '600', 'left', true);
      txt(veh.recirc ? 'Intake: Recirc' : 'Intake: Fresh Air', rx + 18, cabY + 108, 11, veh.recirc ? COL.BLUE : COL.GREEN, '600', 'left', true);

      txt('PASSENGER ZONE', rx + innerW - 18, cabY + 22, 12, COL.AMBER, '700', 'right');
      txt(`${veh.pasTemp}°F`, rx + innerW - 18, cabY + 42, 34, hvacOn ? tempColor(veh.pasTemp) : COL.MUTED, '700', 'right', true);
      txt(veh.sync ? 'Dual Sync: ON' : 'Independent Zones', rx + innerW - 18, cabY + 88, 11, veh.sync ? COL.BLUE : COL.MUTED, '600', 'right', true);
      txt(veh.ac ? 'A/C Compressor: ON' : 'A/C Compressor: OFF', rx + innerW - 18, cabY + 108, 11, veh.ac ? COL.CYAN : COL.MUTED, '600', 'right', true);

      const mY = cabY + cabH + 14, mH = 196, halfW = Math.floor((innerW - p) / 2), px2 = rx + halfW + p;
      card(rx, mY, halfW, mH, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('DRIVER TEMPERATURE & COMFORT', rx + 16, mY + 12, 13, COL.CYAN, '700');
      btn(rx + 16, mY + 38, 68, 60, '-', false, COL.BLUE, 28, () => { veh.drvTemp = Math.max(60, veh.drvTemp - 1); if (veh.sync) veh.pasTemp = veh.drvTemp; });
      txt(`${veh.drvTemp}°`, rx + halfW / 2, mY + 42, 48, hvacOn ? COL.TEXT : COL.MUTED, '700', 'center', true);
      btn(rx + halfW - 84, mY + 38, 68, 60, '+', false, COL.CRIMSON, 28, () => { veh.drvTemp = Math.min(85, veh.drvTemp + 1); if (veh.sync) veh.pasTemp = veh.drvTemp; });
      const sbw = Math.floor((halfW - 48) / 3);
      drawSeatBtn(rx + 16, mY + 114, sbw, 68, 'Seat Heat', veh.drvHeat, COL.CRIMSON, () => { veh.drvHeat = cyc3(veh.drvHeat); if (veh.drvHeat) veh.drvVent = 0; });
      drawSeatBtn(rx + 24 + sbw, mY + 114, sbw, 68, 'Seat Vent', veh.drvVent, COL.CYAN, () => { veh.drvVent = cyc3(veh.drvVent); if (veh.drvVent) veh.drvHeat = 0; });
      const wx2 = rx + 32 + sbw * 2, wy2 = mY + 114;
      card(wx2, wy2, sbw, 68, 9, veh.wheelHeat ? '#3D161A' : COL.CARD_HI, veh.wheelHeat ? COL.CRIMSON : COL.BORDER);
      ctx.beginPath(); ctx.arc(wx2 + sbw / 2, wy2 + 24, 9, 0, Math.PI * 2); ctx.strokeStyle = veh.wheelHeat ? COL.CRIMSON : COL.TEXT; ctx.lineWidth = 2.2; ctx.stroke();
      txt('Wheel', wx2 + sbw / 2, wy2 + 40, 11, veh.wheelHeat ? '#FFFFFF' : COL.MUTED, '700', 'center');
      card(wx2 + sbw / 2 - 14, wy2 + 56, 28, 5, 2, veh.wheelHeat ? COL.CRIMSON : '#263142', null);
      addHit(wx2, wy2, sbw, 68, () => { veh.wheelHeat = !veh.wheelHeat; });

      card(px2, mY, halfW, mH, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('PASSENGER TEMPERATURE & COMFORT', px2 + 16, mY + 12, 13, COL.AMBER, '700');
      btn(px2 + 16, mY + 38, 68, 60, '-', false, COL.BLUE, 28, () => { veh.pasTemp = Math.max(60, veh.pasTemp - 1); veh.sync = false; });
      txt(`${veh.pasTemp}°`, px2 + halfW / 2, mY + 42, 48, hvacOn ? COL.TEXT : COL.MUTED, '700', 'center', true);
      btn(px2 + halfW - 84, mY + 38, 68, 60, '+', false, COL.CRIMSON, 28, () => { veh.pasTemp = Math.min(85, veh.pasTemp + 1); veh.sync = false; });
      const pbw = Math.floor((halfW - 40) / 2);
      drawSeatBtn(px2 + 16, mY + 114, pbw, 68, 'Seat Heat', veh.pasHeat, COL.CRIMSON, () => { veh.pasHeat = cyc3(veh.pasHeat); if (veh.pasHeat) veh.pasVent = 0; });
      drawSeatBtn(px2 + 24 + pbw, mY + 114, pbw, 68, 'Seat Vent', veh.pasVent, COL.CYAN, () => { veh.pasVent = cyc3(veh.pasVent); if (veh.pasVent) veh.pasHeat = 0; });

      const bY = mY + mH + 14, bH = (y + h - 14) - bY;
      const vnames = ['Face', 'Bi-Lvl', 'Floor', 'Flr+Def'];
      card(rx, bY, innerW, bH, 12, COL.CARD_DARK, COL.BORDER_HI);
      txt('BLOWER & AIRFLOW COMMAND', rx + 16, bY + 12, 13, hvacOn ? COL.MUTED : COL.RED, '700');
      txt(!hvacOn ? 'SYSTEM OFF' : (veh.auto ? `AUTO • SPEED ${veh.fan}/7` : `MANUAL • SPEED ${veh.fan}/7 • ${vnames[veh.ventMode]}`),
          rx + innerW - 16, bY + 12, 13, !hvacOn ? COL.RED : (veh.auto ? COL.GREEN : COL.CYAN), '700', 'right', true);

      const ry1 = bY + 42, rh1 = 76;
      card(rx + 16, ry1, 84, rh1, 10, hvacOn ? '#0B2419' : '#3D161A', hvacOn ? COL.GREEN : COL.RED);
      drawPowerIcon(rx + 58, ry1 + 28, hvacOn ? COL.GREEN : '#FCA5A5');
      txt(hvacOn ? 'ON' : 'OFF', rx + 58, ry1 + 52, 11, hvacOn ? COL.GREEN : '#FCA5A5', '700', 'center');
      addHit(rx + 16, ry1, 84, rh1, () => {
        if (veh.fan > 0) { veh.lastFan = veh.fan; veh.fan = 0; veh.auto = false; }
        else { veh.fan = Math.max(1, veh.lastFan || 4); }
      });
      btn(rx + 110, ry1, 58, rh1, '-', false, COL.CYAN, 28, () => { veh.fan = Math.max(0, veh.fan - 1); if (veh.fan > 0) veh.lastFan = veh.fan; veh.auto = false; });
      const trX = rx + 178, trW = innerW - 262;
      card(trX, ry1, trW, rh1, 10, '#070B11', hvacOn ? '#263548' : '#1E293B');
      const bgap = 8, bwS = Math.floor((trW - 16 - 48) / 7), bxS = trX + Math.floor((trW - (7 * bwS + 48)) / 2);
      const fcol = veh.auto ? COL.GREEN : COL.CYAN;
      for (let i = 0; i < 7; i++) {
        const sh = 14 + i * 4, sx = bxS + i * (bwS + bgap), lit = i < veh.fan;
        card(sx, ry1 + rh1 - 8 - sh, bwS, sh, 4, lit ? fcol : '#1E293B', null);
        txt(String(i + 1), sx + bwS / 2, ry1 + 8, 11, lit ? COL.TEXT : COL.MUTED, '700', 'center', true);
        addHit(sx - 3, ry1, bwS + bgap, rh1, () => { veh.fan = i + 1; veh.lastFan = i + 1; veh.auto = false; });
      }
      btn(rx + innerW - 74, ry1, 58, rh1, '+', false, COL.CYAN, 28, () => { veh.fan = Math.min(7, veh.fan + 1); veh.lastFan = veh.fan; veh.auto = false; });

      const ry2 = ry1 + rh1 + 16, rh2 = 54, aw = Math.floor((innerW - 32 - 30) / 4);
      for (let m = 0; m < 4; m++) {
        const ax2 = rx + 16 + m * (aw + 10), sel = hvacOn && veh.ventMode === m;
        card(ax2, ry2, aw, rh2, 10, sel ? '#0C2A3D' : COL.CARD_HI, sel ? COL.CYAN : COL.BORDER);
        drawAirflowGlyph(ax2 + 24, ry2 + 19, m, sel ? COL.CYAN : (hvacOn ? '#94A3B8' : '#475569'));
        txt(vnames[m], ax2 + 52, ry2 + 19, 14, sel ? '#FFFFFF' : (hvacOn ? COL.TEXT : '#64748B'), '700');
        addHit(ax2, ry2, aw, rh2, () => { veh.ventMode = m; if (veh.fan === 0) veh.fan = Math.max(1, veh.lastFan || 4); veh.auto = false; });
      }
      const ry3 = ry2 + rh2 + 16, rh3 = 52, mw = Math.floor((innerW - 32 - 40) / 6);
      const mods = [
        ['Auto', hvacOn && veh.auto, COL.GREEN, () => { if (!hvacOn) { veh.fan = Math.max(1, veh.lastFan || 4); veh.auto = true; } else veh.auto = !veh.auto; }],
        ['A/C', hvacOn && veh.ac, COL.CYAN, () => { veh.ac = !veh.ac; }],
        ['Sync', veh.sync, COL.BLUE, () => { veh.sync = !veh.sync; if (veh.sync) veh.pasTemp = veh.drvTemp; }],
        ['Recirc', hvacOn && veh.recirc, COL.BLUE, () => { veh.recirc = !veh.recirc; }],
        ['Fr Def', veh.defF, COL.AMBER, () => { veh.defF = !veh.defF; if (veh.defF && veh.fan === 0) veh.fan = Math.max(4, veh.lastFan || 5); }],
        ['Rr Def', veh.defR, COL.AMBER, () => { veh.defR = !veh.defR; }],
      ];
      mods.forEach(([lbl, on, col, fn], i) => btn(rx + 16 + i * (mw + 8), ry3, mw, rh3, lbl, on, col, 13, fn));
    };

    if (ds.climateExpanded) {
      drawClimateFull(pad, curY, fullW, availBot - curY);
    } else {
      if (ds.telemExpanded) {
        drawTelemFull(pad, curY, fullW, workH);
      } else if (ds.mediaExpanded) {
        drawMediaFull(pad, curY, fullW, workH);
      } else if (ds.modCamera && ds.camExpanded) {
        const ch = Math.min(474, workH);
        drawCamCard(pad, curY, fullW, ch); curY += ch + pad;
        const rem = availBot - (ds.modClimate ? climH + pad : 0) - curY;
        if (ds.modTelem && rem >= 180) { drawTelemCard(pad, curY, fullW, 224); curY += 234; }
      } else if (ds.modNav && ds.navExpanded) {
        drawNavCard(pad, curY, fullW, workH);
      } else {
        const isSpecHero = ds.profile === 'TOW' || ds.profile === 'OFFRD';
        const hasHero = isSpecHero || ds.modNav;
        const hasMidRight = isSpecHero ? ds.modNav : ds.modMedia;
        const hasMid = ds.modCamera || hasMidRight;
        const midH = hasMid ? 240 : 0;
        const telH = ds.modTelem ? 224 : 0;
        let rows = 0, fixed = 0;
        if (hasHero) rows++;
        if (hasMid) { fixed += midH; rows++; }
        if (ds.modTelem) { fixed += telH; rows++; }
        const gaps = rows > 1 ? (rows - 1) * pad : 0;
        const heroH = hasHero ? (workH - fixed - gaps) : 0;

        if (hasHero && heroH > 100) {
          if (ds.profile === 'TOW') drawTowHero(pad, curY, fullW, heroH);
          else if (ds.profile === 'OFFRD') drawOffRoadHero(pad, curY, fullW, heroH);
          else drawNavCard(pad, curY, fullW, heroH);
          curY += heroH + pad;
        }
        if (hasMid) {
          if (ds.modCamera && hasMidRight) {
            drawCamCard(pad, curY, 364, midH);
            if (isSpecHero) drawMiniMapCard(pad + 374, curY, fullW - 374, midH);
            else drawMediaCard(pad + 374, curY, fullW - 374, midH);
          } else if (ds.modCamera) {
            drawCamCard(pad + (fullW - 420) / 2, curY, 420, midH);
          } else if (hasMidRight) {
            if (isSpecHero) drawMiniMapCard(pad, curY, fullW, midH);
            else drawMediaCard(pad, curY, fullW, midH);
          }
          curY += midH + pad;
        }
        if (ds.modTelem) { drawTelemCard(pad, curY, fullW, telH); }
      }

      if (ds.modClimate) drawClimateCard(pad, availBot - climH, fullW, climH);
    }

    /* Unified 1.0s Eased Top Pop-In Modal Overlay + 80% Dimmed Background Scrim */
    if (ds.modalKind !== 0 && ds.modalT > 0.005) {
      const invT = 1 - ds.modalT;
      const ease = 1 - invT * invT * invT; /* silky easeOutCubic over 1.0s */
      ctx.fillStyle = `rgba(4, 7, 12, ${(0.80 * ease).toFixed(3)})`;
      ctx.fillRect(0, 48, W, H - 48);

      ds.hits = [];
      const slideDist = ds.modalKind <= 2 ? 620 : 520;
      const yOff = Math.round(-slideDist * (1 - ease));

      ctx.save();
      ctx.beginPath(); ctx.rect(0, 48, W, H - 48); ctx.clip();
      ctx.globalAlpha = Math.min(1, 0.25 + 0.75 * ease);
      if (ds.modalKind === 1) drawAutoCamModal(tSec, yOff, true, 0);
      else if (ds.modalKind === 2) drawAutoCamModal(tSec, yOff, false, ds.modalLastBlinker);
      else if (ds.modalKind === 3) drawSearchModal(yOff);
      else if (ds.modalKind === 4) drawEditModal(yOff);
      else if (ds.modalKind === 5) drawGraphsModal(yOff);
      else if (ds.modalKind === 6) drawObdModal(tSec, yOff);
      else if (ds.modalKind === 7) drawVoiceModal(tSec, yOff);
      ctx.restore();
    }

    /* Draw Top Status Bar last so modals smoothly emerge out from beneath it! */
    drawTopBar();

    if (performance.now() < ds.toastUntil && ds.toast) {
      card(120, 62, 560, 44, 12, '#0B2419', COL.GREEN, 1.5);
      txt(ds.toast, 400, 76, 15, COL.GREEN, '700', 'center');
    }
  }

  /* ---------- Touch / Mouse Input on 12.1" Canvas ---------- */
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const y = ((e.clientY - r.top) / r.height) * H;
    for (let i = ds.hits.length - 1; i >= 0; i--) {
      const hb = ds.hits[i];
      if (x >= hb.x && x <= hb.x + hb.w && y >= hb.y && y <= hb.y + hb.h) {
        hb.fn();
        break;
      }
    }
  });

  /* ---------- External Physical Truck Control Sidebar ---------- */
  document.getElementById('btnScreenOff').onclick = cycleScreenOff;
  document.getElementById('btnWake').onclick = wakeNormal;
  document.querySelectorAll('[data-gear]').forEach(b => {
    b.onclick = () => {
      veh.gear = b.dataset.gear;
      document.querySelectorAll('[data-gear]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      if (veh.gear === 'R') wakeNormal();
      statusLog.textContent = `CAN-IHS Shift Lever -> Gear ${veh.gear}`;
    };
  });
  document.querySelectorAll('[data-blink]').forEach(b => {
    b.onclick = () => {
      veh.blinker = parseInt(b.dataset.blink, 10);
      ds.autocamDismissed = false;
      if (veh.blinker !== 0) wakeNormal();
      statusLog.textContent = veh.blinker === 1 ? 'CAN-IHS Left Turn Signal ON' : (veh.blinker === 2 ? 'CAN-IHS Right Turn Signal ON' : 'Turn Signal Cancelled');
    };
  });
  document.getElementById('btnOpenAudio').onclick = () => {
    wakeNormal(); ds.profile = 'MASTER'; ds.editModal = true; ds.editTab = 1;
    ds.obdModal = ds.searchModal = ds.graphsModal = false;
  };
  document.getElementById('btnRunSweep').onclick = () => {
    wakeNormal(); ds.profile = 'MASTER'; ds.editModal = true; ds.editTab = 1;
    ds.obdModal = ds.searchModal = ds.graphsModal = false;
    ds.audioCalibrating = true; ds.audioCalStart = performance.now();
    statusLog.textContent = 'Cabin Mic Auto-EQ -> Running 4s 32Hz-16kHz acoustic sweep...';
  };
  document.getElementById('btnDtcOn').onclick = () => {
    veh.dtcs = [
      { code: 'P0304', type: 'STORED', mod: 'PCM', desc: 'Cylinder 4 Misfire Detected (Coil / Plug / MDS)' },
      { code: 'P0456', type: 'PENDING', mod: 'PCM', desc: 'EVAP System Small Leak Detected (ESIM / Capless Neck)' },
    ];
    showToast('Simulated 2 OBD-II Faults — Tap OBD-II pill to inspect');
  };
  document.getElementById('btnDtcOff').onclick = () => {
    veh.dtcs = []; showToast('Simulated OBD-II Faults Cleared');
  };
  document.getElementById('btnWifiSync').onclick = () => {
    showToast('Home Wi-Fi Sync: Oklahoma + US OSM Shards Up To Date');
  };
  document.getElementById('btnTowSwitch').onclick = () => {
    veh.towHaul = !veh.towHaul;
    showToast(`Physical Dash Tow/Haul Switch -> ${veh.towHaul ? 'ACTIVE' : 'OFF'}`);
  };

  /* ---------- Main 60 FPS Animation Loop ---------- */
  let lastTs = performance.now(), fpsFrames = 0, fpsT0 = lastTs;
  function frame(now) {
    const dt = Math.min(0.1, (now - lastTs) / 1000);
    lastTs = now;
    const tSec = now / 1000;

    /* Live simulated 2019 Ram 1500 CAN-IHS vehicle telemetry */
    veh.speed = veh.gear === 'D' ? Math.max(0, Math.round(54 + 4 * Math.sin(tSec * 0.35))) : 0;
    veh.rpm = veh.gear === 'D' ? Math.round(1750 + 160 * Math.sin(tSec * 0.35)) : 740;
    veh.steer = Math.round(18 * Math.sin(tSec * 0.45));
    veh.pitch = Math.round(1 + 2 * Math.sin(tSec * 0.25));
    veh.roll = Math.round(2 * Math.cos(tSec * 0.28));
    if (Math.abs(veh.pitch) > ds.offrdMaxPitch) ds.offrdMaxPitch = Math.abs(veh.pitch);
    if (Math.abs(veh.roll) > ds.offrdMaxRoll) ds.offrdMaxRoll = Math.abs(veh.roll);

    sampleHistory(tSec);
    navTick(dt, veh.speed, ds.navZoom, ds.navTopo);

    const r0 = performance.now();
    render(tSec);
    ds.renderMs = ds.renderMs * 0.85 + (performance.now() - r0) * 0.15;

    fpsFrames++;
    if (now - fpsT0 >= 500) {
      ds.fps = (fpsFrames * 1000) / (now - fpsT0);
      fpsFrames = 0; fpsT0 = now;
    }
    requestAnimationFrame(frame);
  }

  /* Fetch the real binary Oklahoma City OSM archive + full 75,920-street statewide Oklahoma index */
  fetch('./okc.rmap')
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
    .then(buf => {
      loadRmapBuffer(buf);
      statusLog.textContent = `Loaded live Oklahoma City OSM (${nav.edgeCount.toLocaleString()} roads, ${nav.pois.length} POIs) • A* ${nav.lastRouteMs.toFixed(1)} ms`;
    })
    .catch(err => {
      mapBadge.textContent = 'MAP LOAD ERROR';
      statusLog.textContent = 'Could not load okc.rmap: ' + err.message;
    });

  fetch('./ok-streets.tsv')
    .then(r => r.ok ? r.text() : '')
    .then(text => {
      if (!text) return;
      const lines = text.split('\n');
      const arr = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line) continue;
        const p1 = line.indexOf('\t'), p2 = line.indexOf('\t', p1 + 1);
        if (p1 <= 0 || p2 <= p1) continue;
        const nm = line.slice(0, p1);
        const lat = parseFloat(line.slice(p1 + 1, p2));
        const lon = parseFloat(line.slice(p2 + 1));
        arr.push({ nm, lat, lon, k: streetCanonical(nm).compact });
      }
      nav.okStreets = arr;
      ds.voiceJson = JSON.stringify({ status: 'ready', ok_streets: arr.length, cap: '50% CPU / 768MB RAM' });
      statusLog.textContent = `Loaded OKC .rmap + ${arr.length.toLocaleString()} statewide Oklahoma streets (offline voice & address search ready)`;
    })
    .catch(() => {});

  requestAnimationFrame(frame);
})();
