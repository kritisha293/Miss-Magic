/**
 * Ensures a media URL is safely percent-encoded without double-encoding
 * URLs that already contain percent-encoded path segments (such as `/api/media/...`).
 */
export function toSafeMediaUrl(src: string): string {
  if (!src) return src;
  try {
    if (decodeURI(src) !== src) {
      return src;
    }
  } catch {
    return src;
  }
  return encodeURI(src);
}
