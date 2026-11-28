import { NextResponse } from "next/server";
import {
  deleteMediaFile,
  isSafeMediaFileName,
  isValidTarget,
} from "@/lib/mediaStorage";

export const dynamic = "force-dynamic";

export async function DELETE(req: Request) {
  try {
    const body = (await req.json()) as {
      target?: unknown;
      fileName?: unknown;
    };

    if (!isValidTarget(body.target)) {
      return NextResponse.json(
        { error: "Invalid delete target." },
        { status: 400 }
      );
    }

    const fileName = typeof body.fileName === "string" ? body.fileName.trim() : "";
    if (!isSafeMediaFileName(fileName)) {
      return NextResponse.json(
        { error: "Invalid media file name." },
        { status: 400 }
      );
    }

    await deleteMediaFile(body.target, fileName);

    return NextResponse.json({
      success: true,
      deletedFileName: fileName,
    });
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code)
        : "";
    if (code === "ENOENT") {
      return NextResponse.json(
        { error: "Media file was already removed." },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Could not remove file. Please try again." },
      { status: 500 }
    );
  }
}
