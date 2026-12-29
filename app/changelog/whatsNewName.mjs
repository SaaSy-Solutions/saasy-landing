// Shared by the /changelog page, the WhatsNew video and render-whatsnew.yml so
// all three show the same releases and agree on the video's filename.

/**
 * Uncurated generator drafts (curated: false) are never shown publicly.
 * @template {{ curated?: boolean }} T
 * @param {T[]} entries
 * @returns {T[]}
 */
export function publishedEntries(entries) {
  return entries.filter((entry) => entry.curated !== false);
}

/** @param {string} s */
function fnv1a(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

/**
 * whats-new-<version>-<fnv1a of the latest 3 published entries>.mp4. Uploads are
 * cached immutably, so any change to what the clip shows yields a new URL.
 * @param {{ version: string, curated?: boolean }[]} entries
 */
export function whatsNewName(entries) {
  const published = publishedEntries(entries);
  return `whats-new-${published[0].version}-${fnv1a(JSON.stringify(published.slice(0, 3)))}.mp4`;
}
