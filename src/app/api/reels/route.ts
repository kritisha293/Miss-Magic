import { NextResponse } from "next/server";
import path from "node:path";
import { birthdayConfig, ReelItem } from "@/config/birthdayConfig";
import {
  ensureMediaDir,
  getMediaPublicUrl,
  readCustomMetadata,
  readDirFileNamesNewestFirst,
  VIDEO_EXTS,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

export async function GET() {
  const dir = await ensureMediaDir("memories");
  const customMeta = await readCustomMetadata(dir);
  const files = await readDirFileNamesNewestFirst(dir, customMeta);
  const presentFiles = new Set(files);

  const baseItems = birthdayConfig.reels.items
    .filter((item) => presentFiles.has(path.basename(item.videoSrc)))
    .map((item) => ({
      ...item,
      videoSrc: getMediaPublicUrl("memories", path.basename(item.videoSrc)),
    }));
  const knownOriginalFiles = new Set(
    birthdayConfig.reels.items.map((item) => path.basename(item.videoSrc))
  );

  const extraItems: ReelItem[] = [];
  let idx = baseItems.length + 1;
  for (const fileName of files) {
    const ext = path.extname(fileName).toLowerCase();
    if (!VIDEO_EXTS.has(ext)) continue;
    if (knownOriginalFiles.has(fileName)) continue;

    const src = getMediaPublicUrl("memories", fileName);
    const meta = customMeta.find((m) => m.fileName === fileName);
    extraItems.push({
      id: `custom-reel-${idx}-${fileName}`,
      title: meta?.title || `Reel ${idx} · Miss Magic`,
      caption: meta?.caption || "Uploaded specially for Akkuuu ❤️",
      handle: "@miss_magic_reels",
      videoSrc: src,
      initialLikes: 0,
      isPlaceholder: false,
    });
    idx += 1;
  }

  return NextResponse.json({ items: [...extraItems, ...baseItems] });
}
