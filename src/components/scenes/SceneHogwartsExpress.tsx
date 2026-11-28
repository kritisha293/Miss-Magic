"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Sparkles, TrainFront } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";

export function SceneHogwartsExpress() {
  const steamGroupRef = useRef<SVGGElement | null>(null);
  const [whistleCount, setWhistleCount] = useState(0);
  const { hogwartsExpress } = birthdayConfig;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !steamGroupRef.current) return;

    const ctx = gsap.context(() => {
      // Billowing steam puffs rising from the locomotive chimney
      if (steamGroupRef.current) {
        const puffs = steamGroupRef.current.querySelectorAll(".steam-puff");
        gsap.fromTo(
          puffs,
          { y: 0, x: 0, scale: 0.75, opacity: 0.6 },
          {
            y: -44,
            x: -36,
            scale: 1.9,
            opacity: 0,
            duration: 1.8,
            stagger: { each: 0.38, repeat: -1 },
            ease: "power1.out",
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleWhistle = () => {
    setWhistleCount((prev) => prev + 1);
    soundEngine.playTrainWhistle();
    soundEngine.playSparkle();
  };

  return (
    <section
      id="hogwarts-express"
      className="relative flex min-h-[88vh] w-full flex-col items-center justify-between overflow-hidden bg-[linear-gradient(180deg,#080D20_0%,#111D3F_45%,#18142B_82%,#080D20_100%)] py-20 sm:py-24"
    >
      {/* Distant Moonlit Mist & Station Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(184,223,255,0.12)_0%,transparent_62%)]"
      />

      {/* Top Section Header + Iconic Platform 9¾ Archway Sign */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="flex flex-col items-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {hogwartsExpress.sectionEyebrow}
          </span>

          {/* Platform 9¾ Wrought-Iron Station Sign & Brick Pillar Motif */}
          <div className="mt-7 flex flex-col items-center">
            <div className="relative flex items-center gap-5 rounded-2xl border border-[#D5B16D]/50 bg-[#120E18]/85 px-7 py-4 shadow-[0_14px_45px_rgba(4,7,18,0.75),0_0_32px_rgba(255,227,161,0.14)] backdrop-blur-md">
              {/* Warm Vintage Station Lantern Left */}
              <div
                aria-hidden="true"
                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE3A1]/45 bg-[radial-gradient(circle,#FFE3A1_0%,#D5B16D_55%,transparent_100%)] opacity-85 shadow-[0_0_22px_rgba(255,227,161,0.55)]"
              >
                <div className="h-3 w-3 rounded-full bg-[#FFFDF4]" />
              </div>

              {/* Iconic Platform Sign Medallion */}
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-start text-left">
                  <span className="font-display text-[10px] uppercase tracking-[0.28em] text-[#D5B16D]">
                    King&apos;s Cross · London
                  </span>
                  <span className="font-display text-lg font-semibold tracking-[0.18em] text-[#F6EEDC] sm:text-xl">
                    PLATFORM
                  </span>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D5B16D] bg-[radial-gradient(circle_at_35%_30%,#F8EED8_0%,#E6D2AC_100%)] shadow-[inset_0_0_12px_rgba(83,28,50,0.22),0_0_24px_rgba(255,227,161,0.3)] sm:h-20 sm:w-20">
                  <span className="font-display text-2xl font-bold tracking-tight text-[#531C32] sm:text-3xl">
                    {hogwartsExpress.platformNumber}
                  </span>
                </div>
              </div>

              {/* Warm Vintage Station Lantern Right */}
              <div
                aria-hidden="true"
                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE3A1]/45 bg-[radial-gradient(circle,#FFE3A1_0%,#D5B16D_55%,transparent_100%)] opacity-85 shadow-[0_0_22px_rgba(255,227,161,0.55)]"
              >
                <div className="h-3 w-3 rounded-full bg-[#FFFDF4]" />
              </div>
            </div>
          </div>

          <h2 className="font-display gold-shimmer-text mt-7 text-3xl font-semibold tracking-wide sm:text-5xl">
            {hogwartsExpress.title}
          </h2>
          <p className="font-story mt-3 max-w-2xl text-lg italic leading-relaxed text-[#E7ECF8]/85 sm:text-xl">
            {hogwartsExpress.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Moving Hogwarts Express Train & Arched Stone Viaduct Track */}
      <div className="relative mt-12 w-full">
        {/* Moving Train Layer (above track deck) */}
        <div className="relative h-32 w-full overflow-hidden sm:h-36">
          <div
            onClick={handleWhistle}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleWhistle();
              }
            }}
            aria-label="Hogwarts Express train — click to sound whistle"
            className="animate-express-crossing absolute bottom-0 left-0 cursor-pointer will-change-transform"
          >
            <svg
              width="580"
              height="128"
              viewBox="0 0 580 128"
              fill="none"
              className="drop-shadow-[0_10px_22px_rgba(0,0,0,0.7)]"
            >
              <defs>
                <linearGradient id="headlampBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFE3A1" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FFE3A1" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="crimsonCar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8E223B" />
                  <stop offset="55%" stopColor="#631528" />
                  <stop offset="100%" stopColor="#3B0B17" />
                </linearGradient>
              </defs>

              {/* Animated Steam Puffs */}
              <g ref={steamGroupRef}>
                <circle
                  cx="510"
                  cy="42"
                  r="10"
                  fill="#E8F2FF"
                  fillOpacity="0.45"
                  className="steam-puff"
                />
                <circle
                  cx="496"
                  cy="36"
                  r="13"
                  fill="#FFE3A1"
                  fillOpacity="0.28"
                  className="steam-puff"
                />
                <circle
                  cx="480"
                  cy="32"
                  r="15"
                  fill="#E8F2FF"
                  fillOpacity="0.35"
                  className="steam-puff"
                />
                <circle
                  cx="464"
                  cy="28"
                  r="11"
                  fill="#FFFFFF"
                  fillOpacity="0.3"
                  className="steam-puff"
                />
              </g>

              {/* Sweeping Golden Headlamp Beam */}
              <polygon
                points="546,72 580,55 580,98"
                fill="url(#headlampBeam)"
              />

              {/* Passenger Carriage 3 */}
              <g transform="translate(8, 60)">
                <rect
                  x="0"
                  y="0"
                  width="112"
                  height="42"
                  rx="4"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.5"
                />
                <rect x="0" y="0" width="112" height="10" rx="2" fill="#F2E2C4" />
                {[12, 34, 56, 78, 94].map((wx, i) => (
                  <rect
                    key={i}
                    x={wx}
                    y="15"
                    width="12"
                    height="14"
                    rx="2"
                    fill="#FFE3A1"
                    fillOpacity="0.88"
                  />
                ))}
                <circle cx="20" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
                <circle cx="92" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
              </g>

              {/* Coupling */}
              <rect x="120" y="92" width="10" height="4" fill="#D5B16D" />

              {/* Passenger Carriage 2 */}
              <g transform="translate(130, 60)">
                <rect
                  x="0"
                  y="0"
                  width="112"
                  height="42"
                  rx="4"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.5"
                />
                <rect x="0" y="0" width="112" height="10" rx="2" fill="#F2E2C4" />
                {[12, 34, 56, 78, 94].map((wx, i) => (
                  <rect
                    key={i}
                    x={wx}
                    y="15"
                    width="12"
                    height="14"
                    rx="2"
                    fill="#FFE3A1"
                    fillOpacity="0.92"
                  />
                ))}
                <circle cx="20" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
                <circle cx="92" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
              </g>

              {/* Coupling */}
              <rect x="242" y="92" width="10" height="4" fill="#D5B16D" />

              {/* Passenger Carriage 1 */}
              <g transform="translate(252, 60)">
                <rect
                  x="0"
                  y="0"
                  width="112"
                  height="42"
                  rx="4"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.5"
                />
                <rect x="0" y="0" width="112" height="10" rx="2" fill="#F2E2C4" />
                {[12, 34, 56, 78, 94].map((wx, i) => (
                  <rect
                    key={i}
                    x={wx}
                    y="15"
                    width="12"
                    height="14"
                    rx="2"
                    fill="#FFE3A1"
                    fillOpacity="0.92"
                  />
                ))}
                <circle cx="20" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
                <circle cx="92" cy="48" r="7" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
              </g>

              {/* Coupling */}
              <rect x="364" y="92" width="8" height="4" fill="#D5B16D" />

              {/* Coal Tender */}
              <g transform="translate(372, 68)">
                <rect
                  x="0"
                  y="4"
                  width="54"
                  height="30"
                  rx="3"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.5"
                />
                <path d="M4 4 Q27 -4 50 4 Z" fill="#181B26" />
                <circle cx="15" cy="40" r="6.5" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
                <circle cx="40" cy="40" r="6.5" fill="#1E2538" stroke="#D5B16D" strokeWidth="1.5" />
              </g>

              {/* Coupling */}
              <rect x="426" y="92" width="7" height="4" fill="#D5B16D" />

              {/* Hogwarts Express Steam Locomotive (5972) */}
              <g transform="translate(433, 44)">
                {/* Cab */}
                <rect
                  x="0"
                  y="10"
                  width="34"
                  height="48"
                  rx="2"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.6"
                />
                <rect x="-3" y="7" width="40" height="5" rx="2" fill="#D5B16D" />
                <rect x="8" y="18" width="16" height="14" rx="2" fill="#FFE3A1" />

                {/* Boiler */}
                <rect
                  x="34"
                  y="22"
                  width="66"
                  height="34"
                  rx="6"
                  fill="url(#crimsonCar)"
                  stroke="#D5B16D"
                  strokeWidth="1.6"
                />
                {/* Gold boiler bands */}
                <line x1="54" y1="22" x2="54" y2="56" stroke="#D5B16D" strokeWidth="2" />
                <line x1="76" y1="22" x2="76" y2="56" stroke="#D5B16D" strokeWidth="2" />
                {/* Smokebox & Chimney */}
                <rect
                  x="88"
                  y="22"
                  width="22"
                  height="34"
                  rx="4"
                  fill="#181C2E"
                  stroke="#D5B16D"
                  strokeWidth="1.4"
                />
                <rect
                  x="76"
                  y="4"
                  width="12"
                  height="18"
                  rx="2"
                  fill="#181C2E"
                  stroke="#D5B16D"
                  strokeWidth="1.3"
                />
                {/* Steam dome */}
                <path d="M52 22 A8 8 0 0 1 68 22 Z" fill="#D5B16D" />
                {/* Golden Headlight & Cowcatcher */}
                <circle cx="111" cy="34" r="4.5" fill="#FFF7D6" />
                <polygon points="108,56 122,64 108,64" fill="#D5B16D" />

                {/* Express Badge "5972" */}
                <text
                  x="56"
                  y="42"
                  fill="#FFE3A1"
                  fontSize="8.5"
                  fontWeight="bold"
                  fontFamily="serif"
                >
                  5972
                </text>

                {/* Drive Wheels */}
                <circle cx="24" cy="64" r="10" fill="#1A2033" stroke="#D5B16D" strokeWidth="2" />
                <circle cx="48" cy="64" r="10" fill="#1A2033" stroke="#D5B16D" strokeWidth="2" />
                <circle cx="72" cy="64" r="10" fill="#1A2033" stroke="#D5B16D" strokeWidth="2" />
                <circle cx="98" cy="67" r="6.5" fill="#1A2033" stroke="#D5B16D" strokeWidth="1.6" />
                {/* Connecting rod */}
                <line x1="24" y1="64" x2="72" y2="64" stroke="#FFE3A1" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>

        {/* Stone Viaduct Bridge & Arches */}
        <div aria-hidden="true" className="relative h-24 w-full sm:h-28">
          <svg
            viewBox="0 0 1440 120"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <rect
              x="0"
              y="0"
              width="1440"
              height="8"
              fill="#D5B16D"
              fillOpacity="0.45"
            />
            <rect x="0" y="8" width="1440" height="112" fill="#0B1228" />
            {/* Viaduct arches */}
            {Array.from({ length: 12 }).map((_, idx) => {
              const x = idx * 120 + 18;
              return (
                <path
                  key={idx}
                  d={`M${x} 120 V54 Q${x + 42} 14 ${x + 84} 54 V120 Z`}
                  fill="#080D20"
                  stroke="#D5B16D"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Interactive Whistle Button */}
      <div className="relative z-20 mt-8">
        <button
          type="button"
          onClick={handleWhistle}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#D5B16D]/60 bg-[#531C32]/85 px-6 py-2.5 font-display text-xs tracking-[0.2em] uppercase text-[#FFE3A1] shadow-[0_0_26px_rgba(213,177,109,0.28)] transition-all duration-300 hover:scale-[1.03] hover:border-[#FFE3A1] hover:shadow-[0_0_38px_rgba(255,227,161,0.45)] cursor-pointer"
        >
          <TrainFront className="h-4 w-4 text-[#FFE3A1]" />
          <span>{hogwartsExpress.whistleLabel}</span>
          {whistleCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#080D20]/80 px-2 py-0.5 text-[10px] text-[#B8DFFF]">
              <Sparkles className="h-3 w-3 text-[#FFE3A1]" />
              {whistleCount}
            </span>
          )}
        </button>
      </div>
    </section>
  );
}
