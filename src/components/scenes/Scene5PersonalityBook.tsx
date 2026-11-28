"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Wand2,
  Shuffle,
} from "lucide-react";
import {
  birthdayConfig,
  PersonalityIllustrationKey,
} from "@/config/birthdayConfig";
import { OrnamentalFrame } from "@/components/magic/OrnamentalFrame";
import { soundEngine } from "@/lib/soundEngine";

function CardIllustration({ kind }: { kind: PersonalityIllustrationKey }) {
  switch (kind) {
    case "little-boss":
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <motion.g
            animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "90px 65px" }}
          >
            <line
              x1="46"
              y1="104"
              x2="134"
              y2="34"
              stroke="#D5B16D"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1="134"
              y1="104"
              x2="46"
              y2="34"
              stroke="#9D4866"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M52 74 L64 40 L90 58 L116 40 L128 74 Z"
              fill="#531C32"
              stroke="#FFE3A1"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <rect x="52" y="74" width="76" height="11" rx="3" fill="#D5B16D" />
            <circle cx="64" cy="36" r="4.5" fill="#FFE3A1" />
            <circle cx="90" cy="30" r="5.5" fill="#B8DFFF" />
            <circle cx="116" cy="36" r="4.5" fill="#FFE3A1" />
          </motion.g>
        </svg>
      );

    case "frozen-princess":
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "90px 65px" }}
          >
            <path
              d="M90 16 V114 M41 65 H139 M55 30 L125 100 M125 30 L55 100"
              stroke="#B8DFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M81 27 L90 36 L99 27 M81 103 L90 94 L99 103 M51 56 L60 65 L51 74 M129 56 L120 65 L129 74"
              stroke="#E6F4FF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <polygon
              points="90,50 103,65 90,80 77,65"
              fill="#B8DFFF"
              fillOpacity="0.32"
              stroke="#FFE3A1"
              strokeWidth="1.6"
            />
          </motion.g>
          <motion.circle
            cx="42"
            cy="32"
            r="2.5"
            fill="#B8DFFF"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="140"
            cy="98"
            r="2.5"
            fill="#FFE3A1"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </svg>
      );

    case "master-of-expressions":
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M36 52 Q62 34 84 48"
              stroke="#D5B16D"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <motion.path
              animate={{ d: ["M96 48 Q118 32 144 45", "M96 44 Q118 26 144 39", "M96 48 Q118 32 144 45"] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              stroke="#D5B16D"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>
          <motion.g
            animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              times: [0, 0.45, 0.5, 0.55, 1],
            }}
            style={{ transformOrigin: "90px 70px" }}
          >
            <ellipse
              cx="64"
              cy="70"
              rx="14"
              ry="10"
              fill="#101B38"
              stroke="#FFE3A1"
              strokeWidth="2"
            />
            <circle cx="67" cy="70" r="5.5" fill="#FFE3A1" />
            <circle cx="69" cy="68" r="2" fill="#FFFFFF" />

            <ellipse
              cx="116"
              cy="70"
              rx="14"
              ry="10"
              fill="#101B38"
              stroke="#FFE3A1"
              strokeWidth="2"
            />
            <circle cx="119" cy="70" r="5.5" fill="#FFE3A1" />
            <circle cx="121" cy="68" r="2" fill="#FFFFFF" />
          </motion.g>
          <path
            d="M90 92 L93 99 L100 102 L93 105 L90 112 L87 105 L80 102 L87 99 Z"
            fill="#B8DFFF"
          />
        </svg>
      );

    case "quiet-enchantress":
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <path
            d="M36 92 Q64 80 90 92 Q116 80 144 92 V46 Q116 36 90 48 Q64 36 36 46 Z"
            fill="#17244A"
            stroke="#D5B16D"
            strokeWidth="2.2"
          />
          <line x1="90" y1="48" x2="90" y2="92" stroke="#D5B16D" strokeWidth="1.6" />
          <path
            d="M46 58 Q65 53 81 60 M46 70 Q65 65 81 72 M99 60 Q115 53 134 58 M99 72 Q115 65 134 70"
            stroke="#FFE3A1"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <motion.path
            animate={{ y: [0, -5, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            d="M96 16 C83 17, 77 31, 86 39 C93 45, 104 42, 107 35 C99 38, 91 32, 91 24 C91 20, 93 17, 96 16 Z"
            fill="#FFE3A1"
          />
        </svg>
      );

    case "smile-spells":
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <motion.path
            animate={{ pathLength: [0.55, 1, 0.55], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            d="M28 78 C58 32, 122 32, 152 78"
            stroke="#FFE3A1"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M54 68 Q90 102 126 68"
            stroke="#D5B16D"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <motion.polygon
            animate={{ scale: [0.9, 1.12, 0.9], rotate: [0, 8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "90px 44px" }}
            points="90,22 95,37 110,37 98,46 102,61 90,52 78,61 82,46 70,37 85,37"
            fill="#FFE3A1"
            fillOpacity="0.9"
          />
        </svg>
      );

    case "cute-stickers":
    default:
      return (
        <svg viewBox="0 0 180 130" className="h-32 w-44 sm:h-36 sm:w-48" fill="none">
          <motion.g
            animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "65px 56px" }}
          >
            <path
              d="M52 54 C52 46, 63 45, 65 52 C67 45, 78 46, 78 54 C78 64, 65 71, 65 71 C65 71, 52 64, 52 54 Z"
              fill="#9E3B5D"
              stroke="#FFE3A1"
              strokeWidth="1.8"
            />
          </motion.g>
          <motion.g
            animate={{ y: [0, 6, 0], rotate: [4, -4, 4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "116px 52px" }}
          >
            <polygon
              points="116,32 122,45 136,47 126,57 128,71 116,64 104,71 106,57 96,47 110,45"
              fill="#FFE3A1"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
          </motion.g>
          <motion.g
            animate={{ y: [0, -4, 0], scale: [0.96, 1.06, 0.96] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "90px 92px" }}
          >
            <circle
              cx="90"
              cy="92"
              r="14"
              fill="#19335A"
              stroke="#B8DFFF"
              strokeWidth="1.8"
            />
            <path
              d="M90 83 V101 M81 92 H99 M84 86 L96 98 M96 86 L84 98"
              stroke="#B8DFFF"
              strokeWidth="1.5"
            />
          </motion.g>
        </svg>
      );
  }
}

export function Scene5PersonalityBook() {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [secretStamped, setSecretStamped] = useState(false);

  const { personalityBook } = birthdayConfig;
  const cards = personalityBook.cards;
  const currentCard = cards[pageIdx] ?? cards[0];

  const goToPage = (nextIndex: number) => {
    soundEngine.playPageTurn();
    setDirection(nextIndex >= pageIdx ? 1 : -1);
    setSecretStamped(false);
    setPageIdx((nextIndex + cards.length) % cards.length);
  };

  const handleRandomPage = () => {
    soundEngine.playSparkle();
    const otherIndices = cards
      .map((_, i) => i)
      .filter((i) => i !== pageIdx);
    const pick =
      otherIndices[Math.floor(Math.random() * otherIndices.length)] ?? 0;
    goToPage(pick);
  };

  const handleToggleStamp = () => {
    soundEngine.playChime();
    setSecretStamped((prev) => !prev);
  };

  return (
    <section
      id="personality-book"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#080D20_0%,#111B3A_48%,#0B1228_100%)] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {personalityBook.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-2 text-2xl font-semibold tracking-wide sm:text-4xl">
            {personalityBook.title}
          </h2>
          <p className="font-story mt-2 text-lg italic text-[#E7ECF8]/85 sm:text-xl">
            {personalityBook.subtitle}
          </p>
        </motion.div>

        {/* Interactive Chapter Tabs / Bookmarks */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {cards.map((card, i) => {
            const active = i === pageIdx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => goToPage(i)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-display text-[10px] tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer sm:text-[11px] ${
                  active
                    ? "border-[#FFE3A1] bg-[#531C32] text-[#FFE3A1] shadow-[0_0_20px_rgba(255,227,161,0.3)] scale-105"
                    : "border-[#D5B16D]/30 bg-[#0B132B]/75 text-[#B8DFFF]/80 hover:border-[#D5B16D]/70 hover:text-[#FFE3A1]"
                }`}
              >
                <span>{card.arcanaLabel}</span>
                <span className="hidden md:inline text-[#D5B16D]/80">·</span>
                <span className="hidden md:inline">
                  {card.title.replace(/^THE /, "")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Open Hogwarts Magic Book */}
        <div className="mt-6">
          <OrnamentalFrame
            tone={currentCard.accentTone}
            className="overflow-hidden p-5 sm:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentCard.id}
                initial={{
                  opacity: 0,
                  rotateY: direction > 0 ? 18 : -18,
                  x: direction * 28,
                }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{
                  opacity: 0,
                  rotateY: direction > 0 ? -18 : 18,
                  x: direction * -28,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-8"
              >
                {/* Left Book Page: Animated Magical Illustration + Fun Stat */}
                <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#D5B16D]/25 bg-[radial-gradient(circle_at_center,rgba(255,227,161,0.12)_0%,rgba(8,13,32,0.72)_76%)] px-6 py-7">
                  <span className="font-display text-[10px] uppercase tracking-[0.24em] text-[#B8DFFF]/80">
                    {currentCard.arcanaLabel} of 0{cards.length}
                  </span>

                  <div className="my-3">
                    <CardIllustration kind={currentCard.illustration} />
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE3A1]/40 bg-[#101B38]/85 px-4 py-1 text-xs font-medium tracking-wider text-[#FFE3A1]">
                    <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF]" />
                    <span>{currentCard.funStat}</span>
                  </div>
                </div>

                {/* Right Book Page: Simple Crisp Story + Interactive Secret Stamp */}
                <div className="flex flex-col justify-between text-center md:text-left">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-wider text-[#FFE3A1] sm:text-3xl">
                      {currentCard.title}
                    </h3>
                    <p className="font-story mt-1 text-lg italic text-[#B8DFFF] sm:text-xl">
                      {currentCard.subtitle}
                    </p>

                    <div className="mx-auto my-4 h-[1px] w-20 bg-[#D5B16D]/45 md:mx-0" />

                    <p className="text-base leading-relaxed text-[#F4EFE4]/90 sm:text-lg">
                      {currentCard.description}
                    </p>
                  </div>

                  {/* Interactive Secret Reveal Stamp */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleToggleStamp}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D5B16D]/60 bg-[#531C32]/75 px-5 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-[#FFE3A1] transition-all hover:border-[#FFE3A1] hover:bg-[#531C32] cursor-pointer"
                    >
                      <Wand2 className="h-3.5 w-3.5 text-[#B8DFFF]" />
                      <span>
                        {secretStamped
                          ? "Hide Little Secret"
                          : "Tap For Secret Note"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {secretStamped && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.96 }}
                          transition={{ duration: 0.25 }}
                          className="mt-3 rounded-xl border border-[#FFE3A1]/45 bg-[#080D20]/80 px-4 py-3 font-story text-lg italic text-[#FFE3A1] shadow-[0_0_24px_rgba(255,227,161,0.18)]"
                        >
                          ✨ {currentCard.secretNote}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Book Footer Page Turn Controls */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5B16D]/20 pt-5">
              <button
                type="button"
                onClick={() => goToPage(pageIdx - 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/45 bg-[#080D20]/70 px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#FFE3A1] transition-colors hover:border-[#FFE3A1] hover:bg-[#192852] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev Page</span>
              </button>

              <button
                type="button"
                onClick={handleRandomPage}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B8DFFF]/35 bg-[#101B38]/75 px-4 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-[#B8DFFF] transition-colors hover:border-[#B8DFFF] hover:text-white cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Surprise Page</span>
              </button>

              <button
                type="button"
                onClick={() => goToPage(pageIdx + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B16D]/45 bg-[#080D20]/70 px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#FFE3A1] transition-colors hover:border-[#FFE3A1] hover:bg-[#192852] cursor-pointer"
              >
                <span>Next Page</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </OrnamentalFrame>
        </div>
      </div>
    </section>
  );
}
