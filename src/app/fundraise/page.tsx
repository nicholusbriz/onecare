import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Fundraise" };

export default function Page() {
  return <ComingSoon title="Fundraise" />;
}
