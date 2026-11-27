import type { Metadata } from "next";
import { articles } from "@/data/old/articles";
import { metadataForPath } from "@/lib/metadata";
import Article from "@/legacy-pages/old/Article";
import { LegacyRouterProvider } from "@/lib/router-shim";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return metadataForPath(`/blog/${slug}`);
}

export default async function Page({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <LegacyRouterProvider pathname={`/blog/${slug}`} params={{ slug }}>
      <Article />
    </LegacyRouterProvider>
  );
}
