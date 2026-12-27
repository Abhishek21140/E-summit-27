import HoverLink from "@/components/ui/HoverLink";
import Pic from "@/components/ui/Pic";
import InvestorWall from "./InvestorWall";
import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PARTNERS, PHOTOS, SPEAKERS_A, SPEAKERS_B } from "./content";
import { EVENTS, type EventCard } from "./data";

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 data-rise className="pv-title text-center">
      {children}
    </h2>
  );
}

const COLLAGE = [
  ...PHOTOS,
  { src: "/gallery/IMG_5976 2.png", alt: "A full lecture hall during a session", caption: "Session" },
];
const SPOTS = [
  "left-[3%] top-[15%] w-[34vw] sm:w-[19vw]",
  "left-[8%] top-[60%] w-[30vw] sm:w-[16vw]",
  "left-[24%] top-[13%] hidden w-[13vw] sm:block",
  "left-[27%] top-[76%] hidden w-[14vw] sm:block",
  "right-[3%] top-[17%] w-[32vw] sm:w-[18vw]",
  "right-[7%] top-[62%] w-[34vw] sm:w-[17vw]",
  "right-[25%] top-[14%] hidden w-[12vw] sm:block",
  "right-[27%] top-[75%] hidden w-[14vw] sm:block",
];

export function Collage() {
  return (
    <div className="pv-collage-track">
      <section aria-labelledby="c-title" className="sticky top-0 h-[100svh] overflow-hidden bg-[#020407]">
        {COLLAGE.map((p, i) => (
          <div key={p.src} className={`c-tile absolute aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 ${SPOTS[i]}`}>
            <Pic src={p.src} alt={p.alt} fill widths={[256, 384, 640]} sizes="(min-width: 640px) 20vw, 34vw" className="object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,7,0)_55%,rgba(2,4,7,0.6)_100%)]" />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center">
          <h2 id="c-title" className="c-title pv-collage-title">
            Moments from
            <br />
            <span>past editions</span>
          </h2>
        </div>
      </section>
    </div>
  );
}

const REEL = Array.from({ length: 30 }, (_, k) => k % 10).join("\n");

function Odometer({ value, className = "" }: { value: string; className?: string }) {
  const chars = value.split("");
  const lastDigit = chars.reduce((at, ch, i) => (/\d/.test(ch) ? i : at), 0);
  return (
    <span className={`nm-odo ${className}`} role="img" aria-label={value}>
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="nm-col" aria-hidden="true">
            <span className="nm-reel" data-digit={ch} style={{ transform: `translateY(${((-((i === lastDigit ? 20 : 10) + Number(ch)) / 30) * 100).toFixed(4)}%)` }}>
              {REEL}
            </span>
          </span>
        ) : (
          <span key={i} className="nm-char" aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

const STATEMENT: { w: string; hl?: boolean }[] = [
  { w: "E-Cell," },
  { w: "IIT" },
  { w: "(BHU)" },
  { w: "builds" },
  { w: "the" },
  { w: "startup", hl: true },
  { w: "culture", hl: true },
  { w: "on" },
  { w: "campus" },
  { w: "and" },
  { w: "gives" },
  { w: "the" },
  { w: "next", hl: true },
  { w: "generation", hl: true },
  { w: "of", hl: true },
  { w: "founders", hl: true },
  { w: "the" },
  { w: "room" },
  { w: "to" },
  { w: "begin." },
];

const SMALL = [
  { value: "250+", label: "Startups" },
  { value: "20+", label: "Speakers" },
  { value: "15+", label: "Investors" },
];

export function Numbers() {
  return (
    <section aria-label="E-Cell and E-Summit in numbers" className="nm-section relative overflow-hidden bg-[#020407] py-24 lg:py-36">
      <p className="nm-statement mx-auto max-w-[66rem] px-5 text-center sm:px-8">
        {STATEMENT.map((t, i) => (
          <span key={i} className={`nm-word ${t.hl ? "nm-hl" : ""}`}>
            {t.w}{" "}
          </span>
        ))}
      </p>

      <div className="nm-stage mx-auto mt-24 max-w-[86rem] px-5 text-center sm:px-8 lg:mt-36">
        <div className="nm-rise relative overflow-hidden pt-[clamp(3rem,7vw,6rem)]">
          <span aria-hidden="true" className="nm-sun" />
          <p className="nm-big relative">
            <Odometer value="8,000+" />
          </p>
        </div>
        <span aria-hidden="true" className="nm-horizon" />
        <p className="nm-label">People through the doors across past editions</p>

        <ul className="mx-auto mt-16 grid max-w-[60rem] grid-cols-3 lg:mt-20">
          {SMALL.map((s) => (
            <li key={s.label} className="nm-small">
              <Odometer value={s.value} className="nm-mid" />
              <p className="nm-cap">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Card({ e }: { e: EventCard }) {
  return (
    <article className="pv-ev group">
      <div className="pv-ev-art">
        <span className="pv-ev-sun" aria-hidden="true" />
        <p className="pv-ev-mark" aria-hidden="true">
          {e.mark[0]}
          {e.mark[1] ? (
            <>
              <br />
              {e.mark[1]}
            </>
          ) : null}
        </p>
      </div>
      <div className="pv-ev-body">
        <h3 className="pv-ev-title">{e.title}</h3>
        <p className="pv-ev-desc">{e.description}</p>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <HoverLink href={e.website} className="pv-ev-btn">
            Website
          </HoverLink>
          <HoverLink href={e.register} className="pv-ev-btn pv-ev-btn--solid">
            Register
          </HoverLink>
        </div>
      </div>
    </article>
  );
}

export function Events() {
  const rows = [EVENTS.slice(0, 4), EVENTS.slice(4, 8), EVENTS.slice(8, 12)];
  return (
    <section id="events" aria-label="Events" className="pv-events relative bg-[#020407] px-4 py-24 sm:px-8 lg:py-32">
      <SectionTitle>Events</SectionTitle>
      <div className="mx-auto mt-14 flex max-w-[86rem] flex-col gap-5">
        {rows.map((row, r) => (
          <div key={r} className="pv-row grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {row.map((e) => (
              <Card key={e.title} e={e} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function CenterHead({ id, title, accent }: { id: string; title: string; accent: string }) {
  return (
    <h2 id={id} data-rise className="pv-split-title relative z-[2] px-5 text-center">
      {title} <span className="whitespace-nowrap">{accent}</span>
    </h2>
  );
}

export function Speakers() {
  const people = [...SPEAKERS_A, ...SPEAKERS_B];
  return (
    <section data-reveal aria-labelledby="sp-h" className="sp-section relative overflow-hidden bg-[#020407] pb-16 pt-24 lg:pt-32">
      <CenterHead id="sp-h" title="Past" accent="speakers" />
      <div className="sa-stage mt-12 lg:mt-16" role="list" aria-label="Past speakers">
        <svg aria-hidden="true" className="sa-rail">
          <defs>
            <linearGradient id="sa-rail-g" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#F86531" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F86531" stopOpacity="1" />
              <stop offset="1" stopColor="#F86531" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path fill="none" stroke="url(#sa-rail-g)" strokeWidth="1.5" />
        </svg>
        <span aria-hidden="true" className="sa-now" />
        <span aria-hidden="true" className="sa-light" />
        {people.map((p) => (
          <article key={p.name} className="sa-card" role="listitem">
            <div className="sa-face sa-front">
              <Pic src={p.photo} alt="" fill draggable={false} widths={[256, 384, 640]} sizes="(min-width: 1024px) 18rem, 13rem" className="object-cover object-top [filter:grayscale(1)_brightness(0.7)]" />
              <div className="sa-color absolute inset-0">
                <Pic src={p.photo} alt={p.name} fill draggable={false} widths={[256, 384, 640]} sizes="(min-width: 1024px) 18rem, 13rem" className="object-cover object-top" />
              </div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[50%] bg-[linear-gradient(180deg,rgba(2,4,7,0)_0%,rgba(2,4,7,0.92)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="pv-person-name">{p.name}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-white/70">{p.role}</p>
              </div>
            </div>
            <div aria-hidden="true" className="sa-face sa-back" />
          </article>
        ))}
      </div>
    </section>
  );
}

function PlateRow({ list, reverse, seconds }: { list: typeof PARTNERS; reverse?: boolean; seconds: number }) {
  const items = [...list, ...list, ...list, ...list];
  return (
    <div className="pv-plate-row">
      <ul className={`pv-plate-track ${reverse ? "is-reverse" : ""}`} style={{ ["--dur" as string]: `${seconds}s` }}>
        {items.map((p, i) => {
          const ratio = p.w / p.h;
          return (
            <li key={p.name + i} className="pv-plate" aria-hidden={i >= list.length || undefined}>
              <Pic src={p.logo} alt={i < list.length ? p.name : ""} width={p.w} height={p.h} widths={[192, 384]} sizes="174px" className="pv-logo w-auto max-w-[70%]" style={{ height: ratio > 3.2 ? 24 : ratio > 1.7 ? 34 : 46 }} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sponsors() {
  const third = Math.ceil(PARTNERS.length / 3);
  return (
    <section data-reveal data-paused="true" aria-labelledby="spn-h" className="pv-sponsors relative overflow-hidden bg-[#020407] py-24 lg:py-32">
      <CenterHead id="spn-h" title="Past" accent="sponsors" />
      <div data-rise className="pv-wall-stage mt-10 lg:mt-14">
        <div className="pv-wall">
          <PlateRow list={PARTNERS.slice(0, third)} seconds={34} />
          <PlateRow list={PARTNERS.slice(third, third * 2)} seconds={40} reverse />
          <PlateRow list={PARTNERS.slice(third * 2)} seconds={30} />
          <span aria-hidden="true" className="pv-wall-sheen" />
        </div>
      </div>
    </section>
  );
}

export function Investors() {
  return (
    <section data-reveal aria-labelledby="inv-h" className="pv-investors relative bg-[#020407] py-24 lg:py-32">
      <CenterHead id="inv-h" title="Investors at" accent="E-Summit" />
      <InvestorWall />
    </section>
  );
}

const QUICK = [
  { href: "/events", text: "Events" },
  { href: "/speakers", text: "Speakers" },
  { href: "/itinerary", text: "Itinerary" },
  { href: "/partners", text: "Partners" },
  { href: "/startup-expo", text: "Startup Expo" },
  { href: "/milliondollarpitch", text: "Million Dollar Pitch" },
  { href: "/merch", text: "Merch" },
  { href: "https://www.ecelliitbhu.in/cd/", text: "Campus Ambassador" },
];

const SOCIAL = [
  { href: "https://www.linkedin.com/company/ecelliitbhu/", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://www.instagram.com/ecelliitbhu/", label: "Instagram", Icon: FaInstagram },
  { href: "https://x.com/ecelliitbhu", label: "X", Icon: FaXTwitter },
  { href: "https://www.youtube.com/c/ecelliitbhu", label: "YouTube", Icon: FaYoutube },
];

export function SunFooter() {
  return (
    <footer className="pv-footer relative overflow-hidden bg-[#020407] text-white">
      <div aria-hidden="true" className="relative h-[22rem] overflow-hidden sm:h-[28rem]">
        <div className="f-sun pv-sun absolute left-1/2 top-[34%] h-[11rem] w-[11rem] -translate-x-1/2 rounded-full sm:h-[14rem] sm:w-[14rem]" />
        <div className="pv-footer-horizon absolute inset-x-[-25%] top-[62%] h-[160%] rounded-[50%]" />
      </div>
      <div className="relative mx-auto -mt-40 grid max-w-[80rem] gap-12 px-6 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="f-col">
          <img src="/brand/esummit27-logo-480.webp" alt="IIT BHU’s E-Summit’27: Dawn of the Defiant" width={640} height={243} loading="lazy" decoding="async" className="-ml-2 h-auto w-[13.4rem]" />
          <p className="mt-5 max-w-[22rem] text-[15px] leading-[1.6] text-white/75">
            E-Cell, IIT (BHU) Varanasi is a non-profit student body that builds the startup culture on campus.
          </p>
          <p className="pv-tagline mt-6">Dawn of the defiant</p>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Quick links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((q) => (
              <li key={q.href}>
                <HoverLink href={q.href} className="pv-foot-link">
                  {q.text}
                </HoverLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Reach us</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white/80">
            E-Cell, IIT (BHU)
            <br />
            Varanasi, Uttar Pradesh
            <br />
            India
          </p>
          <h3 className="pv-foot-head mt-8">Follow us</h3>
          <ul className="mt-4 flex gap-4">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={`E-Cell IIT BHU on ${label}`} className="text-white/85 transition-colors hover:text-[#F86531]">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Contact us</h3>
          <p className="mt-4 text-[14px] font-bold uppercase text-white/90">For queries</p>
          <HoverLink href="/contact" className="pv-foot-link underline">
            Contact page
          </HoverLink>
          <p className="mt-4 text-[14px] font-bold uppercase text-white/90">For sponsorship</p>
          <HoverLink href="/partners" className="pv-foot-link underline">
            Partner with us
          </HoverLink>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[13px] text-white/60">© 2027 E-Cell IIT (BHU). All rights reserved.</div>
    </footer>
  );
}
