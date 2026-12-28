import React, { FunctionComponent } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Startup Expo Booking | E-Summit IIT BHU",
  description: "Book a stall for your startup at the E-Summit Startup Expo, IIT (BHU) Varanasi.",
  path: "/events/startup-expo",
});

interface OwnProps {}

type Props = OwnProps;

const page: FunctionComponent<Props> = (props) => {
  return (
    <section className={"md:mt-14 p-4 "}>
      <div className="flex flex-col items-center justify-center w-full h-screen ">
        <iframe
          id="ts-iframe"
          src="https://www.townscript.com/v2/widget/copy-of-showcase-your-startup-at-esummit-2024-iit-bhu-221422/booking"
          height="600"
          title="Startup Expo stall booking"
          loading="lazy"
          className="w-full md:w-[80%]"
        ></iframe>
      </div>
    </section>
  );
};

export default page;
