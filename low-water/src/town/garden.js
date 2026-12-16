import * as THREE from 'three'

export function build(memory = false) {
  const group = new THREE.Group()
  const xyz = [],
    rgb = []
  const V = (x, y, z) => new THREE.Vector3(x, y, z)
  const { sin, cos, PI, pow, abs, exp } = Math
  let seed = 2799
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const pick = (then, now) => (memory ? then : now)
  const tint = (c, s) => new THREE.Color(c).multiplyScalar(s)
  function tri(a, b, c, col) {
    const { r, g, b: blue } = col.isColor ? col : new THREE.Color(col)
    for (const p of [a, b, c]) {
      xyz.push(p.x, p.y, p.z)
      rgb.push(r, g, blue)
    }
  }
  function quad(a, b, c, d, col) {
    tri(a, b, c, col)
    tri(c, d, a, col)
  }
  function tube(path, radius, color, n = 5, caps = false) {
    let prev, side
    path.forEach((p, i) => {
      const dir = (path[i + 1] || p)
        .clone()
        .sub(path[i - 1] || p)
        .normalize()
      const up = side || (abs(dir.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0))
      const other = dir.clone().cross(up).normalize()
      side = other.clone().cross(dir)
      const ring = Array.from({ length: n }, (_, j) => {
        const a = (j * PI * 2) / n
        return p
          .clone()
          .addScaledVector(side, radius * cos(a))
          .addScaledVector(other, radius * sin(a))
      })
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n
        if (prev) quad(prev[j], prev[k], ring[k], ring[j], color)
        if (caps && (!i || i === path.length - 1)) tri(p, ring[j], ring[k], color)
      }
      prev = ring
    })
  }
  function plank(at, x, y, z, w, h, d, c) {
    const corners = Array.from({ length: 8 }, (_, i) =>
      at(x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2),
    )
    for (const [a, b, g, f, s] of [
      [0, 1, 3, 2, 0.86],
      [4, 5, 7, 6, 1],
      [0, 4, 6, 2, 0.75],
      [1, 5, 7, 3, 0.85],
      [0, 1, 5, 4, 0.52],
      [2, 3, 7, 6, 1.09],
    ]) {
      quad(corners[a], corners[b], corners[g], corners[f], tint(c, s))
    }
  }
  const circle = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn((2 * PI * i) / n, i))
  const wood = pick(0x957151, 0x675f52),
    metal = pick(0x504e47, 0x734533)
  const rope = pick(0xb3aa89, 0x534d40)
  function anchor(s, y) {
    return V(s * 3.4 + y * pick(0.01, s < 0 ? 0.053 : -0.077), y, y * pick(0.004, 0.028) * s)
  }
  const left = anchor(-1, pick(2.34, 2.28)),
    right = anchor(1, pick(2.29, 2.14))
  function line(t) {
    const p = left.clone().lerp(right, t)
    p.y -= 4 * t * (1 - t) * pick(0.38, 0.58)
    p.z += 0.079
    return p
  }
  tube(
    Array.from({ length: 35 }, (_, i) => line(i / 34)),
    pick(0.009, 0.008),
    rope,
  )
  for (const s of [-1, 1]) {
    const y = (s < 0 ? left : right).y
    const grain = circle(10, () => 0.73 + 0.42 * rand())
    let prev
    for (const [h, r, shade] of [
      [-0.06, 0.099, 0.46],
      [0.24, 0.087, 0.57],
      [0.46, 0.085, 0.82],
      [1.4, 0.083, 0.93],
      [y + 0.075, 0.072, 1],
      [y + 0.18, 0.064, 1.05],
    ]) {
      const top = h > y + 0.1
      const ring = circle(10, (a) =>
        anchor(s, h).add(V(r * cos(a), top ? pick(0.015 * cos(a), rand() * 0.125 - 0.06) : 0, r * sin(a))),
      )
      ring[10] = ring[0]
      if (prev)
        for (let j = 0; j < 10; j++) {
          quad(prev[j], prev[j + 1], ring[j + 1], ring[j], tint(wood, grain[j] * shade))
          if (top) tri(anchor(s, h), ring[j], ring[j + 1], tint(wood, 1.32))
        }
      prev = ring
    }
    for (let j = 0; j < 19; j++) {
      const a = rand() * 6.28,
        h = 0.25 + rand() * 1.81
      const mark = (k, b) => anchor(s, k).add(V(cos(a + b), 0, sin(a + b)).multiplyScalar(0.091 - 0.0078 * k))
      tri(
        mark(h, 0),
        mark(h, 0.04 + rand() * 0.14),
        mark(h + 0.09 + rand() * 0.32, 0.08),
        tint(wood, rand() < 0.65 ? 0.49 : 1.4),
      )
    }
    for (const [h, r, c] of [
      [-0.035, 0.017, metal],
      [0.005, 0.013, rope],
      [0.034, 0.012, rope],
    ]) {
      tube(
        circle(10, (a) => anchor(s, y + h + 0.008 * cos(a)).add(V(0.079 * cos(a), 0, 0.079 * sin(a)))),
        r,
        c,
        4,
      )
    }
    const knot = line(s === -1 ? 0 : 1)
    tube(
      [
        knot,
        knot.clone().add(V(-0.075 * s, 0.026, 0.015)),
        knot.clone().add(V(-0.11 * s, -0.017, 0.023)),
        knot.clone().add(V(-0.104 * s, -0.19, 0.049)),
        knot.clone().add(V(-0.135 * s, -0.26, 0.045)),
      ],
      0.012,
      rope,
      4,
    )
  }
  function peg(t) {
    const p = line(t),
      tilt = 0.55 * (rand() - 0.5)
    const at = (x, y, z) => p.clone().add(V(x + y * tilt, y, z))
    for (const s of [1, -1]) {
      plank(
        (x, y, z) => at(x, y, z + s * y * 0.145),
        0,
        0.026,
        0.021 * s,
        0.021,
        0.116,
        0.017,
        pick(0xd5a872, 0x88725a),
      )
      quad(
        at(-0.012, 0.014, 0.034 * s),
        at(0.012, 0.014, 0.034 * s),
        at(0.012, 0.027, 0.035 * s),
        at(-0.012, 0.027, 0.035 * s),
        metal,
      )
    }
  }

  function linen(start, end, drop, phase, towel = false) {
    const nx = towel ? 12 : 30
    const pins = towel ? [0.05, 0.95] : [0.025, 0.49, 0.975]
    const heights = memory
      ? [
          0, 0.017, 0.07, 0.14, 0.22, 0.3, 0.39, 0.48, 0.57, 0.65, 0.73, 0.81, 0.88, 0.923, 0.934, 0.95, 0.962,
          0.986, 1,
        ]
      : [0, 0.035, 0.082, 0.14, 0.2, 0.28, 0.4, 0.53, 0.66, 0.75, 0.82, 0.89, 0.94, 1]
    const columns = []
    for (let i = 0; i <= nx; i++) {
      const u = i / nx,
        t = start + (end - start) * u,
        base = line(t)
      const d = Math.min(...pins.map((pin) => abs(pin - u)))
      const wave = phase + u * PI * (towel ? 4 : 10)
      const drift = phase === 1 ? 0.23 : 0.77
      const loss =
        0.051 +
        0.067 * rand() +
        0.12 * pow(0.5 + 0.5 * cos(wave * 0.67), 2) +
        0.58 * exp(-pow((u - drift) / 0.218, 4)) * (0.64 + 0.41 * rand()) +
        0.38 * exp(-pow((u - drift - 0.095) / 0.054, 2))
      const length = drop * pick(1, loss * (towel ? 0.49 : phase === 1 ? 1 : 0.79))
      const col = []
      for (const v of heights) {
        const f = sin(PI * v * 0.8),
          billow = sin(PI * (0.07 + 0.84 * u))
        const fold = sin(wave + f * 2.1 - v * 3.4) + 0.23 * sin(wave * 2.1 + v * 4)
        const wrinkle = sin(62 * d - 6.4 * v) * exp(-6 * v)
        const x = pick(0.12, -0.014) * v * v + 0.039 * sin(wave * 0.46 + v * 3) * f
        const y =
          -length * v -
          (0.053 * abs(sin(PI * d * 2.2)) + 0.022 * wrinkle) * (1 - v) +
          pick(0.046, 0.012) * v * v * fold
        const z =
          -0.021 -
          pick(0.39, 0.047) * f * billow +
          (0.068 * f + 0.052 * v) * fold * pick(1, 0.42) +
          0.018 * wrinkle
        col.push(base.clone().add(V(x, y, z)))
      }
      columns.push(col)
    }
    for (let i = 0; i < nx; i++) {
      const a = columns[i],
        b = columns[i + 1]
      const foldShade = 0.91 + 0.08 * sin(i * PI * 0.34 + phase)
      for (let j = 1; j < heights.length; j++) {
        if (!memory && j > 2 && rand() < (j > 9 ? 0.14 : 0.041)) continue
        const border = i === 0 || i === nx - 1
        const stripe = j === 14 || j === 16 || (towel && (j === 3 || j === 5))
        const col = pick(
          stripe ? (towel ? 0x747e88 : 0xc5b9a4) : towel ? 0xd7cbbb : 0xf6eddb,
          j > 10 ? 0x837659 : j < 4 ? 0x8c8e7f : 0xadb1a0,
        )
        const shade =
          foldShade * (border ? 0.88 : 1) * (j === 1 ? 0.75 : 1) * pick(0.96 + 0.04 * rand(), 0.64 + 0.39 * rand())
        quad(a[j - 1], a[j], b[j], b[j - 1], tint(col, shade))
      }
      const c = line(start + ((end - start) * i) / nx),
        d = line(start + ((end - start) * (i + 1)) / nx)
      const lip = (p) => p.clone().add(V(0, 0.017, 0.015))
      const flap = (p) => p.clone().add(V(0.004, -pick(0.123, 0.05 + 0.11 * rand()), 0.041))
      quad(a[0], b[0], lip(d), lip(c), pick(0xf9efdc, 0x9b9a85))
      const flapPoint = (p, k) => flap(p).add(V(0, 0.014 * sin(k * 0.86), 0.022 * sin(k * 0.86)))
      quad(lip(c), lip(d), flapPoint(d, i + 1), flapPoint(c, i), pick(towel ? 0xb6ad9d : 0xddd4c0, 0x888474))
      if (!memory) {
        for (let k = 0; k < 2; k++) {
          const tip = a
            .at(-1)
            .clone()
            .lerp(b.at(-1), rand() * 0.74)
          const torn = tip.clone().add(V(0.006 + rand() * 0.029, -0.054 - 0.22 * rand(), 0.021))
          tri(tip, tip.clone().lerp(b.at(-1), 0.067 + 0.19 * rand()), torn, tint(0x968a6c, 0.67 + 0.41 * rand()))
        }
      }
    }
    pins.forEach((u) => peg(start + (end - start) * u))
  }
  linen(0.064, 0.396, 1.61, 1)
  linen(0.54, 0.823, 1.5, 3.7)
  linen(0.853, 0.958, 0.96, 2.9, true)
  for (const t of [0.432, 0.496, 0.839, 0.049]) peg(t)

  const red = pick(0xb4493c, 0x703d32)
  if (memory) {
    const p = line(0.464)
    const at = (x, y, z = 0) =>
      p.clone().add(V(x - y * 0.059, y - 0.06 * x, 0.024 * sin(32 * x - 4 * y) + z - 0.12 * y * y))
    const levels = [0.003, -0.037, -0.082, -0.145, -0.265, -0.4, -0.444]
    const widths = [0.23, 0.249, 0.262, 0.222, 0.232, 0.24, 0.224]
    for (const s of [-1, 1]) {
      let prev
      levels.forEach((y, i) => {
        const row = []
        for (let j = 0; j <= 8; j++) {
          const x = (j * widths[i]) / 8
          const dip = [0.101, 0.08, 0.044, 0, 0, 0, 0][i] * pow(Math.max(0, 1 - x / 0.119), 0.6)
          row.push(at(x * s, y - dip + (0.008 * sin(j) * i) / 6))
          if (i && j)
            quad(prev[j - 1], prev[j], row[j], row[j - 1], tint(red, (i === 6 ? 0.64 : 0.96) + rand() * 0.075))
        }
        if (!i) tube(row.slice(0, 5), 0.011, 0x872f2b, 5)
        prev = row
      })
      const rows = [
        [0.192, -0.064, 0.078],
        [0.274, -0.113, 0.075],
        [0.319, -0.21, 0.068],
        [0.358, -0.318, 0.064],
        [0.366, -0.361, 0.051],
      ]
      let old
      rows.forEach(([x, y, r], i) => {
        const ring = circle(8, (a) => at((x + r * cos(a)) * s, y + r * 0.48 * cos(a), 0.038 * sin(a) - 0.022))
        if (old)
          for (let j = 0; j < 8; j++)
            quad(old[j], old[j + 1], ring[j + 1], ring[j], tint(red, i === 4 ? 0.62 : 0.91))
        if (i === 0 || i === 4)
          for (let j = 0; j < 8; j++) tri(at(x * s, y, -0.022), ring[j], ring[j + 1], i ? 0x51221c : red)
        old = ring
      })
    }
    plank(at, 0, -0.267, 0.02, 0.036, 0.33, 0.01, 0x8b3029)
    for (let i = 0; i < 5; i++) {
      const y = -0.134 - i * 0.063
      tube([at(0, y, 0.025), at(0, y, 0.033)], 0.0105, 0xe0c99b, 7, true)
    }
    const pocket = (x, y, z) => at(0.132 + x, y - 0.311, z + 0.012)
    for (let i = 0; i < 4; i++) {
      const x = (i - 2) * 0.025
      quad(
        pocket(x, 0.047, 0),
        pocket(x + 0.025, 0.047, 0),
        pocket(x + 0.025, -0.046, 0),
        pocket(x, -0.046, 0),
        0xa23a34,
      )
    }
    plank(pocket, 0, 0.04, 0.002, 0.102, 0.013, 0.004, 0x832b26)
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3
      tube(
        [pocket(0.008 * cos(a), 0.008 * sin(a), 0.006), pocket(0.018 * cos(a), 0.018 * sin(a), 0.006)],
        0.005,
        0xe8d7ac,
        4,
        true,
      )
    }
    tube([pocket(0, 0, 0.006), pocket(0, 0, 0.011)], 0.007, 0xe69b49, 6, true)
  } else {
    const p = line(0.432)
    tube(
      [
        p,
        p.clone().add(V(0.017, -0.072, 0.012)),
        p.clone().add(V(-0.027, -0.131, 0.031)),
        p.clone().add(V(0.01, -0.215, 0.026)),
      ],
      0.012,
      red,
      4,
    )
  }

  const basket = (x, y, z) => V(-2.77 + x * 0.961 - z * 0.277, y, 0.28 + z * 0.961 + x * 0.277)
  const reed = pick(0xb88855, 0x6f6250)
  function oval(a, v, r = 1) {
    return basket(
      (0.33 + 0.106 * v) * cos(a) * r,
      0.012 + v * pick(0.337, 0.283) + pick(0, 0.04 * sin(3 * a) * v),
      (0.192 + 0.08 * v) * sin(a) * r,
    )
  }
  const steps = 24
  for (let j = 0; j < steps; j++) {
    const a = (j * 2 * PI) / steps,
      b = ((j + 1) * 2 * PI) / steps
    tri(oval(a, 0), oval(b, 0), basket(0, 0.013, 0), tint(reed, 0.29))
    tube([oval(a, 0), oval(a, 1)], 0.011, reed, 4)
    for (let i = 0; i < 11; i++) {
      if (!memory && i >= 8 && j > 2 && j < 6) continue
      const dr = (i + j) % 2 ? 0.038 : -0.038
      const corner = (k, v, r) => oval(k, (i + v) / 11, 1 + r)
      quad(
        corner(a, 0, dr),
        corner(a, 0.94, dr),
        corner(b, 0.94, -dr),
        corner(b, 0, -dr),
        tint(reed, 0.52 + 0.023 * i + rand() * 0.35),
      )
    }
  }
  for (const v of [0.044, 0.977])
    tube(
      circle(steps, (a) => oval(a, v)),
      0.019,
      reed,
      5,
    )
  for (const s of [0, PI]) {
    const hoop = Array.from({ length: 9 }, (_, j) =>
      oval(s + 0.45 * cos((j * PI) / 8), 1).add(V(0, 0.109 * sin((j * PI) / 8), 0)),
    )
    tube(hoop, 0.015, reed)
  }
  const heap = (a, b) => {
    const y = pick(0.24, 0.09) + 0.049 * cos(a * 2 + b) * sin(a * 4 - b) + 0.034 * sin(b * 4 - a)
    return basket(a * 0.272, Math.max(0.023, y - 0.079 * a * a), b * 0.11 + 0.019)
  }
  for (let i = -5; i < 5; i++)
    for (let j = -4; j < 4; j++) {
      const x = i / 5,
        z = j / 4
      quad(
        heap(x, z),
        heap(x, z + 0.25),
        heap(x + 0.2, z + 0.25),
        heap(x + 0.2, z),
        tint(pick(0xe1dbc7, 0x746950), 0.71 + 0.19 * rand()),
      )
    }
  const hem = (a, b) => quad(a, b, b.clone().setY(0.018), a.clone().setY(0.018), pick(0x938677, 0x493b32))
  for (const s of [-1, 1]) {
    for (let i = -5; i < 5; i++) hem(heap(i / 5, s), heap((i + 1) / 5, s))
    for (let j = -4; j < 4; j++) hem(heap(s, j / 4), heap(s, (j + 1) / 4))
  }
  const board = (x, y, z) => basket(x - 0.025 - 0.21 * y, 0.067 + y + 0.37 * z, z + 0.098 - 0.37 * y)
  for (const s of [-1, 1]) plank(board, 0.161 * s, 0.355, 0, 0.043, 0.71, 0.041, wood)
  for (const [h, w] of [
    [0.055, 0.105],
    [0.529, 0.043],
    [0.628, 0.143],
  ])
    plank(board, 0, h, 0, 0.289, w, 0.035, wood)
  plank(board, 0, 0.648, 0.019, 0.146, 0.041, 0.003, tint(wood, 0.3))
  const tin = pick(0x9da39b, 0x707469)
  for (let i = 0; i < 36; i++) {
    const h = 0.107 + 0.0112 * i,
      t = (i % 2) * 0.012
    quad(
      board(-0.144, h, t),
      board(0.144, h, t),
      board(0.144, h + 0.0112, 0.012 - t),
      board(-0.144, h + 0.0112, 0.012 - t),
      tint(tin, i % 2 ? 0.76 : 1),
    )
  }
  for (const s of [-1, 1]) {
    const root = V(3.4 * s, 0, 0)
    for (let i = 0; i < 17; i++) {
      const p = root.clone().add(V(0.51 * (rand() - 0.5), 0, 0.65 * (rand() - 0.5)))
      const col = pick(0x878954, 0x8c815c)
      for (let j = 0; j < 4; j++) {
        const dir = rand() * PI * 2
        const tip = p.clone().add(V(0.09 * cos(dir), 0.063 + rand() * 0.22, 0.13 * sin(dir)))
        const edge = V(-sin(dir), 0, cos(dir)).multiplyScalar(0.014)
        tri(p, p.clone().add(edge), tip, tint(col, 0.54 + 0.6 * rand()))
      }
    }
    for (let i = 0; i < 9; i++) {
      const a = (i * PI * 2) / 9
      const p = root.clone().add(V(0.15 * cos(a), -0.008, 0.21 * sin(a)))
      const r = 0.049 + 0.067 * rand()
      const ring = circle(5, (t) => p.clone().add(V(r * cos(t), 0.009 + r * 0.41 * rand(), r * sin(t))))
      const top = p.clone().add(V(0.017, r * 1.12, 0))
      for (let j = 0; j < 5; j++) tri(ring[j], ring[j + 1], top, tint(0x827e72, 0.5 + 0.44 * rand()))
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3))
  geometry.computeVertexNormals()
  group.add(
    new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })),
  )
  return group
}
