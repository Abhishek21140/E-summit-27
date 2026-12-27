import React from "react";
import Image from "@/components/ui/Pic";
import styles from "./sponsor_card.module.css";



const SPONSORS = [
  "/startupexpo/micro.png.jpeg",
  "/startupexpo/zohoforstartup.png.jpeg",
  "/startupexpo/infi.png.jpeg",
  "/startupexpo/netcore.png.jpeg",
  "/startupexpo/ivy.png.jpeg",
  "/startupexpo/ibhubs.png.jpeg",
  "/startupexpo/oracle.png.jpeg",
  "/startupexpo/freshworks.png.jpeg",
  "/startupexpo/yesstartup.png.jpeg",
  "/startupexpo/aws.png.jpeg",
  "/startupexpo/earnbuddy.png.jpeg",
];


const MarqueeGroup = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={styles.marquee__group} {...props}>
    {SPONSORS.map((img, index) => (
      <Image
        key={index}
        src={img}
        alt="Sponsor Logo"
        height={140}
        width={200}
        widths={[192, 384]}
        sizes="200px"
        className={styles.cardh}
      />
    ))}
  </div>
);

const MarqueeComponentSsp = () => {
  return (
    /* isme {styles.root rahega}*/
    <div className= {styles.root}> 
      <h2 className="text-center text-4xl md:text-6xl font-bold text-white mb-10">
        <span
          style={{
            background: "linear-gradient(90deg, #F86531, #C42F35, #13324F)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Startup Service Partners
        </span>
      </h2>

      <div className={styles.wrapper}>

        <div className={styles.marquee}>
          <MarqueeGroup />
          <MarqueeGroup aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default MarqueeComponentSsp;
