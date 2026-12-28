import gsap from "gsap";

const ARC_SPEED = 62;

export function speakers(el: HTMLElement, reduce: boolean) {
  const st = el.querySelector<HTMLElement>(".sa-stage");
  const path = el.querySelector<SVGPathElement>(".sa-rail path");
  if (!st || !path) return;
  const cards = Array.from(st.querySelectorAll<HTMLElement>(".sa-card"));
  const colors = cards.map((c) => c.querySelector<HTMLElement>(".sa-color"));
  const n = cards.length;

  let W = 0;
  let cardW = 0;
  let cardH = 0;
  let spacing = 300;
  let R = 2100;
  let y0 = 0;
  const S = { off: 0, deck: reduce ? 1 : 0 };
  const shown: boolean[] = cards.map(() => true);
  const deal = cards.map(() => ({ d: reduce ? 1 : 0 }));

  const layout = () => {
    W = st.clientWidth;
    cardW = cards[0].offsetWidth;
    cardH = cards[0].offsetHeight;
    spacing = cardW * 1.1;
    R = W < 640 ? 820 : W < 1024 ? 1400 : 2000;
    y0 = cardH / 2 + 8;
    const r = R - cardH / 2 - 26;
    const cx = W / 2;
    const cy = y0 + R;
    const a = Math.asin(Math.min(0.98, (W / 2 + 40) / r));
    const x1 = cx - r * Math.sin(a);
    const y1 = cy - r * Math.cos(a);
    const x2 = cx + r * Math.sin(a);
    path.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y1.toFixed(1)}`);
    st.style.setProperty("--rail-y", `${(y0 + cardH / 2 + 26).toFixed(1)}px`);
  };

  const smooth = (t: number) => t * t * (3 - 2 * t);
  const render = () => {
    const total = n * spacing;
    for (let i = 0; i < n; i++) {
      let s = i * spacing - S.off;
      s = ((s % total) + total) % total;
      if (s > total / 2) s -= total;
      const phi = s / R;
      const near = 1 - Math.min(1, Math.abs(s) / (W * 0.55));
      const ax = R * Math.sin(phi);
      const ay = R * (1 - Math.cos(phi));
      const as = 0.8 + 0.2 * smooth(near);
      const d = deal[i].d;
      const e = d < 1 ? 1 - Math.pow(1 - d, 3) : 1;
      const jit = ((i * 37) % 9) - 4;
      const x = (1 - e) * jit * 1.5 + e * ax;
      const y = (1 - e) * (30 + Math.abs(jit) * 2 + (1 - S.deck) * 70) + e * ay;
      const rot = (1 - e) * jit * 0.9 + e * ((phi * 180) / Math.PI);
      const sc = (1 - e) * 0.74 * (0.7 + 0.3 * S.deck) + e * as;
      const flip = (1 - e) * 180;
      const card = cards[i];
      const visible = d < 1 ? S.deck > 0.001 : Math.abs(ax) < W / 2 + cardW;
      if (!visible && !shown[i]) continue;
      shown[i] = visible;
      card.style.visibility = visible ? "visible" : "hidden";
      card.style.zIndex = String(d < 1 ? 200 - i : 100 - Math.round(Math.abs(s) / 20));
      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)}) rotateY(${flip.toFixed(1)}deg)`;
      const c = colors[i];
      if (c) c.style.opacity = (smooth(Math.max(0, (near - 0.35) / 0.65)) * e).toFixed(3);
    }
  };

  layout();
  const onStage = () => {
    const total = n * spacing;
    return cards
      .map((_, i) => {
        let s = i * spacing - S.off;
        s = ((s % total) + total) % total;
        if (s > total / 2) s -= total;
        return { i, s };
      })
      .filter((o) => Math.abs(R * Math.sin(o.s / R)) < W / 2 + cardW)
      .sort((a, b) => Math.abs(a.s) - Math.abs(b.s));
  };
  if (!reduce) {
    const dealt = new Set(onStage().map((o) => o.i));
    deal.forEach((o, i) => (o.d = dealt.has(i) ? 0 : 1));
  }
  render();

  let v = 0;
  let hold = false;
  let opened = reduce;
  let drag: { start: number; from: number; captured: boolean; id: number } | null = null;
  let raf = 0;
  let last = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const target = opened && !hold && !drag && !reduce ? ARC_SPEED : 0;
    v += (target - v) * (1 - Math.pow(0.03, dt));
    if (!drag) S.off += v * dt;
    render();
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len}`;
  path.style.strokeDashoffset = reduce ? "0" : `${len}`;

  let opening: gsap.core.Timeline | null = null;
  const open = () => {
    if (opened || opening) return;
    const order = onStage();
    opening = gsap.timeline({
      onComplete: () => {
        opened = true;
      },
    });
    opening
      .to(path, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
      .to(el.querySelector(".sa-now"), { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, 0.75)
      .to(S, { deck: 1, duration: 0.45, ease: "power2.out" }, 0.25);
    order.forEach((o, k) => opening!.to(deal[o.i], { d: 1, duration: 1.05, ease: "none" }, 0.85 + k * 0.09));
  };

  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        start();
        if (e.intersectionRatio > 0.3) open();
      } else stop();
    },
    { threshold: [0, 0.3, 0.6] },
  );
  io.observe(st);

  const enter = () => (hold = true);
  const leave = () => (hold = false);
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || !opened) return;
    drag = { start: e.clientX, from: S.off, captured: false, id: e.pointerId };
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.start;
    if (!drag.captured && Math.abs(dx) > 6) {
      drag.captured = true;
      st.setPointerCapture(e.pointerId);
      st.classList.add("is-dragging");
    }
    if (drag.captured) {
      S.off = drag.from - dx;
      render();
    }
  };
  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.captured) {
      st.releasePointerCapture(e.pointerId);
      st.classList.remove("is-dragging");
    }
    drag = null;
    if (e.pointerType !== "mouse") hold = false;
  };
  st.addEventListener("pointerenter", enter);
  st.addEventListener("pointerleave", leave);
  st.addEventListener("pointerdown", down);
  st.addEventListener("pointermove", move);
  st.addEventListener("pointerup", up);
  st.addEventListener("pointercancel", up);
  const onResize = () => {
    layout();
    const l = path.getTotalLength();
    path.style.strokeDasharray = `${l}`;
    if (opened) path.style.strokeDashoffset = "0";
    render();
  };
  window.addEventListener("resize", onResize);

  return () => {
    stop();
    io.disconnect();
    opening?.kill();
    window.removeEventListener("resize", onResize);
    st.removeEventListener("pointerenter", enter);
    st.removeEventListener("pointerleave", leave);
    st.removeEventListener("pointerdown", down);
    st.removeEventListener("pointermove", move);
    st.removeEventListener("pointerup", up);
    st.removeEventListener("pointercancel", up);
  };
}
