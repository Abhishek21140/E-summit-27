export function afterLoad(run: () => void, timeout = 2000) {
  let idle = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const queue = () => {
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout });
    else timer = setTimeout(run, 200);
  };
  if (document.readyState === "complete") queue();
  else window.addEventListener("load", queue, { once: true });
  return () => {
    window.removeEventListener("load", queue);
    if (idle) window.cancelIdleCallback(idle);
    if (timer) clearTimeout(timer);
  };
}

export const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
