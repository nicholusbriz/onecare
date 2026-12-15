import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Animal Rescue" };

export default function Page() {
  return <ComingSoon title="Animal Rescue" />;
}
