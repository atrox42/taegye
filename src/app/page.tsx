import type { Metadata } from "next";

import { HomeAbout } from "@/components/home-about";
import { HomeHero } from "@/components/home-hero";
import { HomeNewIn } from "@/components/home-new-in";
import { parseHeroScales, shuffleHeroScales } from "@/lib/hero-scale";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";
import { HERO_CLIPS } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  image: "/og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
});

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ scales?: string }>;
}) {
  const params = await searchParams;
  const scales = parseHeroScales(params.scales ?? null) ?? shuffleHeroScales();

  return (
    <>
      <h1 className="sr-only">{HOME_TITLE}</h1>
      <link rel="preload" as="image" href={HERO_CLIPS[0].poster} fetchPriority="high" />
      <HomeHero scales={scales} />
      <HomeNewIn />
      <HomeAbout />
    </>
  );
}
