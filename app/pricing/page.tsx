import type { Metadata } from "next";
import { ogImage } from "../components/ogAssets";
import { faqPageJsonLd } from "../components/faqData";
import { PricingPageClient } from "./PricingClient";

const DESCRIPTION =
  "Starter $49, Growth $199, Scale $399 per month. Every trial starts " +
  "with full Growth access, free for 14 days. No credit card up front.";

export const metadata: Metadata = {
  title: "Pricing | Hello SaaSy",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://hellosaasy.ai/pricing",
  },
  openGraph: {
    title: "Pricing | Hello SaaSy",
    description: DESCRIPTION,
    url: "https://hellosaasy.ai/pricing",
    siteName: "Hello SaaSy",
    type: "website",
    images: [ogImage("pricing")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | Hello SaaSy",
    description: DESCRIPTION,
    images: [ogImage("pricing").url],
  },
};

export default function PricingPage(): React.ReactElement {
  return (
    <>
      {/* The pricing page renders the same FAQ as the homepage (FAQ_ITEMS
          via <FAQ /> in PricingClient), whose answers are always in the
          static HTML — but only the homepage emitted the matching FAQPage
          schema. Emit it here too, built from the same data so markup and
          copy cannot drift, under this page's own @id. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqPageJsonLd("https://hellosaasy.ai/pricing#faq"),
          ),
        }}
      />
      <PricingPageClient />
    </>
  );
}
