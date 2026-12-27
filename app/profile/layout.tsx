import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Your Profile | E-Summit'27 IIT BHU",
  description: "Complete your participant details to unlock E-Summit'27 passes and event registrations.",
  path: "/profile",
});

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
