"use client";

import { usePathname } from "next/navigation";
import TransitionBackground from "@/components/TransitionBackground";

export default function BackgroundWrapper() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="fixed inset-0 -z-10">
      <TransitionBackground />
    </div>
  );
}
