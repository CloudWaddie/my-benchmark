import * as THREE from 'three';

function terrainMap() {
  let state = 1999;
  const rand = () => ((state = Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const size = 512;
  const data = new Uint8ClampedArray(size * size * 4);
  const index = (x, y) => ((x & 511) + (y & 511) * size);
  const noise = new Float32Array(size * size);
  for (let n = 4; n <= size; n *= 2) {
    const grid = Float32Array.from({ length: n * n }, () => rand() - .5);
    const weight = .54 * Math.pow(4 / n, .31);
    for (let y = 0; y < size; y++) {
      const v = y * n / size;
      const row = Math.floor(v) * n;
      const next = (row + n) % grid.length;
      const t = v % 1;
      const fy = t * t * (3 - 2 * t);
      for (let x = 0; x < size; x++) {
        const u = x * n / size;
        const i = Math.floor(u);
        const j = (i + 1) % n;
        const s = u % 1;
        const fx = s * s * (3 - 2 * s);
        const a = grid[row + i] * (1 - fx) + grid[row + j] * fx;
        const b = grid[next + i] * (1 - fx) + grid[next + j] * fx;
        noise[y * size + x] += weight * (a * (1 - fy) + b * fy);
      }
    }
  }

  const cells = 24;
  const sites = Float32Array.from({ length: cells * cells * 2 }, () => .05 + rand() * .9);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const k = index(x, y);
      const u = (x + noise[k] * 9) * cells / size;
      const v = (y + noise[index(y, x + 73)] * 9) * cells / size;
      const ix = Math.floor(u), iy = Math.floor(v);
      let first = 10, second = 10;
      for (let j = iy - 1; j <= iy + 1; j++) {
        for (let i = ix - 1; i <= ix + 1; i++) {
          const q = 2 * (((i + cells) % cells) + ((j + cells) % cells) * cells);
          const dx = i + sites[q] - u, dy = j + sites[q + 1] - v;
          const r = dx * dx + dy * dy;
          second = Math.min(second, Math.max(first, r));
          first = Math.min(first, r);
        }
      }
      const edge = (Math.sqrt(second) - Math.sqrt(first)) * 12;
      const grit = noise[k] - noise[index(x + 1, y + 1)];
      data[k * 4] = 128 + noise[k] * 198;
      data[k * 4 + 1] = 153 + grit * 390 + Math.max(0, 1 - edge * .34) * 42
        - Math.max(0, 1 - edge * 1.22) * 236;
      data[k * 4 + 2] = 128;
      data[k * 4 + 3] = 128;
    }
  }

  for (let i = 0; i < 2350; i++) {
    const x = Math.floor(rand() * size), y = Math.floor(rand() * size);
    const radius = 1.1 + 5.8 * rand() ** 6;
    const stretch = 1 + rand() * .74, tilt = rand() - .5, tint = rand() * 103;
    const n = Math.ceil(radius * 1.45);
    for (let j = -n; j <= n; j++) {
      for (let h = -n; h <= n; h++) {
        const dx = (h + j * tilt) / radius, dy = j * stretch / radius;
        const r = dx * dx + dy * dy + rand() * .17;
        const k = index(x + h, y + j) * 4 + 2;
        if (r < 1) data[k] = 131 + tint - 45 * r - 81 * (dy + dx * .43);
        else if (r < 1.94) data[k] = Math.min(data[k], 60 + (r - 1) * 68);
      }
    }
  }

  for (let i = 0; i < 530; i++) {
    const x = rand() * size, y = rand() * size;
    const angle = rand() * 6.28;
    for (let j = 0; j < 15; j++) {
      const a = angle + rand() * 2.9;
      const length = 4 + rand() * 17, tone = 142 + rand() * 114;
      const dx = Math.cos(a), dy = Math.sin(a);
      for (let h = 0; h < length; h += .66) {
        const u = Math.floor(x + dx * h + .013 * h * h);
        const v = Math.floor(y + dy * h);
        data[index(u, v + 1) * 4 + 3] = 66;
        data[index(u, v) * 4 + 3] = tone;
      }
    }
  }
  const texture = new THREE.DataTexture(new Uint8Array(data.buffer), size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

const vertexShader = `
  #include <fog_pars_vertex>
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.)).xyz;
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = `
  #include <fog_pars_fragment>
  varying vec3 world;
  uniform sampler2D earth;
  uniform float time, memory, ending;

  float lane(float x) {
    x = abs(x);
    return min(x, abs(x - 34.));
  }

  float paving(vec2 p, float wear) {
    vec2 q = p * vec2(3.77, 5.92);
    vec2 pixel = fwidth(q);
    q.x += fract(floor(q.y) * .4653);
    vec2 id = floor(q);
    vec2 f = fract(q) - .5;
    float tone = fract(52.982 * fract(dot(id, vec2(.06711, .00583))));
    vec2 box = abs(f) - vec2(.397, .366) + wear * .035;
    float gap = length(max(box, 0.)) + min(0., max(box.x, box.y)) - .069;
    float aa = .018 + min(.25, (pixel.x + pixel.y) * .28);
    float joint = smoothstep(-aa, aa, gap);
    float rim = smoothstep(-.12, -.02, gap) * (f.y + f.x * .6);
    float light = .84 + tone * .38 - .32 * rim;
    return mix(mix(light, .47, joint), .92, smoothstep(.3, 1., pixel.x + pixel.y));
  }

  void main() {
    vec2 p = world.xz;
    vec3 view = normalize(cameraPosition - world);
    mat2 rot = mat2(.8, .6, -.6, .8);
    vec4 basin = texture2D(earth, p / 89.);
    vec4 bank = texture2D(earth, rot * p / 27. + .37);
    vec4 silt = texture2D(earth, p / 5.83);
    vec4 grit = texture2D(earth, rot * p / 1.28);
    vec4 sand = texture2D(earth, p / .39);
    vec2 warp = vec2(silt.r, grit.r) - .5;
    vec4 broken = texture2D(earth, rot * p / 16. + warp * .011);
    float field = .53 * basin.r + .31 * bank.r + .16 * silt.r;
    float rough = silt.r - .5 + .45 * (grit.r - .5);
    float bare = 1. - memory;
    float radius = max(abs(p.x), abs(p.y));
    float plaza = 1. - smoothstep(8.9, 9.04, radius + .19 * rough);
    float x = lane(p.x), z = lane(p.y);
    float d = min(x, z);
    float shoulder = d + (.44 * rough + .46 * (bank.r - .5)) * (.3 + bare);
    float road = 1. - smoothstep(2.73, 2.98, shoulder);
    float run = abs(abs(d - 1.29 + rough * .09) - .74);
    float track = (1. - smoothstep(.04, .31, run)) * smoothstep(2.75, 4., max(x, z));
    float gutter = 1. - smoothstep(.07, .57, abs(shoulder - 2.77));
    float deposit = smoothstep(.49, .78, .43 * bank.r + .44 * silt.r + .13 * grit.r
      + .23 * gutter - .07 * track) * bare;
    float cover = 1. - max(road, plaza) * (1. - deposit);
    float stones = (silt.b - .5) * (.5 + bank.r) + .68 * (grit.b - .5);
    float clumps = smoothstep(.415, .685, .6 * bank.r + .4 * silt.r + .12 * memory + .09 * gutter);
    float grass = clumps * cover;
    float damp = smoothstep(.45, .74, field + gutter * .05 - rough * .03);
    float cracks = smoothstep(.28, .65, bank.r + .45 * rough);

    vec3 clay = mix(vec3(.292, .267, .238), vec3(.447, .387, .302), basin.r);
    vec3 lawn = mix(vec3(.235, .28, .164), vec3(.529, .543, .295), bank.r);
    vec3 soil = mix(clay, lawn, memory);
    vec3 tar = mix(vec3(.241, .239, .232), vec3(.365, .354, .321), memory);
    tar *= 1. + .26 * (bank.r - .5) - .17 * track - .18 * gutter;
    tar += vec3(.053, .045, .032) * smoothstep(1.97, 2.72, shoulder) * bare;
    float block = paving(p + warp * .031, rough);
    vec3 stone = mix(vec3(.327, .306, .275), vec3(.515, .467, .393), memory) * block;
    vec3 col = mix(mix(tar, stone, plaza), soil, cover);

    float chips = (grit.g - .6) * .63 + (sand.g - .6) * .68;
    float crust = (silt.g - .60) * (cover * (.31 + .83 * cracks) + .12);
    float faults = (broken.g - .60) * smoothstep(.49, .73, silt.r + bank.r * .24);
    float textureLight = 1. + (.23 + .17 * cover) * rough + .31 * (grit.r - .5) + .35 * (sand.r - .5)
      + chips + bare * (crust + faults * (1. - .78 * plaza - .34 * cover));
    col *= max(.12, textureLight) * (1. - bare * damp * .28);
    col += vec3(.38, .348, .312) * stones * (.17 + .95 * max(cover, gutter));
    col += vec3(.245, .24, .23) * (sand.b - .5) * (1. - cover);
    col += mix(vec3(.564, .433, .239), vec3(.337, .387, .142), memory) *
      grass * (.13 + (silt.a - .5) * 1.54 + (grit.a - .5));
    col *= 1. + .41 * (basin.r - .5);

    float depth = field + gutter * .054 - .033 * road + .06 * deposit + .17 * ending
      + .09 * (grit.r - .5) + .033 * (silt.g - .6);
    float water = smoothstep(.658, .686, depth) * bare;
    float shore = smoothstep(.60, .665, depth) * bare;
    vec2 drift = p * vec2(.18, 1.3) + vec2(time * .018, time * .021);
    float wave = texture2D(earth, drift).r - .5;
    float sky = pow(max(0., 1. - abs(view.y) + .115 * wave), 2.5);
    vec3 reflection = mix(vec3(.24, .261, .267), vec3(.683, .718, .709), sky);
    col *= 1. - .26 * shore;
    col += vec3(.125, .14, .155) * sky * bare * (.28 + damp * .84 + chips + .44 * track * road);
    col = mix(col, reflection, water * .86);
    col *= 1. - ending * .21;
    gl_FragColor = vec4(pow(max(col, vec3(.012)), vec3(2.2)), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float dist = length(cameraPosition - world);
    float mist = 1. - exp(-fogDensity * fogDensity * dist * dist);
    mist += (1. - mist) * min(.27, dist * .005) * (1. - memory);
    vec3 haze = fogColor + vec3(.295,.18,.087) * pow(max(0., dot(-view, normalize(vec3(-.29,.33,-.921)))), 6.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, mist);
  }
`;

export function ground() {
  const uniforms = {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    earth: { value: terrainMap() },
    time: { value: 0 }, memory: { value: 0 }, ending: { value: 0 }
  };
  const geometry = new THREE.PlaneGeometry(270, 204).rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, fog: true });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, -.015, 38);
  function update(time, memory, ending) {
    uniforms.time.value = time;
    uniforms.memory.value = memory;
    uniforms.ending.value = ending;
  }
  return { mesh, update };
}
