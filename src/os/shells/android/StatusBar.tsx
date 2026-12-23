'use client';

import React, { useState, useEffect } from 'react';

interface StatusBarProps {
  onPullDownShade?: () => void;
  isWifi?: boolean;
  isBt?: boolean;
  isSaver?: boolean;
  hasLiveUpdate?: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  onPullDownShade,
  isWifi = true,
  isBt = true,
  isSaver = false,
  hasLiveUpdate = true,
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="relative z-20 flex items-center justify-between px-5 h-9 shrink-0 text-[var(--m3-on-surface)] select-none cursor-pointer transition-colors"
      onClick={onPullDownShade}
      title="Pull down for Quick Settings"
    >
      {/* Left: Time + Android 16 QPR1 Live Update Chip */}
      <div className="flex items-center gap-2">
        <span className="font-semibold text-[13px] tracking-tight tabular-nums">
          {timeStr || '17:34'}
        </span>
        {hasLiveUpdate && (
          <span
            className="inline-flex items-center gap-1 px-1.5 h-[18px] rounded-full text-[9px] font-bold tracking-tight"
            style={{
              backgroundColor: 'var(--m3-primary)',
              color: 'var(--m3-on-primary)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            <span>OPEN</span>
          </span>
        )}
      </div>

      {/* Center: Pixel Front Camera Punch-Hole (Desktop Preview Frame Only) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-[15px] h-[15px] rounded-full bg-black ring-1 ring-white/15 shadow-inner items-center justify-center pointer-events-none">
        <div className="w-[5px] h-[5px] rounded-full bg-[#1e293b]/90" />
      </div>

      {/* Right: Android 16 QPR1 Material 3 Expressive Status Icons */}
      <div className="flex items-center gap-1.5">
        {/* Bluetooth indicator when active */}
        {isBt && (
          <svg
            width="10"
            height="12"
            viewBox="0 0 12 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-85 shrink-0"
            aria-label="Bluetooth active"
          >
            <path d="M3 4.5L9 10.5L6 13.5V2.5L9 5.5L3 11.5" />
          </svg>
        )}

        {/* New Android 16 QPR1 Segmented Wi-Fi Icon */}
        {isWifi && (
          <svg
            width="14"
            height="12"
            viewBox="0 0 20 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="shrink-0"
            aria-label="Wi-Fi connected"
          >
            <path d="M2 5.8C6.6 1.8 13.4 1.8 18 5.8" />
            <path d="M5.2 9.2C7.9 6.8 12.1 6.8 14.8 9.2" />
            <circle cx="10" cy="13" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        )}

        {/* New Android 16 QPR1 Segmented 4-Bar Cellular Signal */}
        <svg
          width="14"
          height="12"
          viewBox="0 0 16 12"
          fill="currentColor"
          className="shrink-0"
          aria-label="5G signal full"
        >
          <rect x="0.5" y="8" width="2.6" height="4" rx="1" />
          <rect x="4.5" y="5.5" width="2.6" height="6.5" rx="1" />
          <rect x="8.5" y="3" width="2.6" height="9" rx="1" />
          <rect x="12.5" y="0.5" width="2.6" height="11.5" rx="1" />
        </svg>

        {/* New Android 16 QPR1 Solid Horizontal Battery Capsule with Percentage Inside */}
        <div className="flex items-center ml-0.5" aria-label="Battery 88%">
          <div
            className="relative h-[13px] w-[24px] rounded-[4px] flex items-center justify-center overflow-hidden"
            style={{
              backgroundColor: isSaver ? '#F59E0B' : 'var(--m3-on-surface)',
              color: isSaver ? '#000000' : 'var(--m3-surface)',
            }}
          >
            <span className="text-[8.5px] font-extrabold leading-none tracking-tighter tabular-nums">
              88
            </span>
          </div>
          <div
            className="w-[2px] h-[6px] rounded-r-[1.5px] ml-[1px]"
            style={{
              backgroundColor: isSaver ? '#F59E0B' : 'var(--m3-on-surface)',
              opacity: 0.75,
            }}
          />
        </div>
      </div>
    </header>
  );
};
