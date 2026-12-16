import * as THREE from 'three';

const crest = [
  [0, 3], [9, 5], [14, 12], [22, 19], [27, 37], [30, 35], [33, 51],
  [37, 54], [41, 72], [44, 64], [47, 67], [56, 40], [62, 47], [69, 45],
  [75, 58], [80, 61], [87, 88], [89, 86], [93, 64], [99, 53], [104, 69],
  [108, 71], [115, 54], [127, 38], [136, 57], [140, 60], [145, 78],
  [149, 69], [152, 69], [156, 56], [163, 45], [169, 48], [175, 41],
  [184, 58], [189, 57], [194, 65], [199, 82], [201, 76], [204, 90],
  [209, 72], [213, 67], [216, 71], [220, 54], [231, 43], [238, 58],
  [246, 68], [248, 65], [252, 72], [257, 54], [263, 49], [268, 40],
  [276, 52], [281, 51], [289, 70], [293, 72], [296, 87], [301, 74],
  [306, 71], [312, 48], [316, 53], [324, 43], [330, 26], [337, 24],
  [346, 10], [353, 5], [360, 3]
];

const tau = 2 * Math.PI;
const { sin, cos, floor } = Math;
const { lerp, smoothstep } = THREE.MathUtils;

function summit(t) {
  const d = t * 360;
  let i = 1;
  while (d > crest[i][0]) i++;
  const [a, low] = crest[i - 1], [b, high] = crest[i];
  return lerp(low, high, (d - a) / (b - a));
}

export function build(memory = false) {
  let seed = 13277;
  function random() {
    seed = Math.imul(seed, 1664525) + 1013904223 | 0;
    return (seed >>> 0) / 4294967296;
  }
  function field(n) {
    const v = Array.from({ length: n }, () => random() * 2 - 1);
    return t => {
      const f = (t - floor(t)) * n, k = floor(f);
      return lerp(v[k], v[(k + 1) % n], smoothstep(f - k, 0, 1));
    };
  }

  const positions = [], colors = [];
  function vertex(p, color, shade) {
    positions.push(p.x, p.y, p.z);
    colors.push(color.r * shade, color.g * shade, color.b * shade);
  }
  const normal = new THREE.Vector3(), edge = new THREE.Vector3();
  function face(a, b, c, layer) {
    normal.subVectors(b.p, a.p).cross(edge.subVectors(c.p, a.p)).normalize();
    const sun = Math.max(0, -0.79 * normal.z - 0.5 * normal.x + 0.36 * normal.y);
    const light = 0.79 + sun * (memory ? 0.44 : 0.29) + 0.1 * normal.y
      + (random() - 0.5) * (0.06 + layer * 0.038);
    vertex(a.p, a.tint, light);
    vertex(b.p, b.tint, light);
    vertex(c.p, c.tint, light);
  }

  function fir(p, height, layer, shade) {
    const width = height * (0.096 + 0.064 * random());
    const angle = Math.atan2(p.x, -p.z) + 0.38 * (random() - 0.5);
    const dx = cos(angle), dz = sin(angle);
    const bend = (random() - 0.5) * width * 0.68;
    const point = (u, v, offset) => {
      const x = width * u + bend * v;
      return new THREE.Vector3(p.x + x * dx - dz * offset, p.y + height * v, p.z + x * dz + dx * offset);
    };
    const tint = new THREE.Color(layer ? (memory ? 0x435446 : 0x39474b)
      : (memory ? 0x2e4032 : 0x28373a)).multiplyScalar(shade);
    function crown(w, h, y, offset) {
      vertex(point(-w, y + 0.13 * random(), offset), tint, 0.98);
      vertex(point(w, y + 0.13 * random(), offset), tint, 0.8);
      vertex(point(0, h, offset), tint, 1.24);
    }
    if (layer) {
      crown(1, 1, -0.12, 0);
    } else {
      crown(1.18, 0.78, -0.19, 0);
      crown(0.91, 0.9, 0.18, 0.07);
      crown(0.56, 1, 0.46, 0.14);
    }
  }

  function ridge(layer, count, radii, heights, palette, trees) {
    const broad = field(9), fold = field(27), rib = field(69), spur = field(135);
    const fine = field(251), shore = field(17), grove = field(42);
    const [bottom, forest, rock, stone] = palette.map(c => new THREE.Color(c));
    const rows = radii.map((radius, j) => {
      const h = heights[j];
      return Array.from({ length: count }, (_, i) => {
        const t = (i + 1 + 0.32 * (random() - 0.5)) / count % 1;
        const a = t * tau;
        const valley = smoothstep(Math.min(t, 1 - t) * 360, layer === 1 ? 3 : 7, t < 0.5 ? 32 : 39);
        const g = t + (1 - h) * (0.009 * fold(t) + 0.012 * sin(a * 5));
        const ribbing = rib(g) + 0.53 * spur(g) + 0.33 * fine(g);
        const relief = 0.68 * broad(t) + 0.48 * fold(t) + 0.23 * ribbing;
        const peak = layer === 2 ? summit(t) + valley * (7 * ribbing + 6 * (random() - 0.5))
          : layer === 1 ? 2 + valley * (33 + relief * 16)
            : 0.6 + valley * (15.5 + relief * 9);
        const r = radius + shore(t) * (layer * 3 + 4)
          - h * (layer * 3 + 3) * ribbing + random() * 1.5;
        const y = lerp(-5, peak, h) + valley * h * (1 - h) * (17 * ribbing + 9 * fold(g));
        const rake = (1 - h) * (0.033 * layer + 0.014) * sin(7 * a + layer);
        const p = new THREE.Vector3(sin(a + rake) * r, y, -cos(a + rake) * r);
        const tint = bottom.clone().lerp(forest, smoothstep(y + 2 * grove(t), 0, 8))
          .lerp(rock, smoothstep(y + 7 * ribbing, 19, 50))
          .lerp(stone, smoothstep(y + 12 * spur(g) + 9 * rib(g), 59, 84))
          .multiplyScalar(1 + (0.1 + layer * 0.035) * ribbing + 0.10 * grove(g));
        return { p, tint };
      });
    });
    for (let j = 1; j < rows.length; j++) {
      for (let i = 0; i < count; i++) {
        const k = (i + 1) % count;
        const a = rows[j - 1][i], b = rows[j - 1][k], c = rows[j][i], d = rows[j][k];
        if ((a.p.y - d.p.y) ** 2 < (b.p.y - c.p.y) ** 2) {
          face(a, b, d, layer); face(a, d, c, layer);
        } else {
          face(a, b, c, layer); face(b, d, c, layer);
        }
      }
    }
    const last = rows.length - 1;
    for (let n = 0; n < trees; n++) {
      const t = (n + random()) / trees;
      const j = last - floor(random() ** 2.3 * (layer ? 2 : 3));
      const stand = grove(t);
      if (stand < -0.65) continue;
      const size = 3 + floor(2 * (stand + 1));
      for (let m = 0; m < size; m++) {
        const f = (1 + t + m * (0.00048 + random() * 0.0008)) % 1 * count;
        const i = floor(f), k = (i + 1) % count;
        const p = rows[j][i].p.clone().lerp(rows[j][k].p, f - i);
        if (j !== last) p.lerp(rows[j - 1][i].p, 0.37 * (1 - (f - i)) * Math.abs(sin(13 * m + n)));
        if (p.y < 3) continue;
        const height = (layer ? 3.1 : 5.4) * (0.49 + random() * 0.74 + 0.18 * stand);
        fir(p, height, layer, 0.79 + random() * 0.46);
      }
    }
  }

  ridge(0, 288, [125, 136, 149, 160, 171, 180], [0, 0.18, 0.4, 0.59, 0.78, 1],
    memory ? [0x736b50, 0x46583c, 0x6c7155, 0x968c72] : [0x58564e, 0x344346, 0x565f5e, 0x747a77], 520);
  ridge(1, 336, [191, 201, 212, 222, 233], [0, 0.31, 0.56, 0.81, 1],
    memory ? [0x435049, 0x536451, 0x6a7163, 0x948977] : [0x424f56, 0x435157, 0x535e65, 0x74797a], 214);
  ridge(2, 576, [244, 255, 266, 274, 281, 286], [0, 0.29, 0.52, 0.73, 0.9, 1],
    memory ? [0x596260, 0x5e6a66, 0x727675, 0xb5a58c] : [0x525c67, 0x4d5b64, 0x616975, 0x9d9e9b], 0);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
    vertexColors: true, side: THREE.DoubleSide
  })));
  return group;
}
