import type { Metadata } from "next";

import { ABOUT } from "@/lib/site";
import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { forceWhiteStyle } from "@/lib/force-white";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  image: "/og-subpage.jpg",
  imageWidth: 1200,
  imageHeight: 630,
});

function AboutParagraph({
  lang,
  lines,
}: {
  lang: "en" | "ko";
  lines: readonly string[];
}) {
  return (
    <p lang={lang} className="site-type site-type-copy about-copy">
      {lines.map((line, index) => (
        <span key={line} className="about-line">
          {line}
          {index < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </p>
  );
}

export default function AboutPage() {
  return (
    <article className="site-page text-page site-gutter" style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <h1 className="text-page-title site-type">About</h1>
      <div className="about-langs text-page-body">
        <div className="about-stack">
          {ABOUT.en.map((lines) => (
            <AboutParagraph key={lines[0]} lang="en" lines={lines} />
          ))}
        </div>
        <div className="about-stack">
          {ABOUT.kr.map((lines) => (
            <AboutParagraph key={lines[0]} lang="ko" lines={lines} />
          ))}
        </div>
      </div>
    </article>
  );
}
