"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { FloatingCandle } from "@/components/magic/FloatingCandle";
import { FlyingBroomWizard } from "@/components/magic/FlyingBroomWizard";
import { soundEngine } from "@/lib/soundEngine";

interface ConfettiSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rotation: number;
  vRot: number;
}

/**
 * Carefully choreographed candle positions:
 * - Upper ceiling canopy (top 2% - 11%)
 * - Left & right architectural wings (left 3% - 17% and 83% - 96%)
 * Leaves the entire central stage clear so no candle ever overlaps typography or cake.
 */
const CANOPY_CANDLES = [
  // Left wing depth layers
  { left: "4%", top: "14%", height: 56, width: 14, delay: 0.2, duration: 5.2, opacity: 0.95, mobileShow: true },
  { left: "9%", top: "28%", height: 48, width: 12, delay: 1.1, duration: 6.1, opacity: 0.85, mobileShow: false },
  { left: "14%", top: "9%", height: 52, width: 13, delay: 0.6, duration: 5.6, opacity: 0.9, mobileShow: true },
  { left: "17%", top: "42%", height: 40, width: 11, delay: 1.5, duration: 6.4, opacity: 0.75, mobileShow: false },
  { left: "6%", top: "52%", height: 50, width: 13, delay: 0.9, duration: 5.9, opacity: 0.82, mobileShow: false },

  // High enchanted ceiling arc (above central text)
  { left: "26%", top: "4%", height: 38, width: 10, delay: 0.4, duration: 5.8, opacity: 0.72, mobileShow: false },
  { left: "38%", top: "2.5%", height: 34, width: 9, delay: 1.3, duration: 6.3, opacity: 0.68, mobileShow: true },
  { left: "62%", top: "2.5%", height: 34, width: 9, delay: 0.7, duration: 6.0, opacity: 0.68, mobileShow: true },
  { left: "74%", top: "4%", height: 38, width: 10, delay: 1.6, duration: 5.7, opacity: 0.72, mobileShow: false },

  // Right wing depth layers
  { left: "86%", top: "9%", height: 52, width: 13, delay: 0.3, duration: 5.5, opacity: 0.9, mobileShow: true },
  { left: "91%", top: "28%", height: 48, width: 12, delay: 1.4, duration: 6.2, opacity: 0.85, mobileShow: false },
  { left: "96%", top: "14%", height: 56, width: 14, delay: 0.8, duration: 5.3, opacity: 0.95, mobileShow: true },
  { left: "83%", top: "42%", height: 40, width: 11, delay: 1.8, duration: 6.5, opacity: 0.75, mobileShow: false },
  { left: "94%", top: "52%", height: 50, width: 13, delay: 0.5, duration: 5.8, opacity: 0.82, mobileShow: false },
];

export function Scene3GreatHall() {
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<ConfettiSpark[]>([]);
  const [wishCount, setWishCount] = useState(0);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const spawnCelebrationBurst = (originX?: number, originY?: number) => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const cx = originX ?? canvas.width / 2;
    const cy = originY ?? canvas.height * 0.58;

    const palette = ["#FFE3A1", "#D5B16D", "#B8DFFF", "#FFF7E0", "#B5496E"];
    for (let i = 0; i < 75; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 5.6;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 2.2 + Math.random() * 4.2,
        color: palette[i % palette.length],
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
      });
    }
  };

  useEffect(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sparks = sparksRef.current;

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.062;
        s.vx *= 0.992;
        s.rotation += s.vRot;
        s.alpha -= 0.008;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = s.color;
        ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size * 0.65);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleCakeWish = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget
      .closest("section")
      ?.getBoundingClientRect();
    if (parentRect) {
      spawnCelebrationBurst(
        rect.left - parentRect.left + rect.width / 2,
        rect.top - parentRect.top + rect.height * 0.35
      );
    } else {
      spawnCelebrationBurst();
    }
    setWishCount((prev) => prev + 1);
    soundEngine.playSparkle();
    soundEngine.playChime();
  };

  return (
    <section
      id="great-hall"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#1A2750_0%,#0E1734_48%,#080D20_100%)] px-4 pt-28 pb-24 sm:px-8"
    >
      {/* Great Hall Gothic Architecture & Moonlit Stained-Glass Windows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 900"
          className="h-full w-full opacity-75"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hallWindow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8DFFF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#3B5B9A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="bannerBurgundy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6D223D" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#3B1121" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="bannerNavy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2E63" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0D1633" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="tableWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F2C1B" />
              <stop offset="100%" stopColor="#1E100A" />
            </linearGradient>
            <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Overhead stone vault ribs framing the enchanted sky */}
          <path
            d="M0 160 Q360 15 720 12 Q1080 15 1440 160"
            stroke="#D5B16D"
            strokeOpacity="0.22"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M80 230 Q400 75 720 70 Q1040 75 1360 230"
            stroke="#D5B16D"
            strokeOpacity="0.14"
            strokeWidth="1.4"
            fill="none"
          />

          {/* Left & Right Tall Gothic Pointed Windows */}
          {[
            { x: 55, w: 72 },
            { x: 175, w: 60 },
            { x: 1205, w: 60 },
            { x: 1313, w: 72 },
          ].map((win, idx) => (
            <g key={idx}>
              <path
                d={`M${win.x} 610 V280 Q${win.x} 210 ${win.x + win.w / 2} 185 Q${win.x + win.w} 210 ${win.x + win.w} 280 V610 Z`}
                fill="url(#hallWindow)"
                stroke="#D5B16D"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
              {/* Tracery mullion */}
              <line
                x1={win.x + win.w / 2}
                y1="192"
                x2={win.x + win.w / 2}
                y2="600"
                stroke="#D5B16D"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Hanging Great Hall House Banners on Flanks */}
          <g className="hidden md:block">
            <path
              d="M258 40 H304 V255 L281 282 L258 255 Z"
              fill="url(#bannerBurgundy)"
              stroke="#D5B16D"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
            <circle cx="281" cy="145" r="9" stroke="#FFE3A1" strokeOpacity="0.55" fill="none" />

            <path
              d="M1136 40 H1182 V255 L1159 282 L1136 255 Z"
              fill="url(#bannerNavy)"
              stroke="#D5B16D"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
            <polygon
              points="1159,134 1162,143 1171,143 1164,148 1167,157 1159,152 1151,157 1154,148 1147,143 1156,143"
              fill="#B8DFFF"
              fillOpacity="0.6"
            />
          </g>

          {/* Subtle Enchanted Ceiling Constellations */}
          <path
            d="M220 75 L310 42 L390 88 L475 55 M965 55 L1050 88 L1130 42 L1220 75"
            stroke="#B8DFFF"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="3 5"
            fill="none"
          />

          {/* Warm Pool of Light under the Cake & Banquet Tables */}
          <ellipse cx="720" cy="790" rx="540" ry="120" fill="url(#floorGlow)" />

          {/* Left, Center & Right Grand Banquet Tables */}
          <path
            d="M-20 900 L260 720 H445 L335 900 Z"
            fill="url(#tableWood)"
            stroke="#D5B16D"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
          <path
            d="M1460 900 L1180 720 H995 L1105 900 Z"
            fill="url(#tableWood)"
            stroke="#D5B16D"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
          {/* Royal Central Carpet & Head Table */}
          <path
            d="M520 900 L595 735 H845 L920 900 Z"
            fill="#471729"
            stroke="#D5B16D"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />

          {/* Golden Goblets & Table Candelabra Glows */}
          {[
            [270, 748],
            [335, 765],
            [385, 745],
            [1055, 745],
            [1105, 765],
            [1170, 748],
          ].map(([gx, gy], idx) => (
            <g key={idx}>
              <circle cx={gx} cy={gy - 10} r="14" fill="#FFE3A1" fillOpacity="0.16" />
              <path
                d={`M${gx - 4} ${gy - 8} H${gx + 4} L${gx + 2} ${gy} H${gx - 2} Z`}
                fill="#D5B16D"
                fillOpacity="0.82"
              />
              <circle cx={gx} cy={gy - 11} r="2" fill="#FFE3A1" />
            </g>
          ))}
        </svg>
      </div>

      {/* Floating Candles Choreographed Around Ceiling & Flanks (Zero Text Overlap!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {CANOPY_CANDLES.map((c, idx) => (
          <div
            key={idx}
            style={{
              left: c.left,
              top: c.top,
              opacity: c.opacity,
              transform: "translateX(-50%)",
            }}
            className={`absolute ${c.mobileShow ? "block" : "hidden md:block"}`}
          >
            <FloatingCandle
              height={c.height}
              width={c.width}
              delay={c.delay}
              duration={c.duration}
            />
          </div>
        ))}
      </div>

      {/* Confetti / Sparkle Burst Canvas */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      />

      {/* Harry Potter flying on broomstick high across the enchanted ceiling */}
      <FlyingBroomWizard
        className="top-6 sm:top-8 opacity-90"
        durationSeconds={22}
        delaySeconds={1}
      />

      {/* Sacred Center Stage: Typography + Ornate Levitating Cake */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        onViewportEnter={() => {
          if (!hasCelebrated) {
            setHasCelebrated(true);
            setTimeout(() => spawnCelebrationBurst(), 450);
          }
        }}
        transition={{ duration: 0.9 }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-[#D5B16D]/35 bg-[#080D20]/60 px-4 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFE3A1]" />
          <span className="font-display text-[11px] uppercase tracking-[0.26em] text-[#B8DFFF]">
            {birthdayConfig.greatHall.eyebrow}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFE3A1]" />
        </div>

        <p className="font-display mt-6 text-xs tracking-[0.26em] text-[#FFE3A1]/95 sm:text-sm">
          {birthdayConfig.greatHall.headline}
        </p>

        <h2 className="font-display gold-shimmer-text mt-3 text-4xl font-bold tracking-wider drop-shadow-[0_6px_28px_rgba(255,227,161,0.22)] sm:text-6xl">
          {birthdayConfig.greatHall.subtext}
        </h2>

        {birthdayConfig.birthdayDate && (
          <p className="font-story mt-2 text-lg italic text-[#FFE3A1]/80">
            {birthdayConfig.birthdayDate}
          </p>
        )}

        {/* Enchanted Levitating Birthday Cake with Orbiting Magic Halo */}
        <motion.button
          type="button"
          onClick={handleCakeWish}
          initial={{ opacity: 0, scale: 0.86, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ scale: 1.04, y: -5 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          aria-label="Tap the enchanted birthday cake to cast celebration sparkles"
          className="group relative mt-10 cursor-pointer focus:outline-none"
        >
          {/* Warm pedestal halo */}
          <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,227,161,0.34)_0%,rgba(184,223,255,0.16)_45%,transparent_72%)] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

          {/* Slowly rotating magical runic orbit ring around cake */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-4 flex items-center justify-center opacity-55 group-hover:opacity-90 transition-opacity"
          >
            <svg viewBox="0 0 280 280" className="h-full w-full" fill="none">
              <circle
                cx="140"
                cy="140"
                r="132"
                stroke="#D5B16D"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle cx="140" cy="8" r="2.5" fill="#FFE3A1" />
              <circle cx="272" cy="140" r="2.5" fill="#B8DFFF" />
              <circle cx="140" cy="272" r="2.5" fill="#FFE3A1" />
              <circle cx="8" cy="140" r="2.5" fill="#B8DFFF" />
            </svg>
          </motion.div>

          <svg
            width="270"
            height="255"
            viewBox="0 0 270 255"
            fill="none"
            className="relative z-10 drop-shadow-[0_22px_40px_rgba(4,7,18,0.85)]"
          >
            <defs>
              <radialGradient id="cakeFlameHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#D5B16D" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFE3A1" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="tierNavy" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0E1836" />
                <stop offset="45%" stopColor="#1D2F63" />
                <stop offset="100%" stopColor="#0C142B" />
              </linearGradient>
              <linearGradient id="tierBurgundy" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B1121" />
                <stop offset="45%" stopColor="#6E2340" />
                <stop offset="100%" stopColor="#37101F" />
              </linearGradient>
              <linearGradient id="tierCream" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#DFC99B" />
                <stop offset="45%" stopColor="#FAF0D8" />
                <stop offset="100%" stopColor="#D6BC88" />
              </linearGradient>
              <linearGradient id="standGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9A7234" />
                <stop offset="50%" stopColor="#FFE3A1" />
                <stop offset="100%" stopColor="#9A7234" />
              </linearGradient>
            </defs>

            {/* Golden Cake Pedestal */}
            <ellipse cx="135" cy="228" rx="70" ry="10" fill="url(#standGold)" />
            <path d="M124 198 H146 L150 226 H120 Z" fill="url(#standGold)" />
            <ellipse
              cx="135"
              cy="198"
              rx="98"
              ry="14"
              fill="url(#standGold)"
              stroke="#FFE3A1"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />

            {/* Bottom Tier (Midnight Navy & Gold Garland) */}
            <rect
              x="60"
              y="146"
              width="150"
              height="50"
              rx="10"
              fill="url(#tierNavy)"
              stroke="#D5B16D"
              strokeWidth="1.8"
            />
            <path
              d="M60 162 Q78 178 97 162 Q116 178 135 162 Q154 178 173 162 Q192 178 210 162"
              stroke="#FFE3A1"
              strokeWidth="1.8"
              fill="none"
            />
            {/* Tiny golden pearls along bottom rim */}
            {[74, 92, 110, 135, 160, 178, 196].map((px, idx) => (
              <circle key={idx} cx={px} cy="187" r="2" fill="#FFE3A1" />
            ))}

            {/* Middle Tier (Burgundy Velvet & Frozen Ice Frosting) */}
            <rect
              x="80"
              y="102"
              width="110"
              height="46"
              rx="10"
              fill="url(#tierBurgundy)"
              stroke="#D5B16D"
              strokeWidth="1.8"
            />
            <path
              d="M80 109 Q96 123 113 109 Q130 123 147 109 Q164 123 190 109"
              stroke="#B8DFFF"
              strokeWidth="2.4"
              fill="none"
            />

            {/* Top Tier (Starlight Cream) */}
            <rect
              x="100"
              y="64"
              width="70"
              height="40"
              rx="9"
              fill="url(#tierCream)"
              stroke="#D5B16D"
              strokeWidth="1.8"
            />
            <path
              d="M100 72 Q117 82 135 72 Q153 82 170 72"
              stroke="#D5B16D"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Three Enchanted Candles with Clean Warm Radial Halos */}
            {[114, 135, 156].map((cx, idx) => (
              <g key={idx}>
                <circle cx={cx} cy="25" r="17" fill="url(#cakeFlameHalo)" />
                <rect
                  x={cx - 3}
                  y="37"
                  width="6"
                  height="27"
                  rx="2.5"
                  fill="#FFF8E6"
                  stroke="#D5B16D"
                  strokeWidth="1"
                />
                <path
                  d={`M${cx} 16 C${cx + 4.2} 22, ${cx + 4.8} 28, ${cx} 34 C${cx - 4.8} 28, ${cx - 4.2} 22, ${cx} 16 Z`}
                  fill="#FFE3A1"
                  className="animate-candle-flicker"
                />
                <path
                  d={`M${cx} 22 C${cx + 2} 25.5, ${cx + 2.2} 29, ${cx} 32.5 C${cx - 2.2} 29, ${cx - 2} 25.5, ${cx} 22 Z`}
                  fill="#FFFFFF"
                />
              </g>
            ))}

            {/* Arendelle Star Crest on Center Tier */}
            <polygon
              points="135,117 138,124 146,124 140,129 142,136 135,132 128,136 130,129 124,124 132,124"
              fill="#B8DFFF"
              stroke="#FFE3A1"
              strokeWidth="0.8"
            />
          </svg>
        </motion.button>

        {/* Interactive Wish Pill */}
        <motion.button
          type="button"
          onClick={handleCakeWish}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#D5B16D]/50 bg-[#0D1631]/80 px-5 py-2 text-xs tracking-[0.18em] uppercase text-[#FFE3A1] shadow-[0_0_24px_rgba(213,177,109,0.2)] backdrop-blur-md transition-colors hover:border-[#FFE3A1] hover:bg-[#531C32]/85 cursor-pointer"
        >
          <Wand2 className="h-3.5 w-3.5 text-[#B8DFFF]" />
          <span>{birthdayConfig.greatHall.wishPrompt}</span>
          {wishCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FFE3A1]/40 bg-[#080D20]/80 px-2.5 py-0.5 text-[10px] text-[#B8DFFF]">
              <Sparkles className="h-3 w-3 text-[#FFE3A1]" />
              {wishCount}
            </span>
          )}
        </motion.button>
      </motion.div>
    </section>
  );
}
