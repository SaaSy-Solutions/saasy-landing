import type { Metadata } from "next";
import { ogImage } from "./ogAssets";

/** Share-card tags carrying a page's own title and description. These pages
 * have no card of their own, so they share the home image. */
export function socialMeta(
  title: string,
  description: string,
  path: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  const image = ogImage("home");
  return {
    openGraph: {
      title,
      description,
      url: `https://hellosaasy.ai${path}`,
      siteName: "Hello SaaSy",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
