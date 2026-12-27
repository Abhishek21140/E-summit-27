import React from "react";
import EventsCard from "@/components/EventsCard";
type EventProps = {
  title: string;
  description: string;
  imageUrl: string;
  eventPage: string;
};
type EventsSectionProps = {
  sectionTitle: React.ReactNode;
  events: EventProps[];
  priority?: boolean;
};
const EventsSection: React.FC<EventsSectionProps> = ({
  sectionTitle,
  events,
  priority,
}) => (
  <div>
    <h2
      className="text-3xl md:text-6xl flex  justify-center font-semibold sm:py-6 inline-block"
      style={{
        background: "linear-gradient(180deg, #F86531, #C42F35, #13324F)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {sectionTitle}
    </h2>
    <div className={"flex flex-wrap justify-center"}>
      <div
        className={
          "md:flex flex-wrap justify-center items-center p-10 pt-1 gap-6"
        }
      >
        {events.map((event, index) => (
          <EventsCard
            title={event.title}
            description={event.description}
            imageUrl={event.imageUrl}
            eventPage={event.eventPage}
            priority={priority && index < 2}
            key={index}
          />
        ))}
      </div>
    </div>
  </div>
);
export default EventsSection;
