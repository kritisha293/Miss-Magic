import {
  access,
  copyFile,
  mkdir,
  readdir,
  readFile,
  stat,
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
const seededDirs = new Map<MediaTarget, string>();

interface SeedManifest {
  seededAt: string;
  seededFiles: string[];
}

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
    ? `/bday_glimpse/${encodeURIComponent(fileName)}`
    : `/images/memories/${encodeURIComponent(fileName)}`;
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

async function readSeedManifest(markerPath: string): Promise<Set<string> | null> {
  try {
    const raw = await readFile(markerPath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SeedManifest>;
    if (Array.isArray(parsed?.seededFiles)) {
      return new Set(
        parsed.seededFiles.filter((item): item is string => typeof item === "string")
      );
    }
    return null;
  } catch {
    return null;
  }
}

async function seedCustomDirOnce(target: MediaTarget): Promise<string> {
  const targetDir = resolveMediaDir(target);
  await mkdir(targetDir, { recursive: true });

  if (!hasCustomStorageDir()) {
    return targetDir;
  }

  const markerPath = path.join(targetDir, ".seeded");
  const existingManifest = await readSeedManifest(markerPath);
  const seededSet = existingManifest ?? new Set<string>();
  let manifestDirty = existingManifest === null;

  const bundledDir = resolveBundledMediaDir(target);
  try {
    const entries = await readdir(bundledDir, { withFileTypes: true });
    const bundledNames = new Set(
      entries
        .filter((entry) => entry.isFile() && !entry.name.startsWith("placeholder-"))
        .map((entry) => entry.name)
    );

    // Copy newly added bundled files that were not previously seeded
    for (const fileName of bundledNames) {
      if (seededSet.has(fileName)) continue;

      const destFile = path.join(targetDir, fileName);
      try {
        await access(destFile);
      } catch {
        await copyFile(path.join(bundledDir, fileName), destFile);
      }
      seededSet.add(fileName);
      manifestDirty = true;
    }

    // Remove previously seeded bundled files that were deleted from the repo
    for (const seededName of Array.from(seededSet)) {
      if (!bundledNames.has(seededName)) {
        const staleFile = path.join(targetDir, seededName);
        try {
          await unlink(staleFile);
        } catch {
          // Already deleted
        }
        seededSet.delete(seededName);
        manifestDirty = true;
      }
    }
  } catch {
    // Bundled directory may not exist
  }

  if (manifestDirty) {
    const manifest: SeedManifest = {
      seededAt: new Date().toISOString(),
      seededFiles: Array.from(seededSet).sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true })
      ),
    };
    await writeFile(markerPath, JSON.stringify(manifest, null, 2), "utf-8");
  }

  return targetDir;
}

export async function ensureMediaDir(target: MediaTarget): Promise<string> {
  const cached = seededDirs.get(target);
  if (cached) return cached;

  const pending = seedLocks.get(target);
  if (pending) return pending;

  const task = seedCustomDirOnce(target)
    .then((dir) => {
      seededDirs.set(target, dir);
      return dir;
    })
    .finally(() => {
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

function extractTimestampFromFileName(fileName: string): number {
  const uploadTs = /-(\d{13})\.[a-z0-9]+$/i.exec(fileName);
  if (uploadTs) {
    const ms = Number(uploadTs[1]);
    if (Number.isFinite(ms)) return ms;
  }

  const fullDt =
    /(?:^|_)(\d{4})(\d{2})(\d{2})_?(\d{2})(\d{2})(\d{2})/.exec(fileName);
  if (fullDt) {
    const [, y, m, d, hh, mm, ss] = fullDt;
    const ms = Date.UTC(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss)
    );
    if (Number.isFinite(ms)) return ms;
  }

  const shortDt =
    /(\d{2})-(\d{2})-(\d{2})_(\d{2})-(\d{2})-(\d{2})/.exec(fileName);
  if (shortDt) {
    const [, yy, m, d, hh, mm, ss] = shortDt;
    const ms = Date.UTC(
      2000 + Number(yy),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss)
    );
    if (Number.isFinite(ms)) return ms;
  }

  const waDt =
    /(\d{4})-(\d{2})-(\d{2})\s+at\s+(\d{2})\.(\d{2})\.(\d{2})/i.exec(fileName);
  if (waDt) {
    const [, y, m, d, hh, mm, ss] = waDt;
    const ms = Date.UTC(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss)
    );
    if (Number.isFinite(ms)) return ms;
  }

  return 0;
}

/**
 * Lists files in `dir` ordered from newest / most recently added to oldest.
 * Uses `uploadedAt` from custom metadata when present, then file mtime
 * (bucketed to 2s so batch-copied files break ties by embedded filename date).
 */
export async function readDirFileNamesNewestFirst(
  dir: string,
  customMeta: CustomMetadataEntry[] = []
): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    const fileNames = entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name);

    const uploadedAtByName = new Map<string, number>();
    for (const meta of customMeta) {
      if (meta.fileName && meta.uploadedAt) {
        const parsed = Date.parse(meta.uploadedAt);
        if (Number.isFinite(parsed)) {
          uploadedAtByName.set(meta.fileName, parsed);
        }
      }
    }

    const withTimes = await Promise.all(
      fileNames.map(async (name) => {
        const explicitMs = uploadedAtByName.get(name);
        let mtimeMs = 0;
        try {
          const info = await stat(path.join(dir, name));
          mtimeMs = info.mtimeMs;
        } catch {
          mtimeMs = 0;
        }
        const primaryMs = explicitMs ?? mtimeMs;
        return {
          name,
          explicitMs: explicitMs ?? 0,
          bucket: Math.floor(primaryMs / 2000),
          exactMs: primaryMs,
          nameTs: extractTimestampFromFileName(name),
        };
      })
    );

    withTimes.sort((a, b) => {
      if (b.bucket !== a.bucket) return b.bucket - a.bucket;
      if (b.explicitMs !== a.explicitMs) return b.explicitMs - a.explicitMs;
      if (b.nameTs !== a.nameTs) return b.nameTs - a.nameTs;
      if (b.exactMs !== a.exactMs) return b.exactMs - a.exactMs;
      return b.name.localeCompare(a.name, undefined, { numeric: true });
    });

    return withTimes.map((item) => item.name);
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

  // If running with a custom storage directory, also remove any matching copy in public/
  if (hasCustomStorageDir()) {
    const bundledDir = path.resolve(resolveBundledMediaDir(target));
    const bundledPath = path.resolve(bundledDir, fileName);
    if (bundledPath.startsWith(bundledDir + path.sep)) {
      try {
        await unlink(bundledPath);
      } catch {
        // File may only exist in custom storage (e.g. uploaded directly)
      }
    }
  }

  const meta = await readCustomMetadata(dir);
  const filtered = meta.filter((entry) => entry.fileName !== fileName);
  if (filtered.length !== meta.length) {
    await writeCustomMetadata(dir, filtered);
  }
}
