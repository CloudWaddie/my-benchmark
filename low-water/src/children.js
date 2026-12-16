import * as THREE from 'three';

const tau = Math.PI * 2;
const { sin, cos, min, max } = Math;
const { smoothstep, degToRad: radians } = THREE.MathUtils;

const vertex = `
  attribute float joint;
  attribute float flutter;
  attribute vec3 dye;
  uniform mat4 pose[24];
  uniform float clock;
  varying vec3 tint;
  varying vec3 p;
  varying float edge;
  void main() {
    mat4 bone = pose[int(joint)];
    p = (bone * vec4(position,1.)).xyz;
    float wave = sin(33.*p.x + clock*19.) + .55*sin(52.*p.z - clock*25.);
    p += flutter * vec3(.011*wave,.009*wave,.014*sin(clock*22.)+.019);
    vec4 eye = modelViewMatrix * vec4(p,1.);
    vec3 n = normalize(normalMatrix * mat3(bone) * normal);
    edge = 1. - abs(dot(n,normalize(eye.xyz)));
    tint = dye * (.79 + .26*n.y - .13*n.x);
    gl_Position = projectionMatrix * eye;
    #ifdef ECHO
      vec2 offset = n.xy*(.006 + .0028*sin(89.*p.y+floor(clock*15.)));
      gl_Position.xy += vec2(projectionMatrix[0][0],projectionMatrix[1][1])*offset;
    #endif
    #ifdef TRACE
      tint = dye;
      gl_Position.z -= .00012 * gl_Position.w;
    #endif
  }
`;

const fragment = `
  uniform float exposure;
  uniform float clock;
  varying vec3 p;
  varying vec3 tint;
  varying float edge;
  float grain(vec2 uv) {
    vec3 v = fract(uv.xyx * vec3(.1031,.11369,.13787));
    v += dot(v, v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  void main() {
    float s = floor(clock * 15.);
    float dust = grain(gl_FragCoord.xy + s);
    float tooth = grain(floor(vec2(p.y*211.+p.x*17., p.x*80.+p.z*41.) + s*.2));
    float alpha = exposure * (.63 + .4*dust + .24*tooth);
    #if defined(ECHO)
      float light = smoothstep(.41,.93,edge + tooth*.2);
      gl_FragColor = vec4(2.,1.63,1.17, alpha*light*(.26+.36*dust));
    #elif defined(TRACE)
      gl_FragColor = vec4(tint, alpha*(.17+.42*tooth));
    #else
      float rim = pow(max(edge,0.), 2.7);
      float dark = 1.-smoothstep(.048,.18,tint.r);
      vec3 chalk = vec3(1.75,1.39,.92);
      vec3 c = tint * (.95 + .45*tooth) + chalk*(.02 + .84*rim);
      gl_FragColor = vec4(c, alpha*(.39+.39*rim+.34*dark));
    #endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function figure(girl) {
  const root = new THREE.Group();
  root.scale.setScalar(1.05);
  const bones = [];
  const pose = Array.from({ length: 24 }, () => new THREE.Matrix4());
  function joint(parent, x = 0, y = 0, z = 0) {
    const b = new THREE.Object3D();
    b.position.set(x, y, z);
    b.index = bones.length;
    bones.push(b);
    if (parent) parent.add(b);
    return b;
  }
  const positions = [],
    indices = [],
    joints = [],
    dyes = [],
    motion = [],
    strokes = [];
  const skin = 0xffc79a,
    socks = 0xf4ebca,
    wool = 0xb82023,
    denim = 0x88502d;
  const leather = 0x351d18,
    ink = 0x261d20,
    collar = 0xffe8ac;
  const shirt = girl ? wool : 0xe4b576;
  const trousers = girl ? 0x453539 : denim;

  function point(b, colour, x, y, z, flutter = 0) {
    const i = joints.length;
    positions.push(x, y, z);
    joints.push(b.index);
    dyes.push(colour.r, colour.g, colour.b);
    motion.push(flutter);
    return i;
  }
  function line(b, path, colour = 0xffdda4) {
    const c = new THREE.Color(colour);
    let last;
    for (const xyz of path) {
      const i = point(b, c, ...xyz);
      if (last !== undefined) strokes.push(last, i);
      last = i;
    }
  }
  function loft(b, colour, rows, shape, n = 16, closed = false) {
    const c = new THREE.Color(colour);
    const start = joints.length;
    rows.forEach(([y, rx, rz = rx, z = 0, wind = 0], r) => {
      for (let j = 0; j < n; j++) {
        const a = (j * tau) / n;
        const v = [rx * sin(a), y, z + rz * cos(a), wind];
        if (shape) shape(v, a, r);
        const i = point(b, c, ...v);
        if (r) {
          const next = j === n - 1 ? i - n + 1 : i + 1;
          indices.push(i - n, next - n, i, i, next - n, next);
        }
      }
    });
    if (closed) {
      const top = start + (rows.length - 1) * n;
      for (let i = 1; i < n - 1; i++) {
        indices.push(start, start + i + 1, start + i, top, top + i, top + i + 1);
      }
    }
    return (row, from, to, step = 1) => {
      for (let j = from; j < to; j += step) {
        const i = start + row * n;
        strokes.push(i + (j % n), i + ((j + 1) % n));
      }
    };
  }
  const pelvis = joint(null);
  const spine = joint(pelvis);
  const head = joint(spine, 0, 0.407, -0.022);
  const hem = joint(pelvis);
  loft(spine, shirt, [
    [-0.043, 0.085, 0.065],
    [-0.032, 0.112, 0.08],
    [0.006, 0.12, 0.084],
    [0.04, 0.121, 0.08],
    [0.072, 0.113, 0.076],
    [0.16, 0.109, 0.073],
    [0.237, 0.12, 0.083],
    [0.296, 0.132, 0.076],
    [0.333, 0.13, 0.064],
    [0.36, 0.085, 0.055],
    [0.373, 0.034, 0.035],
  ])(2, 0, 16);
  loft(spine, skin, [
    [0.34, 0.045],
    [0.433, 0.042],
  ]);
  loft(spine, collar, [
    [0.342, 0.082, 0.061],
    [0.36, 0.085, 0.06],
    [0.381, 0.052, 0.047],
  ])(1, 0, 16);
  function skirt() {
    loft(
      hem,
      trousers,
      [
        [-0.211, 0.179, 0.144, 0.034, 1],
        [-0.196, 0.179, 0.144, 0.034, 1],
        [-0.105, 0.144, 0.107, 0.011, 0.48],
        [0.017, 0.115, 0.081],
        [0.048, 0.103, 0.071],
      ],
      (v, a, r) => {
        const pleat = (4 - r) * 0.003 * sin(10 * a);
        v[0] += sin(a) * pleat;
        v[2] += cos(a) * pleat;
        v[1] += (4 - r) * 0.007 * cos(a);
      },
      40
    )(1, 0, 40);
    for (let k = 0; k < 10; k++) {
      const a = (k * tau) / 10;
      line(
        hem,
        [
          [0.12 * sin(a), -0.031, 0.086 * cos(a)],
          [0.18 * sin(a), -0.199 + 0.028 * cos(a), 0.035 + 0.145 * cos(a), 1],
        ],
        0xa58380
      );
    }
    line(spine, [
      [0, 0.35, -0.064],
      [0, 0.22, -0.086],
      [0, 0.07, -0.081],
      [0, 0.002, -0.088],
    ]);
  }
  if (!girl) {
    loft(pelvis, denim, [
      [-0.077, 0.087, 0.06],
      [-0.045, 0.121, 0.088],
      [0.027, 0.115, 0.085],
      [0.076, 0.113, 0.078],
    ]);
    loft(
      spine,
      denim,
      [
        [0.049, 0.115, 0.085],
        [0.118, 0.111, 0.08],
        [0.219, 0.116, 0.089],
        [0.251, 0.118, 0.09],
      ],
      (v, a, r) => {
        v[1] -= r * 0.032 * sin(a) ** 2;
      }
    )(3, 0, 16);
    for (const side of [-1, 1]) {
      const strap = [
        [0.198, 0.02, 0.008, 0.079],
        [0.248, 0.02, 0.008, 0.09],
        [0.326, 0.02, 0.009, 0.062],
        [0.355, 0.02, 0.011, 0.039],
        [0.363, 0.02, 0.014, 0],
        [0.355, 0.02, 0.011, -0.04],
        [0.326, 0.02, 0.009, -0.065],
        [0.247, 0.02, 0.008, -0.08],
        [0.208, 0.02, 0.008, -0.078],
      ];
      loft(
        spine,
        denim,
        strap,
        (v, a, r) => {
          v[0] += side * (r === 0 ? -0.034 : r === 1 ? 0.023 : 0.071);
          if (r === 4) {
            v[1] += v[2];
            v[2] = 0;
          } else if (r > 4) v[2] = 2 * strap[r][3] - v[2];
        },
        8
      );
      const x = side * 0.058;
      line(
        spine,
        [
          [x, 0.211, -0.078],
          [x, 0.326, -0.059],
          [x, 0.361, 0.001],
          [x, 0.326, 0.056],
          [x * 0.33, 0.247, 0.09],
          [x * -0.47, 0.202, 0.085],
        ],
        0xd5a270
      );
    }
    line(spine, [
      [-0.052, 0.177, 0.075],
      [-0.04, 0.117, 0.08],
      [0.035, 0.117, 0.08],
      [0.049, 0.177, 0.076],
      [-0.052, 0.177, 0.075],
    ]);
  }
  loft(head, skin, [
    [-0.024, 0.03, 0.039, -0.045],
    [-0.01, 0.056, 0.061, -0.026],
    [0.028, 0.076, 0.084, -0.012],
    [0.069, 0.082, 0.092, -0.006],
    [0.124, 0.077, 0.084],
    [0.158, 0.026, 0.039],
  ]);
  loft(head, skin, [
    [0.021, 0.013, 0.009, -0.092],
    [0.032, 0.014, 0.018, -0.093],
    [0.067, 0.008, 0.007, -0.092],
  ]);
  loft(
    head,
    ink,
    [
      [
        girl ? -0.048 : 0.031,
        girl ? 0.095 : 0.082,
        girl ? 0.096 : 0.089,
        girl ? 0.024 : 0.014,
        girl ? 0.68 : 0.02,
      ],
      [girl ? -0.026 : 0.046, 0.101, 0.106, 0.017, girl ? 0.57 : 0.06],
      [0.072, 0.093, 0.109, 0.003],
      [0.114, 0.09, 0.095],
      [0.147, 0.071, 0.078],
      [0.167, 0.041, 0.045],
      [0.174, 0.001, 0.001],
    ],
    (v, a, r) => {
      if (r < 3) {
        const fringe = smoothstep(-cos(a), 0.36, 0.76);
        v[1] += max(0, 0.072 - v[1]) * fringe + 0.006 * sin(9 * a);
        v[3] *= 1 - fringe;
      }
      v[0] -= (0.012 * r) / 6;
    },
    28
  )(0, 0, 28);
  for (const side of [-1, 1]) {
    line(
      head,
      [
        [side * 0.021, 0.167, 0.047],
        [side * 0.063, 0.132, 0.075],
        [side * 0.084, 0.081, 0.063],
        [side * 0.086, girl ? -0.032 : 0.021, 0.062, girl ? 0.68 : 0],
      ],
      0xdda575
    );
  }
  const limbs = [-1, 1].map((side) => {
    const thigh = joint(pelvis, side * 0.061);
    const shin = joint(thigh, 0, -0.286);
    const foot = joint(shin, 0, -0.27);
    const arm = joint(spine, side * 0.123, 0.305);
    const sleeve = joint(arm, 0, -0.196);
    const hand = joint(sleeve, 0, -0.172);
    const leg = [
      [-0.313, 0.024],
      [-0.29, 0.041],
      [-0.244, 0.042],
      [-0.176, 0.049],
      [-0.092, 0.055],
      [-0.032, 0.061],
      [0.013, 0.049],
    ];
    loft(thigh, girl ? skin : denim, girl ? leg.slice(0, 5) : leg);
    if (!girl) {
      loft(thigh, denim, [
        [-0.225, 0.058],
        [-0.208, 0.059],
        [-0.202, 0.055],
        [-0.077, 0.064],
        [0, 0.058],
      ])(1, 0, 16);
      line(thigh, [
        [side * 0.059, -0.031, 0.004],
        [side * 0.067, -0.095, 0.005],
        [side * 0.057, -0.218, 0.005],
      ]);
    }
    loft(shin, skin, [
      [-0.269, 0.024],
      [-0.128, 0.036, 0.042, 0.008],
      [-0.077, 0.038, 0.042, 0.009],
      [-0.028, 0.036],
      [0.011, 0.039],
      [0.028, 0.022],
    ]);
    loft(shin, socks, [
      [-0.273, 0.029],
      [-0.224, 0.028],
      [-0.179, 0.032, 0.037, 0.006],
      [-0.142, 0.038, 0.045, 0.009],
      [-0.128, 0.039, 0.045, 0.009],
    ])(3, 0, 16);
    loft(
      foot,
      leather,
      [
        [-0.059, 0.037, 0.086, -0.045],
        [-0.047, 0.042, 0.091, -0.046],
        [-0.026, 0.04, 0.09, -0.043],
        [-0.01, 0.037, 0.061, -0.017],
        [0.018, 0.032, 0.042],
        [0.023, 0.023, 0.03],
      ],
      null,
      16,
      true
    )(1, 0, 16);
    line(foot, [
      [-0.035, -0.024, -0.084],
      [0, -0.012, -0.08],
      [0.035, -0.024, -0.084],
    ]);
    loft(arm, shirt, [
      [-0.219, 0.023],
      [-0.194, 0.038],
      [-0.158, 0.038],
      [-0.114, 0.042],
      [-0.035, 0.047],
      [0.009, 0.043],
      [0.033, 0.023],
      [0.039, 0.002],
    ])(3, 0, 16);
    loft(sleeve, girl ? shirt : skin, [
      [-0.183, 0.021],
      [-0.17, 0.027],
      [-0.149, 0.029],
      [-0.132, 0.034],
      [-0.07, 0.037],
      [-0.021, 0.034],
      [0.009, 0.036],
      [0.029, 0.013],
    ])(2, 0, 16);
    line(
      sleeve,
      [
        [side * 0.028, -0.151, 0.004],
        [side * 0.037, -0.082, 0.007],
        [side * 0.037, -0.005, 0.006],
      ],
      girl ? 0xe77b68 : 0xffc595
    );
    loft(
      hand,
      skin,
      [
        [-0.084, 0.011, 0.016, -0.009],
        [-0.071, 0.021, 0.032],
        [-0.048, 0.024, 0.035],
        [-0.023, 0.021, 0.029],
        [0.006, 0.019],
      ],
      null,
      16,
      true
    );
    line(hand, [
      [0, -0.018, -0.027],
      [-side * 0.02, -0.042, -0.037],
      [-side * 0.022, -0.058, -0.026],
    ]);
    return { side, thigh, shin, foot, arm, sleeve, hand };
  });
  if (girl) skirt();

  const body = new THREE.BufferGeometry();
  body.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  body.setAttribute('joint', new THREE.Float32BufferAttribute(joints, 1));
  body.setAttribute('dye', new THREE.Float32BufferAttribute(dyes, 3));
  body.setAttribute('flutter', new THREE.Float32BufferAttribute(motion, 1));
  body.setIndex(indices);
  body.computeVertexNormals();
  const drawing = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(body.attributes)) drawing.setAttribute(name, a);
  drawing.setIndex(strokes);
  const uniforms = { pose: { value: pose }, exposure: { value: 0 }, clock: { value: 0 } };
  const material = {
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms,
  };
  const fill = new THREE.Mesh(body, new THREE.ShaderMaterial(material));
  const echo = new THREE.Mesh(
    body,
    new THREE.ShaderMaterial({ ...material, defines: { ECHO: 1 }, side: THREE.BackSide })
  );
  const chalk = new THREE.LineSegments(
    drawing,
    new THREE.ShaderMaterial({ ...material, defines: { TRACE: 1 } })
  );
  fill.frustumCulled = chalk.frustumCulled = echo.frustumCulled = false;
  root.add(fill, echo, chalk);

  function run(t, opacity) {
    const distance = t * 3.03;
    const radius = 1.6;
    const bend = max(0, distance - 10.4);
    const turn = min(bend / radius, tau / 4);
    const bank = sin(turn * 2);
    const drift = (girl ? -0.18 : 0.2) * sin(1.8 * t) + 0.05 * sin(t * 3.1);
    root.position.set(
      radius * (1 - cos(turn)) + max(0, bend - (radius * tau) / 4) + drift * cos(turn),
      0,
      -min(10.4, distance) - radius * sin(turn) + drift * sin(turn)
    );
    root.rotation.y = -turn - 0.072 * cos(1.8 * t);
    const phase = (t * (girl ? 1.661 : 1.716) + (girl ? 0.29 : 0.08)) % 1;
    const step = phase * tau;
    const swing = cos(step - 0.41);
    const glance = girl ? smoothstep(t, 0.65, 1.25) * (1 - smoothstep(t, 1.48, 2.12)) : 0;
    const reach = girl ? 0 : smoothstep(t, 0.64, 0.85) * (1 - smoothstep(t, 0.99, 1.35));
    pelvis.position.set(0.017 * sin(step), 0.611 - 0.034 * cos(2 * step - 1.21), 0);
    pelvis.rotation.set(0, 0.129 * swing, 0.044 * sin(step) - 0.14 * bank);
    spine.rotation.set(
      -0.21 + 0.025 * sin(2 * step),
      -0.32 * swing - 0.57 * glance,
      -0.05 * sin(step - 0.35) - 0.088 * bank,
      'YXZ'
    );
    head.rotation.set(
      0.162 + 0.024 * cos(2 * step) - 0.08 * glance,
      0.12 * swing - 1.17 * glance,
      0.09 * glance
    );
    hem.rotation.set(-0.064 + 0.082 * cos(2 * step), -0.165 * sin(step), -0.166 * cos(step));
    for (const { side, thigh, shin, foot, arm, sleeve, hand } of limbs) {
      const p = (phase + (side < 0 ? 0.5 : 0)) % 1;
      const upper = cycle(hips, p);
      const lower = cycle(knees, p);
      thigh.rotation.set(radians(upper), -0.067 * side, 0.06 * side, 'ZXY');
      shin.rotation.x = radians(lower - upper);
      foot.rotation.x = radians(cycle(ankles, p) - lower);
      const stretch = side === 1 ? reach : 0;
      arm.rotation.set(
        radians(cycle(shoulders, p)) * (1 - stretch) + 1.32 * stretch,
        0,
        side * (0.17 + 0.07 * sin(step) + 0.31 * glance),
        'ZXY'
      );
      sleeve.rotation.set(1.31 + 0.235 * side * swing - 0.85 * stretch, side * 0.23, 0, 'YXZ');
      hand.rotation.set(-0.14 + 0.119 * sin(step), side * 0.55, -0.11 * side);
    }
    pelvis.updateMatrixWorld();
    for (const b of bones) pose[b.index].copy(b.matrixWorld);
    uniforms.clock.value = t;
    uniforms.exposure.value = opacity * (0.96 + 0.04 * sin(21 * t));
  }
  return { root, run };
}

const hips = [34, 23, 3, -16, -25, -14, 9, 38, 55, 48];
const knees = [7, -19, -32, -50, -88, -116, -109, -71, -26, 6];
const ankles = [3, 0, -13, -48, -77, -79, -62, -29, -3, 6];
const shoulders = [-42, -53, -40, -15, 11, 32, 42, 32, 9, -19];
function cycle(keys, p) {
  const f = p * keys.length;
  const i = Math.floor(f);
  const u = f - i;
  const a = keys[(i + 9) % 10],
    b = keys[i],
    c = keys[(i + 1) % 10],
    d = keys[(i + 2) % 10];
  return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
}

export function children() {
  const group = new THREE.Group();
  const runners = [figure(true), figure(false)];
  group.add(...runners.map((r) => r.root));
  group.visible = false;
  let origin = null;
  function update(time, memory, ending = 0, chase = null) {
    const opacity = smoothstep(memory, 0.065, 0.85) * (1 - smoothstep(ending, 0, 0.64));
    if (opacity <= 0) {
      group.visible = false;
      origin = null;
      return;
    }
    if (origin === null) origin = time;
    const elapsed = chase===null?(time-origin)%18:(chase-.62)*.89;
    group.visible = false;
    runners.forEach(({ root, run }, i) => {
      const t = elapsed - 0.58 * i;
      const fade=chase===null?smoothstep(t,5.01,6.04):smoothstep(t,3.1,3.95)
      const alpha = opacity * smoothstep(t, 0, 0.38) * (1 - fade);
      root.visible = alpha > 0.001;
      if (root.visible) {
        group.visible = true;
        run(t, alpha);
      }
    });
  }
  return { group, update };
}
