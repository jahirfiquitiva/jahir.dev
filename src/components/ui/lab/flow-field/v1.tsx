'use client';

import { useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

import { OutlinedButton } from '@/components/atoms/button';

const PALETTES = {
  light: ['#CC404E', '#004FB0', '#ec4899'],
  dark: ['#34d399', '#93c5fd', '#f472b6'],
};

const STATIC_FRAMES = 160;

interface Particle {
  x: number;
  y: number;
  life: number;
  color: number;
}

const randomSeed = () => Math.random() * 1000;

// Lab versions are snapshots: v2 gets its own file, so v1 stays playable as is.
export const FlowFieldV1 = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [seed, setSeed] = useState(randomSeed);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const syncRef = useRef<() => void>();
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const isDark = resolvedTheme === 'dark';
    const palette = PALETTES[isDark ? 'dark' : 'light'];
    let width = 0;
    let height = 0;
    let particles: Array<Particle> = [];
    let frame = 0;
    let visible = true;
    let t = 0;

    const spawn = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      life: 80 + Math.random() * 220,
      color: Math.floor(Math.random() * palette.length),
    });

    const angleAt = (x: number, y: number) => {
      const s = 0.004;
      return (
        (Math.sin(x * s + seed + t * 0.6) +
          Math.cos(y * s * 1.3 - seed - t * 0.4) +
          Math.sin((x + y) * s * 0.7 + seed * 2 + t * 0.25)) *
        Math.PI *
        0.75
      );
    };

    const step = () => {
      t += 0.004;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(0,0,0,0.09)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 1.25;
      ctx.globalAlpha = isDark ? 0.7 : 0.6;

      particles.forEach((p, i) => {
        const angle = angleAt(p.x, p.y);
        const x = p.x + Math.cos(angle) * 1.2;
        const y = p.y + Math.sin(angle) * 1.2;
        ctx.strokeStyle = palette[p.color];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(x, y);
        ctx.stroke();

        p.x = x;
        p.y = y;
        p.life -= 1;
        if (p.life <= 0 || x < 0 || x > width || y < 0 || y > height) {
          particles[i] = spawn();
        }
      });
    };

    const loop = () => {
      step();
      frame = requestAnimationFrame(loop);
    };

    // Runs the loop only while it is wanted, on screen and in an active tab.
    const sync = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion || !playingRef.current) return;
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      if (canvas.clientWidth === width && canvas.clientHeight === height) {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.round((width * height) / 500), 900);
      particles = Array.from({ length: count }, spawn);
      // A still frame for reduced motion, and so a paused canvas isn't blank.
      if (reduceMotion || !playingRef.current) {
        for (let i = 0; i < STATIC_FRAMES; i++) step();
      }
    };

    resize();
    syncRef.current = sync;
    sync();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener('visibilitychange', sync);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [seed, resolvedTheme, reduceMotion]);

  const togglePlaying = () => {
    playingRef.current = !playing;
    setPlaying(!playing);
    syncRef.current?.();
  };

  return (
    <div className={'flex flex-col'}>
      <canvas
        ref={canvasRef}
        role={'img'}
        aria-label={'Colored particles tracing flowing lines'}
        className={'block h-80 w-full bg-background tablet-sm:h-96'}
      />
      <div
        className={
          'flex flex-wrap items-center gap-3 border-t border-divider p-3 tablet-sm:p-4'
        }
      >
        <OutlinedButton
          title={'New pattern'}
          onClick={() => setSeed(randomSeed())}
          data-umami-event={'Lab: new flow field pattern'}
        >
          New pattern
        </OutlinedButton>
        <OutlinedButton
          title={playing ? 'Pause' : 'Play'}
          onClick={togglePlaying}
          className={'motion-reduce:hidden'}
        >
          {playing ? 'Pause' : 'Play'}
        </OutlinedButton>
      </div>
    </div>
  );
};
