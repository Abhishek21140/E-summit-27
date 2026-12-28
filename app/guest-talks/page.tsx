import React, { FunctionComponent } from "react";

import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Guestcard from "@/components/guestcard/Guestcard";

export const metadata: Metadata = pageMeta({
  title: "Guest Talks | E-Summit'27 IIT BHU",
  description: "Speakers and guests of E-Summit, the annual startup summit of IIT (BHU) Varanasi by E-Cell.",
  path: "/guest-talks",
});

interface OwnProps {}

type Props = OwnProps;

const page: FunctionComponent<Props> = (props) => {
  return (
    <section>
      <div className={"mt-32 sm:mx-4"}>
        <Guestcard />
      </div>
    </section>
  );
};

export default page;
