let field;
export function releaseDots() { field = null }

function smooth(x) {
  return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
}

function cover(ctx, img, w, h) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(w / iw, h / ih);
  ctx.fillStyle = "#0b121e";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, (w - iw * scale) / 2, (h - ih * scale) / 2, iw * scale, ih * scale);
}

function makeField(w, h) {
  const canvas = typeof OffscreenCanvas === "function"
    ? new OffscreenCanvas(w, h)
    : document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  const frame = ctx.createImageData(w, h);
  const pixels = new Uint32Array(frame.data.buffer);
  const unit = Math.min(w, h);
  const step = Math.max(3.5, Math.sqrt(w * h / 24000));
  const nx = Math.ceil(w / step), ny = Math.ceil(h / step);
  const count = nx * ny * 2;
  const paths = new Float32Array(count * 12);
  const samples = new Uint32Array(count);
  let seed = 71257;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0, j = 0; i < count; i++) {
    const dust = i >= count / 2;
    const x = (i % nx + .5 + (rand() - .5) * (dust ? 1 : .46)) * w / nx;
    const y = (Math.floor(i / nx) % ny + .5 + (rand() - .5) * (dust ? 1 : .46)) * h / ny;
    const u = x / w, v = y / h;
    const dx = x - w * .32, dy = y - h * .43;
    const ex = x - w * .727, ey = y - h * .573;
    const r = dx * dx + dy * dy, s = ex * ex + ey * ey;
    const line = v + .125 * Math.sin(6 * u + 3 * v) + .028 * Math.cos(21 * u - 19 * v);
    const wind = line * 12 + .55 * Math.sin(17 * line) + u * 2;
    const fringe = 1 - smooth(Math.min(u, 1 - u, v, 1 - v) * 9);
    const spread = (dust ? .069 : .009) + .13 * fringe;
    samples[i] = Math.floor(y) * w + Math.floor(x);
    paths[j++] = x;
    paths[j++] = y;
    paths[j++] = r < s ? dx : ex;
    paths[j++] = r < s ? dy : ey;
    const edge = smooth(Math.abs(s - r) / (.15 * w * w));
    paths[j++] = (r < s ? 5.55 : -4.95) * edge * Math.exp(-10 * Math.min(r, s) / (unit * unit));
    paths[j++] = .124 * (u - .5) + .042 * Math.sin(line * 7) + (rand() - .5) * (dust ? .053 : .014);
    paths[j++] = (Math.sin(wind) * .13 + (rand() + rand() - 1) * spread) * unit;
    paths[j++] = (Math.cos(wind * .68) * .105 + (rand() + rand() - 1) * spread) * unit;
    paths[j++] = (.16 * Math.cos(line * 7) + .08) * unit;
    paths[j++] = (.13 * Math.sin(line * 9 + 3 * u) - .07) * unit;
    paths[j++] = step * (dust ? .14 + rand() ** 3 * .34 : .78 + rand() * .23);
    paths[j++] = .26 + .43 * rand() + .045 * Math.sin(wind);
  }
  const palette = new WeakMap();
  function colors(image) {
    const src = image.currentSrc || image.src;
    const entry = palette.get(image);
    if (entry && entry.src === src) return entry.colors;
    cover(ctx, image, w, h);
    const rgba = new Uint32Array(ctx.getImageData(0, 0, w, h).data.buffer);
    const swatches = samples.map(index => rgba[index]);
    palette.set(image, { src, colors: swatches });
    return swatches;
  }
  return { canvas, ctx, pixels, frame, paths, colors };
}

function mix(a, b, t) {
  const rb = (a & 0xff00ff) * (256 - t) + (b & 0xff00ff) * t;
  const g = (a & 0x00ff00) * (256 - t) + (b & 0x00ff00) * t;
  return 0xff000000 | ((rb >>> 8) & 0xff00ff) | ((g >>> 8) & 0x00ff00);
}

function dab(pixels, w, h, x, y, r, color) {
  const left = Math.max(0, Math.floor(x - r));
  const right = Math.min(w, Math.ceil(x + r));
  const bottom = Math.min(h, Math.ceil(y + r));
  const rr = r * r + r + .25, softness = 128 / (r + .18);
  for (let row = Math.max(0, Math.floor(y - r)); row < bottom; row++) {
    const dy = row + .5 - y, span = rr - dy * dy;
    let k = row * w + left;
    for (let col = left; col < right; col++, k++) {
      const dx = col + .5 - x;
      const a = (span - dx * dx) * softness;
      if (a > 0) pixels[k] = a >= 256 ? color : mix(pixels[k], color, a | 0);
    }
  }
}

export function dots(ctx, w, h, t, a, b, shot) {
  if (t <= 0 || t >= 1) {
    cover(ctx, t <= 0 ? a : b, w, h);
    return;
  }
  const scale = Math.min(1, Math.sqrt(840000 / (w * h)));
  const width = Math.max(1, Math.round(w * scale)), height = Math.max(1, Math.round(h * scale));
  if (field?.canvas.width !== width || field.canvas.height !== height) field = makeField(width, height);
  const { paths, pixels, colors, frame, canvas } = field;
  const from = colors(a), to = colors(b);
  pixels.fill(0xff1e120b);
  for (let i = 0, j = 0; i < from.length; i++, j += 12) {
    const q = Math.min(1, Math.max(0, (t - .14 - paths[j + 5]) / .72));
    const wave = 4 * q * (1 - q), lift = wave * wave;
    const drift = lift * (q - .5) * 4;
    const growing = shot === 14
    const road = shot === 15 || shot === 16
    const angle = growing ? -.28*lift : road ? .11*drift : paths[j + 4] * (lift + drift * .145);
    const sin = Math.sin(angle), cos = Math.cos(angle) - 1;
    const dx = paths[j + 2], dy = paths[j + 3];
    let x = paths[j] + dx * cos - dy * sin + paths[j + 6] * lift + paths[j + 8] * drift;
    let y = paths[j + 1] + dy * cos + dx * sin + paths[j + 7] * lift + paths[j + 9] * drift;
    if(growing) {
      x=paths[j]+(paths[j]-width*.58)*lift*.36+paths[j+6]*lift*.17
      y=paths[j+1]+(paths[j+1]-height*.79)*lift*.49+paths[j+7]*lift*.12
    } else if (road) {
      const surge=shot===15?lift*1.5:drift*1.9
      x=paths[j]+(paths[j]-width*.5)*surge+paths[j+6]*lift*.24
      y=paths[j+1]+(paths[j+1]-height*.5)*surge+paths[j+7]*lift*.15
    }
    const dust = i >= from.length / 2;
    const r = paths[j + 10] * (1 - lift * (dust ? .19 : growing ? .1 : road ? .31 : .6));
    const m = smooth((q - paths[j + 11]) * 15);
    let color = m === 0 ? from[i] : m === 1 ? to[i] : mix(from[i], to[i], m * 256 | 0);
    if (dust && (Math.imul(i, 2654435761) >>> 0) < 0x33333333) {
      color = mix(color, 0xffa0e5ff, 90 * lift | 0);
    }
    dab(pixels, width, height, x, y, r, color);
  }
  field.ctx.putImageData(frame, 0, 0);
  const edge = smooth(Math.min(t, 1 - t) / .145);
  if (edge < 1) cover(ctx, t < .5 ? a : b, w, h);
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * edge;
  ctx.drawImage(canvas, 0, 0, w, h);
  ctx.globalAlpha = alpha;
}
