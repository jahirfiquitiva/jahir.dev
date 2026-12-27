'use client';

import { useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { type ReactNode, useEffect, useRef } from 'react';

import cx from '@/utils/cx';

import { LAND_MASK } from './land-mask';

const DEG = Math.PI / 180;
const HOME = { lon: 5.3, lat: 52.15 }; // the Netherlands
const VIEW_LAT = 24;
const VIEW_LON = 12;
const SWAY = 26; // degrees of slow east-west sway

const buildDots = () => {
  const bin = atob(LAND_MASK);
  const isLand = (lon: number, lat: number) => {
    const col = Math.min(179, Math.floor((lon + 180) / 2));
    const row = Math.min(89, Math.floor((90 - lat) / 2));
    const k = row * 180 + col;
    return (bin.charCodeAt(k >> 3) >> (k & 7)) & 1;
  };
  const dots: Array<[number, number]> = [];
  const step = 1.5;
  for (let lat = -84; lat <= 84; lat += step) {
    const count = Math.round((360 * Math.cos(lat * DEG)) / step);
    for (let i = 0; i < count; i++) {
      const lon = -180 + (i + 0.5) * (360 / count);
      if (isLand(lon, lat)) dots.push([lon * DEG, lat * DEG]);
    }
  }
  return dots;
};

interface GlobeProps {
  className?: string;
  label: ReactNode;
}

// A dotted orthographic globe that sways around Europe and keeps a pin
// (with its HTML label) on the Netherlands.
export const Globe = ({ className, label }: GlobeProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const dark = resolvedTheme !== 'light';
    const ink = dark ? '235, 232, 224' : '24, 26, 20';
    const accent = dark ? '184, 243, 90' : '77, 124, 15';
    const dots = buildDots();
    let size = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = wrap.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    };

    const draw = (now: number) => {
      const t = reduceMotion ? 0 : (now - start) / 1000;
      const lon0 = (VIEW_LON + Math.sin(t * 0.12) * SWAY) * DEG;
      const lat0 = VIEW_LAT * DEG;
      const sinLat0 = Math.sin(lat0);
      const cosLat0 = Math.cos(lat0);
      const r = (size / 2 - 1) * dpr;
      const c = (size / 2) * dpr;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const body = ctx.createRadialGradient(
        c - r * 0.35,
        c - r * 0.45,
        r * 0.1,
        c,
        c,
        r,
      );
      body.addColorStop(0, `rgba(${accent}, ${dark ? 0.1 : 0.08})`);
      body.addColorStop(1, `rgba(${accent}, 0.01)`);
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fillStyle = body;
      ctx.fill();
      ctx.lineWidth = dpr;
      ctx.strokeStyle = `rgba(${accent}, 0.35)`;
      ctx.stroke();

      const project = (lon: number, lat: number) => {
        const cosLat = Math.cos(lat);
        const dl = lon - lon0;
        const x = cosLat * Math.sin(dl);
        const y = cosLat0 * Math.sin(lat) - sinLat0 * cosLat * Math.cos(dl);
        const z = sinLat0 * Math.sin(lat) + cosLat0 * cosLat * Math.cos(dl);
        return { x: c + x * r, y: c - y * r, z };
      };

      const dotR = Math.max(0.9, size / 420) * dpr;
      for (const [lon, lat] of dots) {
        const p = project(lon, lat);
        if (p.z <= 0) continue;
        ctx.globalAlpha = 0.15 + p.z * 0.75;
        ctx.fillStyle = `rgb(${ink})`;
        ctx.fillRect(p.x - dotR / 2, p.y - dotR / 2, dotR, dotR);
      }
      ctx.globalAlpha = 1;

      const pin = project(HOME.lon * DEG, HOME.lat * DEG);
      const pulse = reduceMotion ? 0.5 : (t * 0.6) % 1;
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, (5 + pulse * 14) * dpr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accent}, ${0.7 * (1 - pulse)})`;
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, 5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${accent})`;
      ctx.fill();

      if (labelRef.current) {
        labelRef.current.style.transform =
          `translate(${pin.x / dpr}px, ${pin.y / dpr}px) ` +
          'translate(-50%, calc(-100% - 1.25rem))';
      }

      if (!reduceMotion && visible) raf = requestAnimationFrame(draw);
    };

    resize();
    draw(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion || !visible) draw(performance.now());
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible && !reduceMotion) {
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [resolvedTheme, reduceMotion]);

  return (
    <div ref={wrapRef} className={cx('relative aspect-square', className)}>
      <canvas
        ref={canvasRef}
        className={'absolute inset-0 size-full'}
        aria-hidden={'true'}
      />
      <div
        ref={labelRef}
        className={'absolute left-0 top-0 will-change-transform'}
      >
        {label}
      </div>
    </div>
  );
};
