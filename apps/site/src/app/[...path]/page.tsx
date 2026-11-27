import type { Metadata } from "next";
import LegacyRouteClient from "@/features/legacy/LegacyRouteClient";
import { getUkPageContext } from "@/lib/page-context";
import { metadataForPath } from "@/lib/metadata";

type RouteParams = {
  path: string[];
};

type PageProps = {
  params: Promise<RouteParams>;
};

const staticRoutes = [
  "/best-led-face-mask-uk-2026-previous",
  "/best-led-face-mask-uk-2026-video-test",
  "/best-led-face-mask-video-review-uk",
  "/new-advertorial",
  "/new-led-face-mask-review-uk",

  // Direct comparison alias routes
  "/currentbody-skin-led-light-therapy-mask-review-uk",
  "/deluxskin-led-facial-mask-review-uk",
  "/qure-skincare-light-therapy-mask-review-uk",
  "/theraface-vs-buudy",
  "/theraface-mask-review-uk",

  // Warning and educational guide alias routes
  "/silicon-led-mask-warning-uk",
  "/floating-head-led-mask-warning-uk",
  "/missing-colors-led-mask-expose-uk",
  "/led-density-scam-uk",
  "/brand-name-premium-led-mask-uk"
];

function pathnameFromSegments(path: string[]) {
  return `/${path.map((segment) => decodeURIComponent(segment)).join("/")}`;
}

function routeParams(pathname: string) {
  if (!pathname.startsWith("/blog/")) {
    return undefined;
  }

  return { slug: pathname.replace(/^\/blog\//, "") };
}

export function generateStaticParams() {
  return staticRoutes.map((route) => ({
    path: route.replace(/^\//, "").split("/")
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  return metadataForPath(pathnameFromSegments(resolvedParams.path));
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const pathname = pathnameFromSegments(resolvedParams.path);

  return (
    <LegacyRouteClient
      pathname={pathname}
      params={routeParams(pathname)}
      context={getUkPageContext()}
    />
  );
}
