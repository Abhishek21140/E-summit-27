import React from "react";
import Image from "@/components/ui/Pic";
import styles from "./sponsor_card.module.css";


const SPONSORS = [
  "/startupexpo/inflection.png.jpeg",
  "/startupexpo/fortytwo.png.jpeg",
  "/startupexpo/india.png.jpeg",        // India Quotient
  "/startupexpo/peakxv.png.jpeg",
  "/startupexpo/axilar.png.jpeg",       // Axilor
  "/startupexpo/faad.png.jpeg",
  "/startupexpo/athera.png.jpeg",
  "/startupexpo/fibo.png.jpeg",         // Fibonacci X
  "/startupexpo/antler.png.jpeg",
  "/startupexpo/westbridge.png.jpeg",
  "/startupexpo/indianangel.png.jpeg",
  "/startupexpo/allin.png.jpeg",
  "/startupexpo/acc.png.jpeg"           // India Accelerator
];


type MarqueeGroupProps = {
  className?: string;
  "aria-hidden"?: boolean;
};


const MarqueeGroup: React.FC<MarqueeGroupProps> = ({
  className,
  ...props
}) => (
  <div
    className={`${styles.marquee__group} ${className ?? ""}`}
    {...props}
  >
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



const MarqueeComponentPi = () => {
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
          Previous Investors
        </span>
      </h2>

      <div className={styles.wrapper}>

        <div className={styles.marquee}>
  <MarqueeGroup className={styles.reverse} />

  <MarqueeGroup className={styles.reverse} aria-hidden={true} />

</div>

      </div>
    </div>
  );
};

export default MarqueeComponentPi;
