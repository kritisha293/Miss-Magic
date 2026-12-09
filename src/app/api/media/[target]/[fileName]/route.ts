import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import {
  ensureMediaDir,
  getMediaMimeType,
  isSafeMediaFileName,
  isValidTarget,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  context: { params: Promise<{ target: string; fileName: string }> }
) {
  const { target, fileName: rawFileName } = await context.params;
  if (!isValidTarget(target)) {
    return NextResponse.json({ error: "Invalid media target." }, { status: 400 });
  }

  const fileName = decodeURIComponent(rawFileName);
  if (!isSafeMediaFileName(fileName)) {
    return NextResponse.json({ error: "Invalid file name." }, { status: 400 });
  }

  const dir = path.resolve(await ensureMediaDir(target));
  const filePath = path.resolve(dir, fileName);
  if (!filePath.startsWith(dir + path.sep)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  let fileSize = 0;
  try {
    const info = await stat(filePath);
    if (!info.isFile()) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    fileSize = info.size;
  } catch {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const contentType = getMediaMimeType(fileName);
  const rangeHeader = req.headers.get("range");

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const start = match[1] ? Number.parseInt(match[1], 10) : 0;
    const end = match[2]
      ? Math.min(Number.parseInt(match[2], 10), fileSize - 1)
      : fileSize - 1;

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      start > end ||
      end >= fileSize
    ) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const stream = Readable.toWeb(
      createReadStream(filePath, { start, end })
    ) as unknown as ReadableStream;

    return new NextResponse(stream, {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(end - start + 1),
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=300",
      },
    });
  }

  const stream = Readable.toWeb(
    createReadStream(filePath)
  ) as unknown as ReadableStream;

  return new NextResponse(stream, {
    status: 200,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Length": String(fileSize),
      "Content-Type": contentType,
      "Cache-Control": "private, max-age=300",
    },
  });
}
