"use client";

import dynamic from "next/dynamic";
import { useToast } from "@/components/ui/use-toast";

const Toaster = dynamic(() => import("@/components/ui/toaster").then((m) => m.Toaster), { ssr: false });

export default function LazyToaster() {
  const { toasts } = useToast();
  return toasts.length > 0 ? <Toaster /> : null;
}
