import type { Metadata } from "next";
import Script from "next/script";
import { AdvertorialSeo } from "@/components/seo/AdvertorialSeo";
import { advertorialMetadata } from "@/lib/metadata";
import { getRequestPageContext } from "@/lib/marketContext";
import BestLedFaceMaskAdvertorial from "@/legacy-pages/BestLedFaceMaskAdvertorial";

export const metadata: Metadata = advertorialMetadata("/best-led-face-mask-uk-2026", "uk");

export default async function Page() {
  const context = await getRequestPageContext("uk");

  return (
    <>
      <AdvertorialSeo market="uk" />
      <BestLedFaceMaskAdvertorial market="uk" context={context} />
      <Script id="buudy-exit-popup" src="/assets/buudy-exit-popup-20261104.js" strategy="afterInteractive" />
    </>
  );
}
