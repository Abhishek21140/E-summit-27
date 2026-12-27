import HoverLink from "@/components/ui/HoverLink";

const ABOUT =
  "E-Summit’27: Dawn of the Defiant is the annual startup summit of IIT (BHU) Varanasi, organised by E-Cell. For three days, founders pitch to investors, startups demo their products on the expo floor and students compete across ten competitions. Join us in March 2027, as the defiant rise again.";

const SCENE = "/brand/phoenix/scene-900.avif 900w, /brand/phoenix/scene-1536.avif 1536w";

export default function Hero() {
  return (
    <div className="pv-hero-track">
      <section aria-labelledby="h-title" className="pv-hero sticky top-0 h-[100svh] overflow-hidden bg-[#020407]">
        <div aria-hidden="true" className="h-scene absolute inset-0">
          <picture>
            <source type="image/avif" srcSet={SCENE} sizes="100vw" />
            <img
              src="/brand/phoenix/scene-1536.webp"
              srcSet="/brand/phoenix/scene-900.webp 900w, /brand/phoenix/scene-1536.webp 1536w"
              sizes="100vw"
              width={1536}
              height={1024}
              alt=""
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[32%_40%] opacity-[0.8]"
            />
          </picture>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_34%_at_50%_44%,rgba(2,4,7,0.72)_0%,rgba(2,4,7,0.35)_60%,rgba(2,4,7,0)_100%),radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(2,4,7,0)_40%,#020407_100%)]" />
        </div>

        <div className="h-lockup absolute inset-0 z-10 flex flex-col items-center justify-center px-5 pt-16 text-center">
          <p className="pv-sub mb-6 text-[12px] sm:text-[13px]">E-Cell, IIT (BHU) presents</p>
          <h1 id="h-title" className="sr-only">
            E-Summit’27: Dawn of the Defiant
          </h1>
          <img
            src="/brand/esummit27-logo-640.webp"
            srcSet="/brand/esummit27-logo-480.webp 480w, /brand/esummit27-logo-640.webp 640w, /brand/esummit27-logo-1142.webp 1142w"
            sizes="(min-width: 640px) min(71.4vw, 35.7rem), min(60.7vw, 35.7rem)"
            width={640}
            height={243}
            alt=""
            fetchPriority="high"
            className="h-auto w-[min(60.7vw,35.7rem)] [filter:drop-shadow(0_10px_40px_rgba(0,0,0,0.9))] sm:w-[min(71.4vw,35.7rem)]"
          />
          <p className="pv-sub mt-7 text-[13px] sm:text-[15px]">March 2027 · IIT (BHU) Varanasi</p>
          <div className="mt-9 flex gap-4">
            <HoverLink href="/payment?type=esummit" className="pv-outline-btn">
              Buy pass
            </HoverLink>
            <HoverLink href="/payment?type=StartupExpo" className="pv-outline-btn">
              Book expo stall
            </HoverLink>
          </div>
        </div>

        <div className="h-s1 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center opacity-0">
          <p className="pv-sub text-[14px] sm:text-[clamp(1rem,2vw,1.8rem)]">The startup summit of</p>
          <p className="pv-statement mt-3">IIT (BHU) Varanasi</p>
        </div>
        <div className="h-s2 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center opacity-0">
          <p className="pv-sub text-[14px] sm:text-[clamp(1rem,2vw,1.8rem)]">Rise with the</p>
          <p className="pv-statement mt-3">
            Dawn of
            <br />
            the defiant
          </p>
        </div>

        <div className="h-bird-wrap pointer-events-none absolute inset-0 z-[6] flex items-end justify-center">
          <picture className="h-bird block w-[min(80vw,31rem)] opacity-0">
            <source type="image/avif" data-srcset="/brand/phoenix/phoenix-820.avif 820w, /brand/phoenix/phoenix-1536.avif 1536w" sizes="(min-width: 1024px) 31rem, 80vw" />
            <img
              data-src="/brand/phoenix/phoenix-1536.webp"
              data-srcset="/brand/phoenix/phoenix-820.webp 820w, /brand/phoenix/phoenix-1536.webp 1536w"
              sizes="(min-width: 1024px) 31rem, 80vw"
              width={1536}
              height={1024}
              alt=""
              decoding="async"
              className="h-auto w-full"
            />
          </picture>
        </div>
        <div className="h-stage pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-5 pt-[10vh] text-center">
          <canvas aria-hidden="true" className="h-canvas absolute inset-0 h-full w-full opacity-0" />
          <div className="h-dom relative flex flex-col items-center opacity-0">
            <p className="pv-wordmark">
              <span data-dot>E-SUMMIT’27</span>
            </p>
            <p className="pv-story mt-6 max-w-[68rem]">
              {ABOUT.split(" ").map((w, i) => (
                <span key={i} data-dot className="inline-block">
                  {w}&nbsp;
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
