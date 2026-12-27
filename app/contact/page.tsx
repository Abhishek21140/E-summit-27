import React, { FunctionComponent } from "react";
import Contact from "@/components/Contact";
import InteractiveBackground from "@/components/InteractiveBackground";
import { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact | E-Summit'27 IIT BHU",
  description: "Contact the E-Summit'27 team at E-Cell, IIT (BHU) Varanasi for queries, sponsorship, speaking and startup participation.",
  path: "/contact",
});

interface OwnProps {}
type Props = OwnProps;

const page: FunctionComponent<Props> = () => {
  return (
    <>
      {/* Interactive Background */}
      <InteractiveBackground />

      <section style={{ fontFamily: "'azonix', cursive" }}>
        <div className="pt-16 justify-center w-full min-h-screen">
          <Contact />
        </div>
      </section>
    </>
  );
};

export default page;
