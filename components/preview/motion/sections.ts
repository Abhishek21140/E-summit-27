import gsap from "gsap";

const FLIGHT: [string, string][] = [
  ["34vw", "26vh"],
  ["30vw", "-16vh"],
  ["18vw", "30vh"],
  ["16vw", "-20vh"],
  ["-34vw", "24vh"],
  ["-30vw", "-18vh"],
  ["-18vw", "30vh"],
  ["-16vw", "-20vh"],
];

const REEL = 30;

export function collage(el: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const ctx = gsap.context(() => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 1 } })
      .fromTo(".c-title", { opacity: 0.35, scale: 1.25, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" })
      .fromTo(
        ".c-tile",
        { opacity: 0, scale: 0.35, x: (i: number) => FLIGHT[i][0], y: (i: number) => FLIGHT[i][1] },
        { opacity: 1, scale: 1, x: 0, y: 0, duration: 1.2, stagger: 0.07, ease: "power3.out" },
        0.55,
      )
      .to({}, { duration: 0.2 });
  }, el);
  return () => ctx.kill();
}

const reelTarget = (reels: HTMLElement[], j: number) => -((((reels.length - 1 - j === 0 ? 20 : 10) + Number(reels[j].dataset.digit)) / REEL) * 100);

function rollReels(scope: Element, tl: gsap.core.Timeline, at: number, base: number) {
  scope.querySelectorAll<HTMLElement>(".nm-odo").forEach((odo) => {
    const reels = Array.from(odo.querySelectorAll<HTMLElement>(".nm-reel"));
    reels.forEach((reel, j) => {
      tl.fromTo(reel, { y: 0, yPercent: 0 }, { y: 0, yPercent: reelTarget(reels, j), duration: base + (reels.length - 1 - j) * 0.22, ease: "power4.out" }, at);
    });
  });
}

export function numbers(el: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const ctx = gsap.context(() => {
    gsap.fromTo(
      ".nm-word",
      { opacity: 0.14 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".nm-statement", start: "top 78%", end: "bottom 42%", scrub: 0.6 } },
    );
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".nm-stage", start: "top 58%", once: true } });
    tl.fromTo(".nm-horizon", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.out" }, 0)
      .fromTo(".nm-sun", { yPercent: 100, opacity: 0 }, { yPercent: 50, opacity: 1, duration: 2.6, ease: "power3.out" }, 0.1)
      .fromTo(".nm-label", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.5)
      .fromTo(".nm-small", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 }, 0.9);
    rollReels(el.querySelector(".nm-rise")!, tl, 0.15, 2.1);
    el.querySelectorAll(".nm-small").forEach((s, k) => rollReels(s, tl, 1 + k * 0.12, 1.5));
  }, el);
  return () => ctx.kill();
}

export function events(el: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const ctx = gsap.context(() => {
    gsap.from(".pv-title", { opacity: 0, y: 60, filter: "blur(10px)", duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%" } });
    gsap.utils.toArray<HTMLElement>(".pv-row").forEach((row) => {
      gsap.from(row.querySelectorAll(".pv-ev"), { opacity: 0, y: 70, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: row, start: "top 85%" } });
    });
  }, el);
  return () => ctx.kill();
}

export function reveal(el: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const ctx = gsap.context(() => {
    gsap.from("[data-rise]", { opacity: 0, y: 50, filter: "blur(8px)", duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 80%" } });
  }, el);
  return () => ctx.kill();
}

export function footer(el: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const ctx = gsap.context(() => {
    gsap.fromTo(".f-sun", { yPercent: 70 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: 1 } });
    gsap.from(".f-col", { opacity: 0, y: 40, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 60%" } });
  }, el);
  return () => ctx.kill();
}
