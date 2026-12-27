import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Signing you in | E-Summit'27 IIT BHU",
  description: "Verifying your account details for E-Summit'27.",
  path: "/post-login",
  index: false,
});

export default function PostLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
