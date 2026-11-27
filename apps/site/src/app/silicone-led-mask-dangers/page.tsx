import type { Metadata } from "next";
import { metadataForPath } from "@/lib/metadata";
import SiliconMaskWarning from "@/legacy-pages/old/SiliconMaskWarning";

export const metadata: Metadata = metadataForPath("/silicone-led-mask-dangers");

export default function Page() {
  return <SiliconMaskWarning />;
}
