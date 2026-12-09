import { NextResponse } from "next/server";
import path from "node:path";
import {
  birthdayConfig,
  FrameStyle,
  MemoryItem,
} from "@/config/birthdayConfig";
import {
  ensureMediaDir,
  getMediaPublicUrl,
  IMAGE_EXTS,
  readCustomMetadata,
  readDirFileNamesNewestFirst,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

const FRAME_CYCLE: FrameStyle[] = [
  "polaroid",
  "vintage",
  "enchanted-portrait",
  "scrapbook",
];

export async function GET() {
  const dir = await ensureMediaDir("memories");
  const customMeta = await readCustomMetadata(dir);
  const files = (await readDirFileNamesNewestFirst(dir, customMeta)).filter(
    (name) => !name.startsWith("placeholder-")
  );
  const presentFiles = new Set(files);

  const baseItems = birthdayConfig.memories.items
    .filter((item) => presentFiles.has(path.basename(item.imageSrc)))
    .map((item) => ({
      ...item,
      imageSrc: getMediaPublicUrl("memories", path.basename(item.imageSrc)),
    }));
  const knownFiles = new Set(
    baseItems.map((item) => path.basename(item.imageSrc).split("?")[0] ?? "")
  );
  const knownOriginalFiles = new Set(
    birthdayConfig.memories.items.map((item) => path.basename(item.imageSrc))
  );

  const extraItems: MemoryItem[] = [];
  let idx = baseItems.length + 1;
  for (const fileName of files) {
    const ext = path.extname(fileName).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    if (knownFiles.has(fileName) || knownOriginalFiles.has(fileName)) continue;

    const src = getMediaPublicUrl("memories", fileName);
    const meta = customMeta.find((m) => m.fileName === fileName);
    extraItems.push({
      id: `custom-memory-${idx}-${fileName}`,
      title: meta?.title || `Memory ${idx}`,
      caption: meta?.caption || "Added specially for Miss Magic ❤️",
      imageSrc: src,
      frameStyle: FRAME_CYCLE[(idx - 1) % FRAME_CYCLE.length],
      isPlaceholder: false,
    });
    idx += 1;
  }

  return NextResponse.json({ items: [...extraItems, ...baseItems] });
}
