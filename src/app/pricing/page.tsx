import type { Metadata } from "next";
import { PricingPage } from "@/components/pricing-page";

export const metadata: Metadata = {
  title: "Pricing",
};

export default function PricingRoute() {
  return <PricingPage />;
}