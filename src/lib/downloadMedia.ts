import { toSafeMediaUrl } from "@/lib/mediaUrl";

/**
 * Downloads any photo or video directly to the visitor's PC or mobile device.
 */
export async function downloadMediaFile(
  src: string,
  suggestedName?: string
): Promise<void> {
  if (!src || typeof window === "undefined") return;

  const encodedUrl = toSafeMediaUrl(src);
  const rawBase = src.split("/").pop() || "miss-magic-memory";
  const extMatch = rawBase.match(/\.[a-z0-9]+$/i);
  const ext = extMatch ? extMatch[0] : "";
  const cleanSuggested = suggestedName
    ? `${suggestedName.replace(/[^a-z0-9_-]+/gi, "-").replace(/^-|-$/g, "")}${ext}`
    : rawBase;
  const fileName = cleanSuggested || rawBase;

  try {
    const response = await fetch(encodedUrl);
    if (!response.ok) throw new Error("Failed to fetch media");
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 2000);
  } catch {
    // Fallback for browsers that restrict programmatic blob download
    const link = document.createElement("a");
    link.href = encodedUrl;
    link.download = fileName;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}
