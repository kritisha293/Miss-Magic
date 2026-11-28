"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Volume2, Wand2 } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { soundEngine } from "@/lib/soundEngine";

type CharacterId =
  | "harry"
  | "ron"
  | "hermione"
  | "hagrid"
  | "dumbledore"
  | "dobby";

function AnimatedCharacterSvg({
  id,
  isActive,
}: {
  id: CharacterId;
  isActive: boolean;
}) {
  switch (id) {
    case "harry":
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          {/* Warm aura behind wand */}
          <motion.circle
            cx="144"
            cy="72"
            r={isActive ? 22 : 14}
            fill="#FFE3A1"
            fillOpacity={isActive ? 0.35 : 0.18}
            animate={{ scale: [0.9, 1.18, 0.9] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.g
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Robe */}
            <path
              d="M54 195 L64 118 Q90 110 116 118 L126 195 Z"
              fill="#151B30"
              stroke="#D5B16D"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            {/* Gryffindor crimson & gold scarf */}
            <path
              d="M68 116 Q90 126 112 116 L108 134 Q90 140 72 134 Z"
              fill="#7A1C32"
            />
            <rect x="92" y="128" width="12" height="38" rx="3" fill="#7A1C32" />
            <line x1="92" y1="138" x2="104" y2="138" stroke="#FFE3A1" strokeWidth="2.5" />
            <line x1="92" y1="150" x2="104" y2="150" stroke="#FFE3A1" strokeWidth="2.5" />

            {/* Wand arm raised */}
            <path d="M112 126 L132 95" stroke="#18213B" strokeWidth="9" strokeLinecap="round" />
            <circle cx="133" cy="93" r="4.5" fill="#F2CFAF" />
            <line x1="133" y1="93" x2="144" y2="72" stroke="#C98F49" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="144" cy="72" r="4" fill="#FFF7D6" />

            {/* Head & Messy Hair */}
            <circle cx="90" cy="84" r="24" fill="#F5D3B3" />
            <path
              d="M64 82 C62 56, 82 48, 96 52 C110 50, 118 66, 115 80 C110 70, 102 65, 92 68 C84 64, 72 68, 64 82 Z"
              fill="#141824"
            />
            {/* Tiny Lightning Scar */}
            <path d="M95 66 L92 71 L96 72 L93 77" stroke="#D58A52" strokeWidth="1.5" strokeLinecap="round" />
            {/* Round Glasses */}
            <circle cx="80" cy="85" r="7.5" stroke="#D5B16D" strokeWidth="2" fill="#0B132B" fillOpacity="0.22" />
            <circle cx="100" cy="85" r="7.5" stroke="#D5B16D" strokeWidth="2" fill="#0B132B" fillOpacity="0.22" />
            <line x1="87.5" y1="85" x2="92.5" y2="85" stroke="#D5B16D" strokeWidth="1.8" />
            <circle cx="80" cy="85" r="2" fill="#1F2937" />
            <circle cx="100" cy="85" r="2" fill="#1F2937" />
            {/* Warm Smile */}
            <path d="M84 97 Q90 102 96 97" stroke="#9B6046" strokeWidth="1.8" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case "ron":
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          <motion.g
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Cozy Maroon Weasley Knitted Sweater */}
            <path
              d="M52 195 L62 118 Q90 110 118 118 L128 195 Z"
              fill="#6E1E2B"
              stroke="#D5B16D"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {/* Signature Golden 'R' on Sweater */}
            <text
              x="90"
              y="162"
              textAnchor="middle"
              fill="#FFE3A1"
              fontSize="26"
              fontWeight="bold"
              fontFamily="Georgia, serif"
            >
              R
            </text>

            {/* Head & Tousled Ginger Hair */}
            <circle cx="90" cy="84" r="23" fill="#F6D5B8" />
            <path
              d="M64 82 C62 54, 84 46, 98 52 C112 50, 118 65, 115 80 C109 69, 100 66, 90 69 C80 65, 72 70, 64 82 Z"
              fill="#C45324"
            />
            {/* Freckles */}
            <circle cx="77" cy="91" r="1" fill="#C47850" />
            <circle cx="81" cy="93" r="1" fill="#C47850" />
            <circle cx="99" cy="93" r="1" fill="#C47850" />
            <circle cx="103" cy="91" r="1" fill="#C47850" />
            {/* Eyes & Friendly Grin */}
            <circle cx="81" cy="84" r="2.3" fill="#2A1C14" />
            <circle cx="99" cy="84" r="2.3" fill="#2A1C14" />
            <path
              d="M83 97 Q90 103 97 96"
              stroke="#A35D43"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Wand with warm playful sparks */}
            <path
              d="M114 134 L138 102"
              stroke="#8B5A2B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <motion.circle
              cx="140"
              cy="98"
              r="4"
              fill="#FFE3A1"
              animate={{ scale: [0.85, 1.3, 0.85], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Pentagon Chocolate Frog Treat Box in Left Hand */}
            <motion.g
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "48px 152px" }}
            >
              <polygon
                points="48,136 62,146 57,162 39,162 34,146"
                fill="#441A4E"
                stroke="#D5B16D"
                strokeWidth="1.5"
              />
              <circle cx="48" cy="150" r="3" fill="#FFE3A1" />
            </motion.g>
          </motion.g>
        </svg>
      );

    case "hermione":
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Chestnut flowing hair behind */}
            <path
              d="M54 88 C46 112, 54 140, 66 146 L114 146 C126 140, 134 112, 126 88 C122 58, 58 58, 54 88 Z"
              fill="#5A3320"
            />
            {/* Hogwarts Robe & Sweater */}
            <path
              d="M54 195 L64 118 Q90 110 116 118 L126 195 Z"
              fill="#191E34"
              stroke="#D5B16D"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <polygon points="82,118 98,118 90,140" fill="#EAE2D3" />
            <polygon points="87,120 93,120 91,138 89,138" fill="#7A1C32" />

            {/* Head */}
            <circle cx="90" cy="84" r="23" fill="#F6D5B8" />
            {/* Top curls */}
            <path
              d="M65 80 C65 56, 88 52, 92 60 C98 52, 115 58, 115 80 C108 70, 97 68, 90 73 C82 68, 72 70, 65 80 Z"
              fill="#6C3E27"
            />
            <circle cx="81" cy="85" r="2.3" fill="#2A1C14" />
            <circle cx="99" cy="85" r="2.3" fill="#2A1C14" />
            <path d="M84 96 Q90 101 96 96" stroke="#A65E4E" strokeWidth="1.8" strokeLinecap="round" />

            {/* Floating Enchanted Spellbook */}
            <motion.g
              animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "126px 128px" }}
            >
              <path
                d="M106 138 Q120 132 132 138 Q144 132 156 138 V112 Q144 106 132 112 Q120 106 106 112 Z"
                fill="#F4E5C6"
                stroke="#D5B16D"
                strokeWidth="1.8"
              />
              <line x1="132" y1="112" x2="132" y2="138" stroke="#9D7238" strokeWidth="1.4" />
              <circle cx="132" cy="99" r="3" fill="#FFE3A1" />
            </motion.g>
          </motion.g>
        </svg>
      );

    case "hagrid":
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Broad Moleskin Coat */}
            <path
              d="M36 196 L48 106 Q90 94 132 106 L144 196 Z"
              fill="#3A251B"
              stroke="#8A6142"
              strokeWidth="1.6"
            />
            <line x1="90" y1="110" x2="90" y2="196" stroke="#24150F" strokeWidth="2" />

            {/* Wild Bushy Hair & Giant Beard */}
            <circle cx="90" cy="74" r="34" fill="#3D2618" />
            <circle cx="90" cy="74" r="20" fill="#F0C7A5" />
            {/* Bushy Beard overlapping chin */}
            <path
              d="M64 80 C62 116, 76 132, 90 134 C104 132, 118 116, 116 80 Q90 92 64 80 Z"
              fill="#3D2618"
            />
            {/* Kind twinkling eyes */}
            <circle cx="82" cy="71" r="2.4" fill="#1E1410" />
            <circle cx="98" cy="71" r="2.4" fill="#1E1410" />
            <circle cx="82.7" cy="70.3" r="0.8" fill="#FFFFFF" />
            <circle cx="98.7" cy="70.3" r="0.8" fill="#FFFFFF" />

            {/* Swaying Warm Brass Lantern in Left Hand */}
            <motion.g
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "40px 136px" }}
            >
              <circle cx="40" cy="158" r="19" fill="#FFE3A1" fillOpacity="0.24" />
              <line x1="40" y1="136" x2="40" y2="146" stroke="#D5B16D" strokeWidth="2" />
              <rect
                x="31"
                y="146"
                width="18"
                height="24"
                rx="3"
                fill="#FFE3A1"
                fillOpacity="0.85"
                stroke="#8F6732"
                strokeWidth="2"
              />
              <path d="M36 158 C36 152, 44 152, 44 158 C44 163, 40 165, 40 165 C40 165, 36 163, 36 158 Z" fill="#FFFDF5" />
            </motion.g>

            {/* Cute Pink & Green-Icing Birthday Cake Box in Right Hand */}
            <g transform="translate(122, 144)">
              <rect x="0" y="6" width="28" height="20" rx="4" fill="#D98CA3" stroke="#FFE3A1" strokeWidth="1.4" />
              <path d="M0 12 Q7 17 14 12 Q21 17 28 12" stroke="#9EE0B5" strokeWidth="2.2" fill="none" />
              <circle cx="14" cy="2" r="2.5" fill="#FFE3A1" />
            </g>
          </motion.g>
        </svg>
      );

    case "dumbledore":
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          <motion.g
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Starry Midnight Blue & Gold Wizard Robes */}
            <path
              d="M50 196 L62 112 Q90 102 118 112 L130 196 Z"
              fill="#182959"
              stroke="#D5B16D"
              strokeWidth="1.8"
            />
            {/* Tiny stars on robe */}
            <circle cx="72" cy="156" r="1.8" fill="#FFE3A1" />
            <circle cx="110" cy="168" r="1.8" fill="#B8DFFF" />
            <circle cx="105" cy="142" r="1.5" fill="#FFE3A1" />

            {/* Long Flowing Silver-White Beard */}
            <path
              d="M72 95 C70 135, 80 162, 90 170 C100 162, 110 135, 108 95 Z"
              fill="#E9EDF5"
            />
            {/* Head */}
            <circle cx="90" cy="82" r="21" fill="#F5D3B8" />
            {/* Half-moon spectacles */}
            <path d="M75 82 A6 5 0 0 0 87 82 Z" fill="#B8DFFF" fillOpacity="0.45" stroke="#D5B16D" strokeWidth="1.4" />
            <path d="M93 82 A6 5 0 0 0 105 82 Z" fill="#B8DFFF" fillOpacity="0.45" stroke="#D5B16D" strokeWidth="1.4" />
            <circle cx="81" cy="81" r="1.8" fill="#1F2937" />
            <circle cx="99" cy="81" r="1.8" fill="#1F2937" />

            {/* Pointed Wizard Hat with Gold Band */}
            <path d="M62 66 L90 22 L118 66 Z" fill="#1D2F66" stroke="#D5B16D" strokeWidth="1.6" />
            <ellipse cx="90" cy="66" rx="34" ry="7" fill="#1D2F66" stroke="#D5B16D" strokeWidth="1.6" />

            {/* Wand casting twinkling stars */}
            <line x1="118" y1="128" x2="146" y2="86" stroke="#E0C398" strokeWidth="2.8" strokeLinecap="round" />
            <motion.polygon
              animate={{ scale: [0.85, 1.25, 0.85], rotate: [0, 20, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "148px 76px" }}
              points="148,66 151,73 158,74 152,79 154,86 148,82 142,86 144,79 138,74 145,73"
              fill="#FFE3A1"
            />
          </motion.g>
        </svg>
      );

    case "dobby":
    default:
      return (
        <svg viewBox="0 0 180 210" className="h-24 w-24 sm:h-28 sm:w-28" fill="none">
          <motion.g
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Cozy Pillowcase Tunic */}
            <path
              d="M66 194 L72 126 Q90 120 108 126 L114 194 Z"
              fill="#CFC2AA"
              stroke="#9D8968"
              strokeWidth="1.5"
            />
            {/* Big Pointed Elf Ears */}
            <motion.path
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "68px 94px" }}
              d="M70 92 L32 82 L64 106 Z"
              fill="#DFC4A6"
              stroke="#B89674"
              strokeWidth="1.2"
            />
            <motion.path
              animate={{ rotate: [3, -3, 3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "112px 94px" }}
              d="M110 92 L148 82 L116 106 Z"
              fill="#DFC4A6"
              stroke="#B89674"
              strokeWidth="1.2"
            />

            {/* Head */}
            <ellipse cx="90" cy="96" rx="22" ry="20" fill="#E6CCB0" />
            {/* Huge Expressive Emerald Eyes */}
            <circle cx="80" cy="94" r="6.5" fill="#FFFFFF" />
            <circle cx="100" cy="94" r="6.5" fill="#FFFFFF" />
            <circle cx="80.5" cy="94" r="4" fill="#3B8E5B" />
            <circle cx="100.5" cy="94" r="4" fill="#3B8E5B" />
            <circle cx="81.5" cy="92.5" r="1.5" fill="#FFFFFF" />
            <circle cx="101.5" cy="92.5" r="1.5" fill="#FFFFFF" />
            {/* Cute nose & happy grin */}
            <path d="M88 99 L90 104 L92 99" stroke="#B89674" strokeWidth="1.5" fill="none" />
            <path d="M82 108 Q90 113 98 108" stroke="#9A7255" strokeWidth="1.6" strokeLinecap="round" />

            {/* Lucky Striped Birthday Sock held happily */}
            <g transform="translate(114, 128) rotate(12)">
              <path
                d="M0 0 H12 V20 C12 25, 22 25, 22 30 C22 34, 15 35, 8 33 C2 31, 0 26, 0 20 Z"
                fill="#8E223B"
                stroke="#FFE3A1"
                strokeWidth="1.4"
              />
              <line x1="0" y1="7" x2="12" y2="7" stroke="#FFE3A1" strokeWidth="2.5" />
              <line x1="0" y1="14" x2="12" y2="14" stroke="#B8DFFF" strokeWidth="2.5" />
            </g>

            {/* Elf Magic Snap Sparkles */}
            <circle cx="48" cy="134" r="3" fill="#FFE3A1" />
            <circle cx="40" cy="122" r="2" fill="#B8DFFF" />
          </motion.g>
        </svg>
      );
  }
}

export function SceneWizardingFriends() {
  const [activeId, setActiveId] = useState<CharacterId>("harry");
  const [speakingId, setSpeakingId] = useState<CharacterId | null>(null);
  const { wizardingFriends } = birthdayConfig;

  const activeCharacter =
    wizardingFriends.characters.find((c) => c.id === activeId) ??
    wizardingFriends.characters[0];

  useEffect(() => {
    soundEngine.preloadVoices();
    return () => {
      soundEngine.stopSpeaking();
    };
  }, []);

  const handleSelect = (
    char: (typeof wizardingFriends.characters)[number]
  ) => {
    setActiveId(char.id);
    setSpeakingId(char.id);
    soundEngine.playSparkle();
    soundEngine.speakCharacterLine(char.id, char.greeting, () => {
      setSpeakingId((prev) => (prev === char.id ? null : prev));
    });
  };

  return (
    <section
      id="wizarding-friends"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#17234B_0%,#0C142B_58%,#080D20_100%)] px-4 py-14 sm:px-8 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-display text-xs uppercase tracking-[0.26em] text-[#B8DFFF]/85">
            {wizardingFriends.sectionEyebrow}
          </span>
          <h2 className="font-display gold-shimmer-text mt-2 text-2xl font-semibold tracking-wide sm:text-4xl">
            {wizardingFriends.title}
          </h2>
          <p className="font-story mt-2.5 text-base italic leading-relaxed text-[#E7ECF8]/80 sm:text-lg">
            {wizardingFriends.subtitle}
          </p>
        </motion.div>

        {/* 6 Animated Hogwarts Characters in Compact Gothic Arched Alcoves */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {wizardingFriends.characters.map((char, idx) => {
            const isSelected = activeId === char.id;
            return (
              <motion.button
                key={char.id}
                type="button"
                onClick={() => handleSelect(char)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className={`group relative flex cursor-pointer flex-col items-center rounded-t-[48px] rounded-b-xl border px-2.5 pt-4 pb-3.5 text-center transition-all duration-300 focus:outline-none ${
                  isSelected
                    ? "border-[#FFE3A1] bg-[#142047]/90 shadow-[0_0_32px_rgba(255,227,161,0.28)]"
                    : "border-[#D5B16D]/30 bg-[#0B132B]/75 hover:border-[#D5B16D]/70 hover:bg-[#101B38]/85"
                }`}
              >
                {/* Pointed Gothic inner arch line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-t-[42px] rounded-b-lg border border-[#D5B16D]/20"
                />

                <AnimatedCharacterSvg id={char.id} isActive={isSelected} />

                <h3 className="font-display mt-1.5 text-xs font-semibold tracking-wider text-[#FFE3A1] sm:text-[13px]">
                  {char.name}
                </h3>
                <p className="font-story mt-0.5 line-clamp-1 text-xs italic text-[#B8DFFF]/85">
                  {char.role}
                </p>

                <span
                  className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-[9px] uppercase tracking-[0.16em] transition-colors ${
                    isSelected
                      ? "bg-[#531C32] text-[#FFE3A1]"
                      : "bg-[#080D20]/70 text-[#D5B16D] group-hover:text-[#FFE3A1]"
                  }`}
                >
                  {speakingId === char.id ? (
                    <Volume2 className="h-2.5 w-2.5 animate-pulse" />
                  ) : (
                    <Wand2 className="h-2.5 w-2.5" />
                  )}
                  {speakingId === char.id
                    ? "Speaking..."
                    : isSelected
                    ? "Tap to Replay"
                    : "Tap to Speak"}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Spotlight Greeting Scroll for the Active Character */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCharacter.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-7 max-w-2xl rounded-2xl border border-[#D5B16D]/45 bg-[#0D1631]/85 px-5 py-4 text-center shadow-[0_14px_40px_rgba(4,7,18,0.65)] backdrop-blur-md sm:px-8 sm:py-5"
          >
            <div className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.22em] text-[#FFE3A1]">
              <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF]" />
              <span>
                {activeCharacter.name} says to {wizardingFriends.targetName}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#B8DFFF]" />
            </div>
            <p className="font-story mt-2 text-lg italic leading-relaxed text-[#F9F2E3] sm:text-xl">
              &ldquo;{activeCharacter.greeting}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
