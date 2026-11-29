"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { campaignState } from "../../lib/small-business-saturday";

interface SbsBannerProps {
  /**
   * Whether the window was open when the static page was built. The site is a
   * static export, so this decides what ships in the HTML; the client then
   * re-checks the clock and hides the banner as soon as the window closes.
   */
  initiallyActive: boolean;
}

/**
 * Small Business Saturday strip for the home and pricing pages. Window and
 * copy come from lib/small-business-saturday and the campaign page, so the
 * banner cannot drift from the offer.
 */
export function SbsBanner({
  initiallyActive,
}: SbsBannerProps): React.ReactElement | null {
  const [active, setActive] = useState(initiallyActive);

  useEffect(() => {
    const update = () => setActive(campaignState(Date.now()) === "active");
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!active) return null;

  return (
    <div
      data-sbs-banner
      className="bg-saasy-rose px-4 pt-[5.4rem] pb-2 sm:pt-[5rem] text-center
        text-sm leading-snug text-white sm:pb-2.5"
    >
      <p className="mx-auto max-w-4xl">
        <strong className="font-semibold">Small Business Saturday:</strong>{" "}
        Starter free for the first 90 days; Growth and Scale 50% off for the
        first 90 days. New signups through Monday, November 30.{" "}
        <Link
          href="/small-business-saturday"
          data-cta="sbs_banner"
          className="font-semibold whitespace-nowrap underline
            underline-offset-4 focus-visible:outline-2
            focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          See the offer
        </Link>
      </p>
    </div>
  );
}
