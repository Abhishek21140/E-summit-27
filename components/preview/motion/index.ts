import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { nextTask } from "@/lib/idle";
import { hero } from "./hero";
import { collage, events, footer, numbers, reveal } from "./sections";
import { speakers } from "./speakers";

gsap.registerPlugin(ScrollTrigger);

type Setup = (el: HTMLElement, reduce: boolean) => (() => void) | void;

const NEAR: [string, Setup][] = [
  [".pv-collage-track", collage],
  [".nm-section", numbers],
  ["#events", events],
  [".sp-section", speakers],
  ["[data-reveal]", reveal],
  [".pv-footer", footer],
];

export function startMotion(root: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups: (() => void)[] = [];
  const now: (() => void)[] = [];
  let alive = true;

  const pausers = new IntersectionObserver((entries) => {
    entries.forEach((e) => ((e.target as HTMLElement).dataset.paused = e.isIntersecting ? "false" : "true"));
  });
  root.querySelectorAll<HTMLElement>("[data-paused]").forEach((el) => pausers.observe(el));
  now.push(() => pausers.disconnect());

  let settle = 0;
  const sizes = new ResizeObserver(() => {
    window.clearTimeout(settle);
    settle = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
  });
  sizes.observe(root);
  now.push(() => {
    window.clearTimeout(settle);
    sizes.disconnect();
  });

  const setups = new Map<Element, Setup[]>();
  const near = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const queue = e.isIntersecting && setups.get(e.target);
        if (!queue) return;
        near.unobserve(e.target);
        setups.delete(e.target);
        queue.forEach((setup) => {
          const undo = setup(e.target as HTMLElement, reduce);
          if (undo) cleanups.push(undo);
        });
      });
    },
    { rootMargin: "120% 0px" },
  );
  now.push(() => near.disconnect());

  (async () => {
    const top = root.querySelector<HTMLElement>(".pv-hero-track");
    if (top) cleanups.push(hero(top, reduce));
    await nextTask();
    if (!alive) return;
    NEAR.forEach(([selector, setup]) =>
      root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        setups.set(el, [...(setups.get(el) || []), setup]);
        near.observe(el);
      }),
    );
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const { default: Lenis } = await import("lenis");
    if (!alive) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    now.push(() => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    });
  })();

  return () => {
    alive = false;
    now.forEach((fn) => fn());
    setTimeout(() => cleanups.reverse().forEach((fn) => fn()), 400);
  };
}
