export type Dots = { draw: (p: number) => void };

const TONES = [
  [255, 255, 255, 0.9],
  [255, 255, 255, 1],
  [255, 217, 176, 1],
  [248, 101, 49, 1],
];
const MAX_PIXELS = 2600000;

export function buildDots(stage: HTMLElement, canvas: HTMLCanvasElement): Dots | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const box = stage.getBoundingClientRect();
  if (!box.width || !box.height) return null;
  const mobile = box.width < 768;
  const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (box.width * box.height)));
  const W = Math.round(box.width * dpr);
  const H = Math.round(box.height * dpr);

  const words = Array.from(stage.querySelectorAll<HTMLElement>("[data-dot]")).map((el) => {
    const s = getComputedStyle(el);
    return {
      text: (el.textContent || "").replace(/ /g, " "),
      size: parseFloat(s.fontSize) * dpr,
      font: `${s.fontWeight} ${parseFloat(s.fontSize) * dpr}px ${s.fontFamily}`,
      spacing: (parseFloat(s.letterSpacing) || 0) * dpr,
      rect: el.getBoundingClientRect(),
    };
  });

  canvas.width = W;
  canvas.height = H;
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const o = off.getContext("2d", { willReadFrequently: true });
  if (!o) return null;
  o.fillStyle = "#fff";
  o.textBaseline = "alphabetic";
  let top = H;
  let bottom = 0;
  for (const w of words) {
    o.font = w.font;
    (o as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${w.spacing}px`;
    const m = o.measureText(w.text);
    const asc = m.fontBoundingBoxAscent ?? w.size * 0.8;
    const desc = m.fontBoundingBoxDescent ?? w.size * 0.2;
    const y = (w.rect.top - box.top) * dpr;
    const lh = w.rect.height * dpr;
    o.fillText(w.text, (w.rect.left - box.left) * dpr, y + (lh - (asc + desc)) / 2 + asc);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y + lh);
  }

  const y0 = Math.max(0, Math.floor(top));
  const y1 = Math.min(H, Math.ceil(bottom));
  if (y1 <= y0) return null;
  const data = o.getImageData(0, y0, W, y1 - y0).data;
  const wmTop = words[0] ? (words[0].rect.top - box.top) * dpr : 0;
  const wmBot = words[0] ? (words[0].rect.bottom - box.top) * dpr : 0;
  const gap = Math.max(1, Math.round((mobile ? 2.4 : 1.7) * dpr));
  const tx: number[] = [];
  const ty: number[] = [];
  const tone: number[] = [];
  for (let y = Math.ceil(y0 / gap) * gap; y < y1; y += gap) {
    for (let x = 0; x < W; x += gap) {
      if (data[((y - y0) * W + x) * 4 + 3] <= 120) continue;
      tx.push(x);
      ty.push(y);
      tone.push(y >= wmTop && y <= wmBot ? 1 + Math.min(2, Math.floor(((y - wmTop) / (wmBot - wmTop + 1)) * 3)) : 0);
    }
  }

  const n = tx.length;
  const sx = new Float32Array(n);
  const sy = new Float32Array(n);
  const delay = new Float32Array(n);
  const swirl = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = (0.35 + Math.random() * 0.8) * Math.max(W, H) * 0.55;
    sx[i] = tx[i] + Math.cos(a) * d;
    sy[i] = ty[i] + Math.sin(a) * d * 0.6;
    delay[i] = Math.random() * 0.45 + (tx[i] / W) * 0.12;
    swirl[i] = 26 * dpr * Math.sin(i * 12.9898);
  }

  const frame = ctx.createImageData(W, H);
  const px = new Uint32Array(frame.data.buffer);
  const rgb = TONES.map(([r, g, b]) => (b << 16) | (g << 8) | r);
  const dot = Math.max(1, Math.round(1.15 * dpr));

  const draw = (p: number) => {
    px.fill(0);
    if (p > 0) {
      for (let i = 0; i < n; i++) {
        const k = Math.min(1, Math.max(0, (p - delay[i]) / 0.42));
        const r = 1 - k;
        const e = 1 - r * r * r;
        const x = Math.round(sx[i] + (tx[i] - sx[i]) * e + (1 - e) * swirl[i]);
        const y = Math.round(sy[i] + (ty[i] - sy[i]) * e);
        if (x < 0 || y < 0 || x + dot > W || y + dot > H) continue;
        const t = tone[i];
        const color = ((((0.15 + 0.85 * e) * TONES[t][3] * 255) << 24) | rgb[t]) >>> 0;
        for (let v = 0; v < dot; v++) px.fill(color, (y + v) * W + x, (y + v) * W + x + dot);
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
  return { draw };
}
