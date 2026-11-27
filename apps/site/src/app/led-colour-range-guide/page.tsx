import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import MissingColorsExpose from "@/legacy-pages/old/MissingColorsExpose";

export const metadata: Metadata = metadataForPath("/missing-colors-expose");

export default function Page() {
  return <MissingColorsExpose />;
}
