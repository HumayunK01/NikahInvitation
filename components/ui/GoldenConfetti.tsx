"use client";

import React, { useEffect, useRef } from "react";

interface GoldenConfettiProps {
  /** Total animation duration before stopping in ms */
  durationMs?: number;
  /** Number of particles to burst */
  particleCount?: number;
  /** Custom canvas className */
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  width: number;
  height: number;
  color: string;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  shape: "rect" | "circle" | "diamond";
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
}

const GOLD_PALETTE = [
  "#d4af37", // Metallic Rich Gold
  "#f5c35a", // Warm Luminous Gold
  "#ffd700", // Bright Pure Gold
  "#e8ca6e", // Soft Champagne
  "#b59560", // Classic Islamic Royal Gold
  "#fff4c4", // Brilliant White-Gold Glint
  "#c59b6d", // Warm Rose-Bronze Gold
];

export default function GoldenConfetti({
  durationMs = 4500,
  particleCount = 100,
  className = "fixed inset-0 pointer-events-none z-50",
}: GoldenConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isRunning = true;
    const startTime = performance.now();

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Set high-DPI canvas dimensions
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // Origin: bursting from the modal center / seal area
    const originX = width / 2;
    const originY = height * 0.38;

    // Generate confetti particles
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.random() * 1.6 - 0.8) * Math.PI - Math.PI / 2; // Fan upwards and outward
      const speed = 5 + Math.random() * 9.5;
      const shapeRand = Math.random();
      const shape = shapeRand > 0.35 ? "rect" : shapeRand > 0.15 ? "diamond" : "circle";
      const size = shape === "rect" ? 6 + Math.random() * 7 : 4 + Math.random() * 6;

      particles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 30,
        size,
        width: size,
        height: shape === "rect" ? size * (0.6 + Math.random() * 0.6) : size,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3.5,
        vy: Math.sin(angle) * speed - 1.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.18,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.05 + Math.random() * 0.1,
        shape,
        alpha: 1,
        decay: 0.0025 + Math.random() * 0.0035,
        gravity: 0.18 + Math.random() * 0.12,
        drag: 0.982,
      });
    }

    // Animation Loop
    const render = (now: number) => {
      if (!isRunning) return;

      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);

      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Apply physics
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(p.tilt) * 0.8; // Gentle horizontal sway/wobble
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        // Fade out as duration nears end
        if (progress > 0.7) {
          p.alpha -= p.decay * 3;
        }

        if (p.alpha <= 0 || p.y > height + 20) {
          continue;
        }

        aliveCount++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // 3D tumble projection (scaleY flips as tilt rotates)
        const scaleY = Math.cos(p.tilt);
        ctx.scale(1, Math.abs(scaleY) < 0.1 ? 0.1 : scaleY);

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        // Shimmer glint highlight when facing viewer
        if (Math.abs(scaleY) > 0.85) {
          ctx.shadowColor = "#fff8db";
          ctx.shadowBlur = 4;
        } else {
          ctx.shadowBlur = 0;
        }

        if (p.shape === "rect") {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "diamond") {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.7, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.7, 0);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }

      if (progress < 1 && aliveCount > 0) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [durationMs, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
    />
  );
}
