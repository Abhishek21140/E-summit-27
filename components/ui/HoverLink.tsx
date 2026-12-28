"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";
import { warmWhenSeen } from "@/lib/warm";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; replace?: boolean };

export default function HoverLink({ href, replace, onClick, target, ...rest }: Props) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);
  const internal = href.startsWith("/");
  const warm = internal ? () => router.prefetch(href) : undefined;

  useEffect(() => {
    if (internal && ref.current) return warmWhenSeen(ref.current, href, (to) => router.prefetch(to));
  }, [internal, href, router]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!internal || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (target && target !== "_self")) return;
    e.preventDefault();
    if (replace) router.replace(href);
    else router.push(href);
  };
  return <a {...rest} ref={ref} href={href} target={target} onClick={go} onPointerEnter={warm} onTouchStart={warm} onFocus={warm} />;
}
