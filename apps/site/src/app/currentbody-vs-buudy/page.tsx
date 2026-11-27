import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import CurrentbodyComparison from "@/legacy-pages/old/CurrentbodyComparison";

export const metadata: Metadata = metadataForPath("/currentbody-vs-buudy");

export default function Page() {
  return <CurrentbodyComparison />;
}
