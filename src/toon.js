/* Cartoon terrain style: painted land with stepped light, a toy sea, a sky, and small 3D aircraft.
   Everything is drawn from the elevation grid the card already has. No pictures and no extra downloads.
   Built the first time the style is chosen, so the other styles pay nothing for it. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createWeather } from './weather.js';

const SUN = new THREE.Vector3(-0.72, 0.52, 0.42).normalize();
const PAL = { zenith: '#4aa8e0', horizon: '#ffe9c4', below: '#8fd0d8', shade: '#3b4f94' };
const C = hex => ({ value: new THREE.Color(hex) });

const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.29 + vnoise(p * 4.31 + 3.7) * 0.16; }
/* Swell: long crests that bend a little, travelling along uWaveDir. The same phase moves the water and paints it. */
float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }
float stepAA(float e, float x){ float w = max(fwidth(x), 1e-5); return smoothstep(e - w, e + w, x); }`;

const NOISE_V = `float swell(vec2 p, vec2 dir, float cell, float t){ vec2 q = p / cell; float a = dot(q, dir), b = dot(q, vec2(-dir.y, dir.x)); return a * 0.00262 + 1.15 * sin(b * 0.00058 + 0.7) + 0.5 * sin(b * 0.00143 + a * 0.0003) - t * 0.75; }`;

/* Signed distance to the coast in metres: positive over water, negative over land. Two-pass chamfer. */
function coastField(sea, N, STEP) {
  const pass = inside => {
    const d = new Float32Array(N * N); for (let k = 0; k < d.length; k++) d[k] = inside(k) ? 1e6 : 0;
    const D = STEP, X = STEP * Math.SQRT2;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; let v = d[k];
      if (i) v = Math.min(v, d[k - 1] + D); if (j) { v = Math.min(v, d[k - N] + D); if (i) v = Math.min(v, d[k - N - 1] + X); if (i < N - 1) v = Math.min(v, d[k - N + 1] + X); } d[k] = v; }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const k = j * N + i; let v = d[k];
      if (i < N - 1) v = Math.min(v, d[k + 1] + D); if (j < N - 1) { v = Math.min(v, d[k + N] + D); if (i < N - 1) v = Math.min(v, d[k + N + 1] + X); if (i) v = Math.min(v, d[k + N - 1] + X); } d[k] = v; }
    return d;
  };
  const wet = pass(k => sea[k]), dry = pass(k => !sea[k]), out = new Float32Array(N * N);
  for (let k = 0; k < out.length; k++) out[k] = sea[k] ? wet[k] - STEP / 2 : STEP / 2 - dry[k];
  return out;
}

function blur(src, N) {
  const t = new Float32Array(N * N), out = new Float32Array(N * N), c = v => v < 0 ? 0 : v > N - 1 ? N - 1 : v;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) t[j * N + i] = (src[j * N + c(i - 1)] + 2 * src[j * N + i] + src[j * N + c(i + 1)]) / 4;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) out[j * N + i] = (t[c(j - 1) * N + i] + 2 * t[j * N + i] + t[c(j + 1) * N + i]) / 4;
  return out;
}

const LAND_VS = `attribute vec2 aGrad; attribute float aElev, aCoast, aShadow; uniform float uWave, uCell, uHalf, uTime; uniform vec2 uWaveDir; varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${NOISE_V}
      void main(){ vG = aGrad; vE = aElev; vC = aCoast; vS = aShadow; vP = position.xz; vec3 P = position;
        if (aCoast > 0.0 && uWave > 0.01) { float lee = smoothstep(200.0, 2600.0, aCoast / uCell) * smoothstep(0.0, 1800.0 * uCell, uHalf - max(abs(P.x), abs(P.z))); P.y += lee * uWave * 42.0 * uCell * (1.0 + sin(swell(P.xz, uWaveDir, uCell, uTime))); }
        vec4 m = viewMatrix * vec4(P, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }`;

/* Lake distance as a texture: 128 is the shore, 8 m a step, higher is further into the water. */
function lakeTex(data, m) { const t = new THREE.DataTexture(data, m, m, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }

export function createToon({ scene, posAttr, index, dem, N, HALF, STEP, lat, minE, maxE, maxAircraft }) {
  const group = new THREE.Group(); group.visible = false; scene.add(group);
  const U = { uTime: { value: 0 }, uSun: { value: SUN }, uHorizon: C(PAL.horizon), uShade: C(PAL.shade), uFog: { value: new THREE.Vector2(2e4, 8e4) },
    uHaze: { value: 0.8 }, uNight: { value: 0 }, uDusk: { value: 0 }, uMoon: { value: new THREE.Vector2(1, 0) }, uMoonAt: { value: new THREE.Vector3(0, 1, 0) }, uMoonSun: { value: new THREE.Vector3(1, 0, 0) }, uGrey: { value: 0 }, uWhite: { value: 0 }, uWave: { value: 0 }, uWaveDir: { value: new THREE.Vector2(1, 0) }, uHalf: { value: HALF }, uCell: { value: HALF / 24000 } };

  const skyU = { ...U, uZenith: C(PAL.zenith), uBelow: C(PAL.below) };
  /* Sky: a gradient by view direction, with a soft sun. Below the horizon it turns to a calm teal, the backdrop in Orbit and Top. */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: skyU,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 uZenith, uHorizon, uBelow, uSun; uniform float uGrey, uNight, uTime; uniform vec2 uMoon; uniform vec3 uMoonAt, uMoonSun; varying vec3 vD; ${NOISE}
      void main(){ vec3 d = normalize(vD); vec3 c = d.y > 0.0 ? mix(uHorizon, uZenith, pow(min(1.0, d.y * 1.6), 0.6)) : mix(uHorizon, uBelow, pow(min(1.0, -d.y * 2.6), 0.55));
        float s = dot(d, uSun), day = 1.0 - uNight;
        if (uNight > 0.02) {   // stars all round, so the block floats among them, and a moon with today's phase
          vec2 q = d.xz / (abs(d.y) + 0.55) * 46.0 + step(0.0, d.y) * 19.0, id = floor(q); float r = hash(id); vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) * 0.6 + 0.2; float sz = 0.05 + 0.10 * fract(r * 91.7);
          float st = step(0.80, r) * (1.0 - smoothstep(sz * 0.6, sz, length(fract(q) - o))) * (0.65 + 0.35 * sin(uTime * (0.6 + 2.0 * fract(r * 37.0)) + r * 60.0)) * (d.y > 0.0 ? 1.0 : 0.5);
          float clear = uNight * (1.0 - min(1.0, uGrey * 1.4)); c += vec3(0.85, 0.92, 1.0) * st * clear;
          vec3 rt = uMoonSun, up = cross(uMoonSun, uMoonAt); float ms = dot(d, uMoonAt);   // the moon where it really is; rt points across it to the sunlit side
          vec2 m = vec2(dot(d, rt), dot(d, up)) / 0.11; float disc = (1.0 - stepAA(1.0, length(m))) * step(0.0, ms), shade = 1.0 - smoothstep(-0.02, 0.02, m.x - (1.0 - 2.0 * uMoon.x) * sqrt(max(0.0, 1.0 - m.y * m.y)));   // uMoon: lit part, and 1 when it is up
          c = mix(c, vec3(0.42, 0.52, 0.80), smoothstep(0.93, 1.0, ms) * (0.10 + 0.25 * uMoon.x) * uMoon.y * clear); c = mix(c, mix(vec3(1.0, 0.97, 0.84), vec3(0.10, 0.14, 0.30), shade), disc * uMoon.y * step(0.0, d.y) * clear);
        }
        c = mix(c, vec3(1.0, 0.93, 0.72), smoothstep(0.955, 0.958, s) * 0.45 * day * (1.0 - min(1.0, uGrey * 1.6))); c = mix(c, vec3(1.0, 0.98, 0.88), smoothstep(0.984, 0.9855, s) * day * (1.0 - min(1.0, uGrey * 1.6)));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` }));
  sky.frustumCulled = false; sky.renderOrder = -10; group.add(sky);

  /* Land and sea: one mesh over the shared height grid. The shader picks the paint per pixel, so the edges stay crisp up close. */
  const smooth = blur(blur(Float32Array.from(dem, e => Math.max(0, e)), N), N);
  /* Sea: ground at or below zero, until setWater() says which of it is really water. */
  const sea = Uint8Array.from(dem, e => e <= 0 ? 1 : 0);
  const grad = new Float32Array(N * N * 2), elev = Float32Array.from(dem), coast = blur(coastField(sea, N, STEP), N), shadow = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, i0 = Math.max(0, i - 1), i1 = Math.min(N - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(N - 1, j + 1);
    grad[k * 2] = (smooth[j * N + i1] - smooth[j * N + i0]) / ((i1 - i0) * STEP); grad[k * 2 + 1] = (smooth[j1 * N + i] - smooth[j0 * N + i]) / ((j1 - j0) * STEP);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', posAttr); geo.setIndex(index);
  geo.setAttribute('aGrad', new THREE.BufferAttribute(grad, 2)); geo.setAttribute('aElev', new THREE.BufferAttribute(elev, 1));
  const coastAttr = new THREE.BufferAttribute(coast, 1); geo.setAttribute('aCoast', coastAttr); const shAttr = new THREE.BufferAttribute(shadow, 1); geo.setAttribute('aShadow', shAttr);
  /* Snow line falls with latitude: about 3,200 m at 37 degrees, 2,600 m at 47. */
  const snow = Math.max(400, 5200 - 55 * Math.abs(lat)), lo = Math.max(0, minE), hi = Math.max(maxE, lo + 60);
  const landU = { ...U, uEx: { value: 1 }, uRange: { value: new THREE.Vector2(lo, hi) }, uSnow: { value: snow }, uLamp: { value: 1 },
    cSand: C('#f6dc9a'), cG1: C('#b9dc68'), cG2: C('#86c95a'), cG3: C('#4fae5c'), cG4: C('#2f8f62'), cAlp: C('#c3b36f'), cRock: C('#a98d78'), cRock2: C('#8d7470'), cSnow: C('#fbfdff'),
    cS1: C('#7fe3d6'), cS2: C('#45c3d6'), cS3: C('#2a9ccb'), cS4: C('#2279b5'), cFoam: C('#f4fffb'), uLake: { value: lakeTex(new Uint8Array(1), 1) }, uFine: { value: new THREE.Vector2(1, 1) } };
  const land = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms: landU, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, fog: false,
    vertexShader: LAND_VS,
    fragmentShader: `uniform float uHaze, uTime, uEx, uSnow, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uLamp; uniform vec2 uWaveDir; uniform sampler2D uLake; uniform vec2 uRange, uFog, uFine; uniform vec3 uSun, uHorizon, uShade;
      uniform vec3 cSand, cG1, cG2, cG3, cG4, cAlp, cRock, cRock2, cSnow, cS1, cS2, cS3, cS4, cFoam;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${NOISE}
      void main(){
        vec2 q = vP / uCell; float w = fbm(q / 1700.0) - 0.5, b = fbm(q / 420.0) - 0.5; vec3 c;
        if (vC > 0.0) {
          float far = vC / uCell + w * 900.0;
          c = mix(cS1, cS2, stepAA(500.0, far)); c = mix(c, cS3, stepAA(2200.0, far)); c = mix(c, cS4, stepAA(6500.0, far));
          float d = vC / uCell + b * 260.0, breathe = sin(uTime * 0.7 + w * 14.0);
          float surf = min(uWave, 5.0); c = mix(c, cFoam, 1.0 - stepAA(150.0 + 25.0 * breathe + surf * (34.0 + 16.0 * breathe), d));
          float l2 = abs(d - 560.0 - 60.0 * breathe - surf * 90.0); c = mix(c, cFoam, (1.0 - stepAA(34.0, l2)) * 0.55 * step(0.42, vnoise(q / 900.0 + 3.0)));
          float gl = vnoise(vec2(q.x / 900.0 + uTime * 0.05, q.y / 170.0)); c = mix(c, cFoam, stepAA(0.90, gl) * 0.16 * (1.0 - min(1.0, uWave * 1.5)));
          if (uWave > 0.05) {   // rolling swell: a lighter face, a darker back, and white caps that grow with the height
            float ph = swell(vP, uWaveDir, uCell, uTime), cr = sin(ph), lee = smoothstep(300.0, 2200.0, vC / uCell), big = min(1.0, uWave / 3.0); vec2 k = vec2(dot(q, vec2(-uWaveDir.y, uWaveDir.x)) / 820.0, floor((ph - 1.5708) / 6.28318 + 0.5) * 3.7);
            c *= 1.0 + lee * big * (0.13 * stepAA(0.25, cos(ph + 0.5)) - 0.13 * stepAA(0.25, -cos(ph + 0.5)));
            float cap = vnoise(k) * 0.75 + vnoise(k * vec2(3.1, 1.0) + 5.0) * 0.25; float lip = cap - (0.80 - 0.20 * big) - (1.0 - cr) * 2.6 + b * 0.10; c = mix(c, cFoam, lee * stepAA(0.0, lip) * 0.94);   // widest mid-crest, tapering to points
          }
        } else {
          float t = clamp((vE - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0) + w * 0.34;
          c = mix(cG1, cG2, stepAA(0.10, t)); c = mix(c, cG3, stepAA(0.30, t)); c = mix(c, cG4, stepAA(0.56, t));
          float sl = length(vG);
          c = mix(c, cAlp, stepAA(uSnow - 900.0, vE + w * 500.0));
          float rk = sl + b * 0.22 + smoothstep(uSnow - 1100.0, uSnow, vE) * 0.14;
          c = mix(c, cRock, stepAA(0.52, rk)); c = mix(c, cRock2, stepAA(0.68, rk));
          c = mix(c, cSnow, stepAA(uSnow, vE + w * 500.0 - max(0.0, sl - 0.6) * 900.0));
          float sand = -vC / uCell + b * 420.0; c = mix(cSand, c, max(stepAA(260.0, sand), stepAA(22.0, vE + b * 14.0)));
          c *= 1.0 + 0.07 * (stepAA(0.06, b) - stepAA(0.06, -b));                      // brush marks
          /* Close to the eye: smaller strokes and tufts, so the ground is not one flat green. They fade out with distance. */
          float near = 1.0 - smoothstep(2500.0, 9000.0, vZ), f1 = fbm(vP / 95.0) - 0.5, f2 = vnoise(vP / vec2(16.0, 34.0));
          c *= 1.0 + near * (0.10 * smoothstep(0.05, 0.08, f1) - 0.13 * smoothstep(0.05, 0.08, -f1));
          c *= 1.0 - (1.0 - smoothstep(500.0, 2200.0, vZ)) * 0.12 * smoothstep(0.74, 0.79, f2);
          vec3 n = normalize(vec3(-vG.x * uEx * 1.9, 1.0, -vG.y * uEx * 1.9)); float l = dot(n, uSun) + b * 0.05;
          float s = max(1.0 - smoothstep(0.25, 0.30, l), smoothstep(0.0, 14.0, vS)) * (1.0 - 0.45 * uGrey);
          vec3 lit = mix(c, c * vec3(1.16, 1.12, 0.94) + 0.02, smoothstep(0.665, 0.70, l) * (1.0 - uGrey));
          lit = mix(lit, cSnow, uWhite * stepAA(0.02, b + (0.5 - sl) * 0.4) * 0.8);
          float lk = (texture2D(uLake, ((vP + uHalf) / uFine.x + 0.5) / uFine.y).r * 255.0 - 128.0) * 8.0;
          c = mix(lit, mix(c * vec3(0.44, 0.56, 0.62), uShade, 0.16), s);
          if (lk > -110.0) {   // lakes, reservoirs and wide rivers above sea level, drawn about 35 m wider so narrow ones still show
            vec3 lake = mix(cS2, cS3, stepAA(230.0 + w * 160.0, lk)); lake = mix(lake, cS4, stepAA(900.0 + w * 500.0, lk));
            lake = mix(lake, lake * vec3(0.62, 0.74, 0.86), smoothstep(10.0, 40.0, vS));
            c = mix(mix(c, cSand, stepAA(-85.0, lk) * 0.7), lake, stepAA(-35.0, lk));
          }
        }
        c = mix(c, dot(c, vec3(0.3, 0.6, 0.1)) * vec3(0.88, 0.98, 1.08), uGrey * 0.38) * (1.0 - 0.16 * uGrey);
        float lamp = uNight * uLamp * exp(-dot(vP, vP) / (uCell * uCell * 1300000.0)); vec3 warm = c * vec3(1.0, 0.72, 0.36);
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight)); c += warm * lamp * 0.75;
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` }));
  land.frustumCulled = false; group.add(land);

  /* Realistic style: the same land mesh with a satellite picture on it, soft light, and natural water where there is open sea. */
  const blank = new THREE.DataTexture(new Uint8Array([90, 100, 80, 255]), 1, 1); blank.colorSpace = THREE.SRGBColorSpace; blank.needsUpdate = true;
  const realU = { ...landU, uSat: { value: blank }, uSat2: { value: blank }, uSatOn: { value: 0 }, uSat2On: { value: 0 }, uIn: { value: 1 }, uTint: { value: new THREE.Vector4(1, 1, 1, 1) } };
  const cartoonMat = land.material, realMat = new THREE.ShaderMaterial({ uniforms: realU, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, fog: false, vertexShader: LAND_VS,
    fragmentShader: `uniform float uHaze, uTime, uEx, uCell, uHalf, uGrey, uWhite, uWave, uNight, uDusk, uSatOn, uSat2On, uIn; uniform vec2 uWaveDir, uFog, uRange; uniform vec3 uSun, uHorizon; uniform vec4 uTint; uniform sampler2D uSat, uSat2;
      varying vec2 vG, vP; varying float vE, vC, vS, vZ; ${NOISE}
      void main(){
        vec2 q = vP / uCell; vec3 img = texture2D(uSat, (vP / uHalf + 1.0) * 0.5).rgb; float e = max(abs(vP.x), abs(vP.y)) / uIn;
        if (uSat2On > 0.5 && e < 1.0) img = mix(img, texture2D(uSat2, (vP / uIn + 1.0) * 0.5).rgb, 1.0 - smoothstep(0.82, 1.0, e));
        float lum = dot(img, vec3(0.3, 0.6, 0.1));
        /* Water in the picture itself. The height data and the picture do not agree on every shore, so near the coast the picture decides. */
        float wet = uSatOn * smoothstep(0.98, 1.22, img.b / (img.g + 0.0015)) * smoothstep(1.2, 1.9, img.b / (img.r + 0.0015)) * (1.0 - smoothstep(0.10, 0.20, lum)) * smoothstep(-4200.0, -2600.0, vC / uCell) * (1.0 - smoothstep(25.0, 60.0, vE));
        img = mix(vec3(lum), img, uTint.w) * uTint.rgb;
        float t = clamp((vE - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0); img = mix(mix(vec3(0.11, 0.15, 0.07), vec3(0.20, 0.18, 0.13), t), img, uSatOn);
        vec3 n = normalize(vec3(-vG.x * uEx, 1.0, -vG.y * uEx)); float l = dot(n, uSun), sl = length(vG);
        float shade = mix(0.42, 1.34, smoothstep(-0.15, 1.0, l)) * (1.0 - 0.34 * smoothstep(0.0, 70.0, vS) * (1.0 - 0.7 * uGrey)); shade = mix(shade, 0.92, uGrey * 0.55);
        vec3 c = img * shade;
        float sn = uWhite * smoothstep(-0.10, 0.22, fbm(q / 420.0) - 0.42 + (0.35 - sl) * 0.5); c = mix(c, vec3(0.74, 0.79, 0.87) * shade, sn * 0.88);
        if (vC > 0.0 || wet > 0.01) {
          float d = max(0.0, vC / uCell), far = smoothstep(300.0, 9000.0, d), lee = smoothstep(300.0, 2400.0, d), big = min(1.0, uWave / 3.5);
          float ph = swell(vP, uWaveDir, uCell, uTime), cr = sin(ph), rip = fbm(q / 130.0 + uWaveDir * uTime * 0.35) - 0.5, rip2 = fbm(q / 52.0 - uWaveDir * uTime * 0.5) - 0.5;
          vec3 V = normalize(cameraPosition - vec3(vP.x, 0.0, vP.y)); vec3 wn = normalize(vec3((rip + rip2 * 0.6) * 0.30 - uWaveDir.x * cos(ph) * 0.16 * big * lee, 1.0, (rip2 - rip * 0.6) * 0.30 - uWaveDir.y * cos(ph) * 0.16 * big * lee));
          float fr = 0.03 + 0.75 * pow(1.0 - max(0.0, dot(wn, V)), 4.0); vec3 sea = mix(vec3(0.020, 0.105, 0.130), vec3(0.006, 0.034, 0.068), far);
          sea = sea * (0.86 + 0.9 * dot(wn, uSun) * 0.4) * (1.0 + 0.22 * big * lee * cos(ph + 0.5)); sea = mix(sea, uHorizon * mix(0.62, 0.8, uGrey), fr);
          sea += vec3(1.0, 0.93, 0.8) * pow(max(0.0, dot(reflect(-uSun, wn), V)), 90.0) * 0.55 * (1.0 - uGrey) * (1.0 - uNight);
          vec2 k = vec2(dot(q, vec2(-uWaveDir.y, uWaveDir.x)) / 620.0, floor((ph - 1.5708) / 6.28318 + 0.5) * 3.7); float cap = vnoise(k) * 0.7 + vnoise(k * vec2(3.3, 1.0) + 5.0) * 0.3;
          sea = mix(sea, vec3(0.72, 0.78, 0.80), lee * smoothstep(0.0, 0.22, cap - (0.84 - 0.20 * big) - (1.0 - cr) * 3.2 + rip2 * 0.16) * 0.62);
          c = mix(c, sea, max(max(smoothstep(90.0, 650.0, d), wet), (1.0 - uSatOn) * step(0.0, vC)));
          float br = sin(uTime * 0.6 + fbm(q / 1700.0) * 14.0), surf = 28.0 + min(uWave, 6.0) * (17.0 + 7.0 * br); c = mix(c, vec3(0.78, 0.82, 0.82), (1.0 - smoothstep(surf * 0.3, surf * 1.7, d + (rip + rip2) * 90.0)) * 0.55 * step(0.0, vC) * (1.0 - 0.9 * wet));
        }
        c = mix(c, dot(c, vec3(0.3, 0.6, 0.1)) * vec3(0.92, 0.99, 1.06), uGrey * 0.45) * (1.0 - 0.18 * uGrey);
        c = mix(c, c * vec3(0.13, 0.20, 0.40) + vec3(0.002, 0.005, 0.016), uNight) * mix(vec3(1.0), vec3(1.30, 0.84, 0.68), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze * 0.975);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` });

  /* Sides: the land is a block cut out of the world, so its edges show soil layers, or water over sand. */
  const DEPTH = HALF * 0.075, sideN = (N - 1) * 4, sp = new Float32Array(sideN * 6 * 3), sTop = new Float32Array(sideN * 6), sSea = new Float32Array(sideN * 6), sNor = new Float32Array(sideN * 6 * 3), sideIdx = [];
  for (const [f, n] of [[t => (N - 1) * N + t, [0, 1]], [t => N - 1 - t, [0, -1]], [t => (N - 1 - t) * N + N - 1, [1, 0]], [t => t * N, [-1, 0]]]) for (let t = 0; t < N - 1; t++) sideIdx.push([f(t), f(t + 1), n]);
  const sideGeo = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', sp, 3], ['aTop', sTop, 1], ['aSea', sSea, 1], ['normal', sNor, 3]]) sideGeo.setAttribute(n, new THREE.BufferAttribute(a, s));
  const side = new THREE.Mesh(sideGeo, new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false,
    uniforms: { ...U, uDepth: { value: DEPTH }, c1: C('#6fb557'), c2: C('#b98556'), c3: C('#9a6a48'), c4: C('#7b5342'), cW: C('#3fb2d2'), cW2: C('#2a86bd'), cSand: C('#e6c787') },
    vertexShader: 'attribute float aTop, aSea; varying float vT, vW, vZ; varying vec3 vP, vN; void main(){ vT = aTop; vW = aSea; vP = position; vN = normal; vec4 m = viewMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }',
    fragmentShader: `uniform float uHaze, uDepth, uNight, uDusk; uniform vec2 uFog; uniform vec3 uSun, uHorizon, uShade, c1, c2, c3, c4, cW, cW2, cSand; varying float vT, vW, vZ; varying vec3 vP, vN; ${NOISE}
      void main(){ float along = (vP.x + vP.z) / uDepth, w = fbm(vec2(along * 1.6, vP.y / uDepth * 2.0)) - 0.5, d = (vT - vP.y) / uDepth, y = -vP.y / uDepth + w * 0.16;
        vec3 soil = mix(c1, c2, stepAA(0.055, d + w * 0.04)); soil = mix(soil, c3, stepAA(0.34, y)); soil = mix(soil, c4, stepAA(0.70, y));
        vec3 sea = mix(cW, cW2, stepAA(0.22, y)); sea = mix(sea, cSand, stepAA(0.58, y)); sea = mix(sea, c3, stepAA(0.74, y));
        vec3 c = mix(soil, sea, stepAA(0.5, vW)); float l = dot(vN, uSun);
        c = mix(c, c * mix(vec3(1.0), uShade * 2.4, 0.5) * 0.72, 1.0 - smoothstep(0.0, 0.05, l));
        c = mix(c, c * vec3(0.13, 0.215, 0.45) + vec3(0.002, 0.007, 0.024), uNight) * mix(vec3(1.0), vec3(1.30, 0.80, 0.66), uDusk * (1.0 - uNight));
        c = mix(c, uHorizon, smoothstep(uFog.x, uFog.y, vZ) * uHaze);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` }));
  side.frustumCulled = false; group.add(side);

  function setHeights(ex) {
    landU.uEx.value = ex;
    /* Cast shadows: carry the shadow line across the grid, away from the sun. One pass, so it is quick enough for a button press. */
    const p = posAttr.array, ax = Math.abs(SUN.x), az = Math.abs(SUN.z), sx = SUN.x > 0 ? 1 : -1, sz = SUN.z > 0 ? 1 : -1, r = az / ax, drop = STEP * Math.hypot(1, r) * SUN.y / Math.hypot(ax, az), line = new Float32Array(N * N);
    for (let ii = 0; ii < N; ii++) { const i = sx > 0 ? N - 1 - ii : ii;
      for (let j = 0; j < N; j++) { const k = j * N + i, y = p[k * 3 + 1]; let s = y; const jf = j + sz * r;
        if (ii && jf >= 0 && jf <= N - 1) { const j0 = Math.min(N - 2, Math.floor(jf)), f = jf - j0, u = i + sx; s = Math.max(y, line[j0 * N + u] * (1 - f) + line[(j0 + 1) * N + u] * f - drop); }
        line[k] = s; shadow[k] = s - y; } }
    shAttr.needsUpdate = true;
    let v = 0; const put = (k, y, n) => { sp.set([p[k * 3], y, p[k * 3 + 2]], v * 3); sNor.set([n[0], 0, n[1]], v * 3); sTop[v] = p[k * 3 + 1]; sSea[v] = sea[k]; v++; };
    for (const [a, b, n] of sideIdx) { const ya = p[a * 3 + 1], yb = p[b * 3 + 1]; put(a, ya, n); put(a, -DEPTH, n); put(b, yb, n); put(b, yb, n); put(a, -DEPTH, n); put(b, -DEPTH, n); }
    for (const n of ['position', 'aTop', 'aSea', 'normal']) sideGeo.attributes[n].needsUpdate = true;
  }

  function setWater({ sea: mask, lake, m, fine }) {
    for (let k = 0; k < sea.length; k++) sea[k] = dem[k] <= 0 && mask[k] ? 1 : 0;
    if (lake.includes(1)) {
      const d = coastField(lake, m, fine), px = new Uint8Array(m * m); for (let k = 0; k < px.length; k++) px[k] = Math.max(0, Math.min(255, Math.round(128 + d[k] / 8)));
      landU.uLake.value.dispose(); landU.uLake.value = lakeTex(px, m); landU.uFine.value.set(fine, m);
    }
    coast.set(blur(coastField(sea, N, STEP), N)); coastAttr.needsUpdate = true; setHeights(landU.uEx.value);
  }

  const weather = createWeather({ group, U, HALF, cell: HALF / 24000, topY: ex => maxE * ex });
  const fair = { zenith: new THREE.Color(PAL.zenith), horizon: new THREE.Color(PAL.horizon), below: new THREE.Color(PAL.below) }, dull = { zenith: new THREE.Color('#7f93a6'), horizon: new THREE.Color('#d3dbe0'), below: new THREE.Color('#93a9b4') };
  let hasWeather = false;
  function setWeather(w) {
    hasWeather = !!w; if (!w) { weather.off(); U.uGrey.value = U.uWhite.value = U.uWave.value = 0; paintSky(0); return; }
    weather.set(w); if (w.waveFrom !== null && w.waveFrom !== undefined || w.windFrom !== undefined) { const to = ((w.waveFrom ?? w.windFrom) + 180) * Math.PI / 180; U.uWaveDir.value.set(Math.sin(to), -Math.cos(to)); }
  }
  const PAINT = { dusk: ['#5566b0', '#ff9d63', '#7a78ab'], night: ['#070f2b', '#22376c', '#0e1d42'], murk: ['#0d1424', '#1e2a44', '#111b30'] }, mixC = new THREE.Color();
  for (const k in PAINT) PAINT[k] = PAINT[k].map(c => new THREE.Color(c));
  function paintSky(g) {
    const n = U.uNight.value, d = U.uDusk.value * (1 - 0.75 * g);
    [[skyU.uZenith, 'zenith'], [U.uHorizon, 'horizon'], [skyU.uBelow, 'below']].forEach(([u, k], i) => u.value.lerpColors(fair[k], dull[k], g).lerp(PAINT.night[i], n).lerp(mixC.copy(PAINT.murk[i]), n * g).lerp(PAINT.dusk[i], d * (1 - 0.55 * n) * 0.85));
    if (flying) skyU.uBelow.value.copy(U.uHorizon.value);   // from a cockpit, haze runs on below the horizon
  }
  let flying = false;
  function setFlying(on) { if (on === flying) return; flying = on; U.uHaze.value = on ? 1 : 0.8; paintSky(U.uGrey.value); }
  function setSky(night, dusk, m) { U.uNight.value = night; U.uDusk.value = dusk; U.uMoon.value.set(m.lit, Math.max(0, Math.min(1, (m.up + 1.5) / 2))); U.uMoonAt.value.copy(m.at); U.uMoonSun.value.copy(m.toSun); paintSky(U.uGrey.value); }
  /* The sea point farthest from any coast, for the wave forecast. Null when there is no open water in view. */
  function openWater() { let b = -1; for (let k = 0; k < coast.length; k++) if (sea[k] && (b < 0 || coast[k] > coast[b])) b = k; return b < 0 || coast[b] < 2000 ? null : { x: -HALF + (b % N) * STEP, z: -HALF + Math.floor(b / N) * STEP }; }

  const SIDE = { cartoon: ['#6fb557', '#b98556', '#9a6a48', '#7b5342', '#3fb2d2', '#2a86bd', '#e6c787'], real: ['#4a5138', '#5b5140', '#4b4236', '#3a342c', '#1f5468', '#123a50', '#6f6552'] };
  const SKY = { cartoon: [PAL.zenith, PAL.horizon, PAL.below], real: ['#3f7fc0', '#d9e4ec', '#aebfca'] };
  let isReal = false;
  function setReal(on) {
    if (on === isReal) return; isReal = on; land.material = on ? realMat : cartoonMat; weather.setReal(on);
    ['c1', 'c2', 'c3', 'c4', 'cW', 'cW2', 'cSand'].forEach((k, i) => side.material.uniforms[k].value.set(SIDE[on ? 'real' : 'cartoon'][i])); ['zenith', 'horizon', 'below'].forEach((k, i) => fair[k].set(SKY[on ? 'real' : 'cartoon'][i])); paintSky(U.uGrey.value);
  }
  function setPicture(cv, us, half, aniso) {
    const x = new THREE.CanvasTexture(cv); x.colorSpace = THREE.SRGBColorSpace; x.flipY = false; x.anisotropy = aniso;
    if (half) { realU.uSat2.value = x; realU.uIn.value = half; realU.uSat2On.value = 1; } else { realU.uSat.value = x; realU.uSatOn.value = 1; }
    us ? realU.uTint.value.set(1.12, 1.12, 1.08, 1.12) : realU.uTint.value.set(1.35, 1.45, 1.5, 0.92);   // the Sentinel set is darker and redder
  }

  const fleet = createFleet(group, U, maxAircraft);
  return {
    group, setHeights, setWater, fleet,
    /* Metres to the nearest coast: positive over the sea. */
    room(x, z) { const i = Math.round((x + HALF) / STEP), j = Math.round((z + HALF) / STEP); return i < 0 || j < 0 || i >= N || j >= N ? -1 : coast[j * N + i]; },
    setWeather, openWater, setSky, setFlying, setReal, setPicture, lamp(on) { landU.uLamp.value = on ? 1 : 0; },
    update(t, near, far, camera, still) {
      U.uTime.value = t; let f = 0;
      if (hasWeather) { const n = weather.update(t, landU.uEx.value, still, camera); f = n.fog; U.uGrey.value = n.grey; U.uWhite.value = n.snow; U.uWave.value = n.wave; paintSky(n.grey); weather.face(camera.position); }
      U.uFog.value.set(near * (1 - 0.75 * f), far * (1 - 0.6 * f));
    }
  };
}

/* Lights: windows (part 6) glow at night; port red, starboard green and a white flash (7, 8, 9) show at night only. */
const bulb = (p, x, y, z, r = 0.085) => part(new THREE.SphereGeometry(r, 8, 6).translate(x, y, z), p, 0, [x, y, z]);
const lights = (x, y, z, tail) => [bulb(7, x, y, -z), bulb(8, x, y, z), bulb(9, tail[0], tail[1], 0, 0.1)];

/* Toy aircraft: rounded bodies with a dark outline. Nose toward +x, up +y, about 2 units long like the flat shapes.
   Part: 0 body, 1 trim in the aircraft's colour, 2 glass and tyres, 3 metal. Spin: 1 propeller, 2 rotor. */
function part(g, p, spin = 0, pivot = [0, 0, 0]) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); const n = g.attributes.position.count;
  g.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(n).fill(p), 1));
  const s = new Float32Array(n * 4); for (let k = 0; k < n; k++) s.set([...pivot, spin], k * 4); g.setAttribute('aSpin', new THREE.BufferAttribute(s, 4));
  return g;
}
const body = pts => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, r]) => new THREE.Vector2(r, x))).getPoints(22).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 14).rotateZ(-Math.PI / 2);
const ball = (x, y, z, a, b, c) => new THREE.SphereGeometry(1, 12, 9).scale(a, b, c).translate(x, y, z);
/* A flat outline in the x-z plane, given a soft rounded thickness. */
function slab(pts, thick, y = 0, bevel = 0.035) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z))), { depth: thick, bevelEnabled: true, bevelSize: bevel, bevelThickness: thick * 0.5, bevelSegments: 2, steps: 1 });
  return g.rotateX(Math.PI / 2).translate(0, y + thick / 2, 0);
}
const wing = (h, thick, y) => slab([...h, ...h.slice().reverse().map(([x, z]) => [x, -z])], thick, y);
const fin = (pts, thick) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: thick, bevelEnabled: true, bevelSize: 0.03, bevelThickness: thick * 0.5, bevelSegments: 2, steps: 1 }); return g.translate(0, 0, -thick / 2); };
const engine = (x, y, z, l, r) => [part(new THREE.CylinderGeometry(r, r * 0.8, l, 12).rotateZ(-Math.PI / 2).translate(x, y, z), 3), part(new THREE.CylinderGeometry(r * 0.74, r * 0.74, 0.02, 12).rotateZ(-Math.PI / 2).translate(x + l / 2 + 0.005, y, z), 2)];
const prop = (x, y, z, r) => { const p = [x, y, z]; return [part(ball(x, y, z, 0.07, 0.06, 0.06), 1), ...[0, Math.PI / 2].map(a => part(new THREE.BoxGeometry(0.025, r * 2, 0.075).rotateX(a).translate(x, y, z), 2, 1, p))]; };

const TOY = {
  heavy: { px: 58, make: () => [part(body([[-1, 0.02], [-0.72, 0.13], [-0.3, 0.2], [0.3, 0.215], [0.78, 0.19], [0.97, 0.09], [1.02, 0]]), 0),
    part(wing([[0.34, 0.1], [-0.3, 1.0], [-0.46, 1.0], [-0.22, 0.1]], 0.05, -0.08), 1), part(wing([[-0.68, 0.05], [-0.9, 0.42], [-1.02, 0.42], [-0.96, 0.05]], 0.035, 0.05), 1),
    part(fin([[-0.62, 0.12], [-0.92, 0.56], [-1.08, 0.56], [-0.98, 0.08]], 0.045), 1), part(ball(0.83, 0.1, 0, 0.1, 0.07, 0.12), 6), ...lights(-0.38, -0.05, 1.04, [-1.06, 0.6]),
    ...[-0.42, 0.42].flatMap(z => engine(0.12, -0.17, z, 0.3, 0.1))] },
  jet: { px: 48, make: () => [part(body([[-1, 0.02], [-0.7, 0.13], [-0.3, 0.185], [0.35, 0.195], [0.78, 0.17], [0.96, 0.08], [1.01, 0]]), 0),
    part(wing([[0.26, 0.1], [-0.2, 0.92], [-0.37, 0.92], [-0.18, 0.1]], 0.05, -0.07), 1), part(wing([[-0.7, 0.05], [-0.9, 0.38], [-1.02, 0.38], [-0.98, 0.05]], 0.035, 0.05), 1),
    part(fin([[-0.6, 0.12], [-0.9, 0.52], [-1.06, 0.52], [-0.98, 0.08]], 0.045), 1), part(ball(0.8, 0.09, 0, 0.1, 0.07, 0.115), 6), ...lights(-0.28, -0.04, 0.96, [-1.02, 0.56]),
    ...[-0.36, 0.36].flatMap(z => engine(0.13, -0.15, z, 0.26, 0.085))] },
  prop: { px: 40, make: () => [part(body([[-1, 0.03], [-0.6, 0.09], [-0.1, 0.2], [0.35, 0.225], [0.72, 0.19], [0.86, 0.1], [0.9, 0]]), 0),
    part(wing([[0.42, 0.06], [0.36, 1.05], [0.1, 1.05], [0.06, 0.06]], 0.055, 0.21), 1), part(wing([[-0.72, 0.03], [-0.78, 0.38], [-0.96, 0.38], [-0.98, 0.03]], 0.035, 0.04), 1),
    part(fin([[-0.62, 0.05], [-0.84, 0.42], [-1.02, 0.42], [-1, 0.03]], 0.045), 1), part(ball(0.28, 0.12, 0, 0.26, 0.13, 0.17), 6), ...lights(0.24, 0.23, 1.1, [-0.98, 0.46]),
    ...[-0.2, 0.2].map(z => part(ball(0.2, -0.31, z, 0.085, 0.085, 0.05), 2)), part(ball(0.68, -0.27, 0, 0.07, 0.07, 0.045), 2), ...prop(0.94, 0, 0, 0.36)] },
  heli: { px: 42, make: () => [part(ball(0.28, 0, 0, 0.46, 0.3, 0.29), 0), part(ball(0.5, 0.05, 0, 0.27, 0.22, 0.245), 6), ...lights(0.2, -0.05, 0.33, [-1.06, 0.45]),
    part(new THREE.CylinderGeometry(0.045, 0.1, 0.95, 10).rotateZ(Math.PI / 2).translate(-0.5, 0.08, 0), 1), part(fin([[-0.82, 0.05], [-0.96, 0.42], [-1.08, 0.42], [-1.02, 0.02]], 0.045), 1),
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 8).translate(0.2, 0.36, 0), 3), ...[0, Math.PI / 2].map(a => part(new THREE.BoxGeometry(1.9, 0.025, 0.09).rotateY(a).translate(0.2, 0.46, 0), 2, 2, [0.2, 0.46, 0])),
    ...[-0.22, 0.22].map(z => part(new THREE.CapsuleGeometry(0.028, 0.75, 3, 8).rotateZ(Math.PI / 2).translate(0.25, -0.4, z), 3))] },
  /* Boats: bow toward +x, waterline at y = 0. */
  cargo: { px: 46, make: () => [part(slab([[1, 0], [0.72, 0.2], [-0.95, 0.2], [-1, 0.14], [-1, -0.14], [-0.95, -0.2], [0.72, -0.2]], 0.24, 0.06), 1), part(slab([[0.86, 0], [0.68, 0.15], [-0.92, 0.15], [-0.92, -0.15], [0.68, -0.15]], 0.03, 0.22, 0.01), 3),
    part(new THREE.BoxGeometry(0.24, 0.42, 0.32).translate(-0.74, 0.42, 0), 0), part(new THREE.BoxGeometry(0.26, 0.09, 0.36).translate(-0.72, 0.54, 0), 6), part(new THREE.CylinderGeometry(0.05, 0.06, 0.2, 8).translate(-0.8, 0.72, 0), 1),
    ...[[0.46, 5, 1], [0.12, 0, 2], [-0.22, 1, 2]].flatMap(([x, p, n]) => Array.from({ length: n }, (_, k) => part(new THREE.BoxGeometry(0.29, 0.15, 0.32).translate(x, 0.33 + k * 0.16, 0), k ? 5 : p)))] },
  ferry: { px: 40, make: () => [part(slab([[1, 0], [0.66, 0.24], [-0.94, 0.24], [-0.94, -0.24], [0.66, -0.24]], 0.22, 0.06), 1), part(slab([[0.62, 0], [0.42, 0.2], [-0.82, 0.2], [-0.82, -0.2], [0.42, -0.2]], 0.2, 0.3, 0.02), 0),
    part(slab([[0.49, 0], [0.36, 0.215], [-0.7, 0.215], [-0.7, -0.215], [0.36, -0.215]], 0.05, 0.32, 0.01), 6), part(slab([[0.3, 0], [0.2, 0.16], [-0.55, 0.16], [-0.55, -0.16], [0.2, -0.16]], 0.14, 0.5, 0.02), 0), part(new THREE.CylinderGeometry(0.08, 0.1, 0.24, 10).translate(-0.34, 0.7, 0), 1)] },
  boat: { px: 27, make: () => [part(slab([[1, 0], [0.55, 0.34], [-0.9, 0.32], [-0.9, -0.32], [0.55, -0.34]], 0.3, 0.1), 1), part(new THREE.BoxGeometry(0.6, 0.42, 0.42).translate(-0.05, 0.5, 0), 0), part(new THREE.BoxGeometry(0.62, 0.15, 0.45).translate(-0.03, 0.56, 0), 6),
    part(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6).translate(-0.5, 0.7, 0), 3)] },
  sail: { px: 32, make: () => [part(slab([[0.95, 0], [0.4, 0.24], [-0.8, 0.2], [-0.8, -0.2], [0.4, -0.24]], 0.22, 0.08), 1), part(new THREE.CylinderGeometry(0.03, 0.03, 1.75, 6).translate(0.08, 1.0, 0), 3),
    part(fin([[0.0, 0.34], [0.0, 1.8], [-0.78, 0.34]], 0.05), 0), part(fin([[0.18, 0.34], [0.18, 1.55], [0.84, 0.3]], 0.05), 5)] },
  wake: { px: 1, bare: true, make: () => [part(slab([[0, 0], [-1.7, 0.62], [-1.35, 0.3], [-1.5, 0], [-1.35, -0.3], [-1.7, -0.62]], 0.012, 0.02, 0.01), 4)] },
  /* Home: a little house, front toward +z. The walls run below the ground so it sits well on a slope. */
  house: { px: 26, make: () => [part(new THREE.BoxGeometry(1.3, 1.6, 1.1).translate(0, 0.35, 0), 0),
    part(fin([[-0.8, 1.02], [0, 1.68], [0.8, 1.02]], 1.16), 1), part(new THREE.BoxGeometry(0.2, 0.6, 0.2).translate(0.4, 1.5, -0.25), 3),
    part(new THREE.BoxGeometry(0.3, 0.62, 0.08).translate(0, 0.31, 0.56), 1), ...[-0.42, 0.42].flatMap(x => [0.56, -0.56].map(z => part(new THREE.BoxGeometry(0.27, 0.32, 0.08).translate(x, 0.6, z), 6))),
    ...[-0.66, 0.66].flatMap(x => [-0.27, 0.27].map(z => part(new THREE.BoxGeometry(0.08, 0.32, 0.27).translate(x, 0.6, z), 6)))] }
};

/* Outline direction: normals averaged over every vertex at the same place, so the outline has no gaps at sharp edges. */
function outward(g) {
  const p = g.attributes.position, n = g.attributes.normal, m = new Map(), out = new Float32Array(p.count * 3), key = k => [p.getX(k), p.getY(k), p.getZ(k)].map(v => Math.round(v * 2000)).join();
  for (let k = 0; k < p.count; k++) { const s = m.get(key(k)) || [0, 0, 0]; s[0] += n.getX(k); s[1] += n.getY(k); s[2] += n.getZ(k); m.set(key(k), s); }
  for (let k = 0; k < p.count; k++) { const s = m.get(key(k)), l = Math.hypot(...s) || 1; out.set(s.map(v => v / l), k * 3); }
  g.setAttribute('aOut', new THREE.BufferAttribute(out, 3));
}

function createFleet(group, U, max) {
  const VERT = `attribute vec3 aOut; attribute vec4 aSpin; attribute float aPart; uniform float uTime, uNight; varying float vPart; varying vec3 vN, vC;
    vec3 spin(vec3 p, bool dir){ if (aPart > 6.5 && !dir) return aSpin.xyz + (p - aSpin.xyz) * step(0.35, uNight); if (aSpin.w < 0.5) return p; float a = uTime * (aSpin.w < 1.5 ? 17.0 : 11.0), c = cos(a), s = sin(a); vec3 o = dir ? vec3(0.0) : aSpin.xyz; p -= o;
      p = aSpin.w < 1.5 ? vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) : vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); return p + o; }`;
  const fill = new THREE.ShaderMaterial({ uniforms: { ...U, cBody: C('#fffaf0'), cGlass: C('#24506e'), cMetal: C('#c9d3dc'), cAccent: C('#f7b733') }, fog: false,
    vertexShader: VERT + 'void main(){ vPart = aPart; vC = instanceColor; vN = normalize(mat3(instanceMatrix) * spin(normal, true)); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(spin(position, false), 1.0); }',
    fragmentShader: `uniform vec3 uSun, uShade, cBody, cGlass, cMetal, cAccent; uniform float uNight, uDusk, uTime; varying float vPart; varying vec3 vN, vC;
      void main(){ vec3 c = vPart < 0.5 ? cBody : vPart < 1.5 ? vC : vPart < 2.5 ? cGlass : vPart < 3.5 ? cMetal : vPart < 4.5 ? vec3(0.93, 1.0, 0.98) : vPart < 5.5 ? cAccent : cGlass; float l = dot(normalize(vN), uSun);
        c = mix(c * mix(vec3(1.0), uShade * 2.4, 0.45) * 0.78, c, smoothstep(-0.05, 0.02, l)); c = mix(c, c * 1.1 + 0.05, smoothstep(0.72, 0.76, l));
        c = mix(c, c * vec3(0.52, 0.60, 0.88), uNight);
        if (vPart > 5.5 && vPart < 6.5) c = mix(c, vec3(1.0, 0.72, 0.28), smoothstep(0.2, 0.7, uNight));
        if (vPart > 6.5) c = vPart < 7.5 ? vec3(1.0, 0.10, 0.08) : vPart < 8.5 ? vec3(0.10, 1.0, 0.35) : vec3(1.0) * (uTime > 0.0 ? 0.25 + 0.75 * step(0.86, fract(uTime * 0.85)) : 1.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }` });
  const ink = new THREE.ShaderMaterial({ uniforms: { ...U, cInk: C('#1c2b45') }, side: THREE.BackSide, fog: false,
    vertexShader: VERT + 'void main(){ vPart = aPart; vC = instanceColor; vN = normal; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(aPart > 6.5 ? aSpin.xyz : spin(position + aOut * 0.05, false), 1.0); }',
    fragmentShader: 'uniform vec3 cInk; varying float vPart; varying vec3 vN, vC; void main(){ gl_FragColor = vec4(cInk, 1.0);\n#include <colorspace_fragment>\n}' });
  const sets = {}, m = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
  for (const k of Object.keys(TOY)) {
    const g = mergeGeometries(TOY[k].make()); outward(g);
    const mesh = [ink, fill].map(mat => { const im = new THREE.InstancedMesh(g, mat, max); im.count = 0; im.frustumCulled = false; if (mat !== ink || !TOY[k].bare) group.add(im); return im; });
    mesh[0].instanceColor = mesh[1].instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); mesh[1].instanceMatrix = mesh[0].instanceMatrix;
    sets[k] = { mesh, n: 0, px: TOY[k].px };
  }
  return {
    begin() { for (const k in sets) sets[k].n = 0; },
    /* p: position, r: track in radians, climb: rise over run on screen, unit: metres per pixel at the aircraft. */
    px: kind => TOY[kind].px,
    add(kind, p, r, climb, unit, size, color) {
      const s = sets[kind] || sets.jet; if (s.n >= max) return; const k = s.px * size * unit / 2, pitch = Math.max(-0.22, Math.min(0.22, climb));
      X.set(Math.sin(r), pitch, -Math.cos(r)).normalize(); Z.set(Math.cos(r), 0, Math.sin(r)); Y.crossVectors(Z, X);
      m.makeBasis(X.multiplyScalar(k), Y.multiplyScalar(k), Z.multiplyScalar(k)).setPosition(p); s.mesh[0].setMatrixAt(s.n, m);
      s.mesh[0].instanceColor.setXYZ(s.n, color.r, color.g, color.b); s.n++;
    },
    end() { for (const k in sets) { const s = sets[k]; for (const im of s.mesh) im.count = s.n; s.mesh[0].instanceMatrix.needsUpdate = true; s.mesh[0].instanceColor.needsUpdate = true; } }
  };
}
