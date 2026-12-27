type Job = { href: string; run: (href: string) => void };

const WAKE = ["pointermove", "touchstart", "wheel", "keydown", "scroll"] as const;
const FRESH = 240000;

const jobs = new WeakMap<Element, Job>();
const warmed = new Map<string, number>();
const queue: Job[] = [];
let io: IntersectionObserver | null = null;
let awake = false;
let busy = false;

const idle = (fn: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 50));

function pump() {
  if (!awake || busy || !queue.length) return;
  busy = true;
  idle(() => {
    busy = false;
    const job = queue.shift();
    if (job && Date.now() - (warmed.get(job.href) ?? 0) > FRESH) {
      warmed.set(job.href, Date.now());
      job.run(job.href);
    }
    pump();
  });
}

function observer() {
  if (io) return io;
  const wake = () => {
    awake = true;
    WAKE.forEach((e) => window.removeEventListener(e, wake));
    pump();
  };
  WAKE.forEach((e) => window.addEventListener(e, wake, { passive: true }));
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const job = e.isIntersecting && jobs.get(e.target);
        if (job) queue.push(job);
      });
      pump();
    },
    { rootMargin: "25% 0px" },
  );
  return io;
}

export function warmWhenSeen(el: Element, href: string, run: (href: string) => void) {
  const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (net?.saveData || /2g/.test(net?.effectiveType ?? "")) return () => {};
  const watch = observer();
  jobs.set(el, { href, run });
  watch.observe(el);
  return () => {
    watch.unobserve(el);
    jobs.delete(el);
  };
}
