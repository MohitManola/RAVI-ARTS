export const HEADING_ROTATION_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

function hashPageKey(key: string): number {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Selects a single heading variation deterministically per page and 10-minute interval.
 * Evaluated on the server per page load so there is zero client flicker, zero layout shift,
 * and no mid-read text changes while a user is viewing the page.
 */
export function getRotatedHeading(
  headings: readonly string[],
  pageKey: string,
  timestampMs: number = Date.now()
): string {
  if (!headings || headings.length === 0) return "";
  if (headings.length === 1) return headings[0];

  const intervalSlot = Math.floor(timestampMs / HEADING_ROTATION_INTERVAL_MS);
  const pageOffset = hashPageKey(pageKey);
  const index = (intervalSlot + pageOffset) % headings.length;
  return headings[index];
}

