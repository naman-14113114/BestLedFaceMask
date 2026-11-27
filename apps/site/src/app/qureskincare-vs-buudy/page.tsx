import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import QureskincareComparison from "@/legacy-pages/old/QureskincareComparison";

export const metadata: Metadata = metadataForPath("/qureskincare-vs-buudy");

export default function Page() {
  return <QureskincareComparison />;
}
