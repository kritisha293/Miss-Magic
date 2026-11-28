"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";

interface Scene2CorridorProps {
  onEnterWorld: () => void;
}

export function Scene2Corridor({ onEnterWorld }: Scene2CorridorProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 12 });
  };

  const handleEnter = () => {
    soundEngine.playChime();
    soundEngine.playSparkle();
    onEnterWorld();
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070B1A] px-5 py-16"
    >
      {/* Authentic Hogwarts Castle Stone Corridor Architecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x * -0.8}px, ${parallax.y * -0.6}px, 0) scale(1.05)`,
        }}
      >
        <svg
          viewBox="0 0 1440 900"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="stoneWallLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0D1429" />
              <stop offset="65%" stopColor="#162140" />
              <stop offset="100%" stopColor="#0C1226" />
            </linearGradient>
            <linearGradient id="stoneWallRight" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#0D1429" />
              <stop offset="65%" stopColor="#162140" />
              <stop offset="100%" stopColor="#0C1226" />
            </linearGradient>
            <linearGradient id="ceilingVault" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070B19" />
              <stop offset="100%" stopColor="#121C3A" />
            </linearGradient>
            <linearGradient id="flagstoneFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B24" />
              <stop offset="40%" stopColor="#101528" />
              <stop offset="100%" stopColor="#060914" />
            </linearGradient>
            <radialGradient id="greatHallPortal" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#D5B16D" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sconceFlameGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.85" />
              <stop offset="40%" stopColor="#D59A49" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="goldSpill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#080D20" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Corridor Ceiling & Side Walls */}
          <rect width="1440" height="900" fill="url(#ceilingVault)" />
          <polygon points="0,0 590,320 590,555 0,900" fill="url(#stoneWallLeft)" />
          <polygon points="1440,0 850,320 850,555 1440,900" fill="url(#stoneWallRight)" />

          {/* Perspective Flagstone Corridor Floor */}
          <polygon points="0,900 590,555 850,555 1440,900" fill="url(#flagstoneFloor)" />
          {/* Flagstone perspective lines */}
          {[
            [720, 555, 720, 900],
            [670, 555, 480, 900],
            [770, 555, 960, 900],
            [625, 555, 220, 900],
            [815, 555, 1220, 900],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#2D3E6B"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
          ))}
          {[585, 625, 675, 740, 820].map((y, idx) => {
            const t = (y - 555) / 345;
            const leftX = 590 - t * 590;
            const rightX = 850 + t * 590;
            return (
              <line
                key={idx}
                x1={leftX}
                y1={y}
                x2={rightX}
                y2={y}
                stroke="#2D3E6B"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            );
          })}

          {/* Warm golden light spilling onto flagstones from the Great Hall doors */}
          <polygon points="650,555 790,555 980,900 460,900" fill="url(#goldSpill)" />

          {/* Subtle Stonework Courses on Side Walls */}
          {[140, 230, 320, 410, 500].map((y, i) => (
            <g key={i} opacity="0.22">
              <line x1="0" y1={y} x2="585" y2={350 + i * 38} stroke="#5168A3" strokeWidth="1" />
              <line x1="1440" y1={y} x2="855" y2={350 + i * 38} stroke="#5168A3" strokeWidth="1" />
            </g>
          ))}

          {/* Distant Pointed Gothic Great Hall Double-Doors & Warm Light */}
          <path
            d="M645 555 V420 Q652 350 720 328 Q788 350 795 420 V555 Z"
            fill="url(#greatHallPortal)"
            stroke="#D5B16D"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          {/* Open carved oak door leaves */}
          <path
            d="M645 555 V422 Q650 375 678 356 V555 Z"
            fill="#281713"
            stroke="#9B753D"
            strokeWidth="1.2"
          />
          <path
            d="M795 555 V422 Q790 375 762 356 V555 Z"
            fill="#281713"
            stroke="#9B753D"
            strokeWidth="1.2"
          />

          {/* Ornate Gold-Framed Hogwarts Portraits along the Stone Corridor Walls */}
          {/* Left Portrait 1 (foreground) */}
          <g>
            <polygon
              points="135,280 235,310 235,515 135,550"
              fill="#191321"
              stroke="#D5B16D"
              strokeWidth="4"
            />
            <polygon
              points="146,294 224,317 224,502 146,534"
              fill="#261C2E"
              stroke="#9D7638"
              strokeWidth="1.2"
            />
            <ellipse cx="185" cy="390" rx="18" ry="28" fill="#531C32" fillOpacity="0.55" />
            <circle cx="185" cy="355" r="10" fill="#B89B78" fillOpacity="0.45" />
          </g>

          {/* Left Portrait 2 (mid-corridor) */}
          <g>
            <polygon
              points="355,345 422,366 422,495 355,515"
              fill="#161C2E"
              stroke="#D5B16D"
              strokeWidth="3"
            />
            <circle cx="388" cy="405" r="10" fill="#9A846B" fillOpacity="0.4" />
          </g>

          {/* Right Portrait 1 (foreground) */}
          <g>
            <polygon
              points="1305,280 1205,310 1205,515 1305,550"
              fill="#141C2E"
              stroke="#D5B16D"
              strokeWidth="4"
            />
            <polygon
              points="1294,294 1216,317 1216,502 1294,534"
              fill="#1E2740"
              stroke="#9D7638"
              strokeWidth="1.2"
            />
            <ellipse cx="1255" cy="392" rx="18" ry="28" fill="#1C3566" fillOpacity="0.6" />
            <circle cx="1255" cy="355" r="10" fill="#B89B78" fillOpacity="0.45" />
          </g>

          {/* Right Portrait 2 (mid-corridor) */}
          <g>
            <polygon
              points="1085,345 1018,366 1018,495 1085,515"
              fill="#1E1424"
              stroke="#D5B16D"
              strokeWidth="3"
            />
            <circle cx="1052" cy="405" r="10" fill="#9A846B" fillOpacity="0.4" />
          </g>

          {/* Gothic Pointed Ribbed Stone Vault Arches & Columns */}
          {[
            { xL: 78, xR: 1362, colW: 38, topY: 18, springY: 270, bottomY: 900, opacity: 0.92 },
            { xL: 280, xR: 1160, colW: 28, topY: 115, springY: 315, bottomY: 790, opacity: 0.85 },
            { xL: 448, xR: 992, colW: 20, topY: 198, springY: 348, bottomY: 680, opacity: 0.78 },
            { xL: 562, xR: 878, colW: 14, topY: 268, springY: 376, bottomY: 598, opacity: 0.72 },
          ].map((rib, idx) => (
            <g key={idx} opacity={rib.opacity}>
              {/* Left & Right Stone Pillars */}
              <rect
                x={rib.xL - rib.colW / 2}
                y={rib.springY}
                width={rib.colW}
                height={rib.bottomY - rib.springY}
                fill="#111A36"
                stroke="#374C82"
                strokeWidth="1.5"
              />
              <rect
                x={rib.xR - rib.colW / 2}
                y={rib.springY}
                width={rib.colW}
                height={rib.bottomY - rib.springY}
                fill="#111A36"
                stroke="#374C82"
                strokeWidth="1.5"
              />
              {/* Pointed Gothic Ribbed Arch Overhead */}
              <path
                d={`M${rib.xL} ${rib.springY} Q${rib.xL + 40} ${rib.topY + 45} 720 ${rib.topY} Q${rib.xR - 40} ${rib.topY + 45} ${rib.xR} ${rib.springY}`}
                fill="none"
                stroke="#2C3E6E"
                strokeWidth={Math.max(4, rib.colW * 0.45)}
              />
              <path
                d={`M${rib.xL} ${rib.springY} Q${rib.xL + 40} ${rib.topY + 45} 720 ${rib.topY} Q${rib.xR - 40} ${rib.topY + 45} ${rib.xR} ${rib.springY}`}
                fill="none"
                stroke="#D5B16D"
                strokeOpacity="0.32"
                strokeWidth="1.3"
              />
              {/* Keystone crest */}
              <polygon
                points={`720,${rib.topY - 7} 726,${rib.topY} 720,${rib.topY + 7} 714,${rib.topY}`}
                fill="#D5B16D"
                fillOpacity="0.55"
              />
            </g>
          ))}

          {/* Wrought-Iron Wall Sconce Torches mounted onto the Stone Pillars */}
          {[
            { x: 96, y: 390, dir: 1, r: 95, scale: 1 },
            { x: 1344, y: 390, dir: -1, r: 95, scale: 1 },
            { x: 294, y: 400, dir: 1, r: 78, scale: 0.85 },
            { x: 1146, y: 400, dir: -1, r: 78, scale: 0.85 },
            { x: 458, y: 412, dir: 1, r: 62, scale: 0.7 },
            { x: 982, y: 412, dir: -1, r: 62, scale: 0.7 },
          ].map((torch, i) => {
            const fx = torch.x + torch.dir * 22 * torch.scale;
            const fy = torch.y - 24 * torch.scale;
            return (
              <g key={i}>
                {/* Warm wall radial glow */}
                <circle cx={fx} cy={fy} r={torch.r} fill="url(#sconceFlameGlow)" />
                {/* Iron bracket & torch cup */}
                <path
                  d={`M${torch.x} ${torch.y + 8 * torch.scale} L${fx} ${torch.y - 6 * torch.scale} V${torch.y - 16 * torch.scale}`}
                  stroke="#3E3538"
                  strokeWidth={3.5 * torch.scale}
                  strokeLinecap="round"
                  fill="none"
                />
                <polygon
                  points={`${fx - 6 * torch.scale},${torch.y - 16 * torch.scale} ${fx + 6 * torch.scale},${torch.y - 16 * torch.scale} ${fx + 3 * torch.scale},${torch.y - 6 * torch.scale} ${fx - 3 * torch.scale},${torch.y - 6 * torch.scale}`}
                  fill="#D5B16D"
                  fillOpacity="0.75"
                />
                {/* Teardrop flame */}
                <path
                  d={`M${fx} ${fy - 14 * torch.scale} C${fx + 6 * torch.scale} ${fy - 4 * torch.scale}, ${fx + 6 * torch.scale} ${fy + 6 * torch.scale}, ${fx} ${fy + 9 * torch.scale} C${fx - 6 * torch.scale} ${fy + 6 * torch.scale}, ${fx - 6 * torch.scale} ${fy - 4 * torch.scale}, ${fx} ${fy - 14 * torch.scale} Z`}
                  fill="#FFE3A1"
                  className="animate-candle-flicker"
                />
                <circle cx={fx} cy={fy + 1 * torch.scale} r={2.5 * torch.scale} fill="#FFFFFF" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle dark atmospheric vignette behind center text for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,13,32,0.58)_0%,rgba(8,13,32,0.2)_45%,rgba(5,8,20,0.65)_100%)]"
      />

      {/* Foreground Copy & CTA */}
      <div
        className="relative z-20 mx-auto max-w-2xl text-center transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.35}px, 0)`,
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-story text-2xl italic tracking-wide text-[#B8DFFF] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-3xl"
        >
          {birthdayConfig.corridor.openingLine}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="font-display mt-6 text-3xl font-semibold leading-tight tracking-wide text-[#F9F2E3] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-5xl"
        >
          Welcome to your magical world,{" "}
          <span className="gold-shimmer-text">
            {birthdayConfig.recipientNickname}
          </span>
          .
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.05 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={handleEnter}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#FFE3A1]/75 bg-gradient-to-r from-[#531C32] via-[#6D2542] to-[#531C32] px-9 py-4 font-display text-xs font-semibold tracking-[0.24em] text-[#FFE3A1] shadow-[0_0_40px_rgba(213,177,109,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_60px_rgba(255,227,161,0.65)] sm:text-sm cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#FFE3A1] transition-transform duration-300 group-hover:rotate-12" />
            <span>{birthdayConfig.corridor.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="rounded-full bg-[#080D20]/65 px-4 py-1 text-xs tracking-wider text-[#B8DFFF]/80 backdrop-blur-sm">
            Tip: Toggle <span className="text-[#FFE3A1]">Ambience On</span> in the top-right corner for chimes &amp; soft Hogwarts atmosphere.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
