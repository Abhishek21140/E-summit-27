"use client";

import React, { useEffect, useRef, useState } from "react";

type Props = { title: string; description: string; eventPage: string };

export default function EventModal({ title, description, eventPage }: Props) {
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = setTimeout(() => setPhase("closed"), 250);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "open") return;
    const close = () => {
      setPhase("closing");
      trigger.current?.focus();
    };
    const onDown = (e: MouseEvent) => {
      if (panel.current && !panel.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [phase]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Read more about ${title}`}
        onClick={() => setPhase("open")}
        className="text-xs text-[#F86531]/80 hover:text-[#C42F35] uppercase tracking-widest font-semibold transition-colors duration-300"
      >
        Read more
      </button>
      {phase !== "closed" && (
        <div
          data-phase={phase}
          className="modal-veil fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4"
        >
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            className="modal-panel bg-white/10 border border-[#F86531]/30 backdrop-blur-xl shadow-xl rounded-2xl p-6 max-w-lg w-full outline-none"
          >
            <h3 className="text-center text-2xl font-bold text-[#F86531] drop-shadow mb-4">{title}</h3>
            <p className="text-gray-200 text-sm leading-relaxed mb-6">{description}</p>
            <a href={eventPage} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13324F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#F86531] hover:bg-[#D4551E] h-10 px-4 w-full bg-gradient-to-r from-[#F86531] to-[#13324F] text-black font-bold py-4 rounded-xl">
              REGISTER
            </a>
          </div>
        </div>
      )}
    </>
  );
}
