import * as THREE from 'three'

function weatherMap() {
  const size = 512
  const pixels = new Uint8Array(size * size * 4)
  const gradients = new Float32Array(256 * 256 * 2)
  let seed = 1999
  for (let i = 0; i < gradients.length; i += 2) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const angle = seed * Math.PI / 2147483648
    gradients[i] = Math.cos(angle)
    gradients[i + 1] = Math.sin(angle)
  }

  function dot(x, y, u, v, mask) {
    const i = ((y & mask) * 256 + (x & mask)) * 2
    return gradients[i] * u + gradients[i + 1] * v
  }

  for (let y = 0; y < size; ++y) {
    for (let x = 0; x < size; ++x) {
      let field = 0, folds = 0, coarse = 0, weight = 1
      for (let cells = 4; cells <= 256; cells *= 2) {
        const px = x * cells / size + cells * 0.173
        const py = y * cells / size + cells * 0.371
        const i = Math.floor(px), j = Math.floor(py), mask = cells - 1
        const u = px - i, v = py - j
        const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v)
        const n =
          (1 - b) * ((1 - a) * dot(i, j, u, v, mask) + a * dot(i + 1, j, u - 1, v, mask)) +
          b * ((1 - a) * dot(i, j + 1, u, v - 1, mask) + a * dot(i + 1, j + 1, u - 1, v - 1, mask))
        field += n * weight
        folds += (Math.abs(n) - 0.17) * weight
        if (cells === 8) coarse = field
        weight *= 0.64
      }
      const k = 4 * (y * size + x)
      pixels[k] = THREE.MathUtils.clamp(128 + 144 * field, 0, 255)
      pixels[k + 1] = THREE.MathUtils.clamp(128 + 192 * folds, 0, 255)
      pixels[k + 2] = THREE.MathUtils.clamp(128 + 144 * coarse, 0, 255)
      pixels[k + 3] = THREE.MathUtils.clamp(128 + 300 * (field - coarse), 0, 255)
    }
  }
  const map = new THREE.DataTexture(pixels, size, size)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.generateMipmaps = true
  map.magFilter = THREE.LinearFilter
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.needsUpdate = true
  return map
}

const vertexShader = `
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).xyww;
  }
`

const fragmentShader = `
  uniform sampler2D weather;
  uniform float time, memory, ending;
  varying vec3 direction;

  const vec3 sun = vec3(-0.29, 0.26, -0.921032);
  const mat2 turn = mat2(0.8, -0.6, 0.6, 0.8);

  vec4 noiseAt(vec2 p) {
    return texture2D(weather, p) - 0.5;
  }

  void main() {
    vec3 ray = normalize(direction);
    float h = max(ray.y, 0.0);
    float d = length(ray - sun);
    float glow = exp(-3.7 * d);
    float m = memory;
    float e = ending;
    vec3 light = mix(vec3(1.0, 0.78, 0.55), vec3(1.0, 0.70, 0.34), m);
    vec3 horizon = mix(vec3(0.385, 0.44, 0.46), vec3(0.74, 0.63, 0.44), m);
    horizon += light * exp(-1.7 * d) * 0.47;
    vec3 fade = mix(vec3(1.0), vec3(0.18, 0.25, 0.32), e);
    if (ray.y < -0.005) {
      gl_FragColor = vec4(horizon * fade, 1.0);
      #include <colorspace_fragment>
      return;
    }
    vec3 zenith = mix(vec3(0.006, 0.025, 0.051), vec3(0.06, 0.18, 0.29), m);
    vec3 sky = mix(zenith, horizon, exp(-5.7 * h));
    sky += light * (0.52 * glow + 0.45 * exp(-14.0 * d));

    vec2 plane = ray.xz / (h + 0.09);
    vec2 wind = vec2(0.00068, -0.00019) * time;
    vec2 cirrus = turn * plane * vec2(0.074, 0.22) + wind * 0.58;
    vec4 veil = noiseAt(cirrus);
    float wisps = smoothstep(-0.17, 0.35, veil.r + 0.38 * noiseAt(cirrus * 3.8 + veil.b * 0.18).g);
    sky += (vec3(0.07, 0.09, 0.10) + light * glow * 0.16) * wisps;

    vec2 p = plane * 0.21 + wind;
    vec4 warp = noiseAt(turn * p * 1.45 + wind * 0.28);
    p += warp.rb * 0.052 + warp.ag * 0.018;
    vec4 bank = noiseAt(p);
    vec4 detail = noiseAt(turn * p * 4.23 - wind * 0.41);
    float grain = detail.g * 0.26 + detail.r * 0.15 + noiseAt(p * 12.7).g * 0.15;
    float cover = 0.11 - 0.22 * m + 0.08 * e - 0.16 * glow;
    float density = bank.r + grain + cover;
    float opacity = smoothstep(-0.14, 0.20, density);
    vec2 towardSun = (sun.xz / (sun.y + 0.09) - plane) * 0.21;
    float nearShade = noiseAt(p + towardSun * 0.038).r;
    float farShade = noiseAt(p + towardSun * 0.14).r;
    float depth = 0.52 * density + 0.30 * nearShade + 0.18 * farShade + 0.48 * cover;
    float shade = smoothstep(-0.07, 0.31, depth + grain * 0.23);
    vec3 belly = mix(vec3(0.013, 0.029, 0.047), vec3(0.26, 0.26, 0.23), m);
    vec3 rim = mix(vec3(0.17, 0.224, 0.276), vec3(0.76, 0.68, 0.51), m);
    vec3 clouds = mix(rim, belly, shade);
    float edge = smoothstep(0.02, 0.22, density - cover - nearShade);
    clouds += light * glow * mix(0.74, 0.032, shade);
    clouds += edge * (rim * 0.21 + light * glow * 0.52);
    sky = mix(sky, clouds, opacity * (0.96 - 0.15 * m));

    vec2 low = turn * plane * vec2(0.26, 0.46) + wind * 2.2;
    vec4 scud = noiseAt(low);
    float lower = smoothstep(0.070, 0.32, scud.r + 0.1 * scud.a + noiseAt(low * 4.8).g * 0.28 - 0.16 * m);
    sky = mix(sky, belly * 0.8 + light * glow * 0.25, lower * 0.73);
    float transmission = 1.0 - opacity * 0.79 - lower * 0.18;
    float disk = 1.0 - smoothstep(0.012, 0.016, d);
    sky += light * exp(-24.0 * d) * 0.42 * (0.16 + transmission);

    vec3 right = normalize(cross(sun, vec3(0.0, 1.0, 0.0)));
    vec2 radial = vec2(dot(ray, right), dot(ray, cross(right, sun)));
    vec2 fan = radial / max(0.002, length(radial));
    vec4 shafts = noiseAt(fan * 1.32 + wind * 3.0);
    float beams = smoothstep(-0.03, 0.32, shafts.r + noiseAt(fan * 4.7 + wind * 5.0).r * 0.28);
    sky += light * beams * exp(-3.7 * d) * (0.085 + 0.36 * max(-fan.y, 0.0)) * (1.0 - 0.62 * e);
    sky *= (1.0 - (0.46 - 0.42 * m) * smoothstep(0.16, 0.76, h));
    sky /= 1.0 + (0.49 - 0.27 * m) * max(0.0, sky.r - 0.25);
    sky += light * (0.36 * exp(-40.0 * d) + disk * (0.72 + 0.60 * transmission)) * (1.0 - 0.66 * e);
    sky = mix(horizon, sky, 1.0 - exp(-12.0 * h));
    gl_FragColor = vec4(sky * fade, 1.0);
    #include <colorspace_fragment>
  }
`

export function sky() {
  const uniforms = {
    weather: { value: weatherMap() },
    time: { value: 0 },
    memory: { value: 0 },
    ending: { value: 0 }
  }
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, side: THREE.BackSide, depthWrite: false
  })
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(340, 32, 16), material)
  mesh.renderOrder = 100
  mesh.frustumCulled = false
  function update(time, memory, ending, camera) {
    uniforms.time.value = time
    uniforms.memory.value = memory
    uniforms.ending.value = ending
    camera.getWorldPosition(mesh.position)
  }
  return { mesh, update }
}
