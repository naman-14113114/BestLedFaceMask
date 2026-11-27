import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import BrandNamePremium from "@/legacy-pages/old/BrandNamePremium";

export const metadata: Metadata = metadataForPath("/brand-name-premium");

export default function Page() {
  return <BrandNamePremium />;
}
