export const Surface = globalThis.OffscreenCanvas || class {
  constructor(w,h) {
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    return canvas
  }
}
