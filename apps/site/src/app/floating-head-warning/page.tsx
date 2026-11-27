import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import FloatingHeadWarning from "@/legacy-pages/old/FloatingHeadWarning";

export const metadata: Metadata = metadataForPath("/floating-head-warning");

export default function Page() {
  return <FloatingHeadWarning />;
}
