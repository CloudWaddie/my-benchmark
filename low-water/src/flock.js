import * as THREE from 'three';

const tau = 2 * Math.PI;
const { sin, cos } = Math;

function silhouette(migrant) {
  const points = [], colors = [], indices = [];
  const ink = new THREE.Color();
  function point(x, y, z, color) {
    colors.push(...ink.setHex(color).toArray());
    return points.push([x, y, z]) - 1;
  }
  const neck = migrant ? 0.135 : 0;
  const body = [
    [-0.28, 0.012, 0.064, 0.008],
    [-0.15, 0.008, 0.033, 0.024],
    [-0.035, 0, 0.056, 0.052],
    [0.09, 0.005, 0.048, 0.048],
    [0.132, 0.018, 0.023, 0.024],
    [0.17 + neck, 0.035, 0.036, 0.035],
    [0.21 + neck, 0.03, 0.018, 0.015],
    [0.261 + neck, 0.019, 0.001, 0.001],
  ];
  for (const [z, y, w, h] of body) {
    const start = point(0, y + h, z, 0x272d35);
    point(w, y, z, 0x171d24);
    point(0, y - h, z, 0x10161c);
    point(-w, y, z, 0x171d24);
    if (start) {
      for (let i = 0; i < 4; i++) {
        const a = start + i, b = start + (i + 1) % 4;
        indices.push(a - 4, b - 4, a, a, b - 4, b);
      }
    }
  }
  indices.push(0, 1, 2, 0, 2, 3);
  const wingStart = points.length;
  for (const side of [-1, 1]) {
    let last;
    for (const [x, front, back] of [
      [0.025, 0.081, -0.099], [0.15, 0.047, -0.147],
      [0.265, 0.104, -0.131], [0.385, 0.069, -0.144],
    ]) {
      const n = point(x * side, 0.01, front, 0x2a3036);
      point(x * side, -0.014, back, 0x12181f);
      if (last !== undefined) indices.push(last, n, n + 1, last, n + 1, last + 1);
      last = n;
    }
    const center = point(0.39 * side, 0.001, -0.039, 0x1d242a);
    let prev = last;
    for (const [x, z] of [
      [0.546, 0.02], [0.487, 0.008], [0.561, -0.029], [0.492, -0.03],
      [0.553, -0.079], [0.479, -0.066], [0.525, -0.119],
      [0.455, -0.106], [0.483, -0.15],
    ]) {
      const next = point(x * side, -0.012, z, 0x12181f);
      indices.push(center, prev, next);
      prev = next;
    }
    indices.push(center, prev, last + 1, center, last + 1, last);
  }
  return { points, colors, indices, wingStart };
}

function birds(random) {
  const rook = silhouette(false), goose = silhouette(true);
  const colors = [], indices = [], flights = [];
  function add(shape, x, y, z, speed) {
    const start = colors.length / 3;
    colors.push(...shape.colors);
    indices.push(...shape.indices.map(i => start + i));
    const migrant = shape === goose;
    flights.push({
      shape, start, x, y, z, speed, migrant, phase: random() * tau,
      size: (migrant ? 1.52 : 1) * (0.93 + random() * 0.16),
      beat: tau * ((migrant ? 2.54 : 3.36) + random() * 0.58),
    });
  }
  for (let i = 0; i < 7; i++) {
    add(rook, 7 + random() * 6, 14 + random() * 4, i * tau / 7, 0.54 + random() * 0.18);
  }
  for (const lane of [0, 1, -1, 2, -2, -3, -4, 3, 5, 6, 7, 9]) {
    add(goose, -2.7 * Math.abs(lane) + random(), 20.5 + random(), 2.1 * lane + random(), 8.6);
  }

  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(new Float32Array(colors.length), 3);
  geometry.setAttribute('position', position.setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    side: THREE.DoubleSide, vertexColors: true,
  }));
  mesh.frustumCulled = false;
  mesh.name = 'The rookery';

  function update(t, memory, ending) {
    mesh.material.color.setRGB(1 + memory * 0.7, 1 + memory * 0.15, 1 - memory * 0.2)
      .multiplyScalar(1 - ending * 0.65);
    for (const f of flights) {
      const p = f.phase, s = t * f.speed, a = s + f.z;
      let x, y, z, heading, bank, size = f.size;
      if (f.migrant) {
        const pass = Math.floor((s + 213) / 480);
        const slope = 0.17 + 0.13 * sin(2.4 * pass);
        x = (s + 213) % 480 - 240 + f.x + 0.52 * sin(t + p);
        y = f.y + 0.44 * sin(t * 0.69 + p);
        z = -32 + 14 * sin(4 * pass) + x * slope + f.z + 0.36 * sin(t * 0.59 + p);
        heading = Math.atan2(1, slope) - 0.025 * cos(t * 0.59 + p);
        bank = 0.09 * cos(t * 0.8 + p);
        size *= 1 - THREE.MathUtils.smoothstep(Math.abs(x), 140, 210);
      } else {
        x = 13 + f.x * sin(a) + 1.7 * sin(t * 0.44 + p);
        y = f.y + 1.3 * sin(a + p) + 0.55 * sin(t * 0.97 + p);
        z = -12 + f.x * 0.88 * cos(a) + 1.3 * cos(t * 0.52 + p);
        heading = Math.atan2(f.x * f.speed * cos(a) + 0.748 * cos(t * 0.44 + p),
          -f.x * f.speed * 0.88 * sin(a) - 0.676 * sin(t * 0.52 + p));
        bank = -0.38 + 0.21 * sin(a * 2 + p) + 0.12 * sin(3 * a);
      }
      const glide = cos(t * (f.migrant ? 0.61 : 1.37) + p);
      const effort = THREE.MathUtils.smoothstep(glide, f.migrant ? -0.99 : 0.05, f.migrant ? -0.65 : 0.73);
      const beat = t * f.beat + p;
      const elbow = 0.13 + 0.05 * sin(t * 2 + p) + effort * (0.1 + 0.59 * sin(beat));
      const tip = -0.08 + effort * (0.91 * sin(beat - 0.76) - 0.17);
      const fold = effort * (0.5 + 0.5 * cos(beat));
      y -= 0.032 * effort * sin(beat - 0.3);
      const pitch = (f.migrant ? 0.04 : 0.17 * cos(a + p)) + 0.03 * effort * cos(beat);
      const sh = sin(heading), ch = cos(heading), sb = sin(bank), cb = cos(bank);
      const sp = sin(pitch), cp = cos(pitch), ce = cos(elbow), se = sin(elbow);
      const ct = cos(tip), st = sin(tip);
      for (let i = 0; i < f.shape.points.length; i++) {
        let [u, v, w] = f.shape.points[i];
        if (i >= f.shape.wingStart) {
          const arm = Math.min(0.24, Math.abs(u) - 0.025);
          const hand = Math.abs(u) - 0.025 - arm;
          u = Math.sign(u) * (0.025 + arm * ce + hand * ct * (1 - 0.24 * fold));
          v += arm * se + hand * st;
          w -= hand * fold * 0.41;
        }
        const right = u * cb - v * sb, up = u * sb + v * cb;
        const forward = w * cp - up * sp;
        position.setXYZ(f.start + i,
          x + size * (ch * right + sh * forward),
          y + size * (up * cp + w * sp),
          z + size * (ch * forward - sh * right));
      }
    }
    position.needsUpdate = true;
  }
  return { mesh, update };
}

function wind(random) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    -1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0,
  ], 3));
  const seeds = Float32Array.from({ length: 256 * 4 }, random);
  geometry.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4));
  const uniforms = { time: { value: 0 }, memory: { value: 0 }, ending: { value: 0 } };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec4 seed;
      uniform float time, memory, ending;
      varying vec2 local;
      varying vec4 tint;
      varying float leaf;
      void main() {
        float p = seed.x * 74.0;
        leaf = step(0.855, seed.w);
        float gust = sin(time * 0.83 + seed.y * 4.);
        float drift = time * (0.53 + seed.z * 0.69 + leaf * 0.51);
        vec2 xz = seed.xy * 36. + vec2(drift, -drift * 0.32);
        xz += vec2(gust * 0.86, sin(time * 0.71 + p) * 0.49);
        xz = mod(xz - modelMatrix[3].xz + 18., 36.) - 18.;
        float lift = sin(time * 1.17 + p) * 0.18 + gust * 0.24;
        float height = 0.55 + 5.4 * seed.z * seed.z + lift;
        height = mix(height, 0.13 + seed.z * 0.72 + lift * 0.6 + 0.14 * gust * gust, leaf);
        vec4 mv = modelViewMatrix * vec4(xz.x, height, xz.y, 1.);
        float dist = length(mv.xyz);
        float fade = (1. - smoothstep(9., 17.8, dist)) * smoothstep(0.45, 1.5, dist);
        float roll = p + time * (0.64 + 3.1 * leaf) + gust;
        vec2 size = vec2(0.026, 0.021) * (0.9 + seed.w * 0.54);
        size += leaf * vec2(0.027, -0.005);
        size.y *= 0.38 + 0.62 * abs(sin(p + time * (1.77 + leaf * 4.)));
        size *= smoothstep(0., 0.15, fade);
        mv.xy += mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * (position.xy * size);
        local = position.xy;
        vec3 white = mix(vec3(1.22, 1.28, 1.27), vec3(1.85, 0.74, 0.15), memory);
        vec3 ochre = mix(vec3(0.19, 0.13, 0.074), vec3(0.5, 0.21, 0.04), memory);
        tint.rgb = mix(white, ochre, leaf) * (1. - 0.72 * ending);
        tint.a = fade * (0.68 + 0.16 * sin(roll * 2.) + 0.16 * memory);
        tint.a *= mix(memory, 1.0, step(0.26, seed.w)) * (1. - ending * 0.44);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec2 local;
      varying vec4 tint;
      varying float leaf;
      void main() {
        vec2 uv = local;
        vec2 wool = vec2((uv.x + 0.21) * 1.14, uv.y);
        float tuft = 1. - smoothstep(0.13, 0.92, length(wool));
        float stem = (1. - smoothstep(0., 0.12, abs(uv.y + uv.x * uv.x * 0.25)))
          * smoothstep(-0.2, 0.2, uv.x) * (1. - smoothstep(0.72, 1., uv.x));
        float edge = abs(uv.y - uv.x * uv.x * 0.28) + pow(abs(uv.x), 1.5);
        float blade = 1. - smoothstep(0.76, 1., edge);
        float alpha = mix(max(tuft, stem), blade, leaf);
        gl_FragColor = vec4(tint.rgb * (1. + leaf * uv.y * 0.55), tint.a * alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.name = 'Seed down';
  function update(time, memory, ending, camera) {
    camera.getWorldPosition(mesh.position);
    mesh.position.y = 0;
    uniforms.time.value = time;
    uniforms.memory.value = memory;
    uniforms.ending.value = ending;
  }
  return { mesh, update };
}

export function flock() {
  let seed = 1999;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const group = new THREE.Group();
  const sky = birds(random), down = wind(random);
  group.add(sky.mesh, down.mesh);
  function update(time, memory, ending, camera) {
    sky.update(time, memory, ending);
    down.update(time, memory, ending, camera);
  }
  return { group, update };
}
