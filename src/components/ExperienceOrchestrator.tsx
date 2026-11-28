"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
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

  // Track which chapter section is currently in view when inside "world"
  useEffect(() => {
    if (stage !== "world") return;

    const worldIds = ALL_CHAPTERS.filter((c) => c.stage === "world").map(
      (c) => c.id
    );
    const observer = new IntersectionObserver(
      (entries) => {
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

  // Perform pending scroll after transitioning into "world"
  useEffect(() => {
    if (stage !== "world" || !pendingScrollId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingScrollId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setPendingScrollId(null);
    }, 160);
    return () => window.clearTimeout(timer);
  }, [stage, pendingScrollId]);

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
  };

  const navigateToChapter = (chap: ChapterNavItem) => {
    soundEngine.playSparkle();
    setActiveChapterId(chap.id);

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

    const el = document.getElementById(chap.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#080D20] text-[#F6EEDC]">
      {/* Persistent Magical Particle & Wand Trail Canvas */}
      <MagicCanvas
        mode={stage === "world" ? "aurora-snow" : "stars"}
        enableWandTrail
      />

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
        className="fixed left-2.5 sm:left-4 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-2.5 rounded-full border border-[#D5B16D]/30 bg-[#080D20]/75 px-2 py-3.5 backdrop-blur-md"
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
              className="group relative flex items-center cursor-pointer focus:outline-none"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-125 border-[#FFE3A1] bg-[#FFE3A1] shadow-[0_0_12px_#FFE3A1]"
                    : "border-[#D5B16D]/70 bg-[#101B38] group-hover:scale-125 group-hover:bg-[#FFE3A1] group-hover:shadow-[0_0_10px_#FFE3A1]"
                }`}
              />
              <span className="pointer-events-none absolute left-6 whitespace-nowrap rounded-md border border-[#D5B16D]/35 bg-[#080D20]/95 px-2.5 py-1 font-display text-[10px] tracking-[0.16em] uppercase text-[#FFE3A1] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {chap.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Cinematic Three-Act Scene Flow */}
      <AnimatePresence mode="wait">
        {stage === "letter" && (
          <motion.div
            key={`letter-${replayEpoch}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.7 }}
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
            exit={{ opacity: 0, filter: "brightness(1.3)" }}
            transition={{ duration: 0.75 }}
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
            transition={{ duration: 0.9 }}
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
      </AnimatePresence>
    </main>
  );
}
