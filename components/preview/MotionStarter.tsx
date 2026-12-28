"use client";

import { useEffect } from "react";
import { afterLoad } from "@/lib/idle";

const WAKE = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

export default function Motion() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let alive = true;
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      cancel();
      WAKE.forEach((e) => window.removeEventListener(e, go));
      import("./motion").then((m) => {
        const root = document.querySelector<HTMLElement>(".pv-root");
        if (alive && root) stop = m.startMotion(root);
      });
    };
    const cancel = afterLoad(go);
    WAKE.forEach((e) => window.addEventListener(e, go, { passive: true }));
    return () => {
      alive = false;
      cancel();
      WAKE.forEach((e) => window.removeEventListener(e, go));
      stop?.();
    };
  }, []);
  return null;
}
