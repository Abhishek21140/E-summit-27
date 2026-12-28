import React, { FunctionComponent } from "react";
import type { Metadata } from "next";
import SpeakerTabs from "@/components/SpeakerTabs";
import { past_speakers_data } from "@/app/speakers/speaker_data";
import { present_speakers_data } from "@/app/speakers/speaker_data";
import SpeakerCard from "@/components/SpeakerCard";
import { pageMeta } from "@/lib/seo";
import InteractiveBackground from "@/components/InteractiveBackground";
export const metadata: Metadata = pageMeta({
  title: "Speakers | E-Summit'27 IIT BHU",
  description: "Founders, investors and industry leaders who have spoken at E-Summit, IIT (BHU) Varanasi, with the 2026 line-up and past speakers.",
  path: "/speakers",
});
const SpeakerSection = ({
  title,
  speakers,
  priority,
}: {
  title: string;
  speakers: any[];
  priority?: boolean;
}) => {
  if (!speakers || speakers.length === 0) return null;

  return (
    <div className={`w-full mb-20 ${priority ? "" : "lazy-paint [--rest:2546px] md:[--rest:1012px]"}`}>
      <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-10">
        {title}
      </h2>

      <div className="flex flex-wrap justify-center gap-10 px-6">
        {speakers.map((speaker, index) => (
          <SpeakerCard
            key={index}
            name={speaker.name}
            des={speaker.des}
            instaURL={speaker.instaURL}
            linkedinURL={speaker.linkedinURL}
            imgURL={speaker.imgURL}
            priority={priority && index < 3}
          />
        ))}
      </div>
    </div>
  );
};

interface OwnProps {}
interface speaker {
  name: string;
  des: string;
  instaURL: string;
  linkedinURL: string;
  twitterURL?: string;
  imgURL: string;
}
type Props = OwnProps;
const page: FunctionComponent<Props> = () => {
  return (
    <>
      {/* Interactive Background */}
      <InteractiveBackground />

      <section className="w-full">
        <div className="pt-24 w-full min-h-screen flex flex-col items-center">
          <div className="w-full max-w-4xl px-4 flex flex-col items-center text-center">
            <h1
              className="font-bold text-5xl sm:text-5xl md:text-5xl inline-block pt-20 pb-4 text-center"
              style={{
                background: "linear-gradient(180deg, #F86531, #C42F35, #13324F)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Speakers
            </h1>
            <p className="text-center text-gray-300 text-lg md:text-xl font-medium mb-12">
              E-Summit &apos;27 speakers to be announced soon!
            </p>
          </div>

          <div className="flex justify-center">
            <SpeakerTabs
              tabs={[
                {
                  id: "present",
                  label: "E-Summit '26 Speakers",
                  content: (
                    <div className="pt-16">
                      <SpeakerSection title="Keynote Speakers 2026" speakers={present_speakers_data.keynote} priority />
                      <SpeakerSection title="Shark Tank Panel 2026" speakers={present_speakers_data.sharktank} />
                      <SpeakerSection title="VC Panel 2026" speakers={present_speakers_data.vcpanel} />
                      <SpeakerSection title="AI Panel 2026" speakers={present_speakers_data.aipanel} />
                      <SpeakerSection title="Gaming Panel 2026" speakers={present_speakers_data.gamingpanel} />
                      <SpeakerSection title="Comic Panel 2026" speakers={present_speakers_data.comicpanel} />
                    </div>
                  ),
                },
                {
                  id: "past",
                  label: "Past Speakers",
                  content: (
                    <div className="md:flex flex-wrap justify-center items-start p-10">
                      {past_speakers_data.map((speaker: any, index) => (
                        <SpeakerCard
                          name={speaker.name}
                          des={speaker.des}
                          instaURL={speaker.instaURL}
                          linkedinURL={speaker.linkedinURL}
                          imgURL={speaker.imgURL}
                          key={index}
                        />
                      ))}
                    </div>
                  ),
                },
              ]}
            />
          </div>
          {/* <Contact /> */}
        </div>
      </section>
    </>
  );
};

export default page;
