import { NextResponse } from "next/server";
import path from "node:path";
import {
  ensureMediaDir,
  getMediaPublicUrl,
  IMAGE_EXTS,
  readCustomMetadata,
  readDirFileNamesNewestFirst,
  VIDEO_EXTS,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

export interface BdayGlimpseApiItem {
  id: string;
  fileName: string;
  title: string;
  caption: string;
  handle: string;
  mediaType: "video" | "image";
  videoSrc: string;
  imageSrc: string;
  initialLikes: number;
}

export async function GET() {
  const dir = await ensureMediaDir("bday_glimpse");
  const customMeta = await readCustomMetadata(dir);
  const files = await readDirFileNamesNewestFirst(dir, customMeta);

  const items: BdayGlimpseApiItem[] = [];
  let counter = 1;

  for (const fileName of files) {
    const ext = path.extname(fileName).toLowerCase();
    const isVideo = VIDEO_EXTS.has(ext);
    const isImage = IMAGE_EXTS.has(ext);
    if (!isVideo && !isImage) continue;

    const meta = customMeta.find((m) => m.fileName === fileName);
    const publicPath = getMediaPublicUrl("bday_glimpse", fileName);
    items.push({
      id: `bday-${counter}-${fileName}`,
      fileName,
      title: meta?.title || `Birthday Glimpse ${counter}`,
      caption: meta?.caption || "Special birthday moment for Miss Magic 🎂✨",
      handle: "@bday_glimpse",
      mediaType: isVideo ? "video" : "image",
      videoSrc: isVideo ? publicPath : "",
      imageSrc: isImage ? publicPath : "",
      initialLikes: 0,
    });
    counter += 1;
  }

  return NextResponse.json({ items });
}
