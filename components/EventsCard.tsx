import React from "react";
import Image from "@/components/ui/Pic";
import { Button } from "@/components/ui/button";
import RiseIn from "@/components/ui/RiseIn";
import EventModal from "@/components/EventModal";

type EventProps = {
  title: string;
  description: string;
  imageUrl: string;
  eventPage: string;
  priority?: boolean;
};

const EventsCard = ({ title, description, imageUrl, eventPage, priority }: EventProps) => (
  <RiseIn className="flex justify-center m-4">
    <div
      className="
        ev-card relative sm:w-80 py-6 px-4 rounded-3xl
        bg-white/5 border border-white/10
        shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]
        hover:border-[#F86531]/40 group
      "
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="flex justify-center relative z-10 transition-transform duration-500 hover:scale-105">
        <div className="relative rounded-xl overflow-hidden shadow-lg border border-white/5">
          <Image
            src={imageUrl}
            alt={title}
            width={280}
            height={200}
            widths={[320, 512, 640]}
            sizes="286px"
            priority={priority}
            className="object-cover w-full h-48 transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>

      <h3 className="text-center font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#F86531] to-[#13324F] mt-5 tracking-wide drop-shadow-sm">
        {title}
      </h3>

      <p className="text-sm text-gray-300/90 p-2 leading-relaxed font-light text-center">{`${description.substring(0, 100)}...`}</p>

      <div className="flex justify-center mt-2 relative z-10">
        <EventModal title={title} description={description} eventPage={eventPage} />
      </div>

      <div className="flex justify-center mt-6 relative z-10">
        <Button
          asChild
          className="
            w-full bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F]
            text-black font-bold tracking-wider border-0
            hover:from-[#F86531]/90 hover:via-[#C42F35]/90 hover:to-[#13324F]/90
            shadow-[0_0_20px_rgba(248,101,49,0.35)]
            hover:shadow-[0_0_30px_rgba(196,47,53,0.55)]
            rounded-xl py-6 transition-all duration-300 hover:scale-105 active:scale-95
          "
        >
          <a href={eventPage} target="_blank" rel="noreferrer">
            REGISTER
          </a>
        </Button>
      </div>
    </div>
  </RiseIn>
);

export default EventsCard;
