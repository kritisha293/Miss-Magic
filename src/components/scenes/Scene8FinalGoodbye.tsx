"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles, Flame } from "lucide-react";
import { birthdayConfig } from "@/config/birthdayConfig";
import { HogwartsCastleSvg } from "@/components/magic/HogwartsCastleSvg";
import { FlyingBroomWizard } from "@/components/magic/FlyingBroomWizard";
import { soundEngine } from "@/lib/soundEngine";

interface Scene8FinalGoodbyeProps {
  onReplay: () => void;
}

interface SkyLantern {
  id: number;
  leftPct: number;
  delay: number;
  duration: number;
  scale: number;
}

interface SkySpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

const INITIAL_LANTERNS: SkyLantern[] = [
  { id: 1, leftPct: 14, delay: 0, duration: 15, scale: 0.85 },
  { id: 2, leftPct: 32, delay: 2.4, duration: 17, scale: 0.72 },
  { id: 3, leftPct: 68, delay: 1.2, duration: 16, scale: 0.8 },
  { id: 4, leftPct: 84, delay: 3.1, duration: 14, scale: 0.9 },
];

export function Scene8FinalGoodbye({ onReplay }: Scene8FinalGoodbyeProps) {
  const { finalGoodbye } = birthdayConfig;
  const [lanterns, setLanterns] = useState<SkyLantern[]>(INITIAL_LANTERNS);
  const [litCount, setLitCount] = useState(0);
  const fireworkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<SkySpark[]>([]);

  useEffect(() => {
    const canvas = fireworkCanvasRef.current;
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
        s.vy += 0.035;
        s.vx *= 0.985;
        s.alpha -= 0.012;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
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

  const spawnFirework = (x?: number, y?: number) => {
    const canvas = fireworkCanvasRef.current;
    if (!canvas) return;
    const cx = x ?? canvas.width * (0.2 + Math.random() * 0.6);
    const cy = y ?? canvas.height * (0.18 + Math.random() * 0.35);
    const colors = ["#FFE3A1", "#B8DFFF", "#D5B16D", "#FFCAD4", "#FFFFFF"];

    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
      const speed = 1.2 + Math.random() * 3.8;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 2.2,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  };

  const handleSendLantern = (e?: React.MouseEvent<HTMLElement>) => {
    if (e) {
      e.stopPropagation();
    }
    soundEngine.playSparkle();
    soundEngine.playChime();
    setLitCount((prev) => prev + 1);
    setLanterns((prev) => [
      ...prev.slice(-14),
      {
        id: Date.now() + Math.random(),
        leftPct: 12 + Math.random() * 76,
        delay: 0,
        duration: 12 + Math.random() * 5,
        scale: 0.78 + Math.random() * 0.35,
      },
    ]);
    spawnFirework();
  };

  const handleSkyClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnFirework(e.clientX - rect.left, e.clientY - rect.top);
    soundEngine.playSparkle();
    setLitCount((prev) => prev + 1);
  };

  const handleReplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    soundEngine.playChime();
    onReplay();
  };

  return (
    <section
      id="final-goodbye"
      onClick={handleSkyClick}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-[linear-gradient(180deg,#080D20_0%,#0E1A3A_45%,#070C1E_100%)] pt-24 sm:pt-28"
    >
      {/* Magical Aurora Borealis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] overflow-hidden"
      >
        <div
          className="animate-aurora absolute -left-24 top-8 h-64 w-[130%] rounded-full blur-3xl"
          style={{
            background:
              "linear-gradient(90deg, rgba(184,223,255,0.18) 0%, rgba(124,212,216,0.22) 38%, rgba(255,227,161,0.16) 72%, rgba(184,223,255,0.12) 100%)",
          }}
        />
      </div>

      {/* Shooting Star Streak */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-10vw", y: "10vh", opacity: 0 }}
        animate={{
          x: ["0vw", "95vw"],
          y: ["8vh", "28vh"],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 7,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute left-0 top-0 z-10 h-[2px] w-28 rotate-[12deg] bg-gradient-to-r from-transparent via-[#FFE3A1] to-white blur-[0.5px]"
      />

      {/* Rising Glowing Sky Lanterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {lanterns.map((lantern) => (
          <motion.div
            key={lantern.id}
            initial={{ y: "88vh", opacity: 0 }}
            animate={{
              y: ["88vh", "-15vh"],
              x: [0, 14, -10, 8],
              opacity: [0, 0.95, 0.95, 0],
            }}
            transition={{
              duration: lantern.duration,
              delay: lantern.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${lantern.leftPct}%`,
              transform: `scale(${lantern.scale})`,
            }}
            className="absolute top-0"
          >
            <div className="relative flex flex-col items-center">
              <div className="h-10 w-8 rounded-t-xl rounded-b-md border border-[#FFE3A1]/70 bg-gradient-to-b from-[#FFCA7A] via-[#FFE3A1] to-[#D97C36] shadow-[0_0_24px_rgba(255,210,120,0.65)]" />
              <div className="h-2 w-2 rounded-full bg-[#FFFDF2] blur-[1px]" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sky Fireworks Canvas */}
      <canvas
        ref={fireworkCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Harry Potter soaring on his broomstick beneath the aurora */}
      <FlyingBroomWizard
        className="top-12 sm:top-16 opacity-90"
        durationSeconds={19}
        delaySeconds={0}
      />

      {/* Warm, Simple Closing Message */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9 }}
        className="relative z-20 mx-auto max-w-2xl px-4 text-center sm:px-8"
      >
        <div className="space-y-2.5 font-story text-xl leading-relaxed text-[#E9F2FF] sm:text-3xl">
          {finalGoodbye.poeticLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 * i }}
              className={
                i === finalGoodbye.poeticLines.length - 1
                  ? "font-semibold italic text-[#FFE3A1]"
                  : ""
              }
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="font-display gold-shimmer-text mt-6 text-3xl font-bold tracking-wider sm:text-5xl"
        >
          {finalGoodbye.birthdayLine}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.75 }}
          className="font-story mt-4 text-lg italic text-[#B8DFFF]/90 sm:text-2xl"
        >
          {finalGoodbye.closingLine}
        </motion.p>

        {/* Interactive Sky Lantern + Replay Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.95 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={handleSendLantern}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFE3A1]/75 bg-gradient-to-r from-[#531C32] to-[#6E2542] px-6 py-3 font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#FFE3A1] shadow-[0_0_28px_rgba(255,227,161,0.3)] transition-all hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(255,227,161,0.5)] cursor-pointer"
          >
            <Flame className="h-4 w-4 text-[#FFE3A1]" />
            <span>Send a Sky Lantern</span>
            {litCount > 0 && (
              <span className="rounded-full bg-[#080D20]/80 px-2 py-0.5 text-[10px] text-[#B8DFFF]">
                {litCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#D5B16D]/75 bg-[#0D1631]/85 px-7 py-3 font-display text-xs font-semibold tracking-[0.2em] text-[#FFE3A1] shadow-[0_0_28px_rgba(184,223,255,0.2)] backdrop-blur-md transition-all duration-300 hover:border-[#FFE3A1] hover:bg-[#192852] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
            <span>{finalGoodbye.replayLabel}</span>
            <Sparkles className="h-4 w-4 text-[#B8DFFF]" />
          </button>
        </motion.div>

        <p className="mt-3 text-xs tracking-wider text-[#B8DFFF]/70">
          Tip: Tap anywhere in the night sky for birthday fireworks ✨
        </p>
      </motion.div>

      {/* Full Uncropped Hogwarts Castle Silhouette anchored cleanly below */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-4 w-full bg-gradient-to-b from-transparent via-transparent to-[#070C1E]"
      >
        <HogwartsCastleSvg
          withReflection
          className="mx-auto h-auto w-full"
        />
      </div>
    </section>
  );
}
