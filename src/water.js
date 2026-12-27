/* Water map for the cartoon style. Height data cannot tell the sea from land that lies at or below sea level
   (polders, marshes, dry basins), so water shapes come from OpenStreetMap, as vector tiles from OpenFreeMap.
   Only the "water" layer is read. */
import { cacheGet, cachePut } from './terrain.js';

const TILEJSON = 'https://tiles.openfreemap.org/planet', MAX_Z = 10, MAX_TILES = 16;

/* Minimal protobuf reader: calls fn(field, wire type, value or byte range). */
function read(b, i, end, fn) {
  const varint = () => { let r = 0, m = 1, c; do { c = b[i++]; r += (c & 127) * m; m *= 128; } while (c & 128); return r; };
  while (i < end) {
    const k = varint(), f = Math.floor(k / 8), w = k & 7;
    if (w === 0) fn(f, varint()); else if (w === 2) { const n = varint(); fn(f, i, i + n); i += n; } else if (w === 5) i += 4; else if (w === 1) i += 8; else throw new Error('bad tile');
  }
}
const ints = (b, s, e) => { const out = []; let r = 0, m = 1; for (let i = s; i < e; i++) { r += (b[i] & 127) * m; if (b[i] & 128) m *= 128; else { out.push(r); r = 0; m = 1; } } return out; };

/* Water polygons in one tile: a list of { rings, ocean }, with rings of [x, y] in 0 to 1 tile units. */
export function waterPolygons(b) {
  const out = [], text = new TextDecoder();
  read(b, 0, b.length, (f, s, e) => {
    if (f !== 3) return;
    let name = '', extent = 4096; const feats = [], keys = [], vals = [];
    read(b, s, e, (g, p, q) => {
      if (g === 1) name = text.decode(b.subarray(p, q)); else if (g === 2) feats.push([p, q]); else if (g === 3) keys.push(text.decode(b.subarray(p, q))); else if (g === 5) extent = p;
      else if (g === 4) { let v = null; read(b, p, q, (h, x, y) => { v = y === undefined ? x : text.decode(b.subarray(x, y)); }); vals.push(v); }
    });
    if (name !== 'water') return;
    for (const [p, q] of feats) {
      let type = 0, geom = [], tags = [];
      read(b, p, q, (g, x, y) => { if (g === 3) type = x; else if (g === 4) geom = ints(b, x, y); else if (g === 2) tags = ints(b, x, y); });
      if (type !== 3) continue;
      let dry = false, ocean = false; for (let t = 0; t + 1 < tags.length; t += 2) { const k = keys[tags[t]], v = vals[tags[t + 1]]; if (k === 'intermittent' && +v === 1) dry = true; if (k === 'class' && v === 'ocean') ocean = true; }   // lakes that are mostly dry
      if (dry) continue;
      const rings = []; let x = 0, y = 0, ring = null;
      for (let i = 0; i < geom.length;) {
        const c = geom[i] & 7, n = geom[i++] >> 3; if (c === 7) continue;
        for (let k = 0; k < n; k++) { const dx = geom[i++], dy = geom[i++]; x += dx % 2 ? -(dx + 1) / 2 : dx / 2; y += dy % 2 ? -(dy + 1) / 2 : dy / 2; if (c === 1) rings.push(ring = []); ring.push([x / extent, y / extent]); }
      }
      out.push({ rings, ocean });
    }
  });
  return out;
}

/* Draws the shapes twice: `sea`, one byte per terrain grid point for all water, and `lake`, a finer grid of m x m points
   for water that is not ocean, so small reservoirs keep their shape. */
export async function loadWater({ lat0, lon0, n, half, step }) {
  const m = Math.min(2048, (n - 1) * 4 + 1), fine = 2 * half / (m - 1);
  const key = ['water2', lat0.toFixed(4), lon0.toFixed(4), half, step].join('|'), hit = await cacheGet(key);
  if (hit && hit.byteLength === n * n + m * m) return { sea: new Uint8Array(hit, 0, n * n), lake: new Uint8Array(hit, n * n), m, fine };
  const get = async u => { const r = await fetch(u, { mode: 'cors', credentials: 'omit', signal: AbortSignal.timeout?.(20000) }); if (!r.ok) throw new Error('water map HTTP ' + r.status); return r; };
  const url = (await (await get(TILEJSON)).json()).tiles[0], mLat = 111320, mLon = mLat * Math.cos(lat0 * Math.PI / 180);
  let z = MAX_Z, N, x0, x1, y0, y1;   // the finest level that needs MAX_TILES tiles or fewer
  for (; ; z--) {
    N = 2 ** z; const tx = lon => Math.floor((lon + 180) / 360 * N), ty = lat => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * N); };
    x0 = tx(lon0 - half / mLon); x1 = tx(lon0 + half / mLon); y0 = ty(lat0 + half / mLat); y1 = ty(lat0 - half / mLat);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) <= MAX_TILES || z <= 4) break;
  }
  const pad = (n2, st) => { const cv = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(n2, n2) : Object.assign(document.createElement('canvas'), { width: n2, height: n2 }); return { n: n2, st, g: cv.getContext('2d', { willReadFrequently: true }) }; };
  const A = pad(n, step), B = pad(m, fine), jobs = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) jobs.push(get(url.replace('{z}', z).replace('{x}', ((x % N) + N) % N).replace('{y}', y)).then(r => r.arrayBuffer()).then(b => [x, y, waterPolygons(new Uint8Array(b))]));
  for (const [x, y, feats] of await Promise.all(jobs)) for (const { rings, ocean } of feats) {
    const local = rings.map(ring => ring.map(([u, v]) => { const lon = (x + u) / N * 360 - 180, lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + v) / N))) * 180 / Math.PI; return [(lon - lon0) * mLon + half, half - (lat - lat0) * mLat]; }));
    for (const { g, st } of ocean ? [A] : [A, B]) {
      g.beginPath(); for (const ring of local) { ring.forEach(([px, py], i) => i ? g.lineTo(px / st + 0.5, py / st + 0.5) : g.moveTo(px / st + 0.5, py / st + 0.5)); g.closePath(); } g.fill('evenodd');
    }
  }
  const out = new Uint8Array(n * n + m * m); let o = 0;
  for (const p of [A, B]) { const d = p.g.getImageData(0, 0, p.n, p.n).data; for (let k = 3; k < d.length; k += 4) out[o++] = d[k] > 127 ? 1 : 0; }
  cachePut(key, out.buffer.slice(0));
  return { sea: out.subarray(0, n * n), lake: out.subarray(n * n), m, fine };
}
