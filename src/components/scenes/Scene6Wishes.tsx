"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Feather, Sparkles, Shuffle, ChevronRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { OrnamentalFrame } from "@/components/magic/OrnamentalFrame";
import { soundEngine } from "@/lib/soundEngine";

export function Scene6Wishes() {
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [jarBurstKey, setJarBurstKey] = useState(0);
  const [openedIndices, setOpenedIndices] = useState<number[]>([]);
  const { wishes } = birthdayConfig;
  const totalWishes = wishes.letters.length;

  const activeLetter =
    pickedIndex !== null ? wishes.letters[pickedIndex] ?? null : null;

  const pickWish = (index: number) => {
    soundEngine.playSparkle();
    soundEngine.playPageTurn();
    setPickedIndex(index);
    setJarBurstKey((prev) => prev + 1);
    setOpenedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const handlePickNext = () => {
    if (pickedIndex === null) {
      pickWish(0);
    } else {
      pickWish((pickedIndex + 1) % totalWishes);
    }
  };

  const handlePickRandom = () => {
    if (totalWishes <= 1) {
      pickWish(0);
      return;
    }
    const candidates = wishes.letters
      .map((_, i) => i)
      .filter((i) => i !== pickedIndex);
    const chosen =
      candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
    pickWish(chosen);
  };

  return (
    <section
      id="wishes"
      className="relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#1B1633_0%,#0C142B_55%,#080D20_100%)] px-4 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {wishes.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-3 text-3xl font-semibold tracking-wide sm:text-5xl">
            {wishes.title}
          </h2>
          <p className="font-story mt-3 text-lg italic leading-relaxed text-[#E7ECF8]/85 sm:text-xl">
            Tap the enchanted wish jar to pull out a scroll and read it ✨
          </p>
        </motion.div>

        {/* Interactive Wish Jar + Unfurled Wish Card Stage */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Enchanted Glass Jar of Wishes */}
          <div className="flex flex-col items-center lg:col-span-5">
            <motion.button
              type="button"
              onClick={handlePickNext}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Pick a wish scroll from the magical jar"
              className="group relative cursor-pointer focus:outline-none"
            >
              {/* Ambient Glow behind Jar */}
              <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,227,161,0.28)_0%,rgba(184,223,255,0.12)_50%,transparent_75%)] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Sparkle Burst on Pick */}
              <AnimatePresence>
                {jarBurstKey > 0 && (
                  <motion.div
                    key={jarBurstKey}
                    initial={{ opacity: 0.95, y: 10, scale: 0.6 }}
                    animate={{ opacity: 0, y: -55, scale: 1.4 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="pointer-events-none absolute -top-4 left-1/2 z-30 -translate-x-1/2 text-[#FFE3A1]"
                  >
                    <Sparkles className="h-10 w-10 drop-shadow-[0_0_12px_#FFE3A1]" />
                  </motion.div>
                )}
              </AnimatePresence>

              <svg
                width="240"
                height="285"
                viewBox="0 0 240 285"
                fill="none"
                className="relative z-10 drop-shadow-[0_22px_40px_rgba(4,7,18,0.8)]"
              >
                <defs>
                  <linearGradient id="glassBody" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#B8DFFF" stopOpacity="0.24" />
                    <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.1" />
                    <stop offset="78%" stopColor="#1A2C5E" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#B8DFFF" stopOpacity="0.28" />
                  </linearGradient>
                  <radialGradient id="jarWarmth" cx="50%" cy="60%" r="50%">
                    <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Cork Stopper (pops up slightly when a wish is picked) */}
                <motion.g
                  key={`cork-${jarBurstKey}`}
                  animate={
                    jarBurstKey > 0
                      ? { y: [0, -14, 0], rotate: [0, -6, 0] }
                      : { y: 0 }
                  }
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  style={{ transformOrigin: "120px 34px" }}
                >
                  <path
                    d="M90 18 H150 L144 48 H96 Z"
                    fill="#9D6B3B"
                    stroke="#D5B16D"
                    strokeWidth="1.6"
                  />
                  <line x1="100" y1="26" x2="140" y2="26" stroke="#754C26" strokeWidth="1.2" />
                </motion.g>

                {/* Glass Jar Neck & Rim */}
                <rect
                  x="84"
                  y="46"
                  width="72"
                  height="22"
                  rx="6"
                  fill="#B8DFFF"
                  fillOpacity="0.18"
                  stroke="#B8DFFF"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                />

                {/* Burgundy Ribbon & Hanging Wax Tag on Neck */}
                <rect
                  x="83"
                  y="62"
                  width="74"
                  height="11"
                  rx="3"
                  fill="#6E2039"
                  stroke="#D5B16D"
                  strokeWidth="1.2"
                />
                <path d="M120 73 L112 96 H128 Z" fill="#531C32" stroke="#D5B16D" strokeWidth="1" />
                <circle cx="120" cy="88" r="8.5" fill="#8C2643" stroke="#FFE3A1" strokeWidth="1.2" />
                <text
                  x="120"
                  y="91"
                  textAnchor="middle"
                  fill="#FFE3A1"
                  fontSize="7"
                  fontWeight="bold"
                  fontFamily="serif"
                >
                  MM
                </text>

                {/* Main Jar Glass Body */}
                <path
                  d="M86 68 C58 84, 42 106, 42 138 V238 C42 256, 56 268, 76 268 H164 C184 268, 198 256, 198 238 V138 C198 106, 182 84, 154 68 Z"
                  fill="url(#glassBody)"
                  stroke="#B8DFFF"
                  strokeOpacity="0.65"
                  strokeWidth="2.2"
                />
                {/* Warm magic glow inside jar */}
                <ellipse cx="120" cy="188" rx="66" ry="64" fill="url(#jarWarmth)" />

                {/* Rolled Glowing Wish Scrolls Resting Inside the Jar */}
                {[
                  { x: 64, y: 178, rot: -16, idx: 0 },
                  { x: 108, y: 168, rot: 8, idx: 1 },
                  { x: 142, y: 184, rot: 22, idx: 2 },
                  { x: 86, y: 212, rot: -6, idx: 3 },
                ].map((scroll) => {
                  const isCurrent = pickedIndex === scroll.idx;
                  const wasRead = openedIndices.includes(scroll.idx);
                  return (
                    <motion.g
                      key={scroll.idx}
                      transform={`translate(${scroll.x}, ${scroll.y}) rotate(${scroll.rot})`}
                      animate={{
                        y: isCurrent ? -10 : [0, -3, 0],
                        opacity: isCurrent ? 0.35 : 1,
                      }}
                      transition={{
                        duration: 2.8 + scroll.idx * 0.4,
                        repeat: isCurrent ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="24"
                        height="54"
                        rx="6"
                        fill={wasRead ? "#F7E5B8" : "#EAD19B"}
                        stroke={isCurrent ? "#FFE3A1" : "#9E7439"}
                        strokeWidth="1.4"
                      />
                      <rect x="0" y="22" width="24" height="7" fill="#6E2039" />
                      <circle cx="12" cy="25.5" r="3" fill="#FFE3A1" />
                    </motion.g>
                  );
                })}

                {/* Floating Starlight Fireflies inside Jar */}
                <motion.circle
                  cx="76"
                  cy="132"
                  r="3"
                  fill="#FFE3A1"
                  animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
                <motion.circle
                  cx="158"
                  cy="146"
                  r="2.5"
                  fill="#B8DFFF"
                  animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3.1, repeat: Infinity }}
                />
                <motion.circle
                  cx="124"
                  cy="126"
                  r="2.8"
                  fill="#FFE3A1"
                  animate={{ y: [0, -8, 0], opacity: [0.3, 0.95, 0.3] }}
                  transition={{ duration: 2.8, repeat: Infinity }}
                />

                {/* Glass Highlight Streak */}
                <path
                  d="M60 132 C57 160, 57 205, 62 235"
                  stroke="#FFFFFF"
                  strokeOpacity="0.35"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>

            {/* Jar Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handlePickNext}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFE3A1]/75 bg-gradient-to-r from-[#531C32] to-[#6B2340] px-5 py-2.5 font-display text-xs font-semibold tracking-[0.16em] uppercase text-[#FFE3A1] shadow-[0_0_24px_rgba(213,177,109,0.3)] transition-all hover:scale-[1.03] hover:shadow-[0_0_34px_rgba(255,227,161,0.5)] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {pickedIndex === null
                    ? "Pick a Wish"
                    : "Pick Next Wish"}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePickRandom}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B8DFFF]/40 bg-[#0D1631]/85 px-4 py-2.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#B8DFFF] transition-colors hover:border-[#B8DFFF] hover:text-white cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Surprise Me</span>
              </button>
            </div>

            {/* Direct Scroll Selector Pills (1..4) */}
            <div className="mt-4 flex items-center gap-2">
              {wishes.letters.map((letter, idx) => {
                const isSelected = pickedIndex === idx;
                const isRead = openedIndices.includes(idx);
                return (
                  <button
                    key={letter.id}
                    type="button"
                    onClick={() => pickWish(idx)}
                    aria-label={`Pick wish ${idx + 1}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border font-display text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#FFE3A1] bg-[#531C32] text-[#FFE3A1] shadow-[0_0_16px_rgba(255,227,161,0.5)] scale-110"
                        : isRead
                        ? "border-[#D5B16D]/60 bg-[#18264F] text-[#FFE3A1]/90"
                        : "border-[#D5B16D]/35 bg-[#0B132B]/80 text-[#D5B16D] hover:border-[#FFE3A1]"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Picked Unfurled Wish Parchment */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!activeLetter ? (
                <motion.div
                  key="jar-waiting"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={handlePickNext}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handlePickNext();
                    }
                  }}
                  className="cursor-pointer rounded-2xl border border-dashed border-[#D5B16D]/45 bg-[#0B132B]/65 px-7 py-12 text-center backdrop-blur-md transition-all hover:border-[#FFE3A1]/80 hover:bg-[#101B38]/80"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D5B16D]/45 bg-[#531C32]/40 text-[#FFE3A1]">
                    <Feather className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold tracking-wider text-[#FFE3A1]">
                    {totalWishes} Wishes Sealed Inside
                  </h3>
                  <p className="font-story mt-2 text-lg italic text-[#B8DFFF]/85">
                    Click the jar or press &ldquo;Pick a Wish&rdquo; to pull out a card and read it.
                  </p>
                </motion.div>
              ) : (
                <motion.article
                  key={activeLetter.id}
                  initial={{ opacity: 0, x: -35, y: 18, scale: 0.92, rotate: -2 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, x: 25, scale: 0.95 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="parchment-surface relative overflow-hidden rounded-xl border-2 border-[#FFE3A1]/80 px-6 py-7 shadow-[0_0_50px_rgba(255,227,161,0.28)] sm:px-9 sm:py-8"
                >
                  <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#8A5F2A]/35" />

                  {/* Wax Seal + Heading */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D5B16D]/60 bg-[radial-gradient(circle_at_35%_30%,#8D2742_0%,#531C32_70%,#380B19_100%)] font-display text-xs font-bold text-[#FFE3A1] shadow-md">
                        {activeLetter.sealInitials}
                      </div>
                      <div>
                        <span className="font-display block text-[10px] font-bold uppercase tracking-[0.2em] text-[#7D5624]">
                          Wish {(pickedIndex ?? 0) + 1} of {totalWishes}
                        </span>
                        <h3 className="font-display text-sm font-bold tracking-wider text-[#531C32] sm:text-base">
                          {activeLetter.heading}
                        </h3>
                      </div>
                    </div>
                    <Feather className="h-4 w-4 text-[#7D5624]/75" />
                  </div>

                  {/* Letter Body */}
                  <div className="relative z-10 mt-6 font-story text-xl leading-relaxed text-[#2A1C14] sm:text-2xl">
                    <p className="font-semibold italic text-[#531C32]">
                      {activeLetter.salutation}
                    </p>
                    <p className="mt-2">{activeLetter.message}</p>
                  </div>

                  {/* Footer */}
                  <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#8A5F2A]/25 pt-4">
                    <span className="font-story text-lg italic text-[#5E3A24]">
                      — {activeLetter.signOff}
                    </span>

                    <button
                      type="button"
                      onClick={handlePickNext}
                      className="inline-flex items-center gap-1 rounded-full border border-[#8A5F2A]/45 bg-[#531C32] px-4 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFE3A1] transition-colors hover:bg-[#6E2542] cursor-pointer"
                    >
                      <span>Next Wish</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Potter's Little Notes */}
        {wishes.insideJokes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="mx-auto mt-16 max-w-3xl"
          >
            <OrnamentalFrame
              tone="gold"
              className="bg-[radial-gradient(ellipse_at_top,rgba(83,28,50,0.38)_0%,rgba(11,19,43,0.92)_68%)] px-6 py-8 text-center sm:px-10 sm:py-9"
            >
              <div className="inline-flex items-center gap-2.5 text-[#FFE3A1]">
                <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF]" />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.24em]">
                  {wishes.insideJokesTitle}
                </p>
                <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF]" />
              </div>

              <div className="mx-auto mt-3 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#D5B16D]/60 to-transparent" />

              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-5">
                {wishes.insideJokes.map((note, i) => (
                  <li
                    key={i}
                    className="flex flex-col items-center justify-center rounded-xl border border-[#D5B16D]/20 bg-[#080D20]/55 px-4 py-4 font-story text-lg italic leading-snug text-[#F6EEDC]/90"
                  >
                    <span className="font-display mb-1.5 text-[10px] tracking-[0.25em] text-[#D5B16D]">
                      ✦ 0{i + 1} ✦
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </OrnamentalFrame>
          </motion.div>
        )}
      </div>
    </section>
  );
}
