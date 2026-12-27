import React from "react";
import { picture } from "@/lib/img";

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt"> & {
  src: string;
  alt: string;
  sizes: string;
  widths?: number[];
  fill?: boolean;
  priority?: boolean;
};

export default function Pic({ src, alt, widths = [256, 384, 640, 828], fill, priority, className = "", ...rest }: Props) {
  return (
    <img
      {...rest}
      {...picture(src, widths)}
      alt={alt}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={fill ? `absolute inset-0 h-full w-full ${className}` : className}
    />
  );
}
