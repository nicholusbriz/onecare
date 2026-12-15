import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Our Programs" };

export default function Page() {
  return <ComingSoon title="Our Programs" />;
}
