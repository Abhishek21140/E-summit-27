"use client";

import { useEffect, useRef, useState } from "react";
import { picture } from "@/lib/img";
import { INVESTORS } from "./data";

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useColumns(ref: React.RefObject<HTMLElement | null>) {
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pick = () => setCols(window.innerWidth < 640 ? 2 : window.innerWidth < 1024 ? 3 : 6);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        pick();
        window.addEventListener("resize", pick);
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", pick);
    };
  }, [ref]);
  return cols;
}

export default function InvestorWall() {
  const ref = useRef<HTMLDivElement | null>(null);
  const cols = useColumns(ref);
  const columns = Array.from({ length: cols }, (_, c) => INVESTORS.filter((_, i) => i % cols === c));

  const lean = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse" || prefersReduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
  };
  const settle = (e: React.PointerEvent<HTMLLIElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  const card = (p: (typeof INVESTORS)[number], dup: boolean) => (
    <li key={(dup ? "d-" : "") + p.name} className="inv-card" data-dup={dup || undefined} aria-hidden={dup || undefined} onPointerMove={lean} onPointerLeave={settle}>
      <div className="inv-frame">
        <img {...picture(p.photo, [256, 384, 640])} alt="" loading="lazy" decoding="async" sizes="(min-width: 1024px) 15vw, (min-width: 640px) 31vw, 46vw" className="inv-photo absolute inset-0 h-full w-full object-cover object-top" />
        <span aria-hidden="true" className="inv-shade" />
        <div className="inv-cap">
          <h3 className="inv-name">{p.name}</h3>
          <p className="inv-role">{p.role}</p>
        </div>
      </div>
    </li>
  );

  return (
    <div ref={ref} data-rise data-paused="true" className="inv-wall mx-auto mt-12 grid max-w-[86rem] gap-3 px-5 sm:gap-4 sm:px-8 lg:mt-16" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {columns.map((list, c) => (
        <div key={c} className="inv-col">
          <ul
            className={`inv-col-track ${c % 2 ? "inv-down" : "inv-up"}`}
            style={{ ["--dur" as string]: `${(list.length * 8.5 * (1 + ((c * 7) % 5) * 0.06)).toFixed(1)}s`, ["--delay" as string]: `-${(((c * 0.37) % 1) * list.length * 8.5).toFixed(1)}s` }}
          >
            {list.map((p) => card(p, false))}
            {list.map((p) => card(p, true))}
          </ul>
        </div>
      ))}
    </div>
  );
}
