/* Day, dusk or night for the cartoon style, and where the sun and moon are, from the place and the clock. No service and no sensor needed. */
const R = Math.PI / 180, sin = d => Math.sin(d * R), cos = d => Math.cos(d * R);
const days = ms => ms / 86400000 + 2440587.5 - 2451545;
/* Ecliptic longitude and latitude (degrees) to a direction in the local sky: x east, y up, z south, as in the scene. */
function local(ms, lon, lat, L, B) {
  const d = days(ms), e = 23.439 - 0.00000036 * d, x = cos(B) * cos(L), y0 = cos(B) * sin(L), z0 = sin(B), y = y0 * cos(e) - z0 * sin(e), z = y0 * sin(e) + z0 * cos(e);
  const s = 280.46061837 + 360.98564736629 * d + lon, h = x * cos(s) + y * sin(s), w = y * cos(s) - x * sin(s);   // toward the meridian on the equator, and east
  return { x: w, y: z * sin(lat) + h * cos(lat), z: -(z * cos(lat) - h * sin(lat)) };
}
function sunLon(ms) { const d = days(ms), g = 357.529 + 0.98560028 * d; return 280.459 + 0.98564736 * d + 1.915 * sin(g) + 0.02 * sin(2 * g); }
export const sunDir = (ms, lat, lon) => local(ms, lon, lat, sunLon(ms), 0);
/* Sun height above the horizon in degrees. */
export const sunHeight = (ms, lat, lon) => Math.asin(Math.max(-1, Math.min(1, sunDir(ms, lat, lon).y))) / R;

/* The moon as seen from the place: main terms of the lunar theory, good to a small part of its own width. */
export function moonNow(ms, lat, lon) {
  const T = days(ms) / 36525, Lp = 218.3165 + 481267.8813 * T, D = 297.8502 + 445267.1115 * T, M = 357.5291 + 35999.0503 * T, m = 134.9634 + 477198.8676 * T, F = 93.2721 + 483202.0175 * T;
  const L = Lp + 6.289 * sin(m) + 1.274 * sin(2 * D - m) + 0.658 * sin(2 * D) + 0.214 * sin(2 * m) - 0.185 * sin(M) - 0.114 * sin(2 * F) + 0.059 * sin(2 * D - 2 * m) + 0.057 * sin(2 * D - M - m) + 0.053 * sin(2 * D + m) + 0.046 * sin(2 * D - M) - 0.041 * sin(M - m) - 0.035 * sin(D) - 0.03 * sin(M + m);
  const B = 5.128 * sin(F) + 0.281 * sin(m + F) + 0.278 * sin(m - F) + 0.173 * sin(2 * D - F) + 0.055 * sin(2 * D - m + F) + 0.046 * sin(2 * D - m - F) + 0.033 * sin(2 * D + F);
  const par = 0.9508 + 0.0518 * cos(m) + 0.0095 * cos(2 * D - m) + 0.0078 * cos(2 * D) + 0.0028 * cos(2 * m), a = local(ms, lon, lat, L, B), s = sunDir(ms, lat, lon);
  const lit = (1 - (a.x * s.x + a.y * s.y + a.z * s.z)) / 2;
  a.y -= sin(par); const n = Math.hypot(a.x, a.y, a.z); a.x /= n; a.y /= n; a.z /= n;   // we stand on the ground, not at the centre of the earth
  /* The lit side faces the sun, so the crescent tilts as it does in the real sky. */
  const k = a.x * s.x + a.y * s.y + a.z * s.z; let f = { x: s.x - a.x * k, y: s.y - a.y * k, z: s.z - a.z * k }; const q = Math.hypot(f.x, f.y, f.z) || 1; f = { x: f.x / q, y: f.y / q, z: f.z / q };
  return { at: a, toSun: f, lit, up: Math.asin(a.y) / R, bearing: (Math.atan2(a.x, -a.z) / R + 360) % 360 };
}

const ramp = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* night: 0 by day to 1 when the sun is 8 degrees down. dusk: the warm sky around sunrise and sunset. */
export function skyAt(ms, lat, lon) { const h = sunHeight(ms, lat, lon); return { night: 1 - ramp(-8, 1, h), dusk: ramp(-9, -1, h) * (1 - ramp(1, 9, h)) }; }
