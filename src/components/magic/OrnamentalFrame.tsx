"use client";

import React from "react";

interface OrnamentalFrameProps {
  children: React.ReactNode;
  className?: string;
  tone?: "gold" | "icy" | "burgundy";
}

export function OrnamentalFrame({
  children,
  className = "",
  tone = "gold",
}: OrnamentalFrameProps) {
  const stroke =
    tone === "icy" ? "#B8DFFF" : tone === "burgundy" ? "#E2B17A" : "#D5B16D";
  const borderColor =
    tone === "icy"
      ? "border-[#B8DFFF]/35"
      : tone === "burgundy"
      ? "border-[#D5B16D]/40"
      : "border-[#D5B16D]/35";

  return (
    <div
      className={`relative rounded-2xl border ${borderColor} bg-[#0B132B]/75 backdrop-blur-md shadow-[0_20px_60px_rgba(3,6,18,0.65)] ${className}`}
    >
      {/* Four Corner Filigree SVG Ornaments */}
      {(
        [
          "top-2 left-2",
          "top-2 right-2 scale-x-[-1]",
          "bottom-2 left-2 scale-y-[-1]",
          "bottom-2 right-2 scale-[-1]",
        ] as const
      ).map((pos, idx) => (
        <svg
          key={idx}
          viewBox="0 0 36 36"
          className={`pointer-events-none absolute h-6 w-6 opacity-75 ${pos}`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 24 V7 C2 4, 4 2, 7 2 H24"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path
            d="M7 17 V9 C7 7.8, 7.8 7, 9 7 H17"
            stroke={stroke}
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <circle cx="5.5" cy="5.5" r="1.5" fill={stroke} />
        </svg>
      ))}
      {children}
    </div>
  );
}
