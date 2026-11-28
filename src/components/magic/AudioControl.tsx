"use client";

import React from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

interface AudioControlProps {
  isMuted: boolean;
  onToggle: () => void;
  className?: string;
}

export function AudioControl({
  isMuted,
  onToggle,
  className = "fixed right-4 top-4 z-50",
}: AudioControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isMuted ? "Unmute magical ambience" : "Mute magical ambience"}
      className={`group flex items-center gap-2.5 rounded-full border border-[#D5B16D]/45 bg-[#080D20]/80 px-4 py-2 text-xs font-medium tracking-wider text-[#FFE3A1] shadow-[0_8px_30px_rgba(4,8,22,0.7)] backdrop-blur-md transition-all duration-300 hover:border-[#FFE3A1]/80 hover:bg-[#101B38]/90 hover:shadow-[0_0_24px_rgba(213,177,109,0.35)] cursor-pointer ${className}`}
    >
      {isMuted ? (
        <>
          <VolumeX className="h-4 w-4 text-[#D5B16D] transition-transform group-hover:scale-110" />
          <span className="hidden sm:inline font-display uppercase tracking-[0.14em] text-[11px]">
            Sound Off
          </span>
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4 text-[#FFE3A1] transition-transform group-hover:scale-110" />
          <span className="hidden sm:inline font-display uppercase tracking-[0.14em] text-[11px]">
            Ambience On
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF] animate-pulse" />
        </>
      )}
    </button>
  );
}
