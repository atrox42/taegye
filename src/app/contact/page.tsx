import type { Metadata } from "next";

import { ContactEmail } from "@/components/contact-email";
import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { forceWhiteStyle } from "@/lib/force-white";
import { CONTACT_DESCRIPTION, CONTACT_TITLE, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  image: "/og-subpage.jpg",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function ContactPage() {
  return (
    <article className="site-page text-page contact-page site-gutter" style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <h1 className="text-page-title site-type">Contact</h1>
      <div className="contact-body text-page-body">
        <ContactEmail />
      </div>
    </article>
  );
}
