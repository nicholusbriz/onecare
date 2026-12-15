import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Volunteer With Us" };

export default function Page() {
  return <ComingSoon title="Volunteer With Us" />;
}
