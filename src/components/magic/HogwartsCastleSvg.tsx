"use client";

import React from "react";

interface HogwartsCastleSvgProps {
  className?: string;
  withReflection?: boolean;
}

export function HogwartsCastleSvg({
  className = "",
  withReflection = false,
}: HogwartsCastleSvgProps) {
  return (
    <svg
      viewBox="0 15 1440 445"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="castleBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#21346E" />
          <stop offset="55%" stopColor="#121E46" />
          <stop offset="100%" stopColor="#070C1E" />
        </linearGradient>
        <linearGradient id="castleMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080D20" stopOpacity="0" />
          <stop offset="70%" stopColor="#080D20" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#080D20" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C2" />
          <stop offset="55%" stopColor="#FFE3A1" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#D5B16D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Distant mountain ridge */}
      <path
        d="M0 440 L140 365 L290 410 L460 340 L630 400 L820 335 L990 395 L1170 350 L1330 390 L1440 360 L1440 520 L0 520 Z"
        fill="#0B132B"
        opacity="0.7"
      />

      {/* Left cliff & viaduct bridge */}
      <path
        d="M0 455 L195 455 L235 420 L380 420 L405 460 L0 460 Z"
        fill="#080F24"
      />
      <path
        d="M210 425 Q235 395 260 425 M268 425 Q293 395 318 425 M326 425 Q351 395 376 425"
        stroke="#16254E"
        strokeWidth="5"
        fill="none"
      />

      {/* Main Hogwarts silhouette */}
      <path
        d="
          M190 520 L190 405 L220 405 L220 345 L240 290 L260 345 L260 390
          L305 390 L305 315 L322 250 L339 315 L339 365
          L385 365 L385 275 L408 205 L431 275 L431 350
          L478 350 L478 240 L506 165 L534 240 L534 320
          L590 320 L590 195 L615 110 L640 195 L640 270
          L685 270 L685 150 L718 52 L751 150 L751 245
          L795 245 L795 165 L826 88 L857 165 L857 280
          L908 280 L908 215 L938 145 L968 215 L968 320
          L1022 320 L1022 260 L1048 195 L1074 260 L1074 355
          L1135 355 L1135 305 L1158 250 L1181 305 L1181 388
          L1240 388 L1240 420 L1440 450 L1440 520 Z
        "
        fill="url(#castleBody)"
        stroke="#4866B0"
        strokeOpacity="0.65"
        strokeWidth="1.6"
      />

      {/* Fine spire needles */}
      <path
        d="M718 52 V24 M826 88 V62 M615 110 V86 M506 165 V144 M938 145 V122 M408 205 V186"
        stroke="#D5B16D"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Castle Gothic Windows — mathematically centered inside each tower */}
      {[
        // Far left tower (x: 220..260, center 240)
        { x: 235, y: 358, w: 10, h: 20 },
        // Left inner turret (x: 305..339, center 322)
        { x: 317, y: 332, w: 10, h: 20 },
        // Left-mid tower (x: 385..431, center 408)
        { x: 403, y: 296, w: 10, h: 22 },
        // Left grand tower (x: 478..534, center 506)
        { x: 490, y: 264, w: 10, h: 24 },
        { x: 512, y: 264, w: 10, h: 24 },
        // Left-center spire (x: 590..640, center 615)
        { x: 599, y: 222, w: 10, h: 24 },
        { x: 621, y: 222, w: 10, h: 24 },
        { x: 610, y: 272, w: 10, h: 24 },
        // Tallest central spire (x: 685..751, center 718)
        { x: 713, y: 168, w: 10, h: 22 },
        { x: 701, y: 214, w: 10, h: 24 },
        { x: 725, y: 214, w: 10, h: 24 },
        // Right-center spire (x: 795..857, center 826)
        { x: 809, y: 192, w: 10, h: 24 },
        { x: 833, y: 192, w: 10, h: 24 },
        { x: 821, y: 244, w: 10, h: 24 },
        // Right grand tower (x: 908..968, center 938)
        { x: 921, y: 238, w: 10, h: 24 },
        { x: 945, y: 238, w: 10, h: 24 },
        // Far right turret (x: 1022..1074, center 1048)
        { x: 1043, y: 282, w: 10, h: 22 },
        // Outer right turret (x: 1135..1181, center 1158)
        { x: 1153, y: 324, w: 10, h: 20 },
      ].map((win, idx) => (
        <g key={idx}>
          <circle
            cx={win.x + win.w / 2}
            cy={win.y + win.h / 2}
            r={win.h * 0.55}
            fill="url(#windowGlow)"
            opacity="0.22"
          />
          <path
            d={`M${win.x} ${win.y + win.h} V${win.y + win.w / 2} A${win.w / 2} ${win.w / 2} 0 0 1 ${win.x + win.w} ${win.y + win.w / 2} V${win.y + win.h} Z`}
            fill="#FFE3A1"
            opacity="0.9"
          />
        </g>
      ))}

      {withReflection && (
        <rect x="0" y="425" width="1440" height="35" fill="#0B1733" opacity="0.55" />
      )}

      {/* Grounding twilight mist */}
      <rect x="0" y="375" width="1440" height="85" fill="url(#castleMist)" />
    </svg>
  );
}
