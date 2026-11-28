"use client";

import React, { useEffect, useRef } from "react";

interface MagicCanvasProps {
  mode?: "stars" | "snow" | "gold-dust" | "aurora-snow";
  enableWandTrail?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  color: string;
  kind: "star" | "dust" | "snow" | "trail";
  life?: number;
  maxLife?: number;
}

export function MagicCanvas({
  mode = "stars",
  enableWandTrail = true,
  className = "",
}: MagicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isSmallScreen = width < 768;
    const baseCount = prefersReduced
      ? 35
      : isSmallScreen
      ? 48
      : 95;

    const particles: Particle[] = [];
    const trailParticles: Particle[] = [];

    const colors = {
      gold: "#FFE3A1",
      antique: "#D5B16D",
      icy: "#B8DFFF",
      white: "#F9F4E8",
    };

    for (let i = 0; i < baseCount; i++) {
      const isSnow =
        (mode === "snow" || mode === "aurora-snow") && i % 2 === 0;
      const isDust = mode === "gold-dust" && i % 3 !== 0;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: isSnow
          ? (Math.random() - 0.5) * 0.45
          : (Math.random() - 0.5) * 0.18,
        vy: isSnow
          ? 0.35 + Math.random() * 0.65
          : isDust
          ? -(0.12 + Math.random() * 0.32)
          : (Math.random() - 0.5) * 0.08,
        radius: isSnow
          ? 1.2 + Math.random() * 2.2
          : isDust
          ? 1 + Math.random() * 1.9
          : 0.7 + Math.random() * 1.5,
        alpha: 0.2 + Math.random() * 0.75,
        alphaDir: (Math.random() > 0.5 ? 1 : -1) * (0.005 + Math.random() * 0.01),
        color: isSnow
          ? i % 4 === 0
            ? colors.icy
            : colors.white
          : isDust
          ? i % 3 === 0
            ? colors.gold
            : colors.antique
          : i % 5 === 0
          ? colors.icy
          : colors.gold,
        kind: isSnow ? "snow" : isDust ? "dust" : "star",
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    let lastTrailTime = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced || !enableWandTrail || isSmallScreen) return;
      const now = performance.now();
      if (now - lastTrailTime < 22) return;
      lastTrailTime = now;

      for (let i = 0; i < 2; i++) {
        trailParticles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.3 - Math.random() * 0.8,
          radius: 1 + Math.random() * 2,
          alpha: 0.9,
          alphaDir: -0.02,
          color: Math.random() > 0.35 ? colors.gold : colors.icy,
          kind: "trail",
          life: 0,
          maxLife: 34 + Math.random() * 18,
        });
      }
      if (trailParticles.length > 75) {
        trailParticles.splice(0, trailParticles.length - 75);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReduced || !enableWandTrail) return;
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.25;
        const speed = 0.8 + Math.random() * 1.9;
        trailParticles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.3 + Math.random() * 2.1,
          alpha: 1,
          alphaDir: -0.025,
          color: i % 3 === 0 ? colors.icy : colors.gold,
          kind: "trail",
          life: 0,
          maxLife: 36 + Math.random() * 14,
        });
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha += p.alphaDir;
          if (p.alpha >= 0.95 || p.alpha <= 0.15) {
            p.alphaDir *= -1;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0.08, Math.min(1, p.alpha));
        ctx.fillStyle = p.color;
        if (p.kind !== "star" || p.radius > 1.3) {
          ctx.shadowBlur = p.kind === "snow" ? 6 : 10;
          ctx.shadowColor = p.color;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const tp = trailParticles[i];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.life = (tp.life ?? 0) + 1;
        const progress = tp.life / (tp.maxLife ?? 40);
        const currentAlpha = Math.max(0, 1 - progress);

        ctx.save();
        ctx.globalAlpha = currentAlpha;
        ctx.fillStyle = tp.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = tp.color;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.radius * (1 - progress * 0.45), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (progress >= 1) {
          trailParticles.splice(i, 1);
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mode, enableWandTrail]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 h-full w-full ${className}`}
    />
  );
}
