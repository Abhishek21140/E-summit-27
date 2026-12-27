import PassCard from "../../components/ui/TicketCard";
import HoverLink from "@/components/ui/HoverLink";
import { pageMeta } from "@/lib/seo";
import "./pass.css";

export const metadata = pageMeta({
  title: "Passes | E-Summit'27 IIT BHU",
  description: "Silver, Gold and Diamond passes for E-Summit'27 at IIT (BHU) Varanasi, March 2027. Compare what each pass includes and book yours.",
  path: "/pass",
});

export default function PassPage() {
  return (
    <div>
      <h1 className="sr-only">E-Summit&apos;27 Passes</h1>
      <div className="absolute inset-0 -z-10">
  
      </div>

      <div className="pass-container gap-10 justify-center mb-10 ">
        <PassCard
          title="Silver Pass"
          originalPrice={799}
          priceText="₹649/-"
          features={[
            { label: "Hospitality Kit", available: true },
            { label: "Keynote Speaker Session", available: true },
            { label: "Fireside Chat with Founders", available: true },
            { label: "Networking at Startup Expo", available: true },
            { label: "Events and Competitions", available: true },
            { label: "Access to Panel Discussions", available: true },
            { label: "Accomodation", available: false },
            { label: "Vouchers and Perks from sponsors", available: false },
            { label: "E-summit Merch", available: false },
            { label: "Food from Fri. night to Sun. night", available: false },
          ]}
        />
        <PassCard
          title="Gold Pass"
          originalPrice={2099}
          priceText="₹1899/-"
          features={[
            { label: "Hospitality Kit", available: true },
            { label: "Keynote Speaker Session", available: true },
            { label: "Fireside Chat with Founders", available: true },
            { label: "Networking at Startup Expo", available: true },
            { label: "Events and Competitions", available: true },
            { label: "Access to Panel Discussions", available: true },
            { label: "Accomodation", available: true },
            { label: "Vouchers and Perks from sponsors", available: true },
            { label: "E-summit Merch", available: true },
            { label: "Food from Fri. night to Sun. night", available: false },
          ]}
        />
        <PassCard
          title="Diamond Pass"
          originalPrice={2399}
          priceText="₹2199/-"
          features={[
            { label: "Hospitality Kit", available: true },
            { label: "Keynote Speaker Session", available: true },
            { label: "Fireside Chat with Founders", available: true },
            { label: "Networking at Startup Expo", available: true },
            { label: "Events and Competitions", available: true },
            { label: "Access to Panel Discussions", available: true },
            { label: "Accomodation", available: true },
            { label: "Vouchers and Perks from sponsors", available: true },
            { label: "E-summit Merch", available: true },
            { label: "Food from Fri. night to Sun. night", available: true },
          ]}
        />
      </div>
      <div className="flex justify-center">
        <HoverLink href="/payment" className="pass-button text-center">
          Get Pass
        </HoverLink>
      </div>
    </div>
  );
}
