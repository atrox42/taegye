import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { StoreMention } from "@/components/store-mention";
import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { FAQ_DESCRIPTION, FAQ_TITLE, faqJsonLd, pageMetadata } from "@/lib/seo";
import { FAQ_ITEMS } from "@/lib/site";
import { forceWhiteStyle } from "@/lib/force-white";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: FAQ_TITLE,
  description: FAQ_DESCRIPTION,
  path: "/faq",
  image: "/og-subpage.jpg",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function FaqPage() {
  return (
    <article className="site-page text-page site-gutter" style={forceWhiteStyle}>
      <JsonLd data={faqJsonLd()} />
      <WhiteSurfaceFill />
      <h1 className="text-page-title site-type">FAQ</h1>
      <div className="faq-body text-page-body">
        {FAQ_ITEMS.map((item) => (
          <section key={item.q.en} className="faq-item">
            <h2 lang="en" className="site-type site-type-copy">{item.q.en}</h2>
            <p lang="en" className="site-type site-type-copy">
              <StoreMention text={item.a.en} />
            </p>
            <h2 lang="ko" className="site-type site-type-copy">
              {item.q.kr}
            </h2>
            <p lang="ko" className="site-type site-type-copy">
              {item.a.kr}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
