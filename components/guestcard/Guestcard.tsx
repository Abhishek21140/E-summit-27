import React from "react";
import { Instagram, Linkedin, X } from "../components";
import Pic from "@/components/ui/Pic";
import RiseIn from "@/components/ui/RiseIn";
import styles from "../guestcard/guest_card.module.css";
import { past_speakers_data, present_speakers_data } from "../../app/speakers/speaker_data";

type Guest = { name: string; imgURL: string; instaURL?: string; xURL?: string; linkedinURL?: string };

const LINKS = [
  { key: "instaURL", label: "Instagram", Icon: Instagram },
  { key: "xURL", label: "X", Icon: X },
  { key: "linkedinURL", label: "LinkedIn", Icon: Linkedin },
] as const;

const Group = ({ title, guests, eager = 0 }: { title: string; guests: Guest[]; eager?: number }) => (
  <>
    <h2 className="mb-2 font-bold text-4xl sm:text-5xl pb-4 flex flex-wrap justify-center">{title}</h2>
    <div className={styles.container}>
      {guests.map((guest, index) => (
        <RiseIn key={index} className={`rise-in-far ${styles.card} ${styles.card0}`}>
          <Pic src={guest.imgURL} alt={guest.name} width={510} height={510} widths={[512, 750, 1080]} sizes="510px" priority={index < eager} className={styles.photo} />
          <div className={styles.border}>
            <h3 className={styles.h2}>{guest.name}</h3>
            <div className={styles.icons}>
              {LINKS.map(({ key, label, Icon }) => {
                const href = guest[key];
                return href ? (
                  <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={`${guest.name} on ${label}`}>
                    <Icon className={styles.fa} />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </RiseIn>
      ))}
    </div>
  </>
);

export default function Guestcard() {
  return (
    <div className="m-auto overflow-hidden">
      <h1 className="sr-only">Guest Talks at E-Summit</h1>
      <Group title="Current Speakers" guests={Object.values(present_speakers_data).flat() as Guest[]} eager={2} />
      <Group title="Past Speakers" guests={past_speakers_data as Guest[]} />
    </div>
  );
}
