import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import LedDensityScam from "@/legacy-pages/old/LedDensityScam";

export const metadata: Metadata = metadataForPath("/led-density-scam");

export default function Page() {
  return <LedDensityScam />;
}
