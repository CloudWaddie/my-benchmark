export function soundscape(context, output) {
  const c = context, rate = c.sampleRate, start = c.currentTime
  const pick = (a, b) => a + (b - a) * Math.random()
  const sin = Math.sin
  const gain = (value, dest) => {
    const node = c.createGain()
    node.gain.value = value
    node.connect(dest)
    return node
  }
  const air = gain(0, output)
  air.gain.setTargetAtTime(1, start, 0.65)
  const weather = gain(1, air), shore = gain(0, air), summer = gain(0, air)
  const close = gain(1.31, output)
  const reflections = c.createConvolver()
  const impulse = c.createBuffer(2, Math.floor(rate * 1.65), rate)
  for (let side = 0; side < 2; side++) {
    const samples = impulse.getChannelData(side)
    let low = 0
    for (let i = 0; i < samples.length; i++) {
      const t = i / rate - 0.032
      if (t < 0) continue
      low += (pick(-1, 1) - low) * 0.39
      samples[i] = low * Math.min(1, t * 55) * Math.exp(-4.6 * t) * Math.sqrt(55 / rate)
    }
    for (const t of [0.028, 0.047, 0.087, 0.113]) {
      samples[Math.floor((t + pick(0, 0.009)) * rate)] += pick(0.18, 0.3)
    }
  }
  reflections.normalize = false
  reflections.buffer = impulse
  reflections.connect(output)
  close.connect(gain(0.19, reflections))
  summer.connect(gain(0.53, reflections))

  const hiss = c.createBuffer(1, Math.ceil(rate * 9.73), rate)
  const data = hiss.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = pick(-1, 1)

  function voice(dest, pan, level, t, attack, tail) {
    const p = c.createStereoPanner()
    p.pan.value = pan
    p.connect(dest)
    const amp = gain(0, p)
    const a = amp.gain
    if (tail) {
      a.setValueAtTime(0, t)
      a.linearRampToValueAtTime(level, t + attack)
      a.exponentialRampToValueAtTime(level * 0.001, t + attack + tail)
      a.linearRampToValueAtTime(0, t + attack + tail + 0.005)
    }
    return amp
  }

  function noise(dest, pan, f, q, level, t = start, attack = 0, tail = 0, end = f) {
    const s = c.createBufferSource(), filter = c.createBiquadFilter()
    s.buffer = hiss
    s.loop = true
    s.playbackRate.value = pick(0.94, 1)
    filter.type = 'bandpass'
    filter.Q.value = q
    filter.frequency.setValueAtTime(f, t)
    if (f !== end) filter.frequency.exponentialRampToValueAtTime(end, t + attack + tail * 0.32)
    const alpha = sin(2 * Math.PI * f / rate) / (2 * q)
    const scale = Math.sqrt(3 * (1 + alpha) / alpha)
    const amp = voice(dest, pan, level * scale, t, attack, tail)
    s.connect(filter).connect(amp)
    s.start(t, pick(0, hiss.duration))
    if (tail) s.stop(t + attack + tail + 0.01)
    return (strength, pitch, now) => {
      amp.gain.setTargetAtTime(strength * scale, now, 0.17)
      filter.frequency.setTargetAtTime(pitch, now, 0.19)
    }
  }

  function ring(dest, pan, f, level, t, attack, tail, end = f) {
    const osc = c.createOscillator()
    osc.frequency.setValueAtTime(f, t)
    if (end !== f) osc.frequency.exponentialRampToValueAtTime(end, t + attack + tail * 0.24)
    osc.connect(voice(dest, pan, level, t, attack, tail))
    osc.start(t)
    osc.stop(t + attack + tail + 0.01)
    return osc.frequency
  }

  const basin = noise(weather, 0, 89, 1.05, 0)
  const west = noise(weather, -0.81, 260, 0.84, 0)
  const east = noise(weather, 0.84, 380, 0.78, 0)
  const grass = noise(weather, -0.34, 1120, 0.79, 0)
  const slit = noise(weather, 0.42, 490, 13, 0)
  const ripple = noise(shore, -0.59, 730, 0.68, 0)
  const backwash = noise(shore, 0.71, 1450, 0.65, 0)
  const field = noise(summer, 0.65, 4840, 6, 0)

  function swell(t, p) {
    const k = pick(0.63, 1.05)
    noise(shore, p, 330, 0.84, 0.021 * k, t, 0.39 * k, 1.92, 670)
    noise(shore, p, 1630, 0.69, 0.012, t + 0.24, 0.36, 2.71 * k, 710)
    for (let i = 0; i < 18; i++) {
      const f = pick(410, 1810)
      ring(shore, p, f, pick(0.003, 0.021), t + pick(0.32, 1.28) * k, 0.002,
        pick(0.021, 0.078), f * pick(1.04, 1.23))
    }
  }

  function groan(t) {
    const f = pick(50, 69), p = pick(-0.56, 0.56)
    noise(weather, p, f * 2, 8, 0.012, t, 2.14, 8, f * 1.68)
    ring(weather, p, f, 0.014, t, 2.75, 9.6, f * 0.89)
    ring(weather, p, f * 3.03, 0.004, t + 0.76, 1.1, 6, f * 2.76)
  }

  function cicada(t) {
    const f = pick(3480, 5120), p = pick(-0.97, 0.97)
    const period = pick(0.039, 0.056)
    for (let i = 0; i < 9; i++) {
      const v = 0.006 * sin((i + 1) * Math.PI / 10)
      noise(summer, p, f, 29, v, t + i * period, 0.009, 0.047, f * 1.04)
    }
  }

  function bird(t) {
    const p = pick(-0.88, 0.88), f = pick(1600, 2350)
    const n = Math.floor(pick(2, 5))
    for (let i = 0; i < n; i++) {
      const pitch = f * pick(0.86, 1.16), length = pick(0.054, 0.11)
      const whistle = ring(summer, p, pitch * 0.76, pick(0.007, 0.014), t, length * 0.44, length * 2)
      whistle.exponentialRampToValueAtTime(pitch * 1.18, t + length * 0.61)
      whistle.exponentialRampToValueAtTime(pitch * 0.92, t + length * 1.42)
      ring(summer, p, pitch * 1.9, 0.0024, t + length * 0.4, 0.006, length, pitch * 2.28)
      t += length + pick(0.028, 0.16)
    }
  }

  function chime(dest, t, p, f, v) {
    noise(dest, p, 2730, 1.1, v * 0.41, t, 0.001, 0.046)
    ring(dest, p, f, v, t, 0.005, 3.65)
    ring(dest, p, f * 1.004, v * 0.44, t, 0.003, 2.7)
    ring(dest, p, f * 2.731, v * 0.35, t, 0.002, 1.04)
    ring(dest, p, f * 5.18, v * 0.12, t, 0.001, 0.31)
  }

  function board(t, p, k) {
    const f = pick(115, 142)
    noise(close, p, 320, 0.82, 0.076 * k, t, 0.004, 0.26, 158)
    ring(close, p, f * 1.21, 0.08 * k, t, 0.004, 0.37, f)
    ring(close, p, f * 3.16, 0.029 * k, t, 0.002, 0.19)
    noise(close, p, 1480, 1.2, 0.041 * k, t, 0.002, 0.104)
    for (let i = 0; i < 3; i++) {
      const u = t + 0.04 + i * pick(0.023, 0.039)
      noise(close, p, 780, 2.8, k * 0.035 / (i + 1), u, 0.001, 0.09)
    }
  }

  function mud(t, p, k) {
    noise(close, p, 155, 0.83, 0.077 * k, t, 0.014, 0.37, 86)
    noise(close, p, 516, 0.9, 0.038 * k, t + 0.012, 0.03, 0.28, 285)
    noise(close, p, 1330, 0.69, 0.024 * k, t + 0.043, 0.053, 0.41, 930)
    for (let i = 0; i < 6; i++) {
      const u = t + pick(0.034, 0.173), f = pick(520, 2080)
      noise(close, p, f, pick(1.6, 4.7), pick(0.013, 0.039) * k, u, 0.002, pick(0.027, 0.081), f * 0.68)
    }
    if (Math.random() < 0.57) {
      noise(close, p, 360, 4.6, 0.021 * k, t + 0.143, 0.019, 0.123, 680)
    }
  }

  function wire(t, p, v) {
    const f = pick(611, 660)
    noise(close, p, 1850, 0.81, 0.064 * v, t, 0.001, 0.097)
    ring(close, p, f * 1.17, 0.048 * v, t, 0.002, 1.08, f)
    ring(close, p, f * 2.87, 0.034 * v, t, 0.001, 0.61, f * 2.74)
    ring(close, p, f * 4.87, 0.013 * v, t, 0.001, 0.22)
  }

  function hinge(t, p, v) {
    noise(close, p, 370, 3.8, 0.025 * v, t, 0.26, 1.15, 790)
    const f = pick(307, 388)
    for (let i = 0; i < 16; i++) {
      const a = i / 16, tone = f * (1 + 0.7 * a + pick(-0.033, 0.033))
      const u = t + 0.53 * a + 0.27 * a * a
      const vol = (1 - a) * pick(0.014, 0.043) * v
      ring(close, p, tone, vol, u, 0.009, 0.143, tone * 1.075)
      noise(close, p, tone * 2.14, 17, vol * 0.52, u, 0.005, 0.131)
    }
  }

  let nextBird = 0, nextChime = 0, nextInsect = 0
  const last = new Map()
  function event(name) {
    const t = c.currentTime + 0.005
    if (t - last.get(name) < 0.37) return
    last.set(name, t)
    switch (name) {
      case 'enter':
        noise(close, -0.31, 440, 0.79, 0.029, t, 0.23, 1.39, 1370)
        nextBird = t + pick(0.27, 0.81)
        nextChime = t + pick(1.2, 4)
        break
      case 'leave':
        noise(close, 0.14, 1030, 0.97, 0.033, t, 0.095, 1.32, 290)
        wire(t + 0.16, -0.4, 0.33)
        break
      case 'find':
        noise(close, 0.08, 910, 0.83, 0.046, t, 0.096, 0.52, 1810)
        wire(t + 0.13, 0.08, 0.94)
        wire(t + 0.202, 0.12, 0.41)
        break
      case 'gate':
        wire(t, -0.3, 0.86)
        hinge(t + 0.09, -0.37, 1)
        board(t + 0.94, -0.59, 0.92)
        wire(t + 0.99, -0.58, 0.72)
        break
      case 'hide':
        noise(close, 0.32, 680, 1.1, 0.046, t, 0.17, 0.83, 319)
        board(t + 0.36, 0.26, 0.79)
        board(t + 0.52, 0.18, 0.37)
        break
      case 'home':
        board(t, 0.22, 0.53)
        hinge(t + 0.12, 0.36, 0.62)
        chime(close, t + 0.39, 0.4, 788, 0.046)
        chime(close, t + 0.52, 0.41, 1181, 0.027)
        break
      case 'finish':
        noise(close, -0.14, 380, 0.78, 0.042, t, 1.18, 5.4, 780)
        wire(t + 1.89, -0.61, 0.41)
        chime(close, t + 2.2, -0.64, 788, 0.014)
        break
    }
  }

  let nextWeather = 0, nextWave = 0, nextGroan = start + 3
  let stride = 0, side = 1, lastStep = -1
  function update(dt, speed, x, z, memory, inside) {
    const now = c.currentTime, t = now + 0.005
    const water = Math.exp(-Math.max(0, z + 64) / 17)
    if (now >= nextWeather) {
      nextWeather = now + 0.053
      const u = now - start + x * 0.037 + z * 0.012
      const gust = 0.5 + 0.22 * sin(u * 0.59) + 0.17 * sin(u * 1.07) + 0.11 * sin(u * 2.29)
      const l = 0.5 + 0.5 * sin(u * 1.31), r = 0.5 + 0.5 * sin(u * 1.61)
      weather.gain.setTargetAtTime((1 - 0.59 * inside) * (1 - 0.51 * memory), now, 0.24)
      shore.gain.setTargetAtTime(water * (1 - 0.79 * inside) * (1 - 0.78 * memory), now, 0.24)
      summer.gain.setTargetAtTime(memory * (1 - 0.38 * inside), now, 0.14)
      basin(0.018 + 0.009 * gust, 76 + 19 * r, now)
      west(0.011 + 0.012 * gust, 190 + 131 * l, now)
      east(0.01 + 0.012 * gust, 240 + 169 * r, now)
      grass(0.002 + 0.01 * gust ** 2, 770 + 670 * gust, now)
      slit(0.009 * gust ** 3, 395 + 146 * gust, now)
      ripple(0.008 + 0.006 * l, 670 + 130 * r, now)
      backwash(0.005 + 0.005 * r, 1140 + 390 * l, now)
      field(0.002 + 0.002 * l, 4720 + 110 * r, now)
    }
    if (water > 0.046 && t >= nextWave) {
      swell(t, pick(-0.88, 0.88))
      nextWave = t + pick(1.17, 2.56)
    }
    if (t >= nextGroan) {
      groan(t)
      nextGroan = t + pick(12, 29)
    }
    if (memory > 0.08) {
      if (t >= nextBird) {
        bird(t)
        nextBird = t + pick(3.8, 9.3)
      }
      if (t >= nextInsect) {
        cicada(t)
        nextInsect = t + pick(0.54, 1.65)
      }
      if (t >= nextChime) {
        const p = pick(-0.79, 0.79)
        chime(summer, t, p, 788, 0.025)
        chime(summer, t + pick(0.11, 0.44), p, 1181, 0.016)
        nextChime = t + pick(7, 14)
      }
    }
    if (speed < 0.13) {
      if (t - lastStep > 0.42) stride = 0
      return
    }
    stride -= Math.min(dt, 0.12) * speed / (0.53 + 0.26 * speed)
    if (stride <= 0 && t - lastStep > 0.22) {
      const k = pick(0.87, 1.08) * (0.69 + speed * 0.074) * (1 - 0.26 * memory)
      const p = side * pick(0.1, 0.23)
      if (inside < 0.94) mud(t, p, k * Math.sqrt(1 - inside))
      if (inside > 0.06) board(t, p, k * Math.sqrt(inside))
      stride = Math.max(-0.15, stride) + pick(0.97, 1.04)
      lastStep = t
      side *= -1
    }
  }
  return { update, event }
}
