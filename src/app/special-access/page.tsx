"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Cake,
  CheckCircle2,
  ImagePlus,
  Sparkles,
  UploadCloud,
  Film,
  Images,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { MagicCanvas } from "@/components/magic/MagicCanvas";
import { OrnamentalFrame } from "@/components/magic/OrnamentalFrame";

type UploadTarget = "bday_glimpse" | "memories";
type ManageFilter = "all" | "image" | "video";

interface UploadedSummary {
  fileName: string;
  publicPath: string;
  mediaType: "image" | "video";
}

interface VaultMediaItem {
  key: string;
  target: UploadTarget;
  fileName: string;
  src: string;
  title: string;
  mediaType: "image" | "video";
}

interface BdayItemApi {
  id: string;
  fileName?: string;
  title: string;
  mediaType: "image" | "video";
  videoSrc: string;
  imageSrc: string;
}

interface MemoryItemApi {
  id: string;
  title: string;
  imageSrc: string;
}

interface ReelItemApi {
  id: string;
  title: string;
  videoSrc: string;
}

function getFileNameFromSrc(src: string): string {
  const clean = src.split("?")[0] ?? "";
  const raw = clean.split("/").pop() ?? clean;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

async function fetchVaultMedia(): Promise<{
  bdayItems: VaultMediaItem[];
  memoryPhotoItems: VaultMediaItem[];
  memoryVideoItems: VaultMediaItem[];
}> {
  const [bdayRes, memRes, reelRes] = await Promise.all([
    fetch("/api/bday-glimpse", { cache: "no-store" }),
    fetch("/api/memories", { cache: "no-store" }),
    fetch("/api/reels", { cache: "no-store" }),
  ]);

  const bdayJson = bdayRes.ok
    ? ((await bdayRes.json()) as { items?: BdayItemApi[] })
    : {};
  const memJson = memRes.ok
    ? ((await memRes.json()) as { items?: MemoryItemApi[] })
    : {};
  const reelJson = reelRes.ok
    ? ((await reelRes.json()) as { items?: ReelItemApi[] })
    : {};

  const bdayItems: VaultMediaItem[] = (bdayJson.items ?? [])
    .map((item) => {
      const src = item.mediaType === "video" ? item.videoSrc : item.imageSrc;
      const fileName = item.fileName || getFileNameFromSrc(src);
      return {
        key: `bday-${item.id}`,
        target: "bday_glimpse" as const,
        fileName,
        src,
        title: item.title,
        mediaType: item.mediaType,
      };
    })
    .filter((item) => Boolean(item.src && item.fileName));

  const memoryPhotoItems: VaultMediaItem[] = (memJson.items ?? [])
    .map((item) => ({
      key: `mem-${item.id}`,
      target: "memories" as const,
      fileName: getFileNameFromSrc(item.imageSrc),
      src: item.imageSrc,
      title: item.title,
      mediaType: "image" as const,
    }))
    .filter((item) => Boolean(item.src && item.fileName));

  const memoryVideoItems: VaultMediaItem[] = (reelJson.items ?? [])
    .map((item) => ({
      key: `reel-${item.id}`,
      target: "memories" as const,
      fileName: getFileNameFromSrc(item.videoSrc),
      src: item.videoSrc,
      title: item.title,
      mediaType: "video" as const,
    }))
    .filter((item) => Boolean(item.src && item.fileName));

  return { bdayItems, memoryPhotoItems, memoryVideoItems };
}

export default function SpecialAccessPage() {
  const [target, setTarget] = useState<UploadTarget>("bday_glimpse");
  const [manageTab, setManageTab] = useState<UploadTarget>("bday_glimpse");
  const [manageFilter, setManageFilter] = useState<ManageFilter>("all");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recentUploads, setRecentUploads] = useState<UploadedSummary[]>([]);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [vaultMedia, setVaultMedia] = useState<{
    bdayItems: VaultMediaItem[];
    memoryPhotoItems: VaultMediaItem[];
    memoryVideoItems: VaultMediaItem[];
  }>({
    bdayItems: [],
    memoryPhotoItems: [],
    memoryVideoItems: [],
  });

  const refreshVault = async () => {
    try {
      const next = await fetchVaultMedia();
      setVaultMedia(next);
    } catch {
      // Ignore transient errors
    }
  };

  useEffect(() => {
    let active = true;
    fetchVaultMedia()
      .then((next) => {
        if (active) setVaultMedia(next);
      })
      .catch(() => {
        // Ignore transient errors
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = {
    bday: vaultMedia.bdayItems.length,
    memories: vaultMedia.memoryPhotoItems.length,
    reels: vaultMedia.memoryVideoItems.length,
  };

  const activeManageList =
    manageTab === "bday_glimpse"
      ? vaultMedia.bdayItems
      : [...vaultMedia.memoryPhotoItems, ...vaultMedia.memoryVideoItems];

  const filteredManageList = activeManageList.filter((item) =>
    manageFilter === "all" ? true : item.mediaType === manageFilter
  );

  const handleDeleteItem = async (item: VaultMediaItem) => {
    setDeletingKey(item.key);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/delete-media", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: item.target,
          fileName: item.fileName,
        }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Could not remove this item.");
        return;
      }

      setConfirmDeleteKey(null);
      setStatusMessage(
        `Removed "${item.title}" (${item.fileName}) from ${
          item.target === "bday_glimpse" ? "Bday Glimpse" : "Miss Magic Memories"
        }.`
      );
      await refreshVault();
    } catch {
      setErrorMessage("Something went wrong while removing the file.");
    } finally {
      setDeletingKey(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setSelectedFiles(files);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setErrorMessage("Please select at least one photo or video first.");
      return;
    }

    setIsUploading(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append("target", target);
      if (title.trim()) formData.append("title", title.trim());
      if (caption.trim()) formData.append("caption", caption.trim());
      selectedFiles.forEach((file) => formData.append("files", file));

      const res = await fetch("/api/upload-media", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        success?: boolean;
        uploadedCount?: number;
        files?: UploadedSummary[];
        error?: string;
      };

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Upload failed. Please try again.");
        return;
      }

      setStatusMessage(
        `Added ${data.uploadedCount ?? selectedFiles.length} item(s) to ${
          target === "bday_glimpse" ? "Bday Glimpse" : "Miss Magic Memories"
        }!`
      );
      if (Array.isArray(data.files)) {
        setRecentUploads((prev) => [...data.files!, ...prev]);
      }
      setSelectedFiles([]);
      setTitle("");
      setCaption("");
      setManageTab(target);
      await refreshVault();
    } catch {
      setErrorMessage("Something went wrong while uploading.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#162654_0%,#0B132B_52%,#080D20_100%)] px-4 py-12 text-[#F6EEDC] sm:px-8">
      <MagicCanvas mode="stars" enableWandTrail />

      <div className="relative z-20 mx-auto max-w-3xl">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#D5B16D]/50 bg-[#0B132B]/80 px-4 py-2 font-display text-xs uppercase tracking-[0.16em] text-[#FFE3A1] backdrop-blur-md transition-colors hover:border-[#FFE3A1] hover:bg-[#531C32]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Hogwarts</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8DFFF]/35 bg-[#101B38]/80 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-[#B8DFFF]">
            <Sparkles className="h-3.5 w-3.5 text-[#FFE3A1]" />
            Special Access · For Akkuu
          </span>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-center"
        >
          <p className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            For Akkuu
          </p>
          <h1 className="font-display gold-shimmer-text mt-2 text-3xl font-bold tracking-wide sm:text-5xl">
            Special Access Upload Vault
          </h1>
          <p className="font-story mt-3 text-lg italic text-[#E7ECF8]/85 sm:text-xl">
            Add new birthday photos &amp; videos directly to Bday Glimpse or Miss Magic Memories ❤️
          </p>
        </motion.div>

        {/* Upload Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="mt-10"
        >
          <OrnamentalFrame tone="gold" className="p-6 sm:p-9">
            <form onSubmit={handleUpload} className="space-y-6">
              {/* Destination Chooser */}
              <div>
                <label className="font-display block text-xs uppercase tracking-[0.2em] text-[#FFE3A1]">
                  1. Choose Where To Add
                </label>
                <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setTarget("bday_glimpse")}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      target === "bday_glimpse"
                        ? "border-[#FFE3A1] bg-[#531C32]/70 shadow-[0_0_24px_rgba(255,227,161,0.25)]"
                        : "border-[#D5B16D]/30 bg-[#080D20]/60 hover:border-[#D5B16D]/70"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#FFE3A1]">
                        <Cake className="h-4 w-4 text-[#FFE3A1]" />
                        Bday Glimpse
                      </span>
                      <span className="rounded-full bg-[#080D20]/80 px-2.5 py-0.5 text-[10px] text-[#B8DFFF]">
                        {counts.bday} items
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E7ECF8]/80">
                      Adds photos &amp; videos into{" "}
                      <code className="text-[#FFE3A1]">public/bday_glimpse</code>{" "}
                      (shows in Reels &rarr; Bday Glimpse).
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTarget("memories")}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      target === "memories"
                        ? "border-[#FFE3A1] bg-[#531C32]/70 shadow-[0_0_24px_rgba(255,227,161,0.25)]"
                        : "border-[#D5B16D]/30 bg-[#080D20]/60 hover:border-[#D5B16D]/70"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#FFE3A1]">
                        <Images className="h-4 w-4 text-[#B8DFFF]" />
                        Miss Magic Memories
                      </span>
                      <span className="rounded-full bg-[#080D20]/80 px-2.5 py-0.5 text-[10px] text-[#B8DFFF]">
                        {counts.memories} pics · {counts.reels} vdos
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E7ECF8]/80">
                      Photos appear in Memory Archive; videos appear in Magical Video Reels.
                    </p>
                  </button>
                </div>
              </div>

              {/* Optional Title & Caption */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="upload-title"
                    className="font-display block text-[11px] uppercase tracking-[0.18em] text-[#B8DFFF]"
                  >
                    Title (Optional)
                  </label>
                  <input
                    id="upload-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Cake Cutting Moment"
                    className="mt-2 w-full rounded-xl border border-[#D5B16D]/35 bg-[#080D20]/75 px-4 py-2.5 text-sm text-[#F6EEDC] placeholder:text-[#9CA7C4]/50 focus:border-[#FFE3A1] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="upload-caption"
                    className="font-display block text-[11px] uppercase tracking-[0.18em] text-[#B8DFFF]"
                  >
                    Caption (Optional)
                  </label>
                  <input
                    id="upload-caption"
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="e.g. Happy Birthday Akkuuu!"
                    className="mt-2 w-full rounded-xl border border-[#D5B16D]/35 bg-[#080D20]/75 px-4 py-2.5 text-sm text-[#F6EEDC] placeholder:text-[#9CA7C4]/50 focus:border-[#FFE3A1] focus:outline-none"
                  />
                </div>
              </div>

              {/* File Picker Dropzone */}
              <div>
                <label className="font-display block text-xs uppercase tracking-[0.2em] text-[#FFE3A1]">
                  2. Select Photos &amp; Videos
                </label>
                <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5B16D]/45 bg-[#080D20]/65 px-6 py-9 text-center transition-colors hover:border-[#FFE3A1] hover:bg-[#0D1631]/80">
                  <UploadCloud className="h-10 w-10 text-[#FFE3A1]" />
                  <p className="font-display mt-3 text-sm tracking-wider text-[#FFE3A1]">
                    Click to choose photos or videos
                  </p>
                  <p className="mt-1 text-xs text-[#B8DFFF]/75">
                    Supports JPG, PNG, WEBP, GIF, MP4, MOV, WEBM (multiple files allowed)
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {selectedFiles.length > 0 && (
                  <div className="mt-3 rounded-xl border border-[#D5B16D]/25 bg-[#080D20]/70 p-3.5 text-xs text-[#FFE3A1]">
                    <p className="font-display uppercase tracking-[0.14em]">
                      Selected ({selectedFiles.length}):
                    </p>
                    <ul className="mt-2 max-h-28 space-y-1 overflow-y-auto text-[#E7ECF8]/85">
                      {selectedFiles.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 truncate">
                          {f.type.startsWith("video/") ? (
                            <Film className="h-3.5 w-3.5 shrink-0 text-[#B8DFFF]" />
                          ) : (
                            <ImagePlus className="h-3.5 w-3.5 shrink-0 text-[#FFE3A1]" />
                          )}
                          <span className="truncate">{f.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Feedback Messages */}
              {errorMessage && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-400/50 bg-rose-950/50 px-4 py-3 text-sm text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {statusMessage && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-950/45 px-4 py-3 text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isUploading}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#FFE3A1]/75 bg-gradient-to-r from-[#531C32] via-[#6D2542] to-[#531C32] px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE3A1] shadow-[0_0_32px_rgba(213,177,109,0.35)] transition-all hover:scale-[1.01] hover:shadow-[0_0_45px_rgba(255,227,161,0.5)] disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isUploading
                    ? "Uploading Magic..."
                    : `Upload to ${
                        target === "bday_glimpse"
                          ? "Bday Glimpse"
                          : "Miss Magic Memories"
                      }`}
                </span>
              </button>
            </form>
          </OrnamentalFrame>
        </motion.div>

        {/* Recently Uploaded Items */}
        {recentUploads.length > 0 && (
          <div className="mt-8 rounded-2xl border border-[#D5B16D]/30 bg-[#0B132B]/75 p-5 backdrop-blur-md">
            <h2 className="font-display text-xs uppercase tracking-[0.2em] text-[#FFE3A1]">
              Uploaded This Session ({recentUploads.length})
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#E7ECF8]/85">
              {recentUploads.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between gap-3">
                  <span className="truncate">{item.fileName}</span>
                  <span className="rounded-full bg-[#101B38] px-2.5 py-0.5 text-[10px] uppercase text-[#B8DFFF]">
                    {item.mediaType}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Manage & Remove Existing Pics & Videos */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="mt-10"
        >
          <OrnamentalFrame tone="gold" className="p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#B8DFFF]">
                  Vault Manager
                </p>
                <h2 className="font-display mt-1 text-xl font-bold text-[#FFE3A1] sm:text-2xl">
                  Manage &amp; Remove Pics &amp; Videos
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="inline-flex rounded-full border border-[#D5B16D]/35 bg-[#080D20]/80 p-1">
                {(["all", "image", "video"] as const).map((filterKey) => (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setManageFilter(filterKey)}
                    className={`rounded-full px-3.5 py-1 font-display text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      manageFilter === filterKey
                        ? "bg-[#531C32] text-[#FFE3A1]"
                        : "text-[#B8DFFF]/75 hover:text-[#FFE3A1]"
                    }`}
                  >
                    {filterKey === "all"
                      ? "All"
                      : filterKey === "image"
                        ? "Pics"
                        : "Videos"}
                  </button>
                ))}
              </div>
            </div>

            {/* Collection Switcher */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setManageTab("bday_glimpse");
                  setConfirmDeleteKey(null);
                }}
                className={`rounded-xl border px-4 py-2.5 font-display text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  manageTab === "bday_glimpse"
                    ? "border-[#FFE3A1] bg-[#531C32]/70 text-[#FFE3A1]"
                    : "border-[#D5B16D]/30 bg-[#080D20]/60 text-[#B8DFFF]/80 hover:border-[#D5B16D]/65"
                }`}
              >
                Bday Glimpse ({counts.bday})
              </button>
              <button
                type="button"
                onClick={() => {
                  setManageTab("memories");
                  setConfirmDeleteKey(null);
                }}
                className={`rounded-xl border px-4 py-2.5 font-display text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  manageTab === "memories"
                    ? "border-[#FFE3A1] bg-[#531C32]/70 text-[#FFE3A1]"
                    : "border-[#D5B16D]/30 bg-[#080D20]/60 text-[#B8DFFF]/80 hover:border-[#D5B16D]/65"
                }`}
              >
                Miss Magic Memories ({counts.memories + counts.reels})
              </button>
            </div>

            {/* Media Grid */}
            {filteredManageList.length === 0 ? (
              <div className="mt-6 rounded-xl border border-[#D5B16D]/25 bg-[#080D20]/60 p-8 text-center text-sm text-[#E7ECF8]/70">
                No {manageFilter === "all" ? "pics or videos" : manageFilter === "image" ? "pics" : "videos"} found in{" "}
                {manageTab === "bday_glimpse"
                  ? "Bday Glimpse"
                  : "Miss Magic Memories"}
                .
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredManageList.map((item) => {
                  const isConfirming = confirmDeleteKey === item.key;
                  const isDeleting = deletingKey === item.key;
                  return (
                    <div
                      key={item.key}
                      className="flex flex-col overflow-hidden rounded-xl border border-[#D5B16D]/30 bg-[#080D20]/80"
                    >
                      <div className="relative aspect-video w-full bg-[#050814]">
                        {item.mediaType === "video" ? (
                          <video
                            src={item.src}
                            muted
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.src}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        )}
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#D5B16D]/45 bg-[#080D20]/85 px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.14em] text-[#FFE3A1]">
                          {item.mediaType === "video" ? (
                            <Film className="h-3 w-3 text-[#B8DFFF]" />
                          ) : (
                            <ImagePlus className="h-3 w-3 text-[#FFE3A1]" />
                          )}
                          {item.mediaType === "video" ? "Video" : "Photo"}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-semibold tracking-wide text-[#FFE3A1]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[#B8DFFF]/70">
                            {item.fileName}
                          </p>
                        </div>

                        {isConfirming ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => void handleDeleteItem(item)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-rose-400/70 bg-rose-900/70 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-100 transition-colors hover:bg-rose-800 disabled:opacity-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              {isDeleting ? "Removing..." : "Confirm Remove"}
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteKey(null)}
                              className="rounded-lg border border-[#D5B16D]/35 bg-[#101B38] px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-[#E7ECF8]/85 hover:border-[#FFE3A1] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(item.key)}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-950/35 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-rose-200 transition-colors hover:border-rose-400 hover:bg-rose-900/50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </OrnamentalFrame>
        </motion.section>
      </div>
    </main>
  );
}
