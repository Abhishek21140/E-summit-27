import * as React from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "@/components/ui/Pic";
import { Card, CardContent } from "@/components/ui/card";
export const metadata: Metadata = pageMeta({
  title: "Initiatives | E-Summit'27 IIT BHU",
  description: "Initiatives by E-Cell, IIT (BHU) Varanasi: the Entrepreneurship Cell and Startup Junction.",
  path: "/initiative",
});

export default function InitiativePage() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center pt-32 lg:pt-40">
      <h1 className="sr-only">E-Cell IIT BHU Initiatives</h1>
      <div className="mx-auto flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-16 max-w-6xl w-full px-4">
        <a
          href="https://www.ecelliitbhu.in/"
          className="block w-[90%] sm:w-[70%] lg:w-[38%] max-w-[420px]"
        >
          <Card className="w-full bg-transparent border border-white/20 rounded-xl transition-transform duration-300 hover:scale-105">
            <CardContent className="p-6 flex items-center justify-center">
              <Image
                priority
                widths={[384, 640, 750]}
                sizes="(min-width: 1024px) 372px, 82vw"
                src="/logos/ecell-white.webp"
                alt="E-Cell IIT BHU"
                width={718}
                height={293}
                className="w-full object-contain"
              />
            </CardContent>
          </Card>
        </a>
        <div className="bg-white/70 w-40 h-[1px] lg:w-[1px] lg:h-72 shrink-0" />
        <a
          href="https://www.ecelliitbhu.in/"
          className="block w-[90%] sm:w-[70%] lg:w-[38%] max-w-[420px]"
        >
          <Card className="w-full bg-transparent border border-white/20 rounded-xl transition-transform duration-300 hover:scale-105">
            <CardContent className="p-6 flex items-center justify-center">
              <Image
                priority
                widths={[384, 640, 750]}
                sizes="(min-width: 1024px) 372px, 82vw"
                src="/logos/sj-white.webp"
                alt="Startup Junction"
                width={449}
                height={248}
                className="w-full object-contain"
              />
            </CardContent>
          </Card>
        </a>
      </div>
    </div>
  );
}
