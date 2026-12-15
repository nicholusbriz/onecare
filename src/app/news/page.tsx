import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "News & Updates" };

export default function Page() {
  return <ComingSoon title="News & Updates" />;
}
