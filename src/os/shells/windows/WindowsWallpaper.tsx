'use client';

import React from 'react';
import { usePrefsStore } from '../../../store/prefs';

export const WindowsWallpaper: React.FC = () => {
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const isLight = resolvedTheme === 'light';

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 transition-colors duration-500"
      style={{ backgroundColor: isLight ? '#d8e9fa' : '#060a14' }}
    >
      {isLight ? (
        /* Authentic Windows 11 Bloom Light Wallpaper Composition */
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(110% 90% at 50% 45%, #eef6ff 0%, #cfe4fb 45%, #b2d4f8 100%)',
            }}
          />
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-95"
          >
            <defs>
              <radialGradient id="winBloomA" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#2563eb" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="winBloomB" cx="45%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.92" />
                <stop offset="65%" stopColor="#3b82f6" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="winBloomC" cx="55%" cy="55%" r="50%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#0284c7" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="760" cy="450" rx="420" ry="310" fill="url(#winBloomA)" transform="rotate(-14 760 450)" />
            <ellipse cx="640" cy="480" rx="340" ry="260" fill="url(#winBloomB)" transform="rotate(18 640 480)" />
            <ellipse cx="730" cy="390" rx="280" ry="200" fill="url(#winBloomC)" transform="rotate(-8 730 390)" />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/35 to-transparent" />
        </div>
      ) : (
        /* Windows 11 Bloom Dark Wallpaper with Instant Gradient Fallback */
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(85% 75% at 52% 48%, #1d4ed8 0%, #0f2557 38%, #071124 72%, #050811 100%)',
            }}
          />
          <img
            src="/windowswall.png"
            alt="Windows 11 Bloom Dark Wallpaper"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
        </>
      )}
    </div>
  );
};
