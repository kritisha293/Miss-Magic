"use client";

import React from "react";

interface FlyingBroomWizardProps {
  className?: string;
  durationSeconds?: number;
  delaySeconds?: number;
  showSnitch?: boolean;
}

export function FlyingBroomWizard({
  className = "",
  durationSeconds = 20,
  delaySeconds = 0,
  showSnitch = true,
}: FlyingBroomWizardProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-x-0 overflow-hidden z-10 ${className}`}
    >
      <div
        className="animate-broom-flight inline-block will-change-transform"
        style={{
          animationDuration: `${durationSeconds}s`,
          animationDelay: `${delaySeconds}s`,
        }}
      >
        <div className="animate-broom-bob relative flex items-center">
          <svg
            width="210"
            height="92"
            viewBox="0 0 210 92"
            fill="none"
            className="drop-shadow-[0_6px_18px_rgba(255,227,161,0.28)]"
          >
            <defs>
              <linearGradient id="cloakGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E2540" />
                <stop offset="100%" stopColor="#090D1C" />
              </linearGradient>
              <linearGradient id="broomWood" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7C4E24" />
                <stop offset="100%" stopColor="#C98F49" />
              </linearGradient>
            </defs>

            {/* Trailing Golden Stardust Sparks behind Broom */}
            <circle cx="14" cy="60" r="2" fill="#FFE3A1" opacity="0.65" />
            <circle cx="28" cy="54" r="1.5" fill="#B8DFFF" opacity="0.55" />
            <circle cx="8" cy="49" r="1.2" fill="#FFE3A1" opacity="0.45" />

            {/* Broomstick Tail Bristles */}
            <path
              d="M16 58 L46 53 L48 63 L14 66 Z"
              fill="#B38242"
              stroke="#FFE3A1"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <path
              d="M18 59 L44 56 M16 62 L46 59 M20 64 L46 61"
              stroke="#5A3918"
              strokeWidth="1"
            />
            {/* Gold collar binding bristles */}
            <rect x="45" y="52" width="4" height="12" rx="1" fill="#D5B16D" />

            {/* Broomstick Handle (Nimbus) */}
            <path
              d="M49 58 L148 49"
              stroke="url(#broomWood)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M140 50 L152 48"
              stroke="#FFE3A1"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Billowing Dark Wizard Cloak */}
            <path
              d="M66 47 C48 45, 34 52, 26 57 C42 60, 62 56, 84 53 Z"
              fill="url(#cloakGrad)"
              stroke="#D5B16D"
              strokeOpacity="0.35"
              strokeWidth="1"
            />

            {/* Fluttering Crimson & Gold Gryffindor Scarf */}
            <path
              d="M95 34 C78 36, 62 31, 46 37 C58 42, 74 42, 92 39 Z"
              fill="#7A1C32"
              stroke="#D5B16D"
              strokeWidth="1"
            />
            <path
              d="M64 35 L62 40 M76 36 L75 40"
              stroke="#FFE3A1"
              strokeWidth="2"
            />

            {/* Harry Potter Sitting & Leaning Forward on Broom */}
            {/* Leg & Boot */}
            <path
              d="M84 49 L92 61 L99 61"
              stroke="#12182E"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Torso leaning forward */}
            <path
              d="M80 49 L97 33 L107 37 L92 52 Z"
              fill="#171E38"
              stroke="#D5B16D"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Arm reaching forward to grip broom */}
            <path
              d="M101 37 L119 49"
              stroke="#1C2545"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="120" cy="50" r="2.6" fill="#F2CFAF" />

            {/* Head & Messy Dark Hair */}
            <circle cx="106" cy="27" r="7.5" fill="#F2CFAF" />
            <path
              d="M98 25 C98 17, 111 16, 114 23 C111 22, 107 20, 103 22 C101 23, 100 26, 99 28 Z"
              fill="#111526"
            />
            {/* Signature Round Glasses */}
            <circle
              cx="109.5"
              cy="27.2"
              r="2.4"
              stroke="#FFE3A1"
              strokeWidth="1"
              fill="#0E1734"
              fillOpacity="0.45"
            />

            {/* Chased Golden Snitch ahead of the broom */}
            {showSnitch && (
              <g transform="translate(178, 30)">
                <circle
                  cx="0"
                  cy="0"
                  r="11"
                  fill="#FFE3A1"
                  fillOpacity="0.18"
                />
                {/* Fluttering Snitch Wings */}
                <path
                  d="M-2 -2 C-10 -14, -20 -12, -16 -3 C-12 1, -5 0, -2 -1 Z"
                  fill="#F7EEDD"
                  fillOpacity="0.88"
                  className="animate-candle-flicker"
                />
                <path
                  d="M2 -2 C10 -14, 20 -12, 16 -3 C12 1, 5 0, 2 -1 Z"
                  fill="#F7EEDD"
                  fillOpacity="0.88"
                  className="animate-candle-flicker"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="4.2"
                  fill="#FFE3A1"
                  stroke="#B8873D"
                  strokeWidth="1"
                />
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
