import type { Metadata } from "next";

import { NewCatalog } from "@/components/new-catalog";
import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { forceWhiteStyle } from "@/lib/force-white";
import { NEW_DESCRIPTION, NEW_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: NEW_TITLE,
  description: NEW_DESCRIPTION,
  path: "/new",
  image: "/og-subpage.jpg",
  imageWidth: 1200,
  imageHeight: 630,
});

export default async function NewPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; tile?: string; tex?: string; moss?: string }>;
}) {
  const query = await searchParams;
  return (
    <div className="site-page new-page site-gutter" style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <h1 className="sr-only">{NEW_TITLE}</h1>
      <NewCatalog query={query} />
    </div>
  );
}
