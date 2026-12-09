"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Compass, Sparkles } from "lucide-react";
import { MagicCanvas } from "@/components/magic/MagicCanvas";
import { AudioControl } from "@/components/magic/AudioControl";
import { Scene1AcceptanceLetter } from "@/components/scenes/Scene1AcceptanceLetter";
import { Scene2Corridor } from "@/components/scenes/Scene2Corridor";
import { Scene3GreatHall } from "@/components/scenes/Scene3GreatHall";
import { SceneHogwartsExpress } from "@/components/scenes/SceneHogwartsExpress";
import { Scene4MemoryArchive } from "@/components/scenes/Scene4MemoryArchive";
import { SceneReels } from "@/components/scenes/SceneReels";
import { Scene5PersonalityBook } from "@/components/scenes/Scene5PersonalityBook";
import { SceneWizardingFriends } from "@/components/scenes/SceneWizardingFriends";
import { Scene6Wishes } from "@/components/scenes/Scene6Wishes";
import { Scene7MagicalSecret } from "@/components/scenes/Scene7MagicalSecret";
import { Scene8FinalGoodbye } from "@/components/scenes/Scene8FinalGoodbye";
import { soundEngine } from "@/lib/soundEngine";

type ActStage = "letter" | "corridor" | "world";

interface ChapterNavItem {
  id: string;
  stage: ActStage;
  label: string;
}

const ALL_CHAPTERS: ChapterNavItem[] = [
  { id: "letter", stage: "letter", label: "Acceptance Letter" },
  { id: "corridor", stage: "corridor", label: "Hogwarts Corridor" },
  { id: "great-hall", stage: "world", label: "Great Hall" },
  { id: "hogwarts-express", stage: "world", label: "Platform 9¾" },
  { id: "memory-archive", stage: "world", label: "Memories" },
  { id: "video-reels", stage: "world", label: "Video Reels" },
  { id: "personality-book", stage: "world", label: "Personality" },
  { id: "wizarding-friends", stage: "world", label: "Hogwarts Friends" },
  { id: "wishes", stage: "world", label: "Wishes" },
  { id: "magical-secret", stage: "world", label: "Secret" },
  { id: "final-goodbye", stage: "world", label: "Finale" },
];

export function ExperienceOrchestrator() {
  const [stage, setStage] = useState<ActStage>("letter");
  const [activeChapterId, setActiveChapterId] = useState<string>("letter");
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [replayEpoch, setReplayEpoch] = useState(0);
  const [isChaptersOpen, setIsChaptersOpen] = useState(false);

  const chapterMenuRef = useRef<HTMLDivElement | null>(null);
  const programmaticScrollUntilRef = useRef<number>(0);

  const scrollToSectionSmooth = useCallback((targetId: string) => {
    const startMs = performance.now();
    programmaticScrollUntilRef.current = startMs + 950;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });
        window.setTimeout(() => {
          const settledEl = document.getElementById(targetId);
          if (settledEl) {
            const delta = settledEl.getBoundingClientRect().top;
            if (Math.abs(delta) > 24) {
              window.scrollTo({
                top: window.scrollY + delta,
                behavior: "smooth",
              });
            }
          }
        }, 420);
        return;
      }

      if (performance.now() - startMs < 1200) {
        window.requestAnimationFrame(tryScroll);
      }
    };

    window.requestAnimationFrame(tryScroll);
  }, []);

  // Close chapters dropdown on outside click or Escape
  useEffect(() => {
    if (!isChaptersOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        chapterMenuRef.current &&
        !chapterMenuRef.current.contains(e.target as Node)
      ) {
        setIsChaptersOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsChaptersOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isChaptersOpen]);

  // Track which chapter section is currently in view when inside "world"
  useEffect(() => {
    if (stage !== "world") return;

    const worldIds = ALL_CHAPTERS.filter((c) => c.stage === "world").map(
      (c) => c.id
    );
    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < programmaticScrollUntilRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.55] }
    );

    worldIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [stage, replayEpoch]);

  // Perform pending scroll immediately once "world" mounts
  useEffect(() => {
    if (stage !== "world" || !pendingScrollId) return;
    const targetId = pendingScrollId;
    const frame = window.requestAnimationFrame(() => {
      setPendingScrollId(null);
      scrollToSectionSmooth(targetId);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [stage, pendingScrollId, scrollToSectionSmooth]);

  const handleToggleAudio = () => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playChime();
    }
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setReplayEpoch((prev) => prev + 1);
    setStage("letter");
    setActiveChapterId("letter");
    setIsChaptersOpen(false);
  };

  const navigateToChapter = (chap: ChapterNavItem) => {
    soundEngine.playSparkle();
    setActiveChapterId(chap.id);
    setIsChaptersOpen(false);

    if (chap.stage !== "world") {
      setPendingScrollId(null);
      setStage(chap.stage);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (stage !== "world") {
      setPendingScrollId(chap.id);
      setStage("world");
      return;
    }

    scrollToSectionSmooth(chap.id);
  };

  const activeChapterLabel =
    ALL_CHAPTERS.find((c) => c.id === activeChapterId)?.label ?? "Chapters";

  return (
    <main className="relative min-h-screen w-full bg-[#080D20] text-[#F6EEDC]">
      {/* Persistent Magical Particle & Wand Trail Canvas */}
      <MagicCanvas
        mode={stage === "world" ? "aurora-snow" : "stars"}
        enableWandTrail
      />

      {/* Top-Left Quick Chapter Jump Menu */}
      <div ref={chapterMenuRef} className="fixed left-3 sm:left-4 top-4 z-50">
        <button
          type="button"
          onClick={() => {
            soundEngine.playPageTurn();
            setIsChaptersOpen((o) => !o);
          }}
          aria-expanded={isChaptersOpen}
          aria-label="Open chapter quick-jump menu"
          className="flex items-center gap-2 rounded-full border border-[#D5B16D]/55 bg-[#080D20]/80 px-3.5 py-2 text-[#FFE3A1] shadow-[0_8px_30px_rgba(4,8,22,0.7)] backdrop-blur-md transition-all duration-200 hover:border-[#FFE3A1] hover:bg-[#531C32]/90 cursor-pointer"
        >
          <Compass className="h-3.5 w-3.5 text-[#FFE3A1]" />
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.14em]">
            {activeChapterLabel}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              isChaptersOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isChaptersOpen && (
          <div className="mt-2 w-52 overflow-hidden rounded-2xl border border-[#D5B16D]/45 bg-[#080D20]/95 p-1.5 shadow-[0_18px_45px_rgba(3,6,18,0.85)] backdrop-blur-xl">
            {ALL_CHAPTERS.map((chap) => {
              const isActive = activeChapterId === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => navigateToChapter(chap)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-display text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#531C32] text-[#FFE3A1]"
                      : "text-[#E7ECF8]/85 hover:bg-[#142047] hover:text-[#FFE3A1]"
                  }`}
                >
                  <span>{chap.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFE3A1] shadow-[0_0_8px_#FFE3A1]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Top-Right Controls: Special Access (for Akkuu) + Sound */}
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2.5">
        <Link
          href="/special-access"
          className="group flex items-center gap-2 rounded-full border border-[#D5B16D]/55 bg-[#080D20]/80 px-3.5 py-1.5 shadow-[0_8px_30px_rgba(4,8,22,0.7)] backdrop-blur-md transition-all duration-300 hover:border-[#FFE3A1] hover:bg-[#531C32]/90 hover:shadow-[0_0_24px_rgba(213,177,109,0.35)]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FFE3A1] transition-transform group-hover:rotate-12" />
          <div className="flex flex-col leading-tight text-left">
            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFE3A1]">
              Special Access
            </span>
            <span className="font-story text-[11px] italic text-[#B8DFFF]/90">
              for Akkuu
            </span>
          </div>
        </Link>

        <AudioControl
          isMuted={isMuted}
          onToggle={handleToggleAudio}
          className=""
        />
      </div>

      {/* Persistent Constellation Chapter Navigator visible on EVERY page */}
      <nav
        aria-label="Story chapters"
        className="fixed left-2 sm:left-4 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-0.5 rounded-full border border-[#D5B16D]/30 bg-[#080D20]/75 px-1.5 py-2.5 backdrop-blur-md"
      >
        {ALL_CHAPTERS.map((chap) => {
          const isActive = activeChapterId === chap.id;
          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => navigateToChapter(chap)}
              title={chap.label}
              aria-label={`Go to ${chap.label}`}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full cursor-pointer focus:outline-none"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all duration-200 ${
                  isActive
                    ? "scale-125 border-[#FFE3A1] bg-[#FFE3A1] shadow-[0_0_12px_#FFE3A1]"
                    : "border-[#D5B16D]/70 bg-[#101B38] group-hover:scale-125 group-hover:bg-[#FFE3A1] group-hover:shadow-[0_0_10px_#FFE3A1]"
                }`}
              />
              <span className="pointer-events-none absolute left-8 whitespace-nowrap rounded-md border border-[#D5B16D]/35 bg-[#080D20]/95 px-2.5 py-1 font-display text-[10px] tracking-[0.16em] uppercase text-[#FFE3A1] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                {chap.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Instant Scene Flow (no blocking exit wait) */}
      {stage === "letter" && (
        <motion.div
          key={`letter-${replayEpoch}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <Scene1AcceptanceLetter
            onContinue={() => {
              setStage("corridor");
              setActiveChapterId("corridor");
            }}
          />
        </motion.div>
      )}

      {stage === "corridor" && (
        <motion.div
          key={`corridor-${replayEpoch}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <Scene2Corridor
            onEnterWorld={() => {
              setStage("world");
              setActiveChapterId("great-hall");
              window.scrollTo({ top: 0 });
            }}
          />
        </motion.div>
      )}

      {stage === "world" && (
        <motion.div
          key={`world-${replayEpoch}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex w-full flex-col"
        >
          <Scene3GreatHall />
          <SceneHogwartsExpress />
          <Scene4MemoryArchive />
          <SceneReels />
          <Scene5PersonalityBook />
          <SceneWizardingFriends />
          <Scene6Wishes />
          <Scene7MagicalSecret />
          <Scene8FinalGoodbye onReplay={handleReplay} />
        </motion.div>
      )}
    </main>
  );
}
