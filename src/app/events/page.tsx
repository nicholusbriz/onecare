import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Upcoming Events" };

export default function Page() {
  return <ComingSoon title="Upcoming Events" />;
}
