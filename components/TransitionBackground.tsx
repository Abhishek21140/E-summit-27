"use client";

import { useEffect, useRef } from "react";
import { afterLoad } from "@/lib/idle";

const TransitionBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let alive = true;
    const cancel = afterLoad(() => {
      import("@/components/ambientCanvas").then((m) => {
        if (alive && canvasRef.current) stop = m.startAmbient(canvasRef.current);
      });
    });
    return () => {
      alive = false;
      cancel();
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ background: "linear-gradient(135deg, #000000 0%, #0a0a1a 50%, #000814 100%)" }}
    />
  );
};

export default TransitionBackground;
