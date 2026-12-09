"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  Play,
  Pause,
  Film,
  Sparkles,
  Smartphone,
  RectangleHorizontal,
  Maximize2,
  Minimize2,
  RotateCw,
  Cake,
  RefreshCw,
  Image as ImageIcon,
  Video,
  Download,
} from "lucide-react";
import { birthdayConfig, ReelItem } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";
import { downloadMediaFile } from "@/lib/downloadMedia";
import { toSafeMediaUrl } from "@/lib/mediaUrl";

interface HeartBurst {
  id: number;
  x: number;
  y: number;
}

type ViewMode = "vertical" | "horizontal";

interface DisplayReelItem extends ReelItem {
  mediaType?: "video" | "image";
  imageSrc?: string;
}

function usePersistedBooleanMap(
  storageKey: string
): [
  Record<string, boolean>,
  (updater: (prev: Record<string, boolean>) => Record<string, boolean>) => void
] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const handler = () => onStoreChange();
      window.addEventListener("storage", handler);
      window.addEventListener("miss-magic-persisted", handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener("miss-magic-persisted", handler);
      };
    },
    []
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return "{}";
    try {
      return window.localStorage.getItem(storageKey) ?? "{}";
    } catch {
      return "{}";
    }
  }, [storageKey]);

  const rawJson = useSyncExternalStore(subscribe, getSnapshot, () => "{}");

  const map = useMemo(() => {
    try {
      const parsed = JSON.parse(rawJson) as unknown;
      return parsed && typeof parsed === "object"
        ? (parsed as Record<string, boolean>)
        : {};
    } catch {
      return {};
    }
  }, [rawJson]);

  const updateMap = useCallback(
    (updater: (prev: Record<string, boolean>) => Record<string, boolean>) => {
      if (typeof window === "undefined") return;
      let current: Record<string, boolean> = {};
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) current = JSON.parse(raw) as Record<string, boolean>;
      } catch {
        current = {};
      }
      const next = updater(current);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
        window.dispatchEvent(new Event("miss-magic-persisted"));
      } catch {
        // Ignore storage quota errors
      }
    },
    [storageKey]
  );

  return [map, updateMap];
}

export function SceneReels() {
  const { reels } = birthdayConfig;
  const sectionRef = useRef<HTMLElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const dotListRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const burstCounterRef = useRef(0);
  const activeIndexRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("vertical");
  const [rotation, setRotation] = useState<0 | -90 | 180 | 90>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showBdayGlimpse, setShowBdayGlimpse] = useState(false);
  const [bdayFilter, setBdayFilter] = useState<"image" | "video">("image");
  const [regularReels, setRegularReels] = useState<DisplayReelItem[]>(
    reels.items
  );
  const [bdayItems, setBdayItems] = useState<DisplayReelItem[]>([]);
  const [isLoadingBday, setIsLoadingBday] = useState(false);
  const [likedMap, setLikedMap] = usePersistedBooleanMap("miss_magic_reel_likes");
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<
    Record<string, { current: number; duration: number }>
  >({});
  const [scrubbingId, setScrubbingId] = useState<string | null>(null);
  const [isReelMuted, setIsReelMuted] = useState(true);
  const [bursts, setBursts] = useState<HeartBurst[]>([]);
  const [mediaRetries, setMediaRetries] = useState<Record<string, number>>({});
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/reels", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: DisplayReelItem[] } | null) => {
        if (active && data?.items && Array.isArray(data.items)) {
          setRegularReels(data.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const formatTime = (secs: number) => {
    if (!Number.isFinite(secs) || secs < 0) return "0:00";
    const mins = Math.floor(secs / 60);
    const rem = Math.floor(secs % 60);
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  };

  const seekVideoFromPointer = (
    e: React.PointerEvent<HTMLDivElement>,
    itemId: string
  ) => {
    const vid = videoRefs.current[itemId];
    if (!vid || !Number.isFinite(vid.duration) || vid.duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))
    );
    const nextTime = ratio * vid.duration;
    vid.currentTime = nextTime;
    setProgressMap((prev) => ({
      ...prev,
      [itemId]: { current: nextTime, duration: vid.duration },
    }));
  };

  const bdayPhotosCount = bdayItems.filter(
    (item) => item.mediaType === "image"
  ).length;
  const bdayVideosCount = bdayItems.filter(
    (item) => item.mediaType === "video"
  ).length;

  const visibleItems = useMemo<DisplayReelItem[]>(
    () =>
      showBdayGlimpse
        ? bdayItems.filter((item) => item.mediaType === bdayFilter)
        : regularReels,
    [showBdayGlimpse, bdayItems, bdayFilter, regularReels]
  );

  const resetToFirstItem = useCallback(() => {
    isProgrammaticScrollRef.current = true;
    activeIndexRef.current = 0;
    setActiveIndex(0);
    setPausedMap({});

    const jumpTop = () => {
      const container = scrollContainerRef.current;
      if (!container) return;
      container.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };

    jumpTop();
    window.requestAnimationFrame(jumpTop);
    window.setTimeout(jumpTop, 60);
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 180);
  }, []);

  const fetchBdayGlimpse = useCallback(async () => {
    setIsLoadingBday(true);
    try {
      const res = await fetch("/api/bday-glimpse", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { items?: DisplayReelItem[] };
        const fetched = Array.isArray(data.items) ? data.items : [];
        setBdayItems(fetched);
        const hasImages = fetched.some((i) => i.mediaType === "image");
        const hasVideos = fetched.some((i) => i.mediaType === "video");
        if (!hasImages && hasVideos) {
          setBdayFilter("video");
        }
        resetToFirstItem();
      }
    } catch {
      setBdayItems([]);
    } finally {
      setIsLoadingBday(false);
    }
  }, [resetToFirstItem]);

  const handleSelectBdayFilter = (nextFilter: "image" | "video") => {
    soundEngine.playPageTurn();
    setBdayFilter(nextFilter);
    resetToFirstItem();
  };

  const toggleBdayGlimpse = () => {
    soundEngine.playChime();
    const next = !showBdayGlimpse;
    setShowBdayGlimpse(next);
    resetToFirstItem();
    if (next) {
      void fetchBdayGlimpse();
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const intersecting = Boolean(entry?.isIntersecting);
        setIsInView(intersecting);
        if (!intersecting) {
          setPausedMap({});
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync browser native fullscreen state & Escape key for overlay fallback
  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    const dotList = dotListRef.current;
    const activeDot = dotList?.children[activeIndex] as HTMLElement | undefined;
    if (dotList && activeDot) {
      const targetTop =
        activeDot.offsetTop - dotList.clientHeight / 2 + activeDot.clientHeight / 2;
      dotList.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  }, [activeIndex]);

  // Keep current scroll offset aligned ONLY when switching Vertical / Horizontal / Full Screen
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const align = () => {
      container.scrollTo({
        top: activeIndexRef.current * container.clientHeight,
        behavior: "instant" as ScrollBehavior,
      });
    };
    const raf = window.requestAnimationFrame(align);
    const timer = window.setTimeout(align, 320);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [viewMode, isFullscreen]);

  useEffect(() => {
    const activeItem = visibleItems[activeIndex];
    const hasUnmutedVideo =
      (isInView || isFullscreen) &&
      !isReelMuted &&
      Boolean(activeItem?.videoSrc) &&
      !pausedMap[activeItem?.id ?? ""];
    soundEngine.setAmbienceDucked(hasUnmutedVideo);

    return () => {
      soundEngine.setAmbienceDucked(false);
    };
  }, [
    activeIndex,
    isInView,
    isFullscreen,
    isReelMuted,
    pausedMap,
    visibleItems,
  ]);

  // Reset off-screen or inactive videos back to 0:00 so returning starts from the beginning
  useEffect(() => {
    visibleItems.forEach((item, idx) => {
      const vid = videoRefs.current[item.id];
      if (!vid) return;
      const isActiveVisible = (isInView || isFullscreen) && idx === activeIndex;
      if (!isActiveVisible) {
        vid.pause();
        if (vid.currentTime !== 0) {
          vid.currentTime = 0;
        }
      }
    });
  }, [activeIndex, isInView, isFullscreen, visibleItems]);

  // Auto-play visible video when section is in view and pause off-screen ones
  useEffect(() => {
    visibleItems.forEach((item, idx) => {
      const vid = videoRefs.current[item.id];
      if (!vid) return;
      if (
        (isInView || isFullscreen) &&
        idx === activeIndex &&
        !pausedMap[item.id]
      ) {
        void vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, isInView, isFullscreen, pausedMap, visibleItems]);

  const handleScroll = () => {
    if (isProgrammaticScrollRef.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const height = container.clientHeight;
    if (height <= 0) return;
    const nextIdx = Math.round(container.scrollTop / height);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < visibleItems.length) {
      setActiveIndex(nextIdx);
      setPausedMap({});
    }
  };

  const scrollToReel = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container || visibleItems.length === 0) return;
    const clamped = Math.max(0, Math.min(index, visibleItems.length - 1));
    isProgrammaticScrollRef.current = true;
    setActiveIndex(clamped);
    setPausedMap({});
    container.scrollTo({
      top: clamped * container.clientHeight,
      behavior: "smooth",
    });
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 500);
    soundEngine.playPageTurn();
  };

  const cycleRotation = () => {
    soundEngine.playPageTurn();
    setRotation((prev) => {
      if (prev === 0) return -90;
      if (prev === -90) return 180;
      if (prev === 180) return 90;
      return 0;
    });
  };

  const toggleFullscreen = async () => {
    soundEngine.playChime();
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (
          playerWrapperRef.current &&
          playerWrapperRef.current.requestFullscreen
        ) {
          await playerWrapperRef.current.requestFullscreen();
        }
      } catch {
        // Fixed full-viewport theater fallback stays active automatically
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        try {
          await document.exitFullscreen();
        } catch {
          // Ignore exit errors
        }
      }
    }
  };

  const toggleLike = (item: DisplayReelItem, forceLike = false) => {
    setLikedMap((prev) => {
      const currentlyLiked = Boolean(prev[item.id]);
      const nextLiked = forceLike ? true : !currentlyLiked;
      if (nextLiked && !currentlyLiked) {
        soundEngine.playSparkle();
      }
      return { ...prev, [item.id]: nextLiked };
    });
  };

  const handleDoubleTap = (
    e: React.MouseEvent<HTMLDivElement>,
    item: DisplayReelItem
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    burstCounterRef.current += 1;
    const burstId = burstCounterRef.current;

    setBursts((prev) => [...prev, { id: burstId, x, y }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 850);

    toggleLike(item, true);
  };

  const handleSingleTapPlayPause = (item: DisplayReelItem) => {
    if (!item.videoSrc) return;
    const vid = videoRefs.current[item.id];
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {});
      setPausedMap((prev) => ({ ...prev, [item.id]: false }));
    } else {
      vid.pause();
      setPausedMap((prev) => ({ ...prev, [item.id]: true }));
    }
  };

  const frameSizeClasses = isFullscreen
    ? "fixed inset-0 z-50 h-screen w-screen rounded-none border-0"
    : viewMode === "horizontal"
    ? "relative aspect-video w-full max-w-[760px] rounded-2xl border-2 border-[#D5B16D]/60"
    : "relative h-[540px] w-[305px] rounded-[28px] border-2 border-[#D5B16D]/60 sm:h-[580px] sm:w-[330px]";

  const mediaTransformClasses =
    rotation === -90 || rotation === 90
      ? isFullscreen
        ? "absolute left-1/2 top-1/2 h-[100vw] w-[100vh] -translate-x-1/2 -translate-y-1/2 object-contain bg-black"
        : viewMode === "horizontal"
        ? "absolute left-1/2 top-1/2 h-[177.78%] w-[56.25%] -translate-x-1/2 -translate-y-1/2 object-contain bg-black"
        : "absolute left-1/2 top-1/2 h-[56.25%] w-[177.78%] -translate-x-1/2 -translate-y-1/2 object-contain bg-black"
      : isFullscreen || viewMode === "horizontal"
      ? "absolute inset-0 h-full w-full object-contain bg-black"
      : "absolute inset-0 h-full w-full object-cover";

  return (
    <section
      ref={sectionRef}
      id="video-reels"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#141E42_0%,#090E22_58%,#080D20_100%)] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {showBdayGlimpse
              ? "Special Birthday Collection · Bday Glimpse"
              : reels.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-2 text-3xl font-semibold tracking-wide sm:text-5xl">
            {showBdayGlimpse ? "Birthday Glimpse" : reels.title}
          </h2>
          <p className="font-story mt-2.5 text-lg italic text-[#E7ECF8]/85 sm:text-xl">
            {showBdayGlimpse
              ? "Showing only today's special birthday photos & videos 🎂✨"
              : reels.subtitle}
          </p>
        </motion.div>

        {/* View Mode Controls + Bday Glimpse Toggle */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {/* 3 View Mode Selector Pills: Vertical | Horizontal | Full Screen */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#D5B16D]/35 bg-[#0B132B]/80 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setIsFullscreen(false);
                setViewMode("vertical");
                setRotation(0);
                soundEngine.playPageTurn();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                !isFullscreen && viewMode === "vertical"
                  ? "bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.3)]"
                  : "text-[#B8DFFF]/80 hover:text-[#FFE3A1]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Vertical</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsFullscreen(false);
                setViewMode("horizontal");
                setRotation(-90);
                soundEngine.playPageTurn();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                !isFullscreen && viewMode === "horizontal"
                  ? "bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.3)]"
                  : "text-[#B8DFFF]/80 hover:text-[#FFE3A1]"
              }`}
            >
              <RectangleHorizontal className="h-3.5 w-3.5" />
              <span>Horizontal</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                isFullscreen
                  ? "bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.3)]"
                  : "text-[#B8DFFF]/80 hover:text-[#FFE3A1]"
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full Screen</span>
            </button>
          </div>

          {/* Bday Glimpse Option Toggle Button */}
          <button
            type="button"
            onClick={toggleBdayGlimpse}
            aria-pressed={showBdayGlimpse}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
              showBdayGlimpse
                ? "border-[#FFE3A1] bg-gradient-to-r from-[#531C32] via-[#7A2748] to-[#531C32] text-[#FFE3A1] shadow-[0_0_28px_rgba(255,227,161,0.45)]"
                : "border-[#D5B16D]/50 bg-[#0B132B]/85 text-[#FFE3A1]/90 hover:border-[#FFE3A1] hover:bg-[#142047]"
            }`}
          >
            <Cake className="h-3.5 w-3.5 text-[#FFE3A1]" />
            <span>Bday Glimpse</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                showBdayGlimpse
                  ? "bg-[#FFE3A1] text-[#2A111B]"
                  : "bg-[#18264F] text-[#B8DFFF]"
              }`}
            >
              {showBdayGlimpse ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        {/* Bday Glimpse Separate Filter: Pics Only | Videos Only (Never Mixed) */}
        {showBdayGlimpse && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FFE3A1]/40 bg-[#0B132B]/85 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleSelectBdayFilter("image")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                bdayFilter === "image"
                  ? "bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.3)]"
                  : "text-[#B8DFFF]/80 hover:text-[#FFE3A1]"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Pics Only ({bdayPhotosCount})</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectBdayFilter("video")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                bdayFilter === "video"
                  ? "bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.3)]"
                  : "text-[#B8DFFF]/80 hover:text-[#FFE3A1]"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              <span>Videos Only ({bdayVideosCount})</span>
            </button>
          </div>
        )}

        {/* Reels Player + Up/Down Controls */}
        <div className="relative mt-7 flex w-full items-center justify-center gap-5">
          {/* Player Frame (adapts seamlessly between Vertical, Horizontal, and Full Screen) */}
          <div
            ref={playerWrapperRef}
            className={`overflow-hidden bg-[#050814] shadow-[0_24px_75px_rgba(3,5,15,0.85),0_0_40px_rgba(213,177,109,0.18)] transition-all duration-300 ${frameSizeClasses}`}
          >
            {/* Top Reels Header Overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-[#050814]/85 to-transparent px-4 pt-3.5 pb-6">
              <span className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FFE3A1]">
                {showBdayGlimpse ? "Bday Glimpse" : "Reels"} ·{" "}
                {visibleItems.length > 0
                  ? `${activeIndex + 1}/${visibleItems.length}`
                  : "0/0"}
              </span>

              <div className="pointer-events-auto flex items-center gap-2">
                {showBdayGlimpse && (
                  <button
                    type="button"
                    onClick={() => void fetchBdayGlimpse()}
                    aria-label="Refresh birthday glimpse folder"
                    title="Refresh Bday Glimpse"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#080D20]/75 text-[#FFE3A1] backdrop-blur-sm transition-colors hover:border-[#FFE3A1] cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${
                        isLoadingBday ? "animate-spin" : ""
                      }`}
                    />
                  </button>
                )}

                <button
                  type="button"
                  onClick={cycleRotation}
                  aria-label="Rotate video 90 degrees"
                  title="Rotate"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#080D20]/75 text-[#FFE3A1] backdrop-blur-sm transition-colors hover:border-[#FFE3A1] cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsReelMuted((m) => !m)}
                  aria-label={
                    isReelMuted ? "Unmute reel audio" : "Mute reel audio"
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#080D20]/75 text-[#FFE3A1] backdrop-blur-sm transition-colors hover:border-[#FFE3A1] cursor-pointer"
                >
                  {isReelMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={
                    isFullscreen ? "Exit full screen" : "Enter full screen"
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#080D20]/75 text-[#FFE3A1] backdrop-blur-sm transition-colors hover:border-[#FFE3A1] cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Inside-Fullscreen Prev / Next Reel Arrows */}
            {isFullscreen && visibleItems.length > 1 && (
              <div className="pointer-events-auto absolute left-4 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-2">
                <button
                  type="button"
                  onClick={() => scrollToReel(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous reel"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#080D20]/80 text-[#FFE3A1] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronUp className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToReel(activeIndex + 1)}
                  disabled={activeIndex === visibleItems.length - 1}
                  aria-label="Next reel"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#080D20]/80 text-[#FFE3A1] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronDown className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* Empty State when Bday Glimpse is ON and public/bday_glimpse is empty */}
            {showBdayGlimpse && visibleItems.length === 0 ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#1A2752_0%,#0B132B_60%,#050814_100%)] px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#531C32]/60 text-[#FFE3A1] shadow-[0_0_28px_rgba(255,227,161,0.25)]">
                  <Cake className="h-8 w-8" />
                </div>
                <h3 className="font-display mt-5 text-base font-semibold tracking-wider text-[#FFE3A1]">
                  {isLoadingBday
                    ? "Loading Birthday Glimpses..."
                    : bdayFilter === "video"
                    ? "No Birthday Videos Found"
                    : "No Birthday Pics Found"}
                </h3>
                <p className="font-story mt-2 text-base italic text-[#B8DFFF]/90">
                  Add your birthday{" "}
                  {bdayFilter === "video" ? "videos" : "photos"} inside{" "}
                  <code className="rounded bg-[#080D20]/80 px-1.5 py-0.5 text-xs text-[#FFE3A1]">
                    public/bday_glimpse/
                  </code>{" "}
                  and tap Refresh.
                </p>
                <button
                  type="button"
                  onClick={() => void fetchBdayGlimpse()}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D5B16D]/65 bg-[#531C32] px-5 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#FFE3A1] hover:border-[#FFE3A1] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Refresh</span>
                </button>
              </div>
            ) : (
              /* Snap-Scrolling Vertical Reel Feed */
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="parchment-scroll h-full w-full snap-y snap-mandatory overflow-y-auto scroll-smooth"
              >
                {visibleItems.map((item, idx) => {
                  const isLiked = Boolean(likedMap[item.id]);
                  const isPaused = Boolean(pausedMap[item.id]);
                  const displayLikes = item.initialLikes + (isLiked ? 1 : 0);
                  const shouldRenderMedia = Math.abs(idx - activeIndex) <= 2;
                  const retryAttempt = mediaRetries[item.id] ?? 0;
                  const isMediaFailed = Boolean(failedMedia[item.id]);

                  const handleMediaError = () => {
                    if (retryAttempt < 2) {
                      window.setTimeout(() => {
                        setMediaRetries((prev) => ({
                          ...prev,
                          [item.id]: (prev[item.id] ?? 0) + 1,
                        }));
                      }, 650);
                    } else {
                      setFailedMedia((prev) => ({ ...prev, [item.id]: true }));
                    }
                  };

                  const handleManualReload = (e: React.MouseEvent) => {
                    e.stopPropagation();
                    setFailedMedia((prev) => ({ ...prev, [item.id]: false }));
                    setMediaRetries((prev) => ({
                      ...prev,
                      [item.id]: (prev[item.id] ?? 0) + 1,
                    }));
                  };

                  const buildSrcWithRetry = (rawSrc: string) => {
                    const safe = toSafeMediaUrl(rawSrc);
                    if (retryAttempt <= 0) return safe;
                    const sep = safe.includes("?") ? "&" : "?";
                    return `${safe}${sep}r=${retryAttempt}`;
                  };

                  return (
                    <div
                      key={item.id}
                      onDoubleClick={(e) => handleDoubleTap(e, item)}
                      onClick={() => handleSingleTapPlayPause(item)}
                      className="relative flex h-full w-full snap-start snap-always flex-col justify-end overflow-hidden bg-[radial-gradient(ellipse_at_center,#1A2752_0%,#0B132B_60%,#050814_100%)] select-none"
                    >
                      {/* Video Clip OR Photo OR Placeholder */}
                      {!shouldRenderMedia && (item.imageSrc || item.videoSrc) ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles className="h-8 w-8 animate-pulse text-[#FFE3A1]/40" />
                        </div>
                      ) : item.mediaType === "image" && item.imageSrc ? (
                        isMediaFailed ? (
                          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D5B16D]/50 bg-[#101B38]/80 text-[#FFE3A1]">
                              <ImageIcon className="h-7 w-7" />
                            </div>
                            <p className="font-display mt-4 text-xs tracking-[0.18em] uppercase text-[#FFE3A1]">
                              Could not load photo
                            </p>
                            <button
                              type="button"
                              onClick={handleManualReload}
                              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/60 bg-[#531C32] px-4 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-[#FFE3A1] hover:border-[#FFE3A1] cursor-pointer"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Tap to reload</span>
                            </button>
                          </div>
                        ) : (
                          <div className={mediaTransformClasses}>
                            <Image
                              src={buildSrcWithRetry(item.imageSrc)}
                              alt={item.title}
                              fill
                              unoptimized
                              decoding="async"
                              sizes="(max-width: 768px) 100vw, 760px"
                              onLoad={() => {
                                if (failedMedia[item.id]) {
                                  setFailedMedia((prev) => ({
                                    ...prev,
                                    [item.id]: false,
                                  }));
                                }
                              }}
                              onError={handleMediaError}
                              style={{
                                transform:
                                  rotation !== 0
                                    ? `rotate(${rotation}deg)`
                                    : undefined,
                              }}
                              className={`transition-transform duration-300 ${
                                isFullscreen || viewMode === "horizontal"
                                  ? "object-contain bg-black"
                                  : "object-cover"
                              }`}
                            />
                          </div>
                        )
                      ) : item.videoSrc ? (
                        isMediaFailed ? (
                          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D5B16D]/50 bg-[#101B38]/80 text-[#FFE3A1]">
                              <Video className="h-7 w-7" />
                            </div>
                            <p className="font-display mt-4 text-xs tracking-[0.18em] uppercase text-[#FFE3A1]">
                              Could not load video
                            </p>
                            <button
                              type="button"
                              onClick={handleManualReload}
                              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/60 bg-[#531C32] px-4 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-[#FFE3A1] hover:border-[#FFE3A1] cursor-pointer"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Tap to reload</span>
                            </button>
                          </div>
                        ) : (
                        <>
                          <video
                            ref={(el) => {
                              videoRefs.current[item.id] = el;
                            }}
                            src={buildSrcWithRetry(item.videoSrc)}
                            poster={item.posterSrc}
                            loop
                            playsInline
                            preload={idx === activeIndex ? "auto" : "metadata"}
                            muted={isReelMuted}
                            onError={handleMediaError}
                            onLoadedMetadata={(e) => {
                              const vid = e.currentTarget;
                              setProgressMap((prev) => ({
                                ...prev,
                                [item.id]: {
                                  current: vid.currentTime || 0,
                                  duration: vid.duration || 0,
                                },
                              }));
                            }}
                            onTimeUpdate={(e) => {
                              if (scrubbingId === item.id) return;
                              const vid = e.currentTarget;
                              setProgressMap((prev) => ({
                                ...prev,
                                [item.id]: {
                                  current: vid.currentTime || 0,
                                  duration: vid.duration || 0,
                                },
                              }));
                            }}
                            style={{
                              transform:
                                rotation !== 0
                                  ? `rotate(${rotation}deg)`
                                  : undefined,
                            }}
                            className={`transition-transform duration-300 ${mediaTransformClasses}`}
                          />
                          {isPaused && (
                            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/25">
                              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FFE3A1]/70 bg-[#080D20]/75 text-[#FFE3A1]">
                                <Play className="h-6 w-6 fill-current pl-0.5" />
                              </div>
                            </div>
                          )}
                        </>
                        )
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                          <motion.div
                            animate={{
                              scale: [1, 1.06, 1],
                              rotate: [0, 2, -2, 0],
                            }}
                            transition={{
                              duration: 4.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D5B16D]/50 bg-[#101B38]/80 text-[#FFE3A1] shadow-[0_0_32px_rgba(255,227,161,0.2)]"
                          >
                            <Film className="h-9 w-9" />
                          </motion.div>
                          <p className="font-display mt-5 text-sm tracking-[0.2em] uppercase text-[#FFE3A1]">
                            {item.title}
                          </p>
                        </div>
                      )}

                      {/* Double-Tap Burst Hearts */}
                      <AnimatePresence>
                        {bursts.map((burst) => (
                          <motion.div
                            key={burst.id}
                            initial={{ opacity: 1, scale: 0.4, y: 0 }}
                            animate={{ opacity: 0, scale: 1.5, y: -40 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.75, ease: "easeOut" }}
                            style={{ left: burst.x - 36, top: burst.y - 36 }}
                            className="pointer-events-none absolute z-30"
                          >
                            <Heart className="h-18 w-18 fill-[#FF4D6D] text-[#FF4D6D] drop-shadow-[0_0_20px_rgba(255,77,109,0.9)]" />
                          </motion.div>
                        ))}
                      </AnimatePresence>

                      {/* Bottom Gradient Scrim */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#040712]/90 via-[#040712]/50 to-transparent" />

                      {/* Bottom Info + Right Action Bar (Insta Reels Style) */}
                      <div className="relative z-20 flex items-end justify-between gap-3 px-4 pb-6 sm:px-6">
                        <div className="min-w-0 flex-1 text-left">
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/35 bg-[#080D20]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#FFE3A1]">
                            <Sparkles className="h-3 w-3 text-[#B8DFFF]" />
                            <span>{item.handle ?? "@miss_magic"}</span>
                          </div>
                          <h3 className="font-display mt-2 text-sm font-semibold tracking-wider text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E7ECF8]/90">
                            {item.caption}
                          </p>
                        </div>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          className="flex shrink-0 flex-col items-center gap-3.5 pb-1"
                        >
                          <motion.button
                            type="button"
                            onClick={() => toggleLike(item)}
                            whileTap={{ scale: 1.3 }}
                            aria-label={isLiked ? "Unlike reel" : "Like reel"}
                            className="flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                          >
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                                isLiked
                                  ? "border-[#FF4D6D]/80 bg-[#FF4D6D]/20 text-[#FF4D6D]"
                                  : "border-white/25 bg-[#080D20]/60 text-white hover:border-[#FFE3A1]"
                              }`}
                            >
                              <Heart
                                className={`h-5 w-5 ${
                                  isLiked ? "fill-[#FF4D6D] text-[#FF4D6D]" : ""
                                }`}
                              />
                            </div>
                            <span className="text-[11px] font-semibold text-white">
                              {displayLikes}
                            </span>
                          </motion.button>

                          {(item.videoSrc || item.imageSrc) && (
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playChime();
                                const targetSrc =
                                  item.mediaType === "image" && item.imageSrc
                                    ? item.imageSrc
                                    : item.videoSrc;
                                void downloadMediaFile(targetSrc, item.title);
                              }}
                              aria-label={`Download ${item.title}`}
                              title="Download to device"
                              className="flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                            >
                              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#080D20]/60 text-white backdrop-blur-sm transition-colors hover:border-[#FFE3A1] hover:text-[#FFE3A1]">
                                <Download className="h-4 w-4" />
                              </div>
                              <span className="text-[10px] text-white/85">
                                Download
                              </span>
                            </button>
                          )}

                          {item.videoSrc && (
                            <button
                              type="button"
                              onClick={() => handleSingleTapPlayPause(item)}
                              aria-label={isPaused ? "Play reel" : "Pause reel"}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#080D20]/60 text-white hover:border-[#FFE3A1] cursor-pointer"
                            >
                              {isPaused ? (
                                <Play className="h-4 w-4 fill-current" />
                              ) : (
                                <Pause className="h-4 w-4" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Instagram-Style Thin Interactive Video Scrub Bar */}
                      {item.videoSrc &&
                        item.mediaType !== "image" &&
                        (() => {
                          const prog = progressMap[item.id] ?? {
                            current: 0,
                            duration: 0,
                          };
                          const pct =
                            prog.duration > 0
                              ? Math.min(
                                  100,
                                  Math.max(0, (prog.current / prog.duration) * 100)
                                )
                              : 0;
                          const isScrubbing = scrubbingId === item.id;

                          return (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              onDoubleClick={(e) => e.stopPropagation()}
                              onPointerDown={(e) => {
                                e.stopPropagation();
                                e.currentTarget.setPointerCapture(e.pointerId);
                                setScrubbingId(item.id);
                                seekVideoFromPointer(e, item.id);
                              }}
                              onPointerMove={(e) => {
                                if (scrubbingId !== item.id) return;
                                seekVideoFromPointer(e, item.id);
                              }}
                              onPointerUp={(e) => {
                                if (scrubbingId !== item.id) return;
                                seekVideoFromPointer(e, item.id);
                                setScrubbingId(null);
                                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                                  e.currentTarget.releasePointerCapture(e.pointerId);
                                }
                              }}
                              role="slider"
                              aria-label="Seek video position"
                              aria-valuemin={0}
                              aria-valuemax={Math.round(prog.duration)}
                              aria-valuenow={Math.round(prog.current)}
                              tabIndex={0}
                              className="group/scrub absolute inset-x-0 bottom-0 z-30 flex h-6 cursor-pointer items-end px-2.5 pb-1.5"
                            >
                              {/* Floating timestamp on hover or drag */}
                              <span
                                className={`pointer-events-none absolute -top-5 left-3 rounded-full bg-[#080D20]/85 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#FFE3A1] transition-opacity ${
                                  isScrubbing
                                    ? "opacity-100"
                                    : "opacity-0 group-hover/scrub:opacity-100"
                                }`}
                              >
                                {formatTime(prog.current)} / {formatTime(prog.duration)}
                              </span>

                              {/* Thin track & glowing progress fill */}
                              <div
                                className={`relative w-full overflow-visible rounded-full bg-white/25 transition-all duration-150 ${
                                  isScrubbing
                                    ? "h-1.5"
                                    : "h-[3px] group-hover/scrub:h-1.5"
                                }`}
                              >
                                <div
                                  style={{ width: `${pct}%` }}
                                  className="relative h-full rounded-full bg-gradient-to-r from-[#D5B16D] to-[#FFE3A1] shadow-[0_0_8px_rgba(255,227,161,0.75)]"
                                >
                                  <span
                                    className={`absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#FFE3A1] shadow-[0_0_10px_#FFE3A1] transition-transform ${
                                      isScrubbing
                                        ? "scale-100"
                                        : "scale-0 group-hover/scrub:scale-100"
                                    }`}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Side Up/Down Reel Scroll Buttons */}
          {!isFullscreen && visibleItems.length > 1 && (
            <div className="hidden sm:flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToReel(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous reel"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#0B132B]/85 text-[#FFE3A1] transition-all hover:border-[#FFE3A1] hover:bg-[#531C32] disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                <ChevronUp className="h-5 w-5" />
              </button>

              <div
                ref={dotListRef}
                className="no-scrollbar relative flex max-h-[60px] flex-col items-center gap-2 overflow-y-auto px-1.5 py-1.5"
              >
                {visibleItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToReel(idx)}
                    aria-label={`Jump to reel ${idx + 1}`}
                    className={`w-2 shrink-0 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "h-5 bg-[#FFE3A1] shadow-[0_0_10px_#FFE3A1]"
                        : "h-2 bg-[#D5B16D]/35 hover:bg-[#D5B16D]/70"
                    }`}
                  />
                ))}
              </div>

              <span className="font-display text-[10px] tracking-wider text-[#B8DFFF]/80">
                {activeIndex + 1}/{visibleItems.length}
              </span>

              <button
                type="button"
                onClick={() => scrollToReel(activeIndex + 1)}
                disabled={activeIndex === visibleItems.length - 1}
                aria-label="Next reel"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5B16D]/55 bg-[#0B132B]/85 text-[#FFE3A1] transition-all hover:border-[#FFE3A1] hover:bg-[#531C32] disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Up/Down Reel Controls */}
        {!isFullscreen && visibleItems.length > 1 && (
          <div className="mt-5 flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => scrollToReel(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-1 rounded-full border border-[#D5B16D]/50 bg-[#0B132B]/85 px-4 py-2 text-xs text-[#FFE3A1] disabled:opacity-35"
            >
              <ChevronUp className="h-4 w-4" />
              Prev Clip
            </button>
            <button
              type="button"
              onClick={() => scrollToReel(activeIndex + 1)}
              disabled={activeIndex === visibleItems.length - 1}
              className="inline-flex items-center gap-1 rounded-full border border-[#D5B16D]/50 bg-[#0B132B]/85 px-4 py-2 text-xs text-[#FFE3A1] disabled:opacity-35"
            >
              Next Clip
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
