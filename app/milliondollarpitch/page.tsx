import React, { FunctionComponent } from "react";
import InteractiveBackground from "@/components/InteractiveBackground";
import { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Poppins } from "next/font/google";
import { Button } from "@/components/ui/button";
import MarqueeComponent from "@/components/sponsorCard/sponsor_card";
export const metadata: Metadata = pageMeta({
  title: "Million Dollar Pitch | E-Summit'27 IIT BHU",
  description: "Pitch to VCs, angels and founders at Million Dollar Pitch, the flagship startup pitching event of E-Summit'27, March 2027 at IIT (BHU) Varanasi.",
  path: "/milliondollarpitch",
});
interface OwnProps {}
type Props = OwnProps;
const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});
const page: FunctionComponent<Props> = () => {
    return (
        <>
            <InteractiveBackground />
            <section className={`pt-28 min-h-screen ${poppins.className}`}>
                {/* ================= HERO ================= */}
                <div className="max-w-6xl mx-auto text-center px-6">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                        <span className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] bg-clip-text text-transparent">Join Million Dollar Pitch</span>
                    </h1>
                    <div className="mt-10 space-y-4 text-lg md:text-xl font-medium text-white/80">
                        <p>• Network with VCs, Angels & Founders</p>
                        <p>• Featuring Shark Tank Founders</p>
                        <p>• Exclusive Networking Dinner at Ganga Ghats</p>
                    </div>
                    <p className="mt-8 text-base md:text-lg font-semibold uppercase tracking-wide text-[#F86531]">March 2027 · IIT BHU, Varanasi</p>
                </div>
                <div className="mt-28 mb-24 flex justify-center">
                    <Button
                        asChild
                        className="
                            px-12 py-4 text-lg font-bold text-black
                            bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F]
                            hover:scale-[1.05]
                            transition-all duration-200
                            shadow-[0_0_30px_rgba(248,101,49,0.6)]
                        "
                    >
                        <a href="https://unstop.com/competitions/million-dollar-pitch-e-summit26-iit-bhu-varanasi-iit-bhu-1603797">
                            Register Now
                        </a>
                    </Button>
                </div>
            </section>
            <div className="mt-24 bg-black/40 py-16">
                <MarqueeComponent />
            </div>
        </>
    );
};
export default page;
