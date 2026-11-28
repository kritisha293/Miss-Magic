import { NextResponse } from "next/server";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import {
  ensureMediaDir,
  getMediaPublicUrl,
  IMAGE_EXTS,
  isValidTarget,
  readCustomMetadata,
  VIDEO_EXTS,
  writeCustomMetadata,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

const MAX_FILE_BYTES = 120 * 1024 * 1024; // 120 MB per file

function sanitizeFileName(rawName: string): string {
  const base = path.basename(rawName).replace(/[^a-zA-Z0-9._()\s-]/g, "_");
  const ext = path.extname(base).toLowerCase();
  const stem = path.basename(base, path.extname(base)).trim() || "memory";
  return `${stem}-${Date.now()}${ext}`;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const target = formData.get("target");
    const customTitle = String(formData.get("title") ?? "").trim();
    const customCaption = String(formData.get("caption") ?? "").trim();
    const files = formData
      .getAll("files")
      .filter((entry): entry is File => entry instanceof File);

    if (!isValidTarget(target)) {
      return NextResponse.json(
        { error: "Invalid upload target." },
        { status: 400 }
      );
    }

    if (files.length === 0) {
      return NextResponse.json(
        { error: "Please choose at least one photo or video." },
        { status: 400 }
      );
    }

    const folderPath = await ensureMediaDir(target);

    const savedFiles: {
      fileName: string;
      publicPath: string;
      mediaType: "image" | "video";
    }[] = [];

    const existingMeta = await readCustomMetadata(folderPath);

    for (const file of files) {
      if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the 120MB limit or is empty.` },
          { status: 400 }
        );
      }

      const ext = path.extname(file.name).toLowerCase();
      const isImage = IMAGE_EXTS.has(ext);
      const isVideo = VIDEO_EXTS.has(ext);
      if (!isImage && !isVideo) {
        return NextResponse.json(
          { error: `Unsupported file type for "${file.name}".` },
          { status: 400 }
        );
      }

      const safeName = sanitizeFileName(file.name);
      const destPath = path.join(folderPath, safeName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(destPath, buffer);

      const publicPath = getMediaPublicUrl(target, safeName);

      savedFiles.push({
        fileName: safeName,
        publicPath,
        mediaType: isVideo ? "video" : "image",
      });

      if (customTitle || customCaption) {
        existingMeta.push({
          fileName: safeName,
          title: customTitle || undefined,
          caption: customCaption || undefined,
          uploadedAt: new Date().toISOString(),
        });
      }
    }

    if (customTitle || customCaption) {
      await writeCustomMetadata(folderPath, existingMeta);
    }

    return NextResponse.json({
      success: true,
      uploadedCount: savedFiles.length,
      files: savedFiles,
    });
  } catch {
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
