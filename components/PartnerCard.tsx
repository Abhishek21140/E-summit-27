import React from "react";
import Image from "@/components/ui/Pic";

interface Props {
  name: string;
  imgURL: string;
  siteURL: string;
  size?: "small" | "medium" | "large";
  priority?: boolean;
}

const SIZES = {
  small: { imageHeight: "h-20 sm:h-24", padding: "p-3 sm:p-4" },
  medium: { imageHeight: "h-24 sm:h-28 md:h-32", padding: "p-4 sm:p-5" },
  large: { imageHeight: "h-32 sm:h-36 md:h-40", padding: "p-5 sm:p-6" },
};

export default function PartnerCard({ name, imgURL, siteURL, size = "small", priority }: Props) {
  const { imageHeight, padding } = SIZES[size];
  return (
    <a href={siteURL} target="_blank" rel="noopener noreferrer" className="tip-host relative block w-full">
      <div className="group relative flex flex-col items-center justify-center cursor-pointer bg-gray-900/40 hover:bg-gray-800/60 rounded-lg sm:rounded-xl transition-all duration-300 border border-gray-700/50 hover:border-gray-600 hover:scale-105 h-full">
        <div className={`relative ${imageHeight} w-full flex items-center justify-center ${padding}`}>
          <div className="relative w-full h-full">
            <Image fill src={imgURL} alt={name} priority={priority} className="object-contain" widths={[256, 384, 640]} sizes="(max-width: 640px) 320px, 256px" />
          </div>
        </div>
      </div>
      <span aria-hidden="true" className="tip rounded-md border bg-popover px-3 py-1.5 text-sm font-medium text-popover-foreground shadow-md">
        {name}
      </span>
    </a>
  );
}
