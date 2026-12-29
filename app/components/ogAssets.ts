/**
 * Open Graph / social share images, rendered by Remotion (video/src/OgCard.tsx)
 * and hosted on the branded asset domain (same R2 bucket as the videos).
 * One card per marketing page + per blog post; see video/README.md to re-render.
 */
import mediaRev from "../../video/media-rev.json";

const OG_BASE = "https://assets.hellosaasy.ai/og";

/** Metadata image descriptor for a named card (e.g. "home", "features"). */
export function ogImage(name: string, alt = "SaaSy, the AI-powered back office for small business") {
  return { url: `${OG_BASE}/${name}.png`, width: 1200, height: 630, alt };
}

/** Posts whose card is not on the asset domain, or shows an old title.
 * Remove a slug once its `blog-<slug>-<rev>.png` is uploaded and current. */
const POSTS_WITHOUT_CARD = new Set([
  "onboarding-checklist-for-smb-saas",
  "unreported-injuries-liability-with-a-date",
  "reconcile-the-records-before-the-letter",
]);

/** Per-blog-post card (video/scripts/render-all.mjs renders `blog-<slug>-<rev>.png`). */
export function ogImageForPost(slug: string, alt: string) {
  return ogImage(POSTS_WITHOUT_CARD.has(slug) ? "home" : `blog-${slug}-${mediaRev.rev}`, alt);
}
