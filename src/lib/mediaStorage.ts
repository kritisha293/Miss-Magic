import {
  access,
  copyFile,
  mkdir,
  readdir,
  readFile,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

export type MediaTarget = "bday_glimpse" | "memories";

export const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
export const VIDEO_EXTS = new Set([".mp4", ".mov", ".webm", ".m4v"]);

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".m4v": "video/mp4",
};

export interface CustomMetadataEntry {
  fileName: string;
  title?: string;
  caption?: string;
  uploadedAt?: string;
}

const seedLocks = new Map<MediaTarget, Promise<string>>();

export function hasCustomStorageDir(): boolean {
  return Boolean(process.env.MEDIA_STORAGE_DIR?.trim());
}

export function isValidTarget(value: unknown): value is MediaTarget {
  return value === "bday_glimpse" || value === "memories";
}

export function resolveBundledMediaDir(target: MediaTarget): string {
  return target === "bday_glimpse"
    ? path.join(process.cwd(), "public", "bday_glimpse")
    : path.join(process.cwd(), "public", "images", "memories");
}

export function resolveMediaDir(target: MediaTarget): string {
  const customRoot = process.env.MEDIA_STORAGE_DIR?.trim();
  if (customRoot) {
    return target === "bday_glimpse"
      ? path.join(customRoot, "bday_glimpse")
      : path.join(customRoot, "memories");
  }
  return resolveBundledMediaDir(target);
}

export function getMediaPublicUrl(target: MediaTarget, fileName: string): string {
  if (hasCustomStorageDir()) {
    return `/api/media/${target}/${encodeURIComponent(fileName)}`;
  }
  return target === "bday_glimpse"
    ? `/bday_glimpse/${fileName}`
    : `/images/memories/${fileName}`;
}

export function getMediaMimeType(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase();
  return MIME_MAP[ext] ?? "application/octet-stream";
}

export function isSafeMediaFileName(fileName: string): boolean {
  if (!fileName || path.basename(fileName) !== fileName) return false;
  if (fileName.includes("..") || fileName.includes("/") || fileName.includes("\\")) {
    return false;
  }
  if (fileName.startsWith("placeholder-")) return false;
  const ext = path.extname(fileName).toLowerCase();
  return IMAGE_EXTS.has(ext) || VIDEO_EXTS.has(ext);
}

async function seedCustomDirOnce(target: MediaTarget): Promise<string> {
  const targetDir = resolveMediaDir(target);
  await mkdir(targetDir, { recursive: true });

  if (!hasCustomStorageDir()) {
    return targetDir;
  }

  const markerPath = path.join(targetDir, ".seeded");
  try {
    await access(markerPath);
    return targetDir;
  } catch {
    // First boot on persistent volume: seed bundled files once.
  }

  const bundledDir = resolveBundledMediaDir(target);
  try {
    const entries = await readdir(bundledDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || entry.name.startsWith("placeholder-")) continue;
      const destFile = path.join(targetDir, entry.name);
      try {
        await access(destFile);
      } catch {
        await copyFile(path.join(bundledDir, entry.name), destFile);
      }
    }
  } catch {
    // Bundled directory may not exist
  }

  await writeFile(markerPath, new Date().toISOString(), "utf-8");
  return targetDir;
}

export async function ensureMediaDir(target: MediaTarget): Promise<string> {
  const pending = seedLocks.get(target);
  if (pending) return pending;

  const task = seedCustomDirOnce(target).finally(() => {
    seedLocks.delete(target);
  });
  seedLocks.set(target, task);
  return task;
}

export async function readDirFileNames(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

export async function readCustomMetadata(dir: string): Promise<CustomMetadataEntry[]> {
  try {
    const rawMeta = await readFile(path.join(dir, "custom-metadata.json"), "utf-8");
    const parsed = JSON.parse(rawMeta) as unknown;
    return Array.isArray(parsed) ? (parsed as CustomMetadataEntry[]) : [];
  } catch {
    return [];
  }
}

export async function writeCustomMetadata(
  dir: string,
  entries: CustomMetadataEntry[]
): Promise<void> {
  await writeFile(
    path.join(dir, "custom-metadata.json"),
    JSON.stringify(entries, null, 2),
    "utf-8"
  );
}

export async function deleteMediaFile(
  target: MediaTarget,
  fileName: string
): Promise<void> {
  const dir = path.resolve(await ensureMediaDir(target));
  const fullPath = path.resolve(dir, fileName);
  if (!fullPath.startsWith(dir + path.sep)) {
    throw new Error("Invalid file path.");
  }

  await unlink(fullPath);

  const meta = await readCustomMetadata(dir);
  const filtered = meta.filter((entry) => entry.fileName !== fileName);
  if (filtered.length !== meta.length) {
    await writeCustomMetadata(dir, filtered);
  }
}
