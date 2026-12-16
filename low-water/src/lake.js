import * as THREE from 'three'

function windField() {
  const size = 256
  const grains = new Uint8Array(size * size)
  const data = new Uint8Array(grains.length * 4)
  let seed = 1999
  for (let i = 0; i < grains.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    grains[i] = seed >>> 24
  }

  const smooth = [1, 4, 6, 4, 1]
  const slope = [-1, -2, 0, 2, 1]
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let dx = 0, dy = 0, level = 0
      for (let j = 0; j < 5; j++) {
        const row = ((y + j - 2) & 255) * size
        for (let i = 0; i < 5; i++) {
          const n = grains[row + ((x + i - 2) & 255)] - 127.5
          dx += n * slope[i] * smooth[j]
          dy += n * smooth[i] * slope[j]
          level += n * smooth[i] * smooth[j]
        }
      }
      const k = y * size + x
      data[4 * k] = THREE.MathUtils.clamp(128 + dx / 48, 0, 255)
      data[4 * k + 1] = THREE.MathUtils.clamp(128 + dy / 48, 0, 255)
      data[4 * k + 2] = THREE.MathUtils.clamp(128 + level / 130, 0, 255)
      data[4 * k + 3] = grains[k]
    }
  }
  const map = new THREE.DataTexture(data, size, size)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.magFilter = THREE.LinearFilter
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}

const vertexShader = `
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`

const fragmentShader = `
  varying vec3 world;
  uniform sampler2D field;
  uniform vec3 horizon;
  uniform float clock, memory, ending;

  vec4 sampleWind(vec2 p) {
    return texture2D(field, p / 256.0) - 0.5;
  }

  float ridge(vec2 bearing) {
    return 0.163
      + sampleWind(bearing * 5.0).b * 0.42
      + sampleWind(bearing * 22.0).b * 0.16
      + sampleWind(bearing * 94.0).b * 0.06
      + sampleWind(bearing * 316.0).b * 0.025;
  }

  void main() {
    vec3 ray = world - cameraPosition;
    float dist = length(ray);
    ray /= dist;
    vec2 p = world.xz;
    float shore = -64.0 - p.y;
    float t = clock;
    vec4 air = sampleWind(p * vec2(0.32, 0.85) - t * vec2(0.12, 0.19));
    vec4 swell = sampleWind(p * vec2(1.3, 3.1) - t * vec2(0.13, 1.08));
    vec2 q = p + swell.rg * 0.11;
    vec4 wave = sampleWind(q * vec2(3.2, 9.2) - t * vec2(-0.34, 2.1));
    vec4 crossWave = sampleWind(mat2(6.5, -4.2, 1.6, 17.0) * q - t * vec2(0.62, 3.0));
    vec4 ripples = sampleWind((q + wave.rg * 0.037) * vec2(13.0, 38.0) - t * vec2(-1.5, 4.2));
    vec4 capillary = sampleWind(p * vec2(40.0, 97.0) - t * vec2(1.7, 5.4));
    float gust = smoothstep(-0.23, 0.24, air.b + swell.b * 0.4);
    vec2 tilt = 0.145 * swell.rg + 0.23 * wave.rg
      + (0.43 + 0.98 * gust) * (0.19 * crossWave.rg + 0.15 * ripples.rg + 0.1 * capillary.rg);
    vec3 normal = normalize(vec3(tilt.x * 0.52, 1.0, tilt.y));
    vec3 r = reflect(ray, normal);
    vec3 sun = normalize(vec3(-0.29, 0.26, -1.0));
    vec2 bearing = r.xz / max(0.001, length(r.xz));
    float height = ridge(bearing);
    float elevation = max(0.0, r.y);
    float gap = length(r - sun);
    vec3 light = mix(vec3(1.0, 0.71, 0.47), vec3(1.0, 0.61, 0.26), memory);
    vec3 sky = mix(vec3(0.54, 0.63, 0.65), vec3(0.13, 0.20, 0.24),
      smoothstep(0.05, 0.84, elevation));
    sky += light * (0.14 * exp(-gap * 3.0) + 0.47 * exp(-gap * 12.0));
    float skyline = smoothstep(-0.036, 0.036, elevation - height);
    vec3 hills = mix(vec3(0.041, 0.072, 0.083), vec3(0.17, 0.228, 0.248),
      smoothstep(-0.12, 0.04, elevation - height));
    float stratus = sampleWind(r.xy * vec2(4.0, 17.0) + vec2(t * 0.024, 0.0)).b;
    vec3 reflection = mix(hills, sky * (1.0 + 0.57 * stratus), skyline);
    float fresnel = pow(clamp(1.0 + dot(ray, normal), 0.0, 1.0), 4.0);
    vec3 deep = vec3(0.012, 0.037, 0.042) * (0.93 + 0.48 * air.b + 0.23 * swell.b);
    vec3 color = mix(deep, reflection, 0.058 + 0.76 * fresnel);

    vec3 halfRay = normalize(sun - ray);
    vec2 glint = (halfRay.xz - normal.xz) * vec2(1.0, 0.79);
    float g = dot(glint, glint);
    color += light * (0.125 * exp(-g * 88.0) + 0.46 * exp(-g * 760.0)
        + 2.3 * exp(-g * 4900.0)) * (0.65 + 0.5 * gust);

    if (shore < 1.8) {
      vec4 sand = sampleWind(p * 31.0 + tilt * 2.0);
      vec4 bubbles = sampleWind(p * 125.0 + wave.rg * 2.4);
      float edge = shore + 0.36 * swell.b + 0.29 * wave.b + 0.15 * sand.b + 0.04 * bubbles.a;
      float wash = 0.21 + 0.08 * sin(1.15 * t + p.x * 0.7) + 0.49 * air.b;
      float foam = 1.0 - smoothstep(0.009, 0.11, abs(edge - wash));
      foam += 0.43 * (1.0 - smoothstep(0.0, 0.41, edge));
      foam *= smoothstep(-0.18, 0.41, bubbles.b + sand.b + bubbles.a * 0.47 + 0.51 * wave.b);
      float flecks = smoothstep(0.32, 0.56, sand.b + bubbles.b + 0.35 * bubbles.a);
      foam += flecks * (1.0 - smoothstep(0.0, 0.65, edge - wash));
      vec3 shallows = vec3(0.063, 0.063, 0.045) * (0.8 + 1.2 * sand.b + bubbles.a * 0.51);
      color = mix(shallows, color, smoothstep(-0.12, 1.47, edge));
      color = mix(color, vec3(0.37, 0.45, 0.445), min(0.96, foam * 0.77));
    }

    color = mix(color, color * vec3(1.42, 1.07, 0.78) + vec3(0.026, 0.008, 0.002), memory);
    color *= mix(vec3(1.0), vec3(0.18, 0.21, 0.25), ending);
    float fog = smoothstep(10.0, 125.0, dist);
    color = mix(color, horizon, sqrt(fog));
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`

export function lake() {
  const haze = new THREE.Color(0x9aa9ad)
  const uniforms = {
    field: { value: windField() },
    horizon: { value: haze },
    clock: { value: 0 },
    memory: { value: 0 },
    ending: { value: 0 }
  }
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(380, 126), material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(0, -0.07, -127)
  mesh.onBeforeRender = (_, scene) => {
    uniforms.horizon.value = scene.fog?.color ?? haze
  }
  material.addEventListener('dispose', () => uniforms.field.value.dispose())

  function update(time, memory = 0, ending = 0) {
    uniforms.clock.value = time
    uniforms.memory.value = memory
    uniforms.ending.value = ending
  }
  return { mesh, update }
}
