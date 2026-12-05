import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Call Kat Wainwright at 512-484-1324 or email kat@bramlettpartners.com. Office at Bramlett Partners in Austin.",
  path: "/contact",
});

export default async function ContactPage() {
  const site = await getSite();
  return <ContactSection site={site} />;
}
