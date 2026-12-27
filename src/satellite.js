/* Satellite pictures for the realistic style. In the United States: USGS The National Map (aerial, public domain).
   Elsewhere, and under the USGS pictures near a border: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0). No key is needed. */
import { cacheGet, cachePut } from './terrain.js';

const USGS = { id: 'usgs', url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}', max: 16 };
const EOX = { id: 'eox', url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg', max: 14 };
/* Boxes: the 48 states, Alaska, Hawaii, Puerto Rico. */
const US = [[24.4, 49.5, -125, -66.8], [51, 71.5, -170, -129.9], [18.8, 22.4, -160.4, -154.7], [17.8, 18.6, -67.4, -65.2]];
export const inUS = (lat, lon) => US.some(([a, b, c, d]) => lat >= a && lat <= b && lon >= c && lon <= d);

const tx = (lon, n) => (lon + 180) / 360 * n, ty = (lat, n) => { const r = lat * Math.PI / 180; return (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n; }, latOf = (y, n) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI;
const canvas = (w, h) => typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h });

/* One square picture, `half` metres each way from home, drawn in the terrain's own flat frame (north up). */
export async function loadPicture({ lat0, lon0, half, size, maxTiles }) {
  const us = inUS(lat0, lon0), key = ['sat1', us ? 'usgs' : 'eox', lat0.toFixed(4), lon0.toFixed(4), Math.round(half), size].join('|'), hit = await cacheGet(key);
  const cv = canvas(size, size), g = cv.getContext('2d');
  if (hit?.byteLength > 1000) { try { g.drawImage(await createImageBitmap(new Blob([hit], { type: 'image/jpeg' })), 0, 0); return { canvas: cv, us }; } catch { } }
  const mLat = 111320, mLon = mLat * Math.cos(lat0 * Math.PI / 180), W = lon0 - half / mLon, E = lon0 + half / mLon, N = lat0 + half / mLat, S = lat0 - half / mLat;
  const px = lon => (lon - W) * mLon / (2 * half) * size, py = lat => (N - lat) * mLat / (2 * half) * size;
  g.fillStyle = '#20302a'; g.fillRect(0, 0, size, size);
  async function layer(src, limit) {
    let z = 5; for (let q = 5; q <= src.max; q++) { const n = 2 ** q, c = (Math.floor(tx(E, n)) - Math.floor(tx(W, n)) + 1) * (Math.floor(ty(S, n)) - Math.floor(ty(N, n)) + 1); if (c > limit) break; z = q; if (40075016 * Math.cos(lat0 * Math.PI / 180) / (256 * n) <= 2 * half / size * 0.8) break; }
    const n = 2 ** z, jobs = []; let ok = 0;
    for (let y = Math.floor(ty(N, n)); y <= Math.floor(ty(S, n)); y++) for (let x = Math.floor(tx(W, n)); x <= Math.floor(tx(E, n)); x++) jobs.push([x, y]);
    const one = async ([x, y]) => {
      try {
        const r = await fetch(src.url.replace('{z}', z).replace('{y}', y).replace('{x}', ((x % n) + n) % n), { mode: 'cors', credentials: 'omit', signal: AbortSignal.timeout?.(25000) }); if (!r.ok) return;
        const b = await r.blob(); ok++; if (src === USGS && b.size < 1200) return;   // empty: open sea, or outside the country
        let im = await createImageBitmap(b);
        if (src === USGS) {   // part-empty tiles: let the layer below show through the black
          const t = canvas(im.width, im.height), c = t.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0); const d = c.getImageData(0, 0, im.width, im.height); let holes = 0; for (let k = 0; k < d.data.length; k += 4) if (d.data[k] + d.data[k + 1] + d.data[k + 2] < 9) { d.data[k + 3] = 0; holes++; }
          if (holes > 40) { c.putImageData(d, 0, 0); im = t; }
        }
        const x0 = px(x / n * 360 - 180), x1 = px((x + 1) / n * 360 - 180), y0 = py(latOf(y, n)), y1 = py(latOf(y + 1, n)); g.drawImage(im, x0, y0, x1 - x0 + 0.6, y1 - y0 + 0.6);
      } catch { }
    };
    let i = 0; await Promise.all(Array.from({ length: 12 }, async () => { while (i < jobs.length) await one(jobs[i++]); }));
    return ok / jobs.length;
  }
  let got = await layer(EOX, us ? 30 : maxTiles); if (us) got = Math.max(got > 0.9 ? 0.5 : 0, await layer(USGS, maxTiles));
  if (got < 0.4) throw new Error('satellite pictures not available');
  if (got > 0.95) { const save = b => b?.arrayBuffer().then(a => cachePut(key, a)); cv.convertToBlob ? cv.convertToBlob({ type: 'image/jpeg', quality: 0.86 }).then(save, () => { }) : cv.toBlob(save, 'image/jpeg', 0.86); }
  return { canvas: cv, us };
}
