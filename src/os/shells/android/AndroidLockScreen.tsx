'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { playAndroidTapSound } from '../../../lib/audio';
import { usePrefsStore } from '../../../store/prefs';

interface AndroidLockScreenProps {
  onUnlock: () => void;
  isTorch?: boolean;
  onToggleTorch?: () => void;
}

export const AndroidLockScreen: React.FC<AndroidLockScreenProps> = ({
  onUnlock,
  isTorch = false,
  onToggleTorch,
}) => {
  const language = usePrefsStore((s) => s.language);
  const [hours, setHours] = useState<string>('12');
  const [minutes, setMinutes] = useState<string>('00');
  const [dateStr, setDateStr] = useState<string>('');
  const [isSlidingUp, setIsSlidingUp] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const parts = now
        .toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
        .split(/[:.]/);
      setHours(parts[0] || '12');
      setMinutes(parts[1] || '00');

      setDateStr(
        now.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
          timeZone: 'Asia/Jakarta',
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  const handleUnlock = useCallback(() => {
    if (isSlidingUp) return;
    setIsSlidingUp(true);
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(12);
    }
    playAndroidTapSound();
    setTimeout(() => {
      onUnlock();
    }, 340);
  }, [isSlidingUp, onUnlock]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let startY = 0;
    let currentDy = 0;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('[data-lock-shortcut]')) return;
      startY = e.clientY;
      currentDy = 0;
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp, { once: true });
    };

    const onPointerMove = (e: PointerEvent) => {
      const dy = startY - e.clientY;
      if (dy > 0) {
        currentDy = dy;
        setDragOffset(dy);
      }
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (currentDy > 80) {
        handleUnlock();
      } else {
        setDragOffset(0);
      }
    };

    el.addEventListener('pointerdown', onPointerDown);
    return () => el.removeEventListener('pointerdown', onPointerDown);
  }, [handleUnlock]);

  const dragStyle: React.CSSProperties = isSlidingUp
    ? { transform: 'translateY(-100%)', opacity: 0 }
    : dragOffset > 0
    ? {
        transform: `translateY(-${dragOffset}px)`,
        opacity: Math.max(0.2, 1 - dragOffset / 420),
        transition: 'none',
      }
    : {};

  return (
    <div
      ref={containerRef}
      style={dragStyle}
      className="m3-live-blur absolute inset-0 z-[70] select-none flex flex-col justify-between items-center py-9 px-6 text-[var(--m3-on-surface)] transition-all duration-350 ease-[cubic-bezier(0.38,1.21,0.22,1)]"
    >
      {/* Top Status Row */}
      <div className="relative z-10 w-full flex items-center justify-between px-1 text-xs">
        <span className="text-[11px] font-semibold opacity-90">5G · Rado-Net</span>
        <div className="w-[14px] h-[14px] rounded-full bg-black ring-1 ring-white/15" />
        <div className="flex items-center gap-1">
          <div
            className="h-[13px] w-[24px] rounded-[4px] flex items-center justify-center"
            style={{
              backgroundColor: 'var(--m3-on-surface)',
              color: 'var(--m3-surface)',
            }}
          >
            <span className="text-[8.5px] font-extrabold leading-none">88</span>
          </div>
        </div>
      </div>

      {/* Android 16 QPR1 Two-Line Giant Expressive Variable Clock + At a Glance */}
      <div className="relative z-10 flex flex-col items-center select-none my-auto w-full">
        <div className="flex items-center gap-2 text-sm font-medium text-[var(--m3-on-surface)] mb-2">
          <span>{dateStr || 'Wed, 23 Dec'}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <span className="material-symbols-rounded text-[17px] text-[#FDD663]">
              partly_cloudy_day
            </span>
            <span>29°C</span>
          </span>
        </div>

        {/* Giant Two-Line Stacked Expressive Clock */}
        <div
          className="flex flex-col items-center leading-[0.86] font-extrabold tracking-tight tabular-nums"
          style={{
            fontSize: '104px',
            color: 'var(--m3-primary)',
            fontVariationSettings: "'wght' 760, 'wdth' 115",
          }}
        >
          <span>{hours}</span>
          <span>{minutes}</span>
        </div>

        {/* Compact Lock Screen Notification Pill (Android 16 QPR1) */}
        <button
          onClick={handleUnlock}
          className="mt-7 px-4 py-2 rounded-full bg-[var(--m3-surface-container-high)]/90 border border-[var(--m3-outline-variant)]/40 flex items-center gap-2.5 shadow-sm cursor-pointer active:scale-95 transition-transform"
        >
          <div
            className="w-6 h-6 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--m3-primary)',
              color: 'var(--m3-on-primary)',
            }}
          >
            RN
          </div>
          <span className="text-xs font-medium text-[var(--m3-on-surface)] truncate max-w-[200px]">
            {language === 'id' ? 'RadoOS · 3 notifikasi baru' : 'RadoOS · 3 new updates'}
          </span>
        </button>
      </div>

      {/* Bottom Row: Left Flashlight + Center Under-Display Fingerprint + Right Camera */}
      <div className="relative z-10 w-full flex flex-col items-center gap-4">
        <div className="w-full flex items-center justify-between px-2">
          {/* Left Quick Shortcut: Flashlight */}
          <button
            data-lock-shortcut
            onClick={(e) => {
              e.stopPropagation();
              onToggleTorch?.();
            }}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer"
            style={{
              backgroundColor: isTorch ? 'var(--m3-primary)' : 'var(--m3-surface-container-high)',
              color: isTorch ? 'var(--m3-on-primary)' : 'var(--m3-on-surface)',
            }}
            title="Flashlight"
            aria-label="Toggle flashlight"
          >
            <span className="material-symbols-rounded text-[21px]">flashlight_on</span>
          </button>

          {/* Center: Under-Display Fingerprint Sensor (Tap to Unlock) */}
          <button
            onClick={handleUnlock}
            className="w-16 h-16 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] ring-2 ring-[var(--m3-primary)]/40 flex items-center justify-center shadow-lg cursor-pointer active:scale-90 transition-transform"
            title="Tap fingerprint or swipe up to unlock"
            aria-label="Unlock with fingerprint"
          >
            <span className="material-symbols-rounded text-[32px]">fingerprint</span>
          </button>

          {/* Right Quick Shortcut: Camera / Unlock */}
          <button
            data-lock-shortcut
            onClick={(e) => {
              e.stopPropagation();
              handleUnlock();
            }}
            className="w-12 h-12 rounded-full bg-[var(--m3-surface-container-high)] text-[var(--m3-on-surface)] flex items-center justify-center transition-all active:scale-90 cursor-pointer"
            title="Open Portfolio"
            aria-label="Open Camera"
          >
            <span className="material-symbols-rounded text-[21px]">photo_camera</span>
          </button>
        </div>

        <p className="text-[11px] text-[var(--m3-on-surface-variant)] font-medium">
          {language === 'id' ? 'Sentuh sidik jari atau geser ke atas' : 'Touch fingerprint or swipe up'}
        </p>
      </div>
    </div>
  );
};
