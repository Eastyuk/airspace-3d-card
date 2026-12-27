/* Cartoon weather: puffy clouds that carry their own rain or snow, lightning, mist, grey skies, and a sea that follows the wave height.
   The condition comes from a Home Assistant weather entity; the wave height from Open-Meteo. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* grey: how overcast, 0 to 1. n: clouds. dark: cloud colour, 0 white to 1 storm. rain, snow: 0 to 1. */
const W = {
  sunny: { grey: 0, n: 0 }, 'clear-night': { grey: 0, n: 0 }, partlycloudy: { grey: 0.08, n: 7 }, cloudy: { grey: 0.6, n: 15, dark: 0.35 }, fog: { grey: 0.6, n: 3, dark: 0.1, fog: 1 },
  windy: { grey: 0.1, n: 6, gust: 1 }, 'windy-variant': { grey: 0.35, n: 11, dark: 0.15, gust: 1 }, rainy: { grey: 0.7, n: 12, dark: 0.72, rain: 0.6 }, pouring: { grey: 0.9, n: 16, dark: 0.92, rain: 1 },
  lightning: { grey: 0.85, n: 12, dark: 0.85, bolt: 1 }, 'lightning-rainy': { grey: 0.95, n: 15, dark: 0.9, rain: 0.8, bolt: 1 }, hail: { grey: 0.8, n: 12, dark: 0.7, snow: 0.6 },
  snowy: { grey: 0.6, n: 13, dark: 0.2, snow: 1 }, 'snowy-rainy': { grey: 0.75, n: 13, dark: 0.4, rain: 0.4, snow: 0.5 }, exceptional: { grey: 0.3, n: 6 }
};
export const CONDITIONS = Object.keys(W);
const WORDS = { 'clear-night': 'clear', partlycloudy: 'partly cloudy', 'windy-variant': 'windy', pouring: 'heavy rain', lightning: 'thunder', 'lightning-rainy': 'thunderstorm', 'snowy-rainy': 'sleet', exceptional: '' };
export const conditionText = c => c in WORDS ? WORDS[c] : c;
export const toMs = (v, unit) => { const n = +v; if (!isFinite(n) || v === null || v === '') return 0; return n * ({ mph: 0.44704, 'km/h': 1 / 3.6, kn: 0.514444, kt: 0.514444, 'ft/s': 0.3048 }[unit] || 1); };

/* Wave height at one sea point. The point is rounded to a tenth of a degree, so the service sees a region, not a home. */
export async function loadWaves(lat, lon) {
  const r = await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}&current=wave_height,wave_direction`, { mode: 'cors', credentials: 'omit', signal: AbortSignal.timeout?.(15000) });
  if (!r.ok) throw new Error('waves HTTP ' + r.status);
  const c = (await r.json()).current || {}; if (typeof c.wave_height !== 'number') throw new Error('no waves for this point');
  return { m: c.wave_height, from: typeof c.wave_direction === 'number' ? c.wave_direction : null };
}

const MAXC = 16, DROPS = 90, rnd = k => { const s = Math.sin(k * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

export function createWeather({ group, U, HALF, cell, topY }) {
  const now = { grey: 0, n: 0, dark: 0, rain: 0, snow: 0, bolt: 0, fog: 0, wave: 0 }, goal = { ...now }; let first = true, wind = { x: 1, z: 0, v: 3 }, last = 0;
  const cl = Array.from({ length: MAXC }, () => new THREE.Vector4(0, 0, 0, 0)), WU = { uCl: { value: cl }, uDark: { value: 0 }, uLit: { value: -1 }, uRain: { value: 0 }, uSnowf: { value: 0 }, uFall: { value: 1 }, uSlant: { value: new THREE.Vector2() }, uReal: { value: 0 }, uC: { value: cell } };

  /* Clouds */
  const puff = (x, y, z, r) => new THREE.SphereGeometry(r, 14, 10).scale(1, 0.82, 1).translate(x, y, z);
  const cg = mergeGeometries([puff(0, 0.3, 0, 0.62), puff(-0.62, 0.12, 0.08, 0.42), puff(0.64, 0.14, -0.05, 0.46), puff(0.24, 0.12, 0.42, 0.4), puff(-0.26, 0.1, -0.4, 0.4), puff(1.02, 0.02, 0.1, 0.26), puff(-1.0, 0.02, 0, 0.25)]);
  { const p = cg.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, Math.max(-0.08, p.getY(k))); }   // flat bottoms
  const cig = new THREE.InstancedBufferGeometry(); cig.index = cg.index; cig.attributes.position = cg.attributes.position; cig.attributes.normal = cg.attributes.normal; cig.instanceCount = MAXC;
  cig.setAttribute('aI', new THREE.InstancedBufferAttribute(Float32Array.from({ length: MAXC }, (_, k) => k), 1));
  const clouds = new THREE.Mesh(cig, new THREE.ShaderMaterial({ uniforms: { ...U, ...WU }, fog: false,
    vertexShader: `attribute float aI; uniform vec4 uCl[${MAXC}]; varying vec3 vN, vV; varying float vY, vL; uniform float uLit; void main(){ vec4 c = uCl[int(aI + 0.5)]; vN = normal; vV = cameraPosition - (position * c.w + c.xyz); vY = position.y; vL = abs(uLit - aI) < 0.5 ? 1.0 : 0.0; gl_Position = projectionMatrix * viewMatrix * vec4(position * c.w + c.xyz, 1.0); }`,
    fragmentShader: `uniform vec3 uSun; uniform float uDark, uNight, uDusk, uReal, uTime; varying vec3 vN, vV; varying float vY, vL; void main(){ float l = dot(normalize(vN), uSun) + vY * 0.25;
      vec3 top = mix(vec3(1.0), vec3(0.42, 0.46, 0.55), uDark), low = mix(vec3(0.70, 0.80, 0.92), vec3(0.17, 0.20, 0.29), uDark), c = mix(low, top, uReal > 0.5 ? smoothstep(-0.7, 1.0, l) : smoothstep(0.10, 0.16, l)); c *= mix(vec3(1.0), vec3(1.12, 0.84, 0.76), uDusk * 0.6 * (1.0 - uNight)); c = mix(c, c * vec3(0.13, 0.19, 0.38), uNight); c = mix(c, vec3(1.0, 0.95, 0.72), vL * 0.65);
      gl_FragColor = vec4(c, uReal > 0.5 ? smoothstep(0.05, 0.85, dot(normalize(vN), normalize(vV))) * 0.8 : 1.0);
      #include <colorspace_fragment>
    }` })); clouds.frustumCulled = false; group.add(clouds);

  /* Rain and snow fall from the clouds only, so the view stays clear between showers. */
  const dg = new THREE.CylinderGeometry(1, 1, 1, 4, 1), dig = new THREE.InstancedBufferGeometry(), D = MAXC * DROPS, off = new Float32Array(D * 4); dig.index = dg.index; dig.attributes.position = dg.attributes.position; dig.instanceCount = D;
  for (let k = 0; k < D; k++) { const a = rnd(k) * Math.PI * 2, r = Math.sqrt(rnd(k + 0.3)); off.set([Math.cos(a) * r * 1.05, Math.sin(a) * r * 0.6, rnd(k + 0.6), Math.floor(k / DROPS)], k * 4); }
  dig.setAttribute('aO', new THREE.InstancedBufferAttribute(off, 4));
  const drops = new THREE.Mesh(dig, new THREE.ShaderMaterial({ uniforms: { ...U, ...WU }, transparent: true, depthWrite: false, fog: false,
    vertexShader: `attribute vec4 aO; uniform vec4 uCl[${MAXC}]; uniform vec2 uSlant; uniform float uTime, uRain, uSnowf, uFall, uC; varying float vS, vF;
      void main(){ vec4 c = uCl[int(aO.w + 0.5)]; float pick = fract(aO.z * 7.31), tot = max(uRain + uSnowf, 0.001); vS = step(uRain / tot, pick); float on = step(fract(aO.z * 13.7), min(1.0, tot)) * step(0.01, c.w);
        float f = fract(aO.z + uTime * mix(0.95, 0.16, vS)), H = max(c.y, 1.0); vF = f;
        vec3 size = mix(vec3(24.0, 620.0, 24.0), vec3(62.0, 62.0, 62.0), vS) * uC * on * smoothstep(500.0, 1300.0, c.w / uC), p = position * size;
        p.xz += uSlant * p.y; vec3 o = vec3(c.x + aO.x * c.w, c.y - f * H, c.z + aO.y * c.w); o.xz -= uSlant * f * H * -1.0; o.x += vS * sin(uTime * 1.3 + aO.z * 40.0) * 160.0 * uC;
        gl_Position = projectionMatrix * viewMatrix * vec4(o + p, 1.0); }`,
    fragmentShader: `uniform float uNight; varying float vS, vF; void main(){ gl_FragColor = vec4(mix(vec3(0.55, 0.80, 1.0), vec3(1.0), vS) * mix(vec3(1.0), vec3(0.32, 0.42, 0.66), uNight), mix(0.8, 0.95, vS) * smoothstep(0.0, 0.06, vF));
      #include <colorspace_fragment>
    }` })); drops.frustumCulled = false; drops.renderOrder = 5; group.add(drops);

  /* Lightning: a bolt under one cloud that is on screen, every few seconds. The sky itself does not flash. */
  const bz = [[0.08, 0], [-0.22, -0.42], [0.0, -0.42], [-0.26, -1], [0.24, -0.32], [0.04, -0.32], [0.3, 0]], bolt = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(bz.map(([x, y]) => new THREE.Vector2(x, y)))), new THREE.MeshBasicMaterial({ color: '#ffe14d', side: THREE.DoubleSide, fog: false }));
  bolt.frustumCulled = false; bolt.visible = false; group.add(bolt); let nextBolt = 0, boltEnd = 0; const v3 = new THREE.Vector3();

  function set(w) {
    const p = W[w.condition] || W.sunny; for (const k of ['grey', 'n', 'dark', 'rain', 'snow', 'bolt', 'fog']) goal[k] = p[k] || 0;
    const v = Math.max(w.wind || 0, p.gust ? 9 : 0), to = ((w.windFrom ?? 270) + 180) * Math.PI / 180; wind = { x: Math.sin(to), z: -Math.cos(to), v };
    goal.wave = Math.max(0, Math.min(8, w.wave ?? Math.min(3, 0.021 * v * v)));
    if (first) { Object.assign(now, goal); first = false; }
  }
  function update(t, ex, still, camera) {
    const cam = camera.position;
    const dt = Math.min(0.5, Math.max(0, t - last)); last = t; const k = still ? 1 : 1 - Math.exp(-dt * 1.2); for (const q in now) now[q] += (goal[q] - now[q]) * k;
    WU.uDark.value = now.dark; WU.uRain.value = now.rain; WU.uSnowf.value = now.snow; const sl = Math.min(0.55, wind.v * 0.03); WU.uSlant.value.set(wind.x * sl, wind.z * sl);
    const span = HALF * 2, speed = (60 + wind.v * 22) * cell, base = topY(ex) + 2300 * cell;
    for (let i = 0; i < MAXC; i++) {
      /* Each cloud keeps its lane across the wind and wraps round at the edge, shrinking away there and near home. */
      const u = ((rnd(i + 3.1) + t * speed / span * (0.8 + rnd(i + 9) * 0.4)) % 1) - 0.5, v = (((i * 0.618034) % 1) - 0.5) * 0.94, x = (wind.x * u - wind.z * v) * span * 1.02, z = (wind.z * u + wind.x * v) * span * 1.02;
      const edge = Math.min(HALF - Math.abs(x), HALF - Math.abs(z)) / HALF, s1 = Math.max(0, Math.min(1, edge * 7)), s2 = Math.max(0, Math.min(1, (Math.hypot(x, z) / HALF - 0.16) * 6)), on = Math.max(0, Math.min(1, now.n - i));
      /* Near the camera a cloud would hide the scene, so it melts away; from straight above, clouds are smaller. */
      const y = base + rnd(i + 5) * 1500 * cell, d = Math.hypot(cam.x - x, cam.y - y, cam.z - z), above = Math.max(0, (cam.y - y) / d), near = cam.y < y || camera.userData.flying ? Math.max(0, Math.min(1, (d / cell - 2500) / 2500)) : Math.max(0, Math.min(1, (d / cell - 15000) / 12000));
      cl[i].set(x, y, z, s1 * s2 * on * near * (1 - 0.45 * above * above) * (1500 + rnd(i + 7) * 1100) * cell);
    }
    clouds.visible = now.n > 0.02; drops.visible = now.rain + now.snow > 0.02;
    if (now.bolt > 0.5 && !still) {
      if (t > nextBolt) { const c = Array.from(cl.keys()).filter(i => { if (cl[i].w < 900 * cell) return false; v3.set(cl[i].x, cl[i].y, cl[i].z).project(camera); return v3.z < 1 && Math.abs(v3.x) < 0.92 && Math.abs(v3.y) < 0.95; }); nextBolt = c.length ? t + 2.5 + Math.random() * 4 : t + 0.5; if (c.length) { const i = c[Math.floor(Math.random() * c.length)], q = cl[i]; bolt.position.set(q.x, q.y, q.z); bolt.scale.set(q.w * 1.1, q.y * 0.82, 1); boltEnd = t + 0.38; WU.uLit.value = i; } }
      bolt.visible = t < boltEnd; if (!bolt.visible) WU.uLit.value = -1;
    } else { bolt.visible = false; WU.uLit.value = -1; }
    return now;
  }
  /* Realistic style: soft-edged clouds instead of crisp ones. */
  function setReal(on) { WU.uReal.value = on ? 1 : 0; clouds.material.transparent = on; clouds.material.depthWrite = !on; clouds.renderOrder = on ? 4 : 0; clouds.material.needsUpdate = true; }
  return { set, setReal, update, face(cam) { bolt.rotation.y = Math.atan2(cam.x - bolt.position.x, cam.z - bolt.position.z); }, off() { clouds.visible = drops.visible = bolt.visible = false; } };
}
