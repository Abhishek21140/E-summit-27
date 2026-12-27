import React from "react";
import Image from "@/components/ui/Pic";
import styles from "./sponsor_card.module.css";


const SPONSORS = [
  "/carousel/Inflection-removebg-preview.png",
  "/carousel/100x-removebg-preview.png",
  "/carousel/Antler-removebg-preview.png",
  "/carousel/axilor-removebg-preview.png",
  "/carousel/faad-removebg-preview.png",
  "/carousel/FortyTwo.Vc-removebg-preview.png",
  "/carousel/FibbonacciX-removebg-preview.png",
  "/carousel/fluidventures-removebg-preview.png",
  "/carousel/kae-removebg-preview.png",
  "/carousel/LaunchX-removebg-preview.png",
  "/carousel/LetsVenture-removebg-preview.png",
  "/carousel/PedalStart-removebg-preview.png",
  "/carousel/Soonicorn-removebg-preview.png",
  "/carousel/westbridge-removebg-preview.png",
  "/carousel/Xscale-removebg-preview.png",
  "/carousel/Yournest.png",
  "/carousel/growth.png",
  "/carousel/aws-removebg-preview.png",
  "/carousel/amul-removebg-preview.png",
  "/carousel/digitalocean.png",
  "/carousel/zee-removebg-preview.png",
  "/carousel/unstop-removebg-preview.png",
  "/carousel/jaguar.png",
  "/carousel/microsoft-removebg-preview.png",
  "/carousel/redbus-removebg-preview.png",
  "/carousel/unacademy.png",
  "/carousel/zoho.png",
  "/carousel/freshworks.png",
  "/carousel/icici-removebg-preview.png",
  "/carousel/bob.png",
  "/carousel/safe.png",
  "/carousel/gfg.png",
  "/carousel/grabon.png",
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

const MarqueeComponent = () => {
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
          Previous Sponsors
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

export default MarqueeComponent;
