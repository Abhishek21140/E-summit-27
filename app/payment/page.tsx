import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PaymentContent from "./PaymentContent";

export const metadata: Metadata = pageMeta({
  title: "Book Passes | E-Summit'27 IIT BHU",
  description: "Book your E-Summit'27 pass, register your startup or sign up for Startup Junction. March 2027, IIT (BHU) Varanasi.",
  path: "/payment",
});

type Search = { type?: string; city?: string };

const CITIES = ["mumbai", "delhi", "bangalore"] as const;

export default function Page({ searchParams }: { searchParams: Search }) {
  const wanted = searchParams.city?.toLowerCase();
  const city = CITIES.find((c) => c === wanted) ?? "mumbai";
  const type = searchParams.type || "esummit";
  const tab = /expo/i.test(type) ? "esummit_startups" : type;
  return <PaymentContent initialType={tab} initialCity={city} />;
}
