const TAU = Math.PI * 2;
const STEP = 1000 / 30;
const FADE = 0.2775;
const GAIN = FADE / 0.15;
const BLOB_COLORS = ["#F86531", "#F86531", "#C42F35", "#C42F35", "#13324F", "#13324F", "#E85D45", "#FF8C42"];
const DOT_COLORS = ["#F86531", "#C42F35", "#13324F", "#FF8C42"];

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

function sprite(size: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = c.height = Math.ceil(size);
  const ctx = c.getContext("2d");
  if (ctx) paint(ctx);
  return c;
}

function blobSprite(radius: number, color: string) {
  return sprite(radius * 2, (ctx) => {
    const g = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
    g.addColorStop(0, color);
    g.addColorStop(0.4, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, radius * 2, radius * 2);
  });
}

function dotSprite(radius: number, color: string) {
  const size = (radius + 10) * 2;
  return sprite(size, (ctx) => {
    ctx.fillStyle = color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, radius, 0, TAU);
    ctx.fill();
  });
}

export function startAmbient(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0;
  let H = 0;
  let glow: HTMLCanvasElement | null = null;

  const resize = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    glow = document.createElement("canvas");
    glow.width = Math.max(1, Math.round(W / 4));
    glow.height = Math.max(1, Math.round(H / 4));
    const g = glow.getContext("2d");
    if (!g) return;
    g.scale(0.25, 0.25);
    const spot = (x: number, y: number, r: number, rgb: string, a: number) => {
      const fill = g.createRadialGradient(x, y, 0, x, y, r);
      fill.addColorStop(0, `rgba(${rgb},${a})`);
      fill.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = fill;
      g.fillRect(0, 0, W, H);
    };
    spot(W * 0.15, H * 0.2, 450, "248,101,49", 0.025 * GAIN);
    spot(W * 0.85, H * 0.8, 400, "196,47,53", 0.02 * GAIN);
  };
  resize();

  const blobs = Array.from({ length: 4 }, () => {
    const r = Math.random() * 100 + 60;
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      alpha: Math.min(1, (Math.random() * 0.06 + 0.03) * 2 * GAIN),
      beat: Math.random() * 0.024 + 0.012,
      phase: Math.random() * TAU,
      img: blobSprite(r, pick(BLOB_COLORS)),
    };
  });
  const dots = Array.from({ length: 8 }, () => ({
    x: Math.random() * W,
    base: Math.random() * H,
    speed: (Math.random() * 0.3 + 0.1) * 2,
    sway: Math.random() * 20 + 10,
    beat: (Math.random() * 0.012 + 0.006) * 2,
    phase: Math.random() * TAU,
    alpha: Math.min(1, (Math.random() * 0.25 + 0.1) * GAIN),
    img: dotSprite(Math.random() * 1.2 + 0.6, pick(DOT_COLORS)),
  }));

  const draw = () => {
    ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(0,0,0,${FADE})`;
    ctx.fillRect(0, 0, W, H);
    if (glow) ctx.drawImage(glow, 0, 0, W, H);
    for (const d of dots) {
      d.x += d.speed;
      d.phase += d.beat;
      if (d.x > W + 10) {
        d.x = -10;
        d.base = Math.random() * H;
      }
      ctx.globalAlpha = d.alpha;
      ctx.drawImage(d.img, d.x - d.img.width / 2, d.base + Math.sin(d.phase) * d.sway - d.img.height / 2);
    }
    for (const b of blobs) {
      b.x += b.vx;
      b.y += b.vy;
      b.phase += b.beat;
      if (b.x > W + b.r) b.x = -b.r;
      if (b.x < -b.r) b.x = W + b.r;
      if (b.y > H + b.r) b.y = -b.r;
      if (b.y < -b.r) b.y = H + b.r;
      const s = b.img.width * (Math.sin(b.phase) * 0.3 + 1);
      ctx.globalAlpha = b.alpha;
      ctx.drawImage(b.img, b.x - s / 2, b.y - s / 2, s, s);
    }
  };

  let raf = 0;
  let last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < STEP - 2) return;
    last = now;
    draw();
  };
  const play = () => {
    if (!raf && !document.hidden && !still) raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? pause() : play());
  const settle = () => {
    for (let i = 0; i < 12; i++) draw();
  };
  const onResize = () => {
    resize();
    if (still) settle();
  };
  const onMouse = (e: MouseEvent) => {
    for (const b of blobs) {
      const dx = b.x - e.clientX;
      const dy = b.y - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 200) {
        const push = ((200 - dist) / 200) * 3;
        b.x += (dx / dist) * push;
        b.y += (dy / dist) * push;
      }
    }
  };

  if (still) settle();
  else play();
  window.addEventListener("resize", onResize);
  window.addEventListener("mousemove", onMouse, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    pause();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMouse);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
