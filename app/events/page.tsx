import React, { FunctionComponent } from "react";
import {
  funEvents,
  startupEvents,
  stategyEvents,
} 
from "@/app/events/eventsData";
import EventsSection from "@/app/events/EventsSection";
import { pageMeta } from "@/lib/seo";
import InteractiveBackground from "@/components/InteractiveBackground";
import { Metadata } from "next";
import { Poppins } from "next/font/google"; 
export const metadata: Metadata = pageMeta({
  title: "Events | E-Summit'27 IIT BHU",
  description: "Every E-Summit'27 event at IIT (BHU) Varanasi: startup, strategy and fun events, from the Startup Expo and Million Dollar Pitch to Case X. Read the details and register.",
  path: "/events",
});
interface OwnProps {}
type Props = OwnProps;
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const gradientTextStyle = {
  background: "linear-gradient(90deg, #F86531, #C42F35, #13324F)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};
const page: FunctionComponent<Props> = () => {
  return (
    <>
      <InteractiveBackground />

      <section
        className={`pt-16 w-full min-h-screen ${poppins.className}`}
      >
        <h1 className="sr-only">E-Summit&apos;27 Events</h1>
        <div className="mt-16">
          <EventsSection
            sectionTitle="Startup Events"
            events={startupEvents}
            priority
          />
        </div>

        <div className="lazy-paint mt-24 [--rest:3600px] sm:[--rest:2257px] xl:[--rest:1725px]">
          <EventsSection
            sectionTitle="Strategy Events"
            events={stategyEvents}
          />
        </div>

        <div className="lazy-paint mt-24 [--rest:1100px] md:[--rest:660px]">
          <EventsSection
            sectionTitle="Fun Events"
            events={funEvents}
          />
        </div>
      </section>
    </>
  );
};
export default page;
