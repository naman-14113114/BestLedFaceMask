import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import DeluxeskinComparison from "@/legacy-pages/old/DeluxeskinComparison";

export const metadata: Metadata = metadataForPath("/deluxeskin-vs-buudy");

export default function Page() {
  return <DeluxeskinComparison />;
}
