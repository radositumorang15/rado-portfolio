'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CloudSun, Flashlight, Fingerprint, Camera } from 'lucide-react';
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
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(now);

      setHours(parts.find((p) => p.type === 'hour')?.value || '12');
      setMinutes(parts.find((p) => p.type === 'minute')?.value || '00');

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
    }, 320);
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
      if (currentDy > 72) {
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
      className="m3-live-blur absolute inset-0 z-[70] select-none flex flex-col justify-between items-center text-[var(--m3-on-surface)] transition-all duration-350 ease-[cubic-bezier(0.38,1.21,0.22,1)] overflow-hidden"
    >
      {/* 1. Pinned Top Status Row */}
      <div className="relative z-10 w-full flex items-center justify-between px-5 pt-3 pb-1 text-xs shrink-0">
        <span className="text-[11px] font-semibold tracking-tight opacity-90">5G · Rado-Net</span>
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-black ring-1 ring-white/15" />
        <div className="flex items-center gap-1.5">
          <svg
            width="13"
            height="11"
            viewBox="0 0 16 12"
            fill="currentColor"
            className="opacity-90"
            aria-hidden="true"
          >
            <rect x="0.5" y="8" width="2.6" height="4" rx="1" />
            <rect x="4.5" y="5.5" width="2.6" height="6.5" rx="1" />
            <rect x="8.5" y="3" width="2.6" height="9" rx="1" />
            <rect x="12.5" y="0.5" width="2.6" height="11.5" rx="1" />
          </svg>
          <div
            className="h-[13px] w-[24px] rounded-[4px] flex items-center justify-center"
            style={{
              backgroundColor: 'var(--m3-on-surface)',
              color: 'var(--m3-surface)',
            }}
          >
            <span className="text-[8.5px] font-extrabold leading-none tabular-nums">88</span>
          </div>
        </div>
      </div>

      {/* 2. Center: Crisp Pixel At a Glance + Balanced Two-Line Expressive Clock + Notification Pill */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 w-full min-h-0">
        <div className="inline-flex items-center gap-2 text-[14px] font-medium tracking-tight text-[var(--m3-on-surface)] mb-3">
          <span>{dateStr || 'Wed, 23 Dec'}</span>
          <span className="opacity-50">•</span>
          <span className="inline-flex items-center gap-1.5">
            <CloudSun size={16} className="text-amber-400 shrink-0" />
            <span>29°C</span>
          </span>
        </div>

        {/* Balanced Proportional Two-Line Stacked Clock */}
        <div
          className="flex flex-col items-center font-bold tabular-nums select-none"
          style={{
            fontSize: 'clamp(68px, 12.5dvh, 92px)',
            lineHeight: 0.92,
            letterSpacing: '-0.03em',
            color: 'var(--m3-primary)',
            fontVariationSettings: "'wght' 720, 'wdth' 108",
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.18)',
          }}
        >
          <span>{hours}</span>
          <span>{minutes}</span>
        </div>

        {/* Clean Compact Notification Pill */}
        <button
          onClick={handleUnlock}
          className="mt-5 px-4 py-2 rounded-full bg-[var(--m3-surface-container-high)]/95 border border-[var(--m3-outline-variant)]/45 flex items-center gap-2.5 shadow-sm cursor-pointer active:scale-95 transition-transform max-w-[280px]"
        >
          <span
            className="w-6 h-6 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--m3-primary)',
              color: 'var(--m3-on-primary)',
            }}
          >
            RN
          </span>
          <span className="text-xs font-medium text-[var(--m3-on-surface)] truncate">
            {language === 'id' ? 'RadoOS · 3 pembaruan baru' : 'RadoOS · 3 new updates'}
          </span>
        </button>
      </div>

      {/* 3. Bottom Safe-Area Row: Instant SVG Shortcuts & Fingerprint */}
      <div className="relative z-10 w-full shrink-0 flex flex-col items-center gap-3 px-6 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-[320px] flex items-center justify-between">
          <button
            data-lock-shortcut
            onClick={(e) => {
              e.stopPropagation();
              onToggleTorch?.();
            }}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-xs"
            style={{
              backgroundColor: isTorch ? 'var(--m3-primary)' : 'var(--m3-surface-container-high)',
              color: isTorch ? 'var(--m3-on-primary)' : 'var(--m3-on-surface)',
            }}
            title="Flashlight"
            aria-label="Toggle flashlight"
          >
            <Flashlight size={19} />
          </button>

          <button
            onClick={handleUnlock}
            className="w-14 h-14 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] ring-2 ring-[var(--m3-primary)]/40 flex items-center justify-center shadow-md cursor-pointer active:scale-90 transition-transform"
            title="Tap fingerprint or swipe up to unlock"
            aria-label="Unlock with fingerprint"
          >
            <Fingerprint size={28} />
          </button>

          <button
            data-lock-shortcut
            onClick={(e) => {
              e.stopPropagation();
              handleUnlock();
            }}
            className="w-11 h-11 rounded-full bg-[var(--m3-surface-container-high)] text-[var(--m3-on-surface)] flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-xs"
            title="Open Portfolio"
            aria-label="Open Camera"
          >
            <Camera size={19} />
          </button>
        </div>

        <p className="text-[11px] leading-tight text-center text-[var(--m3-on-surface-variant)] font-medium">
          {language === 'id' ? 'Sentuh sidik jari atau geser ke atas' : 'Touch fingerprint or swipe up'}
        </p>

        <div className="w-28 h-1 rounded-full bg-[var(--m3-on-surface)]/45" />
      </div>
    </div>
  );
};
