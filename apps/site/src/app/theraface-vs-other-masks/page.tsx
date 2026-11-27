import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import TherafaceComparison from "@/legacy-pages/old/TherafaceComparison";

export const metadata: Metadata = metadataForPath("/theraface-vs-other-masks");

export default function Page() {
  return <TherafaceComparison />;
}
