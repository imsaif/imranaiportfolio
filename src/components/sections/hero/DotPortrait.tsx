'use client';

import { useEffect, useRef } from 'react';

/**
 * The line-art portrait redrawn as a field of dots. Dots near the pointer push
 * away and spring back, so it reacts without pretending to be a face that
 * watches you.
 *
 * The drawing is sampled once on a grid; each cell becomes a dot sized by how
 * dark that cell is. The animation loop only runs while something is moving,
 * so an idle page costs nothing. Static on touch screens and for anyone who
 * asked for reduced motion.
 */
const SRC = '/images/profile/imran-face.png';
const STEP = 6; // source pixels per dot
const COLOR = '#162036';
const RADIUS = 46; // CSS px around the pointer that feel the push
const PUSH = 16; // CSS px of the strongest push
const SPRING = 0.12;
const DAMPING = 0.78;

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number };

export default function DotPortrait({ width, height, className = '' }: { width: number; height: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches;
    let dots: Dot[] = [];
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    let cancelled = false;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = COLOR;
      ctx.beginPath();
      for (const d of dots) {
        ctx.moveTo(d.x + d.r, d.y);
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const tick = () => {
      let moving = false;
      for (const d of dots) {
        let tx = d.hx;
        let ty = d.hy;
        if (pointer) {
          const dx = d.hx - pointer.x;
          const dy = d.hy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS && dist > 0.01) {
            const f = (1 - dist / RADIUS) ** 2 * PUSH;
            tx += (dx / dist) * f;
            ty += (dy / dist) * f;
          }
        }
        d.vx = (d.vx + (tx - d.x) * SPRING) * DAMPING;
        d.vy = (d.vy + (ty - d.y) * SPRING) * DAMPING;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) > 0.02 || Math.abs(d.vy) > 0.02 || Math.abs(d.x - tx) > 0.1 || Math.abs(d.y - ty) > 0.1) moving = true;
      }
      draw();
      frame = moving || pointer ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const img = new Image();
    img.src = SRC;
    img.onload = () => {
      if (cancelled) return;
      const cols = Math.floor(img.width / STEP);
      const rows = Math.floor(img.height / STEP);
      const sample = document.createElement('canvas');
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext('2d');
      if (!sctx) return;
      // Downscaling averages each cell, which is exactly the darkness we want.
      sctx.drawImage(img, 0, 0, cols, rows);
      const data = sctx.getImageData(0, 0, cols, rows).data;
      const cell = Math.min(width / cols, height / rows);
      const ox = (width - cols * cell) / 2;
      const oy = (height - rows * cell) / 2;
      const maxR = cell * 0.56;
      dots = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const dark = 1 - (data[i]! * 0.299 + data[i + 1]! * 0.587 + data[i + 2]! * 0.114) / 255;
          if (dark < 0.08) continue;
          const hx = ox + (x + 0.5) * cell;
          const hy = oy + (y + 0.5) * cell;
          dots.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, r: Math.max(0.45, maxR * Math.sqrt(Math.min(1, dark * 1.35))) });
        }
      }
      draw();
    };

    if (still) {
      return () => {
        cancelled = true;
      };
    }

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      // Only react when the pointer is on or near the portrait.
      if (x < -RADIUS || y < -RADIUS || x > r.width + RADIUS || y > r.height + RADIUS) {
        if (pointer) {
          pointer = null;
          wake();
        }
        return;
      }
      pointer = { x: (x / r.width) * width, y: (y / r.height) * height };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Portrait of Imran Mohammed drawn in dots"
      className={className}
      style={{ width, height }}
    />
  );
}
