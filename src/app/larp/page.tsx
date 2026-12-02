import type { Metadata } from "next";
import { LarpAward } from "@/components/LarpAward";

export const metadata: Metadata = {
  title: "The LARP Award — mhx.",
  description: "For those who larped so hard it became a reality.",
};

export default function Page() {
  return <LarpAward />;
}
