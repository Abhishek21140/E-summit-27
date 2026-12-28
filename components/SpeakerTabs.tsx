"use client";

import React, { useRef, useState } from "react";

const TAB =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 transition-all duration-300 ring-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C42F35]/50 focus-visible:ring-offset-[#F86531]/40 hover:scale-[1.03] text-sm sm:text-base md:text-lg lg:text-xl font-medium";
const ACTIVE = "bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-white shadow-md";

export default function SpeakerTabs({ tabs }: { tabs: { id: string; label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState([0]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const show = (i: number) => {
    setActive(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + tabs.length) % tabs.length;
    show(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="sm:w-[400px] md:w-[1200px] text-center">
      <div
        role="tablist"
        aria-label="Speaker editions"
        onKeyDown={onKeyDown}
        className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#F86531]/20 via-[#C42F35]/20 to-[#13324F]/20 p-1 text-[#6FA3D1] shadow-inner"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => show(i)}
            className={`${TAB} ${i === active ? ACTIVE : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} hidden={i !== active} className="mt-3">
          {seen.includes(i) ? tab.content : null}
        </div>
      ))}
    </div>
  );
}
