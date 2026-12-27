"use client";

import React, { useEffect, useRef } from "react";

export default function RiseIn({ className = "", ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.dataset.state = "in";
        io.disconnect();
      } else if (!el.dataset.state) {
        el.dataset.state = "wait";
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} {...rest} className={`rise-in ${className}`} />;
}
