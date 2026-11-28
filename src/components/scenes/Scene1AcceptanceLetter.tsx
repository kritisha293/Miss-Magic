"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { Sparkles, Feather } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { HogwartsCastleSvg } from "@/components/magic/HogwartsCastleSvg";
import { soundEngine } from "@/lib/soundEngine";

interface Scene1AcceptanceLetterProps {
  onContinue: () => void;
}

export function Scene1AcceptanceLetter({
  onContinue,
}: Scene1AcceptanceLetterProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [showGoldenFlash, setShowGoldenFlash] = useState(false);
  const owlRef = useRef<HTMLDivElement | null>(null);
  const wingLeftRef = useRef<SVGPathElement | null>(null);
  const wingRightRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !owlRef.current) return;

    const ctx = gsap.context(() => {
      // Smooth soaring owl arc across the moonlit sky
      gsap.fromTo(
        owlRef.current,
        { x: "-18vw", y: "12vh", scale: 0.72, opacity: 0 },
        {
          x: "112vw",
          y: "-8vh",
          scale: 1.05,
          opacity: 1,
          duration: 11,
          ease: "sine.inOut",
          repeat: -1,
          repeatDelay: 4.5,
          keyframes: [
            { x: "18vw", y: "2vh", opacity: 1, duration: 3.2 },
            { x: "58vw", y: "-10vh", opacity: 1, duration: 4.2 },
            { x: "112vw", y: "-4vh", opacity: 0, duration: 3.6 },
          ],
        }
      );

      // Gentle wing-flap loop
      if (wingLeftRef.current && wingRightRef.current) {
        gsap.to([wingLeftRef.current, wingRightRef.current], {
          scaleY: 0.45,
          transformOrigin: "center bottom",
          duration: 0.36,
          yoyo: true,
          repeat: -1,
          ease: "power1.inOut",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleOpenLetter = () => {
    soundEngine.playPageTurn();
    soundEngine.playChime();
    soundEngine.playOwlHoot();
    setShowGoldenFlash(true);
    setTimeout(() => {
      setIsOpened(true);
    }, 320);
    setTimeout(() => {
      setShowGoldenFlash(false);
    }, 1500);
  };

  const handleProceed = () => {
    soundEngine.playSparkle();
    onContinue();
  };

  const { acceptanceLetter } = birthdayConfig;

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#162654_0%,#0B132B_48%,#080D20_100%)] flex flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-8">
      {/* Moonlight Halo & Full Moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[8%] sm:right-[14%] sm:top-[10%]"
      >
        <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-[radial-gradient(circle,#FFF9E8_0%,#F6E6BE_55%,#D5B16D_100%)] shadow-[0_0_80px_24px_rgba(255,227,161,0.28),0_0_160px_60px_rgba(184,223,255,0.14)] opacity-90">
          <div className="absolute left-5 top-6 h-4 w-4 rounded-full bg-[#D8C49A]/35" />
          <div className="absolute right-6 top-12 h-6 w-6 rounded-full bg-[#D8C49A]/25" />
          <div className="absolute left-10 bottom-6 h-3 w-5 rounded-full bg-[#D8C49A]/30" />
        </div>
      </div>

      {/* Slow-moving atmospheric clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[10%] h-44 opacity-30 animate-cloud-drift"
      >
        <div className="mx-auto h-full max-w-6xl bg-[radial-gradient(ellipse_at_25%_50%,rgba(184,223,255,0.22),transparent_60%),radial-gradient(ellipse_at_75%_40%,rgba(213,177,109,0.16),transparent_55%)] blur-2xl" />
      </div>

      {/* Flying Owl carrying an envelope */}
      <div
        ref={owlRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-[22%] z-20 will-change-transform"
      >
        <svg
          width="116"
          height="74"
          viewBox="0 0 120 78"
          fill="none"
          className="drop-shadow-[0_6px_16px_rgba(255,227,161,0.28)]"
        >
          {/* Left & right wings */}
          <path
            ref={wingLeftRef}
            d="M54 34 C34 10, 14 10, 4 22 C18 28, 34 34, 52 38 Z"
            fill="#EDE0C9"
            stroke="#D5B16D"
            strokeWidth="1.2"
          />
          <path
            ref={wingRightRef}
            d="M66 34 C86 10, 106 10, 116 22 C102 28, 86 34, 68 38 Z"
            fill="#F4EAD7"
            stroke="#D5B16D"
            strokeWidth="1.2"
          />
          {/* Owl body & head */}
          <ellipse cx="60" cy="39" rx="11" ry="15" fill="#F8F1E3" />
          <circle cx="60" cy="24" r="9" fill="#FFF8EB" />
          {/* Eyes & beak */}
          <circle cx="56.5" cy="23.5" r="2" fill="#2A1C14" />
          <circle cx="63.5" cy="23.5" r="2" fill="#2A1C14" />
          <path d="M58.5 26 L61.5 26 L60 29 Z" fill="#D5B16D" />
          {/* Carried parchment envelope */}
          <g transform="translate(46, 50)">
            <rect
              x="0"
              y="0"
              width="28"
              height="18"
              rx="2"
              fill="#F3E2BE"
              stroke="#B58A48"
              strokeWidth="1.2"
            />
            <path d="M0 0 L14 10 L28 0" stroke="#B58A48" strokeWidth="1.1" />
            <circle cx="14" cy="9" r="3" fill="#7D1D33" />
          </g>
        </svg>
      </div>

      {/* Hogwarts Castle Silhouette at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 opacity-90"
      >
        <HogwartsCastleSvg className="mx-auto h-auto w-full" />
      </div>

      {/* Golden light burst overlay when letter opens */}
      <AnimatePresence>
        {showGoldenFlash && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.5, 2.2] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center"
          >
            <div className="h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,227,161,0.9)_0%,rgba(213,177,109,0.45)_35%,transparent_72%)] blur-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -18 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.35em" }}
                animate={{ opacity: 1, letterSpacing: "0.24em" }}
                transition={{ duration: 1.1, delay: 0.2 }}
                className="font-display text-xs uppercase text-[#FFE3A1]/90 sm:text-sm"
              >
                {acceptanceLetter.preHeadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45 }}
                className="mt-4 max-w-xl"
              >
                <h1 className="font-display text-3xl font-semibold tracking-wide text-[#F9F2E3] sm:text-5xl">
                  To{" "}
                  <span className="gold-shimmer-text">
                    {birthdayConfig.recipientNickname}
                  </span>
                  ,
                </h1>
                <p className="font-story mt-3 text-xl italic leading-relaxed text-[#E7ECF8]/90 sm:text-2xl">
                  {acceptanceLetter.invitationLine}
                </p>
              </motion.div>

              {/* Animated Wax-Sealed Envelope */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.65 }}
                whileHover={{ y: -6, rotate: -0.6 }}
                onClick={handleOpenLetter}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenLetter();
                  }
                }}
                aria-label={acceptanceLetter.ctaLabel}
                className="group relative mt-9 w-[300px] cursor-pointer select-none sm:w-[370px]"
              >
                {/* Ambient Golden Aura */}
                <div className="absolute -inset-4 rounded-2xl bg-[radial-gradient(circle,rgba(255,227,161,0.28),transparent_70%)] opacity-75 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative h-48 w-full overflow-hidden rounded-lg border border-[#A87D3E]/60 parchment-surface sm:h-56">
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 370 224"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0 L185 124 L370 0"
                      fill="rgba(218, 182, 118, 0.42)"
                      stroke="#9D7238"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 224 L148 110 M370 224 L222 110"
                      stroke="#9D7238"
                      strokeOpacity="0.38"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Recipient ink callout */}
                  <div className="relative z-10 flex h-full flex-col items-center justify-end pb-6">
                    <p className="font-story text-base italic tracking-wide text-[#4A2E1B]/90 sm:text-lg">
                      By Owl Post · Strictly Enchanted
                    </p>
                  </div>

                  {/* Crimson Hogwarts-Inspired Wax Seal */}
                  <div className="absolute left-1/2 top-[50%] z-20 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D5B16D]/60 bg-[radial-gradient(circle_at_35%_30%,#962B47_0%,#63152A_60%,#3F0B19_100%)] shadow-[0_6px_18px_rgba(38,6,15,0.65),0_0_24px_rgba(255,227,161,0.35)]"
                    >
                      <span className="font-display text-sm font-bold tracking-widest text-[#FFE3A1]">
                        MM
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              <motion.button
                type="button"
                onClick={handleOpenLetter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D5B16D]/80 bg-gradient-to-r from-[#531C32]/90 via-[#6B2340]/90 to-[#531C32]/90 px-8 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-[#FFE3A1] shadow-[0_0_32px_rgba(213,177,109,0.35)] transition-all duration-300 hover:border-[#FFE3A1] hover:shadow-[0_0_45px_rgba(255,227,161,0.55)] sm:text-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#FFE3A1]" />
                {acceptanceLetter.ctaLabel}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 36, scale: 0.93 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl"
            >
              <div className="parchment-surface relative flex max-h-[84vh] flex-col overflow-hidden rounded-xl border-2 border-[#B98F4C]/70 px-6 py-6 text-left sm:px-9 sm:py-8">
                {/* Decorative inner border */}
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#8A5F2A]/35" />

                {/* Crest & Header (fixed at top of letter box) */}
                <div className="relative z-10 shrink-0 flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7E5624]/50 bg-[#531C32]/15 text-[#531C32]">
                    <Feather className="h-4 w-4" />
                  </div>
                  <p className="font-display mt-2.5 text-xs font-bold tracking-[0.16em] text-[#531C32] sm:text-sm">
                    {acceptanceLetter.hogwartsTerm}
                  </p>
                  {acceptanceLetter.letterToLine && (
                    <p className="font-story mt-1 text-base font-semibold italic text-[#422316] sm:text-lg">
                      {acceptanceLetter.letterToLine}
                    </p>
                  )}
                  <div className="mt-2.5 h-[1px] w-36 bg-gradient-to-r from-transparent via-[#8A5F2A]/60 to-transparent" />
                </div>

                {/* Scrollable Letter Body Box (scrolls inside box only, not the page) */}
                <div className="parchment-scroll relative z-10 mt-4 min-h-0 flex-1 overflow-y-auto pr-2.5 space-y-3.5 font-story text-lg leading-relaxed text-[#291B12] sm:text-[19px]">
                  <p className="font-semibold italic text-[#531C32]">
                    {acceptanceLetter.letterSalutation}
                  </p>
                  {acceptanceLetter.letterBody.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(0.55, 0.12 + i * 0.06),
                      }}
                    >
                      {para}
                    </motion.p>
                  ))}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="whitespace-pre-line pt-2 pb-1 font-semibold italic text-[#422316]"
                  >
                    {acceptanceLetter.letterSignature}
                  </motion.p>
                </div>

                {/* Continue button (pinned at bottom of letter box) */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="relative z-10 shrink-0 mt-4 flex justify-center border-t border-[#8A5F2A]/25 pt-4"
                >
                  <button
                    type="button"
                    onClick={handleProceed}
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#D5B16D] bg-[#101B38] px-7 py-2.5 font-display text-xs font-semibold tracking-[0.2em] text-[#FFE3A1] shadow-[0_8px_25px_rgba(8,13,32,0.45)] transition-all duration-300 hover:bg-[#531C32] hover:shadow-[0_0_28px_rgba(213,177,109,0.5)] cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#FFE3A1]" />
                    {acceptanceLetter.continueLabel}
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
