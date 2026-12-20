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
          <section key={item.q.kr} className="faq-item">
            <h2 lang="ko" className="faq-q">
              {item.q.kr}
            </h2>
            <p lang="ko" className="faq-a">
              {item.a.kr}
            </p>
            <div className="faq-en">
              <p lang="en" className="faq-q-en">
                {item.q.en}
              </p>
              <p lang="en" className="faq-a-en">
                <StoreMention text={item.a.en} />
              </p>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
