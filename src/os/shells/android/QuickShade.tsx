'use client';

import React, { useState } from 'react';
import { usePrefsStore } from '../../../store/prefs';
import { QuickShadeTiles, TileKey } from './QuickShadeTiles';
import { QuickShadeNotifications } from './QuickShadeNotifications';
import { AppId } from '../../../lib/constants';

interface QuickShadeProps {
  isOpen: boolean;
  onClose: () => void;
  onLockDevice?: () => void;
  brightness: number;
  onBrightnessChange: (v: number) => void;
  isWifi: boolean;
  onToggleWifi: () => void;
  isBt: boolean;
  onToggleBt: () => void;
  isTorch: boolean;
  onToggleTorch: () => void;
  onOpenApp?: (appId: AppId) => void;
}

export const QuickShade: React.FC<QuickShadeProps> = ({
  isOpen,
  onClose,
  onLockDevice,
  brightness,
  onBrightnessChange,
  isWifi,
  onToggleWifi,
  isBt,
  onToggleBt,
  isTorch,
  onToggleTorch,
  onOpenApp,
}) => {
  const resolvedTheme = usePrefsStore((s) => s.resolvedTheme);
  const setTheme = usePrefsStore((s) => s.setTheme);
  const language = usePrefsStore((s) => s.language);
  const setLanguage = usePrefsStore((s) => s.setLanguage);
  const reduceMotion = usePrefsStore((s) => s.reduceMotion);
  const setReduceMotion = usePrefsStore((s) => s.setReduceMotion);
  const setShell = usePrefsStore((s) => s.setShell);

  const [editMode, setEditMode] = useState(false);
  const [tileSizes, setTileSizes] = useState<Record<TileKey, '1x1' | '2x1'>>({
    wifi: '2x1',
    bt: '2x1',
    torch: '1x1',
    dark: '1x1',
    lang: '1x1',
    saver: '1x1',
    windows: '2x1',
    settings: '2x1',
  });

  if (!isOpen) return null;

  const toggleTileSize = (key: TileKey) => {
    setTileSizes((prev) => ({
      ...prev,
      [key]: prev[key] === '2x1' ? '1x1' : '2x1',
    }));
  };

  const now = new Date();
  const timeStr = now.toLocaleTimeString('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const brightPct = Math.round(((brightness - 0.35) / 0.65) * 100);

  return (
    <div
      className="m3-live-blur absolute inset-0 z-50 flex flex-col px-4 pt-9 pb-3 animate-m3-shade select-none overflow-y-auto scrollbar-none"
      onClick={onClose}
    >
      <div
        className="w-full flex flex-col gap-3.5 flex-1"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Bold Expressive Clock & Date (Android 16 QPR1 — no X button) */}
        <div className="flex items-end justify-between px-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[28px] font-bold tracking-tight leading-none tabular-nums">
              {timeStr}
            </span>
            <span className="text-xs font-medium text-[var(--m3-on-surface-variant)]">
              {dateStr}
            </span>
          </div>
          {editMode && (
            <button
              onClick={() => setEditMode(false)}
              className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--m3-primary)',
                color: 'var(--m3-on-primary)',
              }}
            >
              Done
            </button>
          )}
        </div>

        {/* Android 16 QPR1 Material 3 Expressive Thick Brightness Slider (Top) */}
        <div className="relative h-11 rounded-[16px] bg-[var(--m3-surface-container-highest)] overflow-hidden flex items-center select-none">
          {/* Active Filled Track */}
          <div
            className="absolute inset-y-0 left-0 rounded-[14px] transition-[width] duration-75 flex items-center justify-end pr-2"
            style={{
              width: `${Math.max(16, brightPct)}%`,
              backgroundColor: 'var(--m3-primary)',
            }}
          >
            {/* Prominent Vertical M3 Expressive Handle Bar */}
            <div
              className="w-1 h-6 rounded-full"
              style={{ backgroundColor: 'var(--m3-on-primary)' }}
            />
          </div>

          {/* Sun Icon inside left side of slider */}
          <span
            className="material-symbols-rounded relative z-10 ml-3.5 text-[20px] pointer-events-none"
            style={{ color: 'var(--m3-on-primary)' }}
          >
            brightness_6
          </span>

          {/* Transparent Interactive Range Overlay */}
          <input
            type="range"
            min="0.35"
            max="1"
            step="0.01"
            value={brightness}
            onChange={(e) => onBrightnessChange(parseFloat(e.target.value))}
            aria-label="Screen brightness"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          />
        </div>

        {editMode && (
          <p className="text-[11px] text-center text-[var(--m3-primary)] font-medium -my-1">
            {language === 'id'
              ? 'Ketuk tile untuk mengubah ukuran (1×1 ↔ 2×1)'
              : 'Tap any tile to resize between 1×1 and 2×1'}
          </p>
        )}

        {/* Resizable 4-Column Quick Settings Tiles */}
        <QuickShadeTiles
          isWifi={isWifi}
          onToggleWifi={onToggleWifi}
          isBt={isBt}
          onToggleBt={onToggleBt}
          isTorch={isTorch}
          onToggleTorch={onToggleTorch}
          isDark={resolvedTheme === 'dark'}
          onToggleDark={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          language={language}
          onToggleLanguage={() => setLanguage(language === 'en' ? 'id' : 'en')}
          isSaver={reduceMotion}
          onToggleSaver={() => setReduceMotion(!reduceMotion)}
          onOpenSettings={(id) => {
            onClose();
            onOpenApp?.(id);
          }}
          onSwitchShell={() => {
            setShell('windows');
            onClose();
          }}
          editMode={editMode}
          tileSizes={tileSizes}
          onToggleTileSize={toggleTileSize}
        />

        {/* Android 16 QPR1 Bottom Utility Row (Edit, Settings, Power) */}
        <div className="flex items-center justify-end gap-2 px-0.5">
          <button
            onClick={() => setEditMode((e) => !e)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              editMode
                ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                : 'bg-[var(--m3-surface-container-high)] hover:bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface)]'
            }`}
            title="Edit tiles (resize 1×1 / 2×1)"
            aria-label="Edit Quick Settings tiles"
          >
            <span className="material-symbols-rounded text-[19px]">edit</span>
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenApp?.('settings');
            }}
            className="w-10 h-10 rounded-full bg-[var(--m3-surface-container-high)] hover:bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface)] flex items-center justify-center transition-colors cursor-pointer"
            title="Settings"
            aria-label="Open Settings"
          >
            <span className="material-symbols-rounded text-[19px]">settings</span>
          </button>
          {onLockDevice && (
            <button
              onClick={() => {
                onClose();
                onLockDevice();
              }}
              className="w-10 h-10 rounded-full bg-[var(--m3-surface-container-high)] hover:bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface)] flex items-center justify-center transition-colors cursor-pointer"
              title="Lock Device"
              aria-label="Lock Device"
            >
              <span className="material-symbols-rounded text-[19px]">power_settings_new</span>
            </button>
          )}
        </div>

        {/* Notifications + Live Updates */}
        <QuickShadeNotifications
          language={language}
          onOpenApp={(id) => {
            onClose();
            onOpenApp?.(id);
          }}
        />

        {/* Bottom Grab Handle for Gesture Pull-Up */}
        <div
          data-shade-handle
          onClick={onClose}
          className="mt-auto flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing"
          title="Swipe up or tap to close"
        >
          <div className="w-12 h-1.5 rounded-full bg-[var(--m3-on-surface)]/45 hover:bg-[var(--m3-on-surface)]/75 transition-colors" />
        </div>
      </div>
    </div>
  );
};
