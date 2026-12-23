'use client';

import React, { useEffect, useRef } from 'react';
import { usePrefsStore } from '../../../store/prefs';
import { getAccentPreset } from '../../../lib/colors';
import './pixelAnimate.css';

interface PixelWallpaperProps {
  reducedMotion?: boolean;
}

export const PixelWallpaper: React.FC<PixelWallpaperProps> = ({ reducedMotion = false }) => {
  const accent = usePrefsStore((s) => s.accent);
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const preset = getAccentPreset(accent);
  const isLight = resolvedTheme === 'light';

  const containerRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let targetPx = 0;
    let currentPx = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      }
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.gamma !== undefined) {
        targetPx = Math.max(-1, Math.min(1, e.gamma / 25));
      }
    };

    const loop = () => {
      currentPx += (targetPx - currentPx) * 0.08;
      if (containerRef.current) {
        containerRef.current.style.setProperty('--px', currentPx.toFixed(3));
      }
      rafId.current = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    rafId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${
        reducedMotion ? 'pixel-saver' : ''
      }`}
    >
      {/* Monet-Synced Dynamic Pixel Live Waves */}
      <div
        className="pixel-wall transition-all duration-700"
        style={{
          background: isLight
            ? `linear-gradient(170deg, color-mix(in srgb, ${preset.wallWaves[2]} 32%, #ffffff) 0%, color-mix(in srgb, ${preset.wallWaves[0]} 22%, #eef2f8) 100%)`
            : `linear-gradient(170deg, ${preset.wallBg[0]} 0%, ${preset.wallBg[1]} 100%)`,
        }}
      >
        <svg viewBox="0 0 400 860" preserveAspectRatio="none">
          <path
            d="M0 190C120 120 220 300 400 210V860H0Z"
            fill={preset.wallWaves[0]}
            opacity={isLight ? 0.32 : 0.95}
          />
        </svg>
        <svg viewBox="0 0 400 860" preserveAspectRatio="none">
          <path
            d="M0 430C150 340 230 540 400 430V860H0Z"
            fill={preset.wallWaves[1]}
            opacity={isLight ? 0.36 : 0.9}
          />
        </svg>
        <svg viewBox="0 0 400 860" preserveAspectRatio="none">
          <path
            d="M0 650C120 590 270 730 400 610V860H0Z"
            fill={preset.wallWaves[2]}
            opacity={isLight ? 0.42 : 0.85}
          />
        </svg>
      </div>

      {/* Subtle Adaptive Contrast Scrim */}
      <div
        className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${
          isLight
            ? 'bg-gradient-to-b from-white/30 via-transparent to-white/40'
            : 'bg-gradient-to-b from-black/35 via-transparent to-black/60'
        }`}
      />
    </div>
  );
};
