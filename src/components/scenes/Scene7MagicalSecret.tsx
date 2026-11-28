"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, Sparkles, LockOpen } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";

export function Scene7MagicalSecret() {
  const [stage, setStage] = useState<"locked" | "unlocking" | "unlocked">(
    "locked"
  );
  const { secretChest } = birthdayConfig;

  const handleUnlockChest = () => {
    if (stage !== "locked") return;
    setStage("unlocking");
    soundEngine.playSparkle();

    setTimeout(() => {
      soundEngine.playUnlock();
    }, 650);

    setTimeout(() => {
      setStage("unlocked");
    }, 1450);
  };

  return (
    <section
      id="magical-secret"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#1F1430_0%,#0B132B_55%,#080D20_100%)] px-4 py-24 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {secretChest.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-3 text-3xl font-semibold tracking-wide sm:text-5xl">
            {secretChest.teaserLine}
          </h2>
        </motion.div>

        {/* Interactive Enchanted Chest Stage */}
        <div className="relative mt-12 flex flex-col items-center">
          {/* Glowing Golden Rune Circle behind chest */}
          <motion.div
            aria-hidden="true"
            animate={
              stage === "locked"
                ? { rotate: 360, opacity: 0.35 }
                : { rotate: 360, opacity: 0.85, scale: 1.12 }
            }
            transition={{
              rotate: { duration: 36, repeat: Infinity, ease: "linear" },
              opacity: { duration: 0.6 },
              scale: { duration: 0.8 },
            }}
            className="pointer-events-none absolute -top-8 flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80"
          >
            <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
              <circle
                cx="120"
                cy="120"
                r="108"
                stroke="#D5B16D"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle
                cx="120"
                cy="120"
                r="86"
                stroke="#FFE3A1"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              {/* Runic ticks */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="120"
                  y1="14"
                  x2="120"
                  y2="24"
                  stroke="#FFE3A1"
                  strokeWidth="2"
                  transform={`rotate(${deg} 120 120)`}
                />
              ))}
            </svg>
          </motion.div>

          {/* Animated Winged Magical Key appearing during unlock */}
          <AnimatePresence>
            {stage === "unlocking" && (
              <motion.div
                initial={{ opacity: 0, y: -90, x: 75, scale: 0.7, rotate: -25 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [-90, -15, 28, 32],
                  x: [75, 16, 0, 0],
                  scale: [0.7, 1.1, 1, 0.7],
                  rotate: [-25, -8, 0, 90],
                }}
                transition={{ duration: 1.35, ease: "easeInOut" }}
                className="pointer-events-none absolute top-4 z-30 flex items-center gap-1 text-[#FFE3A1] drop-shadow-[0_0_18px_rgba(255,227,161,0.9)]"
              >
                <KeyRound className="h-12 w-12" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Escaping Golden Particle Burst on Unlock */}
          <AnimatePresence>
            {stage !== "locked" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0.35], scale: [0.5, 1.4, 1.8] }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                aria-hidden="true"
                className="pointer-events-none absolute top-10 z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,227,161,0.65)_0%,rgba(213,177,109,0.2)_45%,transparent_72%)] blur-2xl"
              />
            )}
          </AnimatePresence>

          {/* Clickable Treasure Chest SVG */}
          <motion.button
            type="button"
            onClick={handleUnlockChest}
            disabled={stage !== "locked"}
            whileHover={stage === "locked" ? { scale: 1.04, y: -4 } : undefined}
            whileTap={stage === "locked" ? { scale: 0.98 } : undefined}
            aria-label={
              stage === "locked"
                ? "Unlock the magical chest"
                : "Magical chest unlocked"
            }
            className={`relative z-20 focus:outline-none ${
              stage === "locked" ? "cursor-pointer" : "cursor-default"
            }`}
          >
            <svg
              width="250"
              height="205"
              viewBox="0 0 260 215"
              fill="none"
              className="drop-shadow-[0_22px_45px_rgba(3,5,14,0.85)]"
            >
              {/* Chest Base */}
              <rect
                x="35"
                y="95"
                width="190"
                height="96"
                rx="10"
                fill="#351916"
                stroke="#D5B16D"
                strokeWidth="3"
              />
              {/* Gold vertical straps */}
              <rect x="64" y="95" width="14" height="96" fill="#C49B53" />
              <rect x="182" y="95" width="14" height="96" fill="#C49B53" />
              {/* Glowing runes on front */}
              <path
                d="M96 142 L104 128 L112 142 M148 142 L156 128 L164 142"
                stroke={stage === "locked" ? "#D5B16D" : "#FFE3A1"}
                strokeWidth="2"
                strokeOpacity={stage === "locked" ? 0.55 : 1}
              />

              {/* Chest Lid (rotates/lifts open on unlock) */}
              <motion.g
                animate={
                  stage === "unlocked"
                    ? { y: -26, rotate: -14 }
                    : stage === "unlocking"
                    ? { y: -4 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.75, ease: "easeOut" }}
                style={{ transformOrigin: "35px 95px" }}
              >
                <path
                  d="M32 95 C32 45, 228 45, 228 95 Z"
                  fill="#4A211C"
                  stroke="#D5B16D"
                  strokeWidth="3"
                />
                <path
                  d="M71 53 V95 M189 53 V95"
                  stroke="#D5B16D"
                  strokeWidth="12"
                />
              </motion.g>

              {/* Center Lock Escutcheon */}
              <rect
                x="114"
                y="84"
                width="32"
                height="36"
                rx="6"
                fill="#D5B16D"
                stroke="#FFE3A1"
                strokeWidth="1.5"
              />
              <circle cx="130" cy="99" r="5" fill="#1E1012" />
              <rect x="128" y="102" width="4" height="10" fill="#1E1012" />
            </svg>
          </motion.button>

          {stage === "locked" && (
            <motion.button
              type="button"
              onClick={handleUnlockChest}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D5B16D]/60 bg-[#101B38]/85 px-6 py-2.5 font-display text-xs tracking-[0.2em] text-[#FFE3A1] shadow-[0_0_25px_rgba(213,177,109,0.28)] transition-colors hover:bg-[#531C32] cursor-pointer"
            >
              <KeyRound className="h-4 w-4" />
              <span>{secretChest.unlockPrompt}</span>
            </motion.button>
          )}
        </div>

        {/* Revealed Heartfelt Birthday Secret Message */}
        <AnimatePresence>
          {stage === "unlocked" && (
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="mt-10 w-full max-w-2xl"
            >
              <div className="parchment-surface relative overflow-hidden rounded-2xl border-2 border-[#FFE3A1]/80 px-6 py-8 text-center shadow-[0_0_65px_rgba(255,227,161,0.35)] sm:px-10 sm:py-10">
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#8A5F2A]/35" />

                <div className="relative z-10 flex items-center justify-center gap-2 text-[#531C32]">
                  <LockOpen className="h-4 w-4" />
                  <span className="font-display text-xs font-bold uppercase tracking-[0.24em]">
                    {secretChest.revealedHeadline}
                  </span>
                  <Sparkles className="h-4 w-4" />
                </div>

                <div className="relative z-10 mt-6 space-y-4 font-story text-2xl leading-relaxed text-[#291B12] sm:text-[26px]">
                  {secretChest.revealedMessage.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.2 + i * 0.28 }}
                      className={
                        i === secretChest.revealedMessage.length - 1
                          ? "font-display text-xl font-bold tracking-wider text-[#531C32] sm:text-2xl pt-2"
                          : ""
                      }
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <p className="relative z-10 mt-6 font-story text-lg italic text-[#5C3A21]">
                  {secretChest.signature}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
