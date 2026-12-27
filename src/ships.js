/* Ships for the cartoon style. Reads rows from a Home Assistant sensor: AIS-catcher's vessel list (/api/v1/vessels, attribute
   `data`), or any list called `ships` or `vessels` with the same or the common short AIS names. */
const NOT_SHIPS = new Set(['aton', 'base_station', 'sart_epirb', 'sar', 'sar_aircraft', 'helicopter', 'aircraft']);
const num = (...v) => { for (const x of v) if (x !== null && x !== undefined && x !== '' && isFinite(+x)) return +x; return null; };

/* Four toy shapes, from the class name or the AIS ship type number. */
export function shipKind(cls, type) {
  const c = String(cls || '').toLowerCase(), t = +type || 0;
  if (/cargo|tanker|container|bulk/.test(c) || (t >= 70 && t <= 89)) return 'cargo';
  if (/passenger|ferry|cruise|highspeed|high_speed/.test(c) || (t >= 40 && t <= 49) || (t >= 60 && t <= 69)) return 'ferry';
  if (/sail|pleasure|yacht/.test(c) || t === 36 || t === 37) return 'sail';
  return 'boat';
}

/* Words for the details card. Rows may carry a class name, or only the AIS numbers. */
const CLS = { class_b: 'Small craft', cargo: 'Cargo ship', tanker: 'Tanker', passenger: 'Passenger ship', fishing: 'Fishing boat', sailing: 'Sailing boat', pleasure: 'Pleasure boat', tug: 'Tug', pilot: 'Pilot boat', military: 'Military', highspeed: 'High-speed craft', high_speed: 'High-speed craft', other: '', unknown: '' };
const KIND = { cargo: 'Cargo ship', ferry: 'Passenger ship', sail: 'Sailing boat', boat: 'Boat' };
const NAV = ['Under way, engine', 'At anchor', 'Not under command', 'Restricted in its movement', 'Limited by its draught', 'Moored', 'Aground', 'Fishing', 'Under way, sailing'];
const tidy = v => { const t = String(v ?? '').replace(/_/g, ' ').trim(); return t && t[0].toUpperCase() + t.slice(1); };
export function shipType(cls, type, kind) {
  const c = String(cls || '').toLowerCase(), t = +type || 0;
  if (CLS[c]) return CLS[c];
  if (c && !(c in CLS)) return tidy(c);
  return t === 30 ? 'Fishing boat' : t === 31 || t === 32 || t === 52 ? 'Tug' : t === 35 ? 'Military' : t === 36 ? 'Sailing boat' : t === 37 ? 'Pleasure boat' : t >= 40 && t <= 49 ? 'High-speed craft' : t === 50 ? 'Pilot boat' : t === 51 ? 'Rescue vessel'
    : t >= 60 && t <= 69 ? 'Passenger ship' : t >= 70 && t <= 79 ? 'Cargo ship' : t >= 80 && t <= 89 ? 'Tanker' : KIND[kind] || 'Boat';
}
const navText = v => v === null || v === undefined || v === '' ? '' : isFinite(+v) ? NAV[+v] || '' : ({ under_way_engine: NAV[0], under_way_sailing: NAV[8], undefined: '', unknown: '', not_defined: '' })[v] ?? tidy(v);

export function readShips(attrs, at) {
  const rows = [attrs?.data, attrs?.ships, attrs?.vessels].find(Array.isArray) || [], out = [];
  for (const r of rows) {
    if (!r || NOT_SHIPS.has(String(r.class || '').toLowerCase())) continue;
    const id = String(r.mmsi ?? r.id ?? ''), lat = num(r.lat, r.latitude), lon = num(r.lon, r.lng, r.longitude); if (!id || lat === null || lon === null || Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
    if (/^(99|00|111)/.test(id) && id.length === 9) continue;   // buoys, shore stations, rescue aircraft
    const kn = num(r.speed_kn, r.sog, r.speed) ?? 0, cog = num(r.course_deg, r.cog, r.course), hdg = num(r.heading_deg, r.heading), age = num(r.age_s) ?? 0;
    if (age > 1800) continue;
    const ok = d => d !== null && d >= 0 && d < 360;
    const cls = r.class ?? r.ship_class, type = r.ship_type ?? r.shiptype ?? r.type, kind = shipKind(cls, type);
    out.push({ id, name: String(r.name || r.shipname || '').trim(), kind, type: shipType(cls, type, kind), status: navText(r.nav_status ?? r.navStat ?? r.status), len: num(r.length_m, r.length) || 0, to: String(r.bound_for || r.destination || '').trim(), flag: String(r.country || r.flag || '').trim(), call: String(r.callsign || '').trim(), lat, lon, kn: kn > 0 && kn < 100 ? kn : 0, dir: kn >= 0.5 && ok(cog) ? cog : ok(hdg) ? hdg : ok(cog) ? cog : 0, t: at - age * 1000 });
    if (out.length >= 300) break;
  }
  return out;
}

/* Where a ship is now: carried on along its course for three minutes at most, so a lost ship does not sail ashore. */
export function shipNow(s, now) {
  const dt = Math.max(0, Math.min(180, (now - s.t) / 1000)), d = s.kn >= 0.5 ? s.kn * 0.514444 * dt : 0, r = s.dir * Math.PI / 180;
  return { x: s.x + Math.sin(r) * d, z: s.z - Math.cos(r) * d, dir: s.dir };
}

/* Demo boats: up to five, each sailing a slow circle in open water. `room(x, z)` gives metres to the nearest coast, positive over water. */
export function demoShips(half, room) {
  const spots = [], out = [], step = half / 14; for (let z = -half * 0.86; z <= half * 0.86; z += step) for (let x = -half * 0.86; x <= half * 0.86; x += step) { const c = room(x, z); if (c > 700) spots.push({ x, z, c }); }
  const L = [['Demo Trader', 'cargo', 13], ['Demo Ferry', 'ferry', 18], ['Demo Breeze', 'sail', 6], ['Demo Catch', 'boat', 8], ['Demo Star', 'cargo', 11]];
  for (const [i, [name, kind, kn]] of L.entries()) {
    let best = null, bs = -1; for (const p of spots) { const gap = out.reduce((m, q) => Math.min(m, Math.hypot(p.x - q.cx, p.z - q.cz)), half * 0.6), s = gap - Math.hypot(p.x, p.z) * 0.55; if (gap > half * 0.12 && (best === null || s > bs)) { best = p; bs = s; } }
    if (!best) break; out.push({ id: 'demo' + i, name, kind, type: KIND[kind], kn, cx: best.x, cz: best.z, rad: Math.min(best.c * 0.55, 2500), a0: i * 1.9, demo: true });
  }
  return out;
}
export function demoNow(s, now) { const a = s.a0 + now / 1000 * s.kn * 0.514444 / s.rad % (Math.PI * 2); return { x: s.cx + Math.sin(a) * s.rad, z: s.cz - Math.cos(a) * s.rad, dir: a * 180 / Math.PI + 90 }; }
