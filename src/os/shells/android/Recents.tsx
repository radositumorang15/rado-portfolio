'use client';

import React, { useState, useRef } from 'react';
import { useWindowsStore } from '../../../store/windows';
import { usePrefsStore } from '../../../store/prefs';
import { AppId, APP_IDS } from '../../../lib/constants';
import { PixelAdaptiveIcon } from './PixelAdaptiveIcon';
import { notch } from '../../notch';

interface RecentsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Recents: React.FC<RecentsProps> = ({ isOpen, onClose }) => {
  const windows = useWindowsStore((s) => s.windows);
  const openWindow = useWindowsStore((s) => s.openWindow);
  const closeWindow = useWindowsStore((s) => s.closeWindow);
  const themedIcons = usePrefsStore((s) => s.themedIcons);
  const language = usePrefsStore((s) => s.language);

  const [dismissingId, setDismissingId] = useState<AppId | null>(null);
  const [dragState, setDragState] = useState<{ id: AppId; dy: number } | null>(null);
  const startYRef = useRef<number>(0);

  if (!isOpen) return null;

  const openApps = APP_IDS.filter((id) => windows[id].isOpen);

  const handleDismissApp = (id: AppId) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(10);
    }
    setDismissingId(id);
    setTimeout(() => {
      closeWindow(id);
      setDismissingId(null);
    }, 260);
  };

  const handleClearAll = () => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(15);
    }
    openApps.forEach((id) => closeWindow(id));
    onClose();
  };

  const handleCardPointerDown = (id: AppId, e: React.PointerEvent) => {
    startYRef.current = e.clientY;
    const onMove = (ev: PointerEvent) => {
      const dy = startYRef.current - ev.clientY;
      if (dy > 8) {
        setDragState({ id, dy });
      }
    };
    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      const dy = startYRef.current - ev.clientY;
      setDragState(null);
      if (dy > 85) {
        handleDismissApp(id);
      }
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp, { once: true });
  };

  return (
    <div
      className="m3-live-blur absolute inset-0 z-40 flex flex-col justify-between items-center pt-12 pb-[max(0.9rem,env(safe-area-inset-bottom))] px-4 select-none animate-m3-drawer"
      onClick={onClose}
    >
      {/* Cards Carousel (Pixel Overview: Floating Icon Above Card, No Desktop Header) */}
      {openApps.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 text-[var(--m3-on-surface-variant)] my-auto">
          <span className="material-symbols-rounded text-[40px] opacity-40">view_carousel</span>
          <p className="text-xs font-medium">
            {language === 'id' ? 'Tidak ada aplikasi terbaru' : 'No recent items'}
          </p>
        </div>
      ) : (
        <div className="w-full flex gap-4 overflow-x-auto py-4 px-5 snap-x snap-mandatory scrollbar-none items-center my-auto">
          {openApps.map((id) => {
            const win = windows[id];
            const isDismissing = dismissingId === id;
            const dragDy = dragState?.id === id ? dragState.dy : 0;

            return (
              <div
                key={id}
                onPointerDown={(e) => handleCardPointerDown(id, e)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragDy > 10) return;
                  openWindow(id);
                  onClose();
                }}
                style={{
                  transform: isDismissing
                    ? 'translateY(-110%) scale(0.86)'
                    : dragDy > 0
                    ? `translateY(-${dragDy}px) scale(${Math.max(0.9, 1 - dragDy / 600)})`
                    : undefined,
                  opacity: isDismissing ? 0 : dragDy > 0 ? Math.max(0.25, 1 - dragDy / 280) : 1,
                  transition: dragDy > 0 ? 'none' : 'transform 350ms cubic-bezier(0.42, 1.67, 0.21, 0.90), opacity 220ms ease',
                }}
                className="flex flex-col items-center gap-2.5 shrink-0 snap-center cursor-pointer"
              >
                {/* Floating App Icon + Title Above Card (Authentic Pixel Overview) */}
                <div className="flex items-center gap-2">
                  <PixelAdaptiveIcon id={id} themed={themedIcons} size={30} />
                  <span className="text-xs font-semibold text-[var(--m3-on-surface)] truncate max-w-[160px]">
                    {win.title}
                  </span>
                </div>

                {/* App Preview Card */}
                <div className="w-56 h-[370px] rounded-[28px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)]/40 shadow-2xl flex flex-col overflow-hidden">
                  <div className="h-7 px-3.5 flex items-center justify-between bg-[var(--m3-surface-container-high)] text-[10px] text-[var(--m3-on-surface-variant)]">
                    <span className="truncate font-medium">{win.title}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--m3-primary)]" />
                  </div>
                  <div className="flex-1 p-5 flex flex-col items-center justify-center gap-3 bg-[var(--m3-surface)]">
                    <PixelAdaptiveIcon id={id} themed={themedIcons} size={64} />
                    <span className="text-xs font-semibold text-[var(--m3-on-surface)]">
                      {language === 'id' ? 'Ketuk untuk membuka' : 'Tap to resume'}
                    </span>
                    <span className="text-[11px] text-[var(--m3-on-surface-variant)]">
                      {language === 'id' ? 'Geser ke atas untuk tutup' : 'Swipe up to dismiss'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pixel Overview Bottom Actions: Screenshot, Select, Clear All */}
      <div className="flex flex-col items-center gap-3.5 w-full" onClick={(e) => e.stopPropagation()}>
        {openApps.length > 0 && (
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => {
                notch.show({ title: 'Screenshot saved', subtitle: 'Captured Pixel Overview preview' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--m3-surface-container-high)] hover:bg-[var(--m3-surface-container-highest)] text-xs font-semibold text-[var(--m3-on-surface)] cursor-pointer active:scale-95 transition-transform"
            >
              <span className="material-symbols-rounded text-[16px]">screenshot</span>
              <span>Screenshot</span>
            </button>
            <button
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--m3-secondary-container)] text-xs font-semibold text-[var(--m3-on-secondary-container)] cursor-pointer active:scale-95 transition-transform"
            >
              <span className="material-symbols-rounded text-[16px]">clear_all</span>
              <span>{language === 'id' ? 'Hapus semua' : 'Clear all'}</span>
            </button>
          </div>
        )}

        <div className="cursor-pointer py-1" onClick={onClose} title="Go Home">
          <div className="w-28 h-1 rounded-full bg-[var(--m3-on-surface)]/50 hover:bg-[var(--m3-on-surface)]/80 transition-colors" />
        </div>
      </div>
    </div>
  );
};
