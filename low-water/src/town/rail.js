import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 1987;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const jitter = a => (2 * rand() - 1) * a;
  const color = hex => new THREE.Color(hex);
  const tone = (c, f) => c.clone().multiplyScalar(f);
  const stone = color(memory ? 0xcabda7 : 0x8a8980);
  const shadow = color(memory ? 0x756d63 : 0x464a46);
  const iron = color(memory ? 0x265581 : 0x354146);
  const oxide = color(0x704434);
  const patina = color(0x495b60);
  const wear = memory ? 0.15 : 1;

  function tri(a, b, c, ca, cb = ca, cc = ca) {
    positions.push(...a, ...b, ...c);
    colors.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
  }

  function loft(layers, cap = true) {
    const n = layers[0][0].length;
    for (let k = 1; k < layers.length; k++) {
      const [a, ca] = layers[k - 1], [b, cb] = layers[k];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const f = 1 + jitter(0.07);
        const l = tone(ca, f), h = tone(cb, f);
        tri(a[i], a[j], b[j], l, l, h);
        tri(a[i], b[j], b[i], l, h, h);
      }
    }
    if (cap) {
      const [a, ca] = layers[0], [b, cb] = layers[layers.length - 1];
      for (let j = 2; j < n; j++) {
        tri(a[0], a[j], a[j - 1], ca);
        tri(b[0], b[j - 1], b[j], cb);
      }
    }
  }

  function square(x, y, z, w, d, cut = 0) {
    const l = x - w, r = x + w, f = z + d, b = z - d;
    if (!cut) return [[l, y, b], [l, y, f], [r, y, f], [r, y, b]];
    return [[l, y, b + cut], [l, y, f - cut], [l + cut, y, f], [r - cut, y, f],
      [r, y, f - cut], [r, y, b + cut], [r - cut, y, b], [l + cut, y, b]];
  }

  function block(x, bottom, top, w, d, c, bevel, roughness) {
    const t = wear * roughness;
    const levels = [[bottom, bevel, .52], [bottom + bevel, 0, .81],
      [top - bevel, 0, .94], [top, bevel, 1.06]];
    loft(levels.map(([y, inset, brightness], i) => {
      const ring = square(x, y, 0, w - inset, d - inset, bevel * 1.15);
      for (const v of ring) {
        v[0] += jitter(t);
        v[1] += jitter(t);
        v[2] += jitter(t);
      }
      return [ring, tone(c, brightness * (i === 0 && !memory ? .65 : 1))];
    }));
  }

  function streak(x, y, z, w, length, c) {
    const a = [x - w, y, z], b = [x + w, y, z];
    const mid = [x + jitter(w), y - length * .56, z];
    const low = [mid[0] + jitter(w), y - length, z];
    const faded = c.clone().lerp(stone, .45);
    tri(a, b, mid, c, c, faded);
    tri(a, mid, low, c, faded, faded);
  }

  loft([[square(0, -.032, 0, 4.2, .119), shadow], [square(0, .309, 0, 4.2, .119), shadow]]);
  for (const coping of [false, true]) {
    const n = coping ? 10 : 13;
    let left = -4.18;
    for (let i = 0; i < n; i++) {
      const right = i === n - 1 ? 4.18 : (i + 1) * 8.36 / n - 4.18 + jitter(.12);
      const x = (right + left) * .5, w = (right - left) * .5 - .005;
      const d = (coping ? .176 : .145) + jitter(.009) * wear;
      const y = (coping ? .403 : .28) + jitter(.009) * wear;
      const c = tone(stone, (coping ? 1.07 : .84) + jitter(.14));
      block(x, coping ? .281 : -.046, y, w, d, c, coping ? .013 : .019, .008);
      for (const s of [-1, 1]) {
        const z = (d + .004) * s;
        for (let j = 0; j < (memory ? 0 : 5); j++) {
          const dx = x + jitter(w - .064);
          const l = (coping ? .08 : .22) * (.21 + .79 * rand());
          streak(dx, y - .016, z + s * j * .0003, .006 + rand() * .013, l, tone(c, .61 + rand() * .28));
        }
        if (!memory && rand() < .42) {
          const u = x + jitter(w * .5), v = y - .015, dz = s * (d + .006);
          const a = [u, v, dz], b = [u + .038, v - .045, dz];
          const m = [u + .027, v - .04, dz];
          tri(a, b, m, shadow);
          tri(m, b, [u + .011, coping ? .292 : .017, dz], shadow);
        }
      }
      left = right;
    }
  }

  function diamond(x, y, z, w, d) {
    return [[x - w, y, z], [x, y, z + d], [x + w, y, z], [x, y, z - d]];
  }

  function stud(x, y, z, size, s, c) {
    const ring = [[x - size, y, z], [x, y + size, z], [x + size, y, z], [x, y - size, z]];
    const tip = [x, y, z + s * size * .66];
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4];
      tri(s > 0 ? b : a, s > 0 ? a : b, tip, tone(c, i < 2 ? 1.33 : .8));
    }
  }

  for (const s of [-1, 1]) {
    const x = 4.324 * s;
    block(x, -.037, .445, .17, .213, tone(stone, .76), .024, .004);
    block(x, .437, 1.312, .129, .157, stone, .021, .005);
    block(x, 1.302, 1.382, .148, .173, tone(stone, .87), .012, .003);
    block(x, 1.374, 1.467, .173, .205, tone(stone, 1.05), .018, .003);
    loft([[square(x, 1.465, 0, .143, .169, .018), stone],
      [square(x, 1.564, 0, .054, .064, .014), tone(stone, 1.2)]]);
    for (const side of [-1, 1]) {
      const z = .166 * side;
      const c = tone(stone, .71);
      loft([[square(x, .54, .15 * side, .068, .016), c],
        [square(x, 1.211, .15 * side, .068, .016), tone(stone, 1.06)]]);
      const metal = memory ? iron : iron.clone().lerp(oxide, .6);
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2;
        stud(x + .03 * Math.cos(a), 1.114 + .03 * Math.sin(a), z, .024, side, metal);
      }
      stud(x, 1.114, z + side * .004, .018, side, tone(metal, 1.5));
      if (!memory) {
        for (let j = 0; j < 8; j++) {
          const dx = jitter(.05);
          streak(x + dx, 1.09, z + side * (.0005 + j * .0002), .004 + rand() * .009,
            rand() * .43, stone.clone().lerp(oxide, rand() * .58 + .1));
        }
      }
    }
  }

  const missing = new Set(memory ? [] : [3, 9, 10, 17, 21]);
  const bends = { 1: [-.034, .04], 4: [-.134, .145], 8: [.16, -.077],
    11: [-.065, .065], 15: [-.036, .04], 16: [.098, -.119], 20: [.06, .093], 22: [.03, -.04] };
  const barX = i => (i - 11.5) * .36;
  const sag = i => memory ? 0 : -(.026 * Math.sin(i * .49) ** 2 + .112 * Math.exp(-((i - 9.5) ** 2) / 3.1));
  const upper = i => 1.135 + sag(i);
  const lower = i => .524 + sag(i) * .33;
  const bend = i => !memory && bends[i] || [0, 0];
  const forge = () => memory ? tone(iron, .84 + rand() * .32)
    : (rand() < .46 ? oxide.clone().lerp(iron, rand() * .76) : iron.clone().lerp(patina, rand() * .75));

  for (const high of [false, true]) {
    const layers = [];
    for (let i = -1; i <= 24; i++) {
      const x = Math.max(-4.214, Math.min(4.214, barX(i)));
      const [dx, dz] = bend(i);
      const z = high ? dz * .31 : 0;
      const y = high ? upper(i) : lower(i);
      const h = high ? .029 : .022;
      layers.push([[[x + dx * .31, y - h, z - .032], [x + dx * .31, y + h, z - .032],
        [x + dx * .31, y + h, z + .032], [x + dx * .31, y - h, z + .032]], forge()]);
    }
    loft(layers);
  }

  for (let i = 0; i < 24; i++) {
    const x = barX(i), y = upper(i), foot = lower(i);
    const [dx, dz] = bend(i);
    const c = forge();
    if (missing.has(i)) {
      for (const s of [-1, 1]) stud(x, foot, s * .0322, .014, s, tone(iron, .31));
      for (const s of [-1, 1]) stud(x, y, s * .0322, .021, s, tone(oxide, .45));
      continue;
    }
    const shaft = [
      [.376, .027, 0, tone(c, .68)], [foot, .022, 0, forge()],
      [.71, .021, 0, forge()], [.906, .021, -.1, memory ? tone(iron, 1.27) : forge()],
      [y, .022, .31, forge()], [y + .087, .019, .57, c]
    ];
    loft(shaft.map(([h, w, factor, shade]) => [square(x + dx * factor, h, dz * factor, w, w), shade]), false);
    for (const s of [-1, 1]) {
      stud(x + dx * .31, y, dz * .31 + s * .0324, .021, s, tone(c, 1.45));
      stud(x, foot, s * .0324, .015, s, tone(c, 1.2));
    }
    const tip = [[.069, .034, .032, tone(c, .72)], [.091, .036, .033, tone(c, 1.2)],
      [.109, .021, .021, c], [.166, .056, .033, forge()], [.32, .002, .002, tone(c, 1.36)]];
    loft(tip.map(([h, w, d, shade]) =>
      [diamond(x + (.31 + h * 2.4) * dx, y + h, (.31 + h * 2.4) * dz, w, d), shade]));
    loft([[square(x, .376, 0, .05, .05), tone(c, .57)],
      [square(x, .429, 0, .048, .048), c],
      [square(x, .442, 0, .033, .033), memory ? tone(iron, 1.12) : oxide]]);
    for (const s of [-1, 1]) {
      for (let j = 0; j < (memory ? 2 : 7); j++) {
        const t = j === 0 ? .39 : rand();
        const h = .71 + .196 * t;
        const x0 = x - .1 * dx * t + jitter(.011);
        const z0 = s * (.0215 + .00025 * j) - .1 * dz * t;
        const size = j === 0 ? .014 : .004 + rand() * .008;
        const paint = memory ? color(0x69859a) : (rand() < .5 ? color(0x915536) : color(0x405963));
        const l = size * (j === 0 ? .4 : rand() * 2);
        tri([x0 - size, h, z0], [x0 + size, h + .001, z0],
          [x0 + jitter(size), h - l, z0 + dz * l / 1.96], paint);
      }
    }
  }

  for (let i = 0; i < 23; i++) {
    if (missing.has(i) || missing.has(i + 1)) continue;
    const [a, b] = bend(i), [c, d] = bend(i + 1);
    const bridge = [];
    for (let j = 0; j <= 6; j++) {
      const t = j / 6;
      const arch = Math.sin(t * Math.PI);
      const x = barX(i + t) + (a * (1 - t) + c * t) * .5;
      const z = (b * (1 - t) + d * t) * .5;
      const y = upper(i) * (1 - t) + upper(i + 1) * t + .075 + .101 * arch;
      const angle = Math.atan(.88 * Math.cos(t * Math.PI));
      const w = .009 * Math.sin(angle), h = .009 * Math.cos(angle);
      bridge.push([[[x + w, y - h, z - .012], [x - w, y + h, z - .012],
        [x - w, y + h, z + .012], [x + w, y - h, z + .012]], forge()]);
    }
    loft(bridge, false);
  }

  if (!memory) {
    for (const i of [1, 2.3, 4.1, 7.9, 10, 10.6, 10.9, 14, 16.8, 20, 21.8]) {
      const x = barX(i);
      const s = rand() < .5 ? -1 : 1;
      for (let j = 0; j < 7; j++) {
        const c = color(0x57513a).lerp(color(0x9e926e), rand());
        const h = lower(i) + .029 + .001 * j;
        const x0 = x + jitter(.04), dx = .04 + jitter(.13);
        const w = .003 + .006 * rand(), end = .15 + jitter(.11);
        const knots = [[x0, h - .023, -.037], [x0 + dx * .2, h, -.025],
          [x0 + dx * .4, h + .004, .039], [x0 + dx * .62, h - .05, .054 + jitter(.013)],
          [x0 + dx * .79, .424, .118 + jitter(.03)], [x0 + dx, .41, .192 + jitter(.013)],
          [x0 + dx * 1.27, end, .182 + jitter(.012)]];
        const count = rand() < .54 ? 5 : 7;
        for (let k = 1; k < count; k++) {
          const [u, v, z] = knots[k - 1], [r, p, q] = knots[k];
          const a = [u, v, s * z], b = [u + w, v, s * z];
          const t = [r, p, q * s];
          tri(a, b, t, c);
          if (k < count - 1) tri(t, b, [r + w, p, s * q], c);
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide})));
  return group;
}
