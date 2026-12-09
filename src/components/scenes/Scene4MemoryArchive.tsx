"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Calendar,
  Download,
} from "lucide-react";
import { birthdayConfig, MemoryItem } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";
import { downloadMediaFile } from "@/lib/downloadMedia";
import { toSafeMediaUrl } from "@/lib/mediaUrl";

export function Scene4MemoryArchive() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { memories } = birthdayConfig;
  const [galleryItems, setGalleryItems] = useState<MemoryItem[]>(
    memories.items
  );

  useEffect(() => {
    let active = true;
    fetch("/api/memories", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: MemoryItem[] } | null) => {
        if (active && data?.items && Array.isArray(data.items)) {
          setGalleryItems(data.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const perView = isMobile ? 1 : 3;
  const totalItems = galleryItems.length;
  const maxOffset = Math.max(0, totalItems - perView);
  const safeOffset = Math.min(offset, maxOffset);

  const selectedMemory: MemoryItem | null =
    selectedIndex !== null ? galleryItems[selectedIndex] ?? null : null;

  const goPrev = () => {
    soundEngine.playPageTurn();
    setOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const goNext = () => {
    soundEngine.playPageTurn();
    setOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, galleryItems.length]);

  const openMemory = (index: number) => {
    soundEngine.playPageTurn();
    setSelectedIndex(index);
  };

  const getFrameWrapperClasses = (item: MemoryItem, index: number) => {
    const tilt =
      index % 3 === 0
        ? "md:-rotate-2"
        : index % 3 === 1
        ? "md:rotate-1"
        : "md:-rotate-1";
    const stagger = index % 2 === 1 ? "md:translate-y-7" : "";

    switch (item.frameStyle) {
      case "polaroid":
        return `${tilt} ${stagger} rounded-md bg-[#F6EDD9] p-3 pb-6 text-[#2A1C14] shadow-[0_18px_45px_rgba(3,6,18,0.65)] border border-[#D5B16D]/50`;
      case "vintage":
        return `${tilt} ${stagger} rounded-xl bg-gradient-to-b from-[#2A1F1A] to-[#171115] p-3.5 text-[#F6EEDC] border-2 border-[#D5B16D]/70 shadow-[0_0_28px_rgba(213,177,109,0.2),0_20px_50px_rgba(3,6,18,0.75)]`;
      case "enchanted-portrait":
        return `${tilt} ${stagger} rounded-2xl bg-[#0F1936]/90 p-3.5 text-[#F6EEDC] border border-[#FFE3A1]/65 shadow-[0_0_32px_rgba(184,223,255,0.22),0_20px_50px_rgba(3,6,18,0.75)]`;
      case "scrapbook":
      default:
        return `${tilt} ${stagger} rounded-lg parchment-surface p-3.5 pb-5 text-[#291B12] border border-[#B58B4D]/70 shadow-[0_20px_48px_rgba(3,6,18,0.7)]`;
    }
  };

  return (
    <section
      id="memory-archive"
      className="relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#132146_0%,#090F24_58%,#080D20_100%)] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {memories.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-3 text-3xl font-semibold tracking-wide sm:text-5xl">
            {memories.title}
          </h2>
          <p className="font-story mt-4 text-lg italic leading-relaxed text-[#E7ECF8]/80 sm:text-xl">
            {memories.subtitle}
          </p>
        </motion.div>

        {/* 3-Card Horizontal 1-by-1 Sliding Gallery with < > Controls */}
        <div className="relative mt-12">
          {/* Desktop Left & Right Circular Arrow Buttons */}
          {maxOffset > 0 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous memory"
                className="hidden md:flex absolute -left-5 lg:-left-12 top-1/2 z-30 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#D5B16D]/65 bg-[#0B132B]/90 text-[#FFE3A1] shadow-[0_0_24px_rgba(213,177,109,0.25)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#FFE3A1] hover:bg-[#531C32] cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next memory"
                className="hidden md:flex absolute -right-5 lg:-right-12 top-1/2 z-30 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#D5B16D]/65 bg-[#0B132B]/90 text-[#FFE3A1] shadow-[0_0_24px_rgba(213,177,109,0.25)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#FFE3A1] hover:bg-[#531C32] cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Overflow viewport window */}
          <div className="overflow-hidden py-8 -mx-3">
            <motion.div
              animate={{ x: `-${(safeOffset / totalItems) * 100}%` }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
              style={{ width: `${(totalItems / perView) * 100}%` }}
              className="flex items-start will-change-transform"
            >
              {galleryItems.map((item, idx) => {
                const isLightCard =
                  item.frameStyle === "polaroid" ||
                  item.frameStyle === "scrapbook";

                return (
                  <div
                    key={item.id}
                    style={{ width: `${100 / totalItems}%` }}
                    className="shrink-0 px-3 lg:px-4"
                  >
                    <motion.div
                      role="button"
                      tabIndex={0}
                      onClick={() => openMemory(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openMemory(idx);
                        }
                      }}
                      whileHover={{
                        y: -10,
                        rotate: idx % 2 === 0 ? 1.5 : -1.5,
                        scale: 1.02,
                      }}
                      className={`group relative w-full cursor-pointer text-left transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(255,227,161,0.3)] focus:outline-none ${getFrameWrapperClasses(
                        item,
                        idx
                      )}`}
                    >
                      {/* Scrapbook tape / gold wax pin detail */}
                      {item.frameStyle === "scrapbook" && (
                        <div
                          aria-hidden="true"
                          className="absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 rotate-1 bg-[#D5B16D]/60 backdrop-blur-sm shadow-sm"
                        />
                      )}
                      {item.frameStyle === "enchanted-portrait" && (
                        <div
                          aria-hidden="true"
                          className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#FFE3A1]/70 bg-[#101B38] text-[#FFE3A1] shadow-md"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                        </div>
                      )}

                      {/* Frame Image */}
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-[#D5B16D]/35 bg-[#0A1024]">
                        <Image
                          src={toSafeMediaUrl(item.imageSrc)}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D20]/45 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-40" />
                      </div>

                      {/* Caption Area */}
                      <div className="mt-3.5 px-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={`font-display text-sm font-semibold tracking-wider ${
                              isLightCard ? "text-[#422019]" : "text-[#FFE3A1]"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            {item.date && (
                              <span
                                className={`text-[11px] font-medium tracking-wide ${
                                  isLightCard
                                    ? "text-[#6B4A35]"
                                    : "text-[#B8DFFF]/80"
                                }`}
                              >
                                {item.date}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                soundEngine.playChime();
                                void downloadMediaFile(item.imageSrc, item.title);
                              }}
                              aria-label={`Download ${item.title}`}
                              title="Save photo to device"
                              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                                isLightCard
                                  ? "border-[#8A5F2A]/40 bg-[#F4E6C8] text-[#531C32] hover:bg-[#531C32] hover:text-[#FFE3A1]"
                                  : "border-[#D5B16D]/40 bg-[#080D20]/75 text-[#FFE3A1] hover:border-[#FFE3A1] hover:bg-[#531C32]"
                              }`}
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <p
                          className={`font-story mt-1.5 line-clamp-2 text-base italic leading-snug ${
                            isLightCard
                              ? "text-[#3A271B]"
                              : "text-[#EAE4D7]/85"
                          }`}
                        >
                          {item.caption}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Horizontal Slide Bar (< dots >) */}
          {maxOffset > 0 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Slide previous memory"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#0B132B]/85 text-[#FFE3A1] transition-all hover:border-[#FFE3A1] hover:bg-[#531C32] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxOffset + 1 }).map((_, stepIdx) => (
                  <button
                    key={stepIdx}
                    type="button"
                    onClick={() => {
                      soundEngine.playPageTurn();
                      setOffset(stepIdx);
                    }}
                    aria-label={`Slide to memory ${stepIdx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      stepIdx === safeOffset
                        ? "w-6 bg-[#FFE3A1] shadow-[0_0_12px_rgba(255,227,161,0.7)]"
                        : "w-2 bg-[#D5B16D]/35 hover:bg-[#D5B16D]/70"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Slide next memory"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#0B132B]/85 text-[#FFE3A1] transition-all hover:border-[#FFE3A1] hover:bg-[#531C32] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Enchanted Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040712]/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D5B16D]/55 bg-[#0D1631] shadow-[0_28px_90px_rgba(0,0,0,0.85)] md:flex-row"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close memory lightbox"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#080D20]/80 text-[#FFE3A1] transition-colors hover:bg-[#531C32] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] w-full bg-[#080D20] md:w-1/2">
                <Image
                  src={toSafeMediaUrl(selectedMemory.imageSrc)}
                  alt={selectedMemory.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="font-display text-[11px] uppercase tracking-[0.24em] text-[#B8DFFF]/80">
                    Memory {selectedIndex + 1} of {galleryItems.length}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#FFE3A1]">
                    {selectedMemory.title}
                  </h3>
                  {selectedMemory.date && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider text-[#D5B16D]">
                      <Calendar className="h-3.5 w-3.5" />
                      {selectedMemory.date}
                    </p>
                  )}
                  <div className="my-4 h-[1px] w-20 bg-[#D5B16D]/40" />
                  <p className="font-story text-xl italic leading-relaxed text-[#F6EEDC]/90">
                    {selectedMemory.caption}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5B16D]/20 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + galleryItems.length) %
                          galleryItems.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/40 px-4 py-1.5 text-xs font-medium text-[#FFE3A1] transition-colors hover:bg-[#192852] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playChime();
                      void downloadMediaFile(
                        selectedMemory.imageSrc,
                        selectedMemory.title
                      );
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE3A1]/65 bg-[#531C32] px-4 py-1.5 text-xs font-medium text-[#FFE3A1] transition-colors hover:bg-[#6D2542] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Save Photo
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % galleryItems.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/40 px-4 py-1.5 text-xs font-medium text-[#FFE3A1] transition-colors hover:bg-[#192852] cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
