"use client";

import React from "react";

interface FloatingCandleProps {
  height?: number;
  width?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

export function FloatingCandle({
  height = 56,
  width = 16,
  delay = 0,
  duration = 5.5,
  className = "",
}: FloatingCandleProps) {
  return (
    <div
      className={`pointer-events-none select-none flex flex-col items-center ${className}`}
      style={{
        animation: `candle-float ${duration}s ease-in-out ${delay}s infinite`,
      }}
      aria-hidden="true"
    >
      {/* Warm Halo */}
      <div className="relative flex flex-col items-center">
        <div
          className="absolute -top-6 h-14 w-14 rounded-full blur-xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,227,161,0.55) 0%, rgba(213,177,109,0.16) 55%, transparent 75%)",
          }}
        />
        {/* Teardrop Flame */}
        <svg
          width={Math.max(14, width * 0.9)}
          height={22}
          viewBox="0 0 18 26"
          className="animate-candle-flicker relative z-10 origin-bottom"
          style={{ animationDelay: `${delay * 0.6}s` }}
        >
          <path
            d="M9 1 C12 7, 16 12, 15 18 C14 22.5, 11.8 25, 9 25 C6.2 25, 4 22.5, 3 18 C2 12, 6 7, 9 1 Z"
            fill="#FFE3A1"
          />
          <path
            d="M9 8 C11 12, 12.5 15, 12 19 C11.5 22, 10.3 23.5, 9 23.5 C7.7 23.5, 6.5 22, 6 19 C5.5 15, 7 12, 9 8 Z"
            fill="#FFFDF5"
          />
        </svg>
        {/* Wick */}
        <div className="-mt-1 h-2 w-[1.5px] bg-[#2B1D14]" />
        {/* Wax Pillar */}
        <div
          className="relative rounded-t-sm rounded-b-md border border-[#FFE3A1]/25 shadow-[0_6px_18px_rgba(255,227,161,0.22)]"
          style={{
            width: `${width}px`,
            height: `${height}px`,
            background:
              "linear-gradient(90deg, #D5B883 0%, #F7EAD0 42%, #DEC392 100%)",
          }}
        >
          {/* Melted wax drip */}
          <div
            className="absolute left-1 top-0 h-3 w-1 rounded-b-full bg-[#FFF4DC]/90"
          />
          <div
            className="absolute right-1.5 top-0 h-4 w-1 rounded-b-full bg-[#FFF4DC]/75"
          />
        </div>
      </div>
    </div>
  );
}
